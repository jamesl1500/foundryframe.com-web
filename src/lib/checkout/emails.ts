/**
 * Checkout Emails - Foundry Frame
 * =================================
 * The two emails sent when an online checkout is paid: the client's
 * confirmation (what they bought, how billing works, what happens next) and
 * the team's notification (every intake answer plus a logo download link).
 * Every value is escaped.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { DOMAIN_STATUS_LABELS } from "@/lib/checkout/intake";
import type { WebsiteOrderRecord } from "@/lib/checkout/types";
import { formatUsd } from "@/lib/package-builder/catalog";
import { leadSourceEmailHtml } from "@/lib/server/lead-source";
import { CHECKOUT_FOLLOW_UP, CHECKOUT_REFUND_TEXT, CLIENT_PORTAL } from "@/lib/site-facts";

function esc(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cents(amount: number | null): string {
  if (amount === null) return "";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount / 100);
}

/** "Pay in full" or "24 monthly payments of $204, then $99/mo". */
export function billingSummary(order: WebsiteOrderRecord): string {
  const { plan } = order;
  if (plan.term) {
    return `${plan.term.months} monthly payments of ${formatUsd(plan.monthly)}, then ${formatUsd(plan.monthly - plan.term.installment)}/mo for care. The site is yours after the ${plan.term.months}th payment.`;
  }
  const care = plan.careAtLaunch ? ` ${plan.careAtLaunch.name} maintenance (${formatUsd(plan.careAtLaunch.price)}/mo) starts billing at launch.` : "";
  return `Paid in full.${care}`;
}

export function orderNumber(order: Pick<WebsiteOrderRecord, "id">): string {
  return `FF-${order.id.slice(0, 8).toUpperCase()}`;
}

function itemRows(order: WebsiteOrderRecord): string {
  return order.plan.items
    .map((item) => {
      const amount = `${formatUsd(item.unitAmount * item.quantity)}${item.recurring ? "/mo" : ""}`;
      const label = item.quantity > 1 ? `${item.label} × ${item.quantity}` : item.label;
      return `<tr><td style="padding:8px 0;border-bottom:1px solid #E9E2D5;">${esc(label)}</td><td style="padding:8px 0 8px 12px;border-bottom:1px solid #E9E2D5;text-align:right;white-space:nowrap;">${esc(amount)}</td></tr>`;
    })
    .join("");
}

