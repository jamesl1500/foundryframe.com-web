/**
 * Package Quote API Route - Foundry Frame
 * =========================================
 * Receives a package built on /packages/builder, re-prices it from the
 * server-side catalog, saves it for the admin Quotes page, writes the
 * visitor a quote sheet to keep (Claude writes the words, the catalog sets
 * every price), emails that sheet to the visitor, and emails the itemized
 * quote to the team.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { Resend } from "resend";
import {
  MEETING_WINDOWS,
  formatLineAmount,
  formatUsd,
  parseSelection,
  priceQuote,
  type PricedQuote,
} from "@/lib/package-builder/catalog";
import { insertQuote, updateQuote } from "@/lib/package-builder/repository";
import {
  PROPOSAL_TURNAROUND,
  buildQuoteSheet,
  writeQuoteSheetCopy,
  type QuoteSheet,
} from "@/lib/package-builder/quote-sheet";
import { BUSINESS_EMAIL } from "@/lib/site-facts";
import { sendMetaLead } from "@/lib/server/meta-capi";
import { leadSourceEmailHtml, leadSourceFromRequest } from "@/lib/server/lead-source";
import { ipBucket, isSameSiteRequest, throttleHit } from "@/lib/server/request-guard";
import type { LeadSource } from "@/lib/lead-source";
import { newConversionId, trackConversion } from "@/lib/analytics";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
// BUSINESS_EMAIL is jlatten@foundryframe.com: James gets every quote.
const QUOTE_RECIPIENTS = [BUSINESS_EMAIL, "leads@foundryframe.com"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const PER_IP_LIMIT = 5; // quotes per IP per hour
const SITE_WIDE_LIMIT = 60; // quotes per hour from everyone combined

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

type Contact = {
  name: string;
  email: string;
  company: string;
  phone: string;
  websiteUrl: string;
  notes: string;
  preferredDate: string;
  preferredWindow: string;
};

function quoteEmailHtml(
  contact: Contact,
  quote: PricedQuote,
  quoteId: string | null,
  source: LeadSource | null,
  sheet: QuoteSheet,
  customerEmailSent: boolean
) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;font-weight:bold;border-bottom:1px solid #eee;vertical-align:top;">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${esc(value)}</td></tr>`;
  const lineRow = (label: string, detail: string, amount: string) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;"><strong>${esc(label)}</strong><br><span style="color:#666;font-size:13px;">${esc(detail)}</span></td><td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right;white-space:nowrap;">${esc(amount)}</td></tr>`;

  const meeting = contact.preferredDate
    ? `${contact.preferredDate}${contact.preferredWindow ? `, ${contact.preferredWindow}` : ""}`
    : "No preference given";
  const plus = quote.hasFloorPrices ? "+" : "";

  return `
    <h2>New Package Quote: ${esc(contact.name)}</h2>
    <p style="max-width:640px;"><strong>Send their written proposal within ${PROPOSAL_TURNAROUND}.</strong> ${
      customerEmailSent
        ? `They were emailed quote sheet ${esc(sheet.quoteNumber)} and told to expect it.`
        : `Their copy of quote sheet ${esc(sheet.quoteNumber)} could not be emailed; they only saw it on screen.`
    }</p>
    <table style="border-collapse:collapse;width:100%;max-width:640px;">
      ${row("Quote", sheet.quoteNumber)}
      ${row("Name", contact.name)}
      ${row("Email", contact.email)}
      ${contact.company ? row("Company", contact.company) : ""}
      ${contact.phone ? row("Phone", contact.phone) : ""}
      ${contact.websiteUrl ? row("Current website", contact.websiteUrl) : ""}
      ${row("Preferred meeting", meeting)}
      ${row("Estimated timeline", quote.timeline)}
      ${contact.notes ? row("Notes", contact.notes) : ""}
    </table>
    <h3 style="margin-top:24px;">Package</h3>
    <table style="border-collapse:collapse;width:100%;max-width:640px;">
      ${quote.lines.map((line) => lineRow(line.label, line.detail, formatLineAmount(line))).join("")}
      <tr><td style="padding:10px 12px;font-weight:bold;">One-time total</td><td style="padding:10px 12px;text-align:right;font-weight:bold;">${formatUsd(quote.oneTimeTotal)}${plus}${quote.hasCustomItems ? " + custom scope" : ""}</td></tr>
      <tr><td style="padding:10px 12px;font-weight:bold;">Monthly total</td><td style="padding:10px 12px;text-align:right;font-weight:bold;">${formatUsd(quote.monthlyTotal)}${quote.monthlyTotal > 0 ? plus : ""}/mo</td></tr>
    </table>
    ${quote.notes.length ? `<ul>${quote.notes.map((note) => `<li>${esc(note)}</li>`).join("")}</ul>` : ""}
    <h3 style="margin-top:24px;">What their quote sheet says${sheet.aiWritten ? " (written by Claude)" : ""}</h3>
    <p style="max-width:640px;"><strong>${esc(sheet.headline)}</strong><br>${esc(sheet.overview)}</p>
    <ul style="max-width:640px;">${sheet.highlights.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    ${leadSourceEmailHtml(source)}
    ${quoteId ? `<p><a href="https://www.foundryframe.com/admin/quotes">Open in the admin Quotes page</a></p>` : "<p><em>This quote could not be saved to the admin Quotes page; this email is the only copy.</em></p>"}
  `;
}

/** The visitor's own copy of the quote sheet. Every value is escaped; Claude's copy is plain text. */
function customerEmailHtml(quote: PricedQuote, sheet: QuoteSheet) {
  const lineRow = (label: string, detail: string, amount: string) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #E9E2D5;"><strong>${esc(label)}</strong><br><span style="color:#5A544B;font-size:13px;">${esc(detail)}</span></td><td style="padding:10px 0 10px 12px;border-bottom:1px solid #E9E2D5;text-align:right;white-space:nowrap;vertical-align:top;">${esc(amount)}</td></tr>`;
  const plus = quote.hasFloorPrices ? "+" : "";
  const preparedFor = sheet.company ? `${sheet.preparedFor}, ${sheet.company}` : sheet.preparedFor;

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;color:#16130F;max-width:640px;margin:0 auto;padding:24px;background:#FFFDF9;">
    <p style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#5A544B;margin:0;">Foundry Frame &middot; Quote ${esc(sheet.quoteNumber)}</p>
    <h1 style="font-size:26px;line-height:1.2;margin:12px 0 4px;">${esc(sheet.headline)}</h1>
    <p style="color:#5A544B;font-size:13px;margin:0 0 20px;">Prepared for ${esc(preparedFor)} &middot; ${esc(sheet.issuedOn)}</p>
    <div style="background:#FFD9C7;border-left:4px solid #FF5A1F;padding:14px 16px;margin:0 0 20px;">
      <strong>Your written proposal is on its way.</strong> James reviews every package personally and will email your confirmed proposal within ${PROPOSAL_TURNAROUND}.
    </div>
    <p style="line-height:1.6;">${esc(sheet.overview)}</p>
    <ul style="line-height:1.6;padding-left:20px;">${sheet.highlights.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    <h2 style="font-size:16px;margin:28px 0 4px;">Your package</h2>
    <table style="border-collapse:collapse;width:100%;">
      ${quote.lines.map((line) => lineRow(line.label, line.detail, formatLineAmount(line))).join("")}
      <tr><td style="padding:12px 0 4px;font-weight:bold;">One-time total</td><td style="padding:12px 0 4px;text-align:right;font-weight:bold;">${formatUsd(quote.oneTimeTotal)}${plus}${quote.hasCustomItems ? " + custom scope" : ""}</td></tr>
      <tr><td style="padding:4px 0;font-weight:bold;">Monthly total</td><td style="padding:4px 0;text-align:right;font-weight:bold;">${formatUsd(quote.monthlyTotal)}${quote.monthlyTotal > 0 ? plus : ""}/mo</td></tr>
      <tr><td style="padding:4px 0;color:#5A544B;">Estimated timeline</td><td style="padding:4px 0;text-align:right;color:#5A544B;">${esc(quote.timeline)}</td></tr>
    </table>
    ${quote.notes.map((note) => `<p style="font-size:13px;color:#5A544B;">${esc(note)}</p>`).join("")}
    ${quote.hasFloorPrices ? `<p style="font-size:13px;color:#5A544B;">Prices marked + are starting points; your proposal confirms the exact number.</p>` : ""}
    <h2 style="font-size:16px;margin:28px 0 4px;">What happens next</h2>
    <ol style="line-height:1.6;padding-left:20px;">${sheet.nextSteps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
    <p style="font-size:13px;color:#5A544B;margin-top:28px;">Questions or changes? Just reply to this email. This quote sheet is an estimate, not a contract; your written proposal sets the final scope and price.</p>
  </div>`;
}

export async function POST(request: Request) {
  if (!isSameSiteRequest(request)) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    // Honeypot: real visitors never see or fill this field.
    if (text(body.fax, 200)) {
      return Response.json({ success: true });
    }

    const selection = parseSelection(body.selection);
    if (!selection) {
      return Response.json({ error: "Please pick a starting point for your package." }, { status: 400 });
    }

    const contact: Contact = {
      name: text(body.name, 120),
      email: text(body.email, 200),
      company: text(body.company, 160),
      phone: text(body.phone, 40),
      websiteUrl: text(body.websiteUrl, 300),
      notes: text(body.notes, 3000),
      preferredDate: text(body.preferredDate, 10),
      preferredWindow: text(body.preferredWindow, 60),
    };

    if (!contact.name || !contact.email) {
      return Response.json({ error: "Name and email are required." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(contact.email)) {
      return Response.json({ error: "Please enter a valid email." }, { status: 400 });
    }
    const today = new Date().toISOString().slice(0, 10);
    if (contact.preferredDate && (!DATE_REGEX.test(contact.preferredDate) || contact.preferredDate < today)) {
      contact.preferredDate = "";
    }
    if (!(MEETING_WINDOWS as readonly string[]).includes(contact.preferredWindow)) {
      contact.preferredWindow = "";
    }

    const quote = priceQuote(selection);
    if (quote.lines.length === 0) {
      return Response.json({ error: "Add at least one item to your package." }, { status: 400 });
    }

    const ipAllowed = await throttleHit(ipBucket("package-quote", request), PER_IP_LIMIT, 3600);
    const siteAllowed =
      ipAllowed === true ? await throttleHit("package-quote:all", SITE_WIDE_LIMIT, 3600) : ipAllowed;
    if (ipAllowed === null || siteAllowed === null) {
      return Response.json(
        { error: "We couldn't send your package just now. Please email jlatten@foundryframe.com." },
        { status: 503 }
      );
    }
    if (!ipAllowed || !siteAllowed) {
      return Response.json(
        { error: "You've sent several packages already. Please try again later or email jlatten@foundryframe.com." },
        { status: 429 }
      );
    }

    const source = leadSourceFromRequest(request);
    const [quoteId, aiCopy] = await Promise.all([
      insertQuote({
        name: contact.name,
        email: contact.email,
        company: contact.company || null,
        phone: contact.phone || null,
        website_url: contact.websiteUrl || null,
        notes: contact.notes || null,
        selection,
        quote,
        one_time_total: quote.oneTimeTotal,
        monthly_total: quote.monthlyTotal,
        preferred_date: contact.preferredDate || null,
        preferred_window: contact.preferredWindow || null,
        email_sent: false,
        source,
      }).then(
        (saved) => saved.id,
        (error: unknown) => {
          console.error("Package quote save failed:", error);
          return null;
        }
      ),
      writeQuoteSheetCopy(contact, quote),
    ]);
    const sheet = buildQuoteSheet(contact, quote, quoteId, aiCopy);

    // The visitor's copy goes first so the team email can say whether it arrived.
    let customerEmailSent = false;
    let emailSent = false;
    if (resend) {
      // A failed customer copy must never stop the team email below.
      try {
        const customer = await resend.emails.send({
          from: "Foundry Frame <noreply@foundryframe.com>",
          to: contact.email,
          replyTo: BUSINESS_EMAIL,
          subject: `Your Foundry Frame quote sheet (${sheet.quoteNumber})`,
          html: customerEmailHtml(quote, sheet),
        });
        if (customer.error) {
          console.error("Package quote customer email failed:", customer.error.message);
        } else {
          customerEmailSent = true;
        }
      } catch (error) {
        console.error("Package quote customer email failed:", error instanceof Error ? error.message : error);
      }

      const { error } = await resend.emails.send({
        from: "Foundry Frame <noreply@foundryframe.com>",
        to: QUOTE_RECIPIENTS,
        replyTo: contact.email,
        subject: `New Package Quote: ${contact.name}${contact.company ? ` (${contact.company})` : ""} — ${formatUsd(quote.oneTimeTotal)}${quote.monthlyTotal ? ` + ${formatUsd(quote.monthlyTotal)}/mo` : ""}`,
        html: quoteEmailHtml(contact, quote, quoteId, source, sheet, customerEmailSent),
      });
      if (error) {
        console.error("Package quote email failed:", error.message);
      } else {
        emailSent = true;
      }
    }

    if (quoteId && emailSent) {
      await updateQuote(quoteId, { email_sent: true }).catch(() => undefined);
    }

    if (!quoteId && !emailSent) {
      return Response.json(
        { error: "We couldn't send your package just now. Please try again or email jlatten@foundryframe.com." },
        { status: 500 }
      );
    }

    // Track leads
    const conversionId = newConversionId();
    if (conversionId) {
      trackConversion("package_builder", { eventId: conversionId });
    }

    await sendMetaLead(request, body, {
      contentName: "package_builder",
      value: quote.committedTotal,
      email: contact.email,
      name: contact.name,
    });

    return Response.json({ success: true, quote, sheet, customerEmailSent });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
