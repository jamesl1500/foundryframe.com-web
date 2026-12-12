/**
 * Checkout API Route - Foundry Frame
 * ====================================
 * Starts an online purchase from /checkout. Receives the builder selection,
 * the chosen payment plan, the intake form, and the logo (multipart form:
 * a JSON `payload` field plus an optional `logo` file), then:
 *   1. re-prices everything from the catalog (the browser's numbers are
 *      never used) and checks the package can be bought online,
 *   2. validates the intake and logo,
 *   3. saves the order as 'pending' and stores the logo, so an abandoned
 *      checkout still leaves its details behind,
 *   4. creates a Stripe Checkout Session and returns its URL.
 * The Stripe webhook (/api/stripe/webhook) marks the order paid.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { logoError, parseIntake } from "@/lib/checkout/intake";
import { buildCheckoutPlan, checkoutEligibility, encodeSelection } from "@/lib/checkout/plan";
import { insertOrder, updateOrder, uploadLogo } from "@/lib/checkout/repository";
import { parseSelection } from "@/lib/package-builder/catalog";
import { leadSourceFromRequest } from "@/lib/server/lead-source";
import { ipBucket, isSameSiteRequest, throttleHit } from "@/lib/server/request-guard";
import { TURNSTILE_FAILED, verifyTurnstile } from "@/lib/server/turnstile";
import { createCheckoutSession, stripeConfigured } from "@/lib/server/stripe";
import { metaBrowserData } from "@/lib/server/meta-capi";
import { META_PIXEL_ID } from "@/lib/analytics";
import { BUSINESS_EMAIL } from "@/lib/site-facts";

const PER_IP_LIMIT = 10; // checkout attempts per IP per hour
const SITE_WIDE_LIMIT = 100; // checkout attempts per hour from everyone combined
const UNAVAILABLE = `Online checkout isn't available right now. Please email ${BUSINESS_EMAIL} and we'll get you started.`;

function siteOrigin(request: Request): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(request.url).origin;
}

export async function POST(request: Request) {
  if (!isSameSiteRequest(request)) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }
  if (!stripeConfigured()) {
    return Response.json({ error: UNAVAILABLE }, { status: 503 });
  }

  let form: FormData;
  let body: Record<string, unknown>;
  try {
    form = await request.formData();
    body = JSON.parse(String(form.get("payload") ?? "")) as Record<string, unknown>;
    if (!body || typeof body !== "object") throw new Error("Invalid payload");
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.fax === "string" && body.fax.trim()) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!(await verifyTurnstile(body.turnstileToken, request))) {
    return Response.json({ error: TURNSTILE_FAILED }, { status: 400 });
  }

  const selection = parseSelection(body.selection);
  if (!selection) {
    return Response.json({ error: "Please pick a package first." }, { status: 400 });
  }
  const eligibility = checkoutEligibility(selection);
  const plan = buildCheckoutPlan(selection);
  if (!eligibility.ok || !plan) {
    return Response.json({ error: eligibility.ok ? "This package can't be bought online." : eligibility.reason }, { status: 400 });
  }

  const { intake, errors } = parseIntake(body.intake, { pageLimit: plan.pageLimit });
  const logoEntry = form.get("logo");
  const logo = logoEntry instanceof File && logoEntry.size > 0 ? logoEntry : null;
  const logoRequired = !plan.includesLogo && !intake.noLogo;
  const logoProblem = logoError(logo, logoRequired);
  if (logoProblem) errors.logo = logoProblem;
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please fix the highlighted fields.", fields: errors }, { status: 400 });
  }

  const ipAllowed = await throttleHit(ipBucket("checkout", request), PER_IP_LIMIT, 3600);
  const siteAllowed = ipAllowed === true ? await throttleHit("checkout:all", SITE_WIDE_LIMIT, 3600) : ipAllowed;
  if (ipAllowed === null || siteAllowed === null) {
    return Response.json({ error: UNAVAILABLE }, { status: 503 });
  }
  if (!ipAllowed || !siteAllowed) {
    return Response.json({ error: `Too many checkout attempts. Please try again later or email ${BUSINESS_EMAIL}.` }, { status: 429 });
  }

  let orderId: string;
  try {
    const order = await insertOrder({
      contact_name: intake.contactName,
      email: intake.email,
      phone: intake.phone || null,
      business_name: intake.businessName,
      foundation_id: plan.foundationId,
      payment_plan: plan.paymentPlan,
      term_months: plan.term?.months ?? null,
      selection,
      plan,
      intake,
      due_today: plan.dueToday,
      monthly_amount: plan.monthly,
      source: leadSourceFromRequest(request),
    });
    orderId = order.id;
  } catch (error) {
    console.error("Checkout order save failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: UNAVAILABLE }, { status: 503 });
  }

  if (logo) {
    try {
      await updateOrder(orderId, { logo_path: await uploadLogo(orderId, logo) });
    } catch (error) {
      console.error("Checkout logo upload failed:", error instanceof Error ? error.message : error);
      return Response.json(
        { error: "We couldn't upload your logo. Please try a different file, or tick \"I don't have a logo yet\" and email it to us." },
        { status: 502 }
      );
    }
  }

  try {
    const origin = siteOrigin(request);
    const session = await createCheckoutSession({
      orderId,
      plan,
      intake,
      tracking: META_PIXEL_ID ? metaBrowserData(request) : {},
      successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/checkout?p=${encodeSelection(selection)}&canceled=1`,
    });
    await updateOrder(orderId, { stripe_session_id: session.id });
    if (!session.url) throw new Error("Stripe returned no checkout URL.");
    return Response.json({ url: session.url, orderId });
  } catch (error) {
    console.error("Stripe checkout session failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: UNAVAILABLE }, { status: 502 });
  }
}