export function customerOrderEmailHtml(order: WebsiteOrderRecord): string {
  const paid = order.amount_paid_cents !== null ? cents(order.amount_paid_cents) : formatUsd(order.due_today);
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;color:#16130F;max-width:640px;margin:0 auto;padding:24px;background:#FFFDF9;">
    <p style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#5A544B;margin:0;">Foundry Frame &middot; Order ${esc(orderNumber(order))}</p>
    <h1 style="font-size:26px;line-height:1.2;margin:12px 0 4px;">You're booked in, ${esc(order.contact_name.split(" ")[0] || order.contact_name)}.</h1>
    <p style="color:#5A544B;font-size:14px;margin:0 0 20px;">${esc(order.plan.foundationName)} for ${esc(order.business_name)}</p>
    <div style="background:#F5E6C8;border-left:4px solid #C4821A;padding:14px 16px;margin:0 0 20px;">
      <strong>James will be in touch within ${CHECKOUT_FOLLOW_UP}</strong> with your ${esc(CLIENT_PORTAL.name)} client portal invite and a short brand questionnaire. We already have your business details, logo, and domain, so there's nothing else to send yet.
    </div>
    <table style="border-collapse:collapse;width:100%;">
      ${itemRows(order)}
      <tr><td style="padding:12px 0 4px;font-weight:bold;">Paid today</td><td style="padding:12px 0 4px;text-align:right;font-weight:bold;">${esc(paid)}</td></tr>
    </table>
    <p style="font-size:14px;line-height:1.6;">${esc(billingSummary(order))}</p>
    <p style="font-size:14px;line-height:1.6;">Estimated timeline: ${esc(order.plan.timeline)} from kickoff.</p>
    <h2 style="font-size:16px;margin:28px 0 4px;">What happens next</h2>
    <ol style="line-height:1.6;padding-left:20px;font-size:14px;">
      <li>James reviews your details and emails you within ${CHECKOUT_FOLLOW_UP}.</li>
      <li>You get your ${esc(CLIENT_PORTAL.name)} portal and a short questionnaire about your brand and goals.</li>
      <li>We design your homepage first and send a recorded walkthrough for your feedback.</li>
    </ol>
    <p style="font-size:13px;color:#5A544B;margin-top:24px;">${esc(CHECKOUT_REFUND_TEXT)} Stripe emails your receipt separately. Questions? Just reply to this email.</p>
  </div>`;
}

export function teamOrderEmailHtml(order: WebsiteOrderRecord, logoUrl: string | null): string {
  const { intake } = order;
  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:8px 12px;font-weight:bold;border-bottom:1px solid #eee;vertical-align:top;width:180px;">${esc(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap;">${esc(value)}</td></tr>`
      : "";
  let logo = "<em>Logo designed as part of the bundle</em>";
  if (logoUrl) logo = `<a href="${esc(logoUrl)}">Download logo</a> (link works for 7 days; it's also on the admin Orders page)`;
  else if (intake.noLogo) logo = "<strong>No logo yet.</strong> Follow up about logo design.";
  else if (order.logo_path) logo = "Uploaded; open it from the admin Orders page.";

  return `
    <h2>New website order: ${esc(order.business_name)}</h2>
    <p style="max-width:640px;"><strong>Paid ${esc(order.amount_paid_cents !== null ? cents(order.amount_paid_cents) : formatUsd(order.due_today))}${order.promotion_code ? ` with code ${esc(order.promotion_code)}` : ""}.</strong> They were told you'll reach out within ${CHECKOUT_FOLLOW_UP}.</p>
    <table style="border-collapse:collapse;width:100%;max-width:640px;">
      ${row("Order", orderNumber(order))}
      ${row("Package", order.plan.foundationName)}
      ${row("Billing", billingSummary(order))}
      ${row("Contact", intake.contactName)}
      ${row("Email", intake.email)}
      ${row("Phone", intake.phone)}
      ${row("Business", intake.businessName)}
      ${row("Website name", intake.siteName)}
      ${row("What they do", intake.businessDescription)}
      ${row("Service areas", intake.serviceAreas)}
      ${row("Business hours", intake.businessHours)}
      ${row("Address", intake.businessAddress)}
      ${row("Current website", intake.currentWebsite)}
      ${row("Domain", `${DOMAIN_STATUS_LABELS[intake.domainStatus]}${intake.domain ? `: ${intake.domain}` : ""}`)}
      ${row("Pages", `${intake.pageCount} of ${order.plan.pageLimit}${intake.pageList ? `\n${intake.pageList}` : ""}`)}
      ${row("Brand colors", intake.brandColors)}
      ${row("Sites they like", intake.inspiration)}
      ${row("Notes", intake.notes)}
      <tr><td style="padding:8px 12px;font-weight:bold;border-bottom:1px solid #eee;">Logo</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${logo}</td></tr>
    </table>
    <h3 style="margin-top:24px;">Charged</h3>
    <table style="border-collapse:collapse;width:100%;max-width:640px;">${itemRows(order)}</table>
    ${order.plan.careAtLaunch ? `<p><strong>To do at launch:</strong> start ${esc(order.plan.careAtLaunch.name)} billing (${formatUsd(order.plan.careAtLaunch.price)}/mo). Their card is saved on the Stripe customer.</p>` : ""}
    ${leadSourceEmailHtml(order.source ?? null)}
    <p><a href="https://www.foundryframe.com/admin/orders">Open the admin Orders page</a></p>
  `;
}
