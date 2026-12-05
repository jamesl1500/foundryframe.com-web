/**
 * Stripe Webhook - Foundry Frame
 * ================================
 * Stripe calls this when a checkout finishes. Verifies the signature
 * (STRIPE_WEBHOOK_SECRET), then:
 *   - checkout.session.completed (paid) / async_payment_succeeded:
 *       puts monthly plans on their ownership schedule, marks the order
 *       paid, and emails the client and the team.
 *   - checkout.session.async_payment_failed / invoice.payment_failed:
 *       emails the team so they can follow up.
 *   - checkout.session.expired: marks a still-pending order expired.
 * Returns 500 on a failure Stripe should retry. Every step is safe to run
 * twice: the schedule step reuses an existing schedule and only the call
 * that moves the order out of 'pending' sends emails.
 *
 * Subscribe the endpoint to exactly those five events in the Stripe
 * Dashboard (Developers > Webhooks).
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type Stripe from "stripe";
import { Resend } from "resend";
import { customerOrderEmailHtml, orderNumber, teamOrderEmailHtml } from "@/lib/checkout/emails";
import { STRIPE_PRODUCTS, type StripeProductKey } from "@/lib/checkout/products";
import { getOrder, logoDownloadUrl, settlePendingOrder, updateOrder } from "@/lib/checkout/repository";
import type { WebsiteOrderRecord } from "@/lib/checkout/types";
import { getStripe, scheduleOwnershipHandoff } from "@/lib/server/stripe";
import { BUSINESS_EMAIL } from "@/lib/site-facts";
import { sendMetaPurchase } from "@/lib/server/meta-capi";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = "Foundry Frame <noreply@foundryframe.com>";
const TEAM = [BUSINESS_EMAIL, "leads@foundryframe.com"];
const LOGO_LINK_SECONDS = 7 * 24 * 60 * 60;

function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

function orderIdOf(session: Stripe.Checkout.Session): string | null {
  return session.metadata?.order_id || session.client_reference_id || null;
}

async function sendEmail(to: string | string[], subject: string, html: string, replyTo: string) {
  if (!resend) return false;
  try {
    const { error } = await resend.emails.send({ from: FROM, to, replyTo, subject, html });
    if (error) console.error(`Checkout email "${subject}" failed:`, error.message);
    return !error;
  } catch (error) {
    console.error(`Checkout email "${subject}" failed:`, error instanceof Error ? error.message : error);
    return false;
  }
}

async function notifyPaid(order: WebsiteOrderRecord, scheduleWarning: string | null) {
  const logoUrl = order.logo_path ? await logoDownloadUrl(order.logo_path, LOGO_LINK_SECONDS) : null;
  const warning = scheduleWarning
    ? `<p style="color:#b00020;"><strong>Action needed:</strong> ${scheduleWarning}</p>`
    : "";
  const [customerSent, teamSent] = await Promise.all([
    sendEmail(order.email, `You're booked in: ${order.plan.foundationName} (${orderNumber(order)})`, customerOrderEmailHtml(order), BUSINESS_EMAIL),
    sendEmail(TEAM, `New website order: ${order.business_name} (${order.plan.foundationName})`, warning + teamOrderEmailHtml(order, logoUrl), order.email),
  ]);
  if (customerSent && teamSent) await updateOrder(order.id, { email_sent: true }).catch(() => undefined);
}

async function fulfil(sessionId: string) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["discounts.promotion_code"] });
  if (session.payment_status === "unpaid") return; // Bank debits settle later via async_payment_succeeded.

  const orderId = orderIdOf(session);
  if (!orderId) {
    console.error(`Checkout session ${session.id} has no order id.`);
    return;
  }
  const order = await getOrder(orderId);
  if (!order) throw new Error(`Order ${orderId} for session ${session.id} not found.`);
  if (order.status !== "pending") return; // Already handled.

  /* Schedule first: if Stripe is briefly down, the 500 makes Stripe retry
     and the order is still pending, so the retry runs every step again. */
  const subscriptionId = idOf(session.subscription);
  let scheduleId: string | null = null;
  let scheduleWarning: string | null = null;
  if (subscriptionId && order.plan.term) {
    try {
      scheduleId = await scheduleOwnershipHandoff({
        subscriptionId,
        installmentProductId: STRIPE_PRODUCTS[order.plan.foundationId as StripeProductKey].id,
        months: order.plan.term.months,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      /* Outages and rate limits are worth a retry; anything else needs a person. */
      const stripeType = (error as { type?: string } | null)?.type;
      if (stripeType === "StripeConnectionError" || stripeType === "StripeRateLimitError" || stripeType === "StripeAPIError") {
        throw error;
      }
      console.error(`Ownership schedule failed for ${subscriptionId}:`, message);
      scheduleWarning = `the ${order.plan.term.months}-month schedule couldn't be set on subscription ${subscriptionId} (${message}). Set the installment to end after ${order.plan.term.months} payments in the Stripe Dashboard.`;
    }
  }

  const promotion = session.discounts?.find((discount) => discount.promotion_code)?.promotion_code;
  const paid = await settlePendingOrder(order.id, "paid", {
    stripe_session_id: session.id,
    stripe_customer_id: idOf(session.customer),
    stripe_subscription_id: subscriptionId,
    stripe_schedule_id: scheduleId,
    amount_paid_cents: session.amount_total,
    promotion_code: promotion && typeof promotion !== "string" ? promotion.code : idOf(promotion ?? null),
    paid_at: new Date().toISOString(),
  });
  if (!paid) return;
  await notifyPaid(paid, scheduleWarning);
  await sendMetaPurchase({
    sessionId: session.id,
    contentName: order.plan.foundationId,
    value: (session.amount_total ?? 0) / 100,
    email: order.email,
    browser: session.metadata ?? {},
  });
}

async function alertTeam(subject: string, lines: string[]) {
  await sendEmail(TEAM, subject, `<p>${lines.map((line) => line.replace(/</g, "&lt;")).join("<br>")}</p>`, BUSINESS_EMAIL);
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !signature) {
    return Response.json({ error: "Webhook not configured." }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), signature, secret);
  } catch (error) {
    console.error("Stripe webhook signature check failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: "Invalid signature." }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        await fulfil(event.data.object.id);
        break;
      case "checkout.session.async_payment_failed": {
        const session = event.data.object;
        const orderId = orderIdOf(session);
        await alertTeam("Checkout payment failed", [
          `A bank payment for order ${orderId ?? "(unknown)"} failed.`,
          `Customer: ${session.customer_details?.email ?? session.customer_email ?? "unknown"}`,
          "Reach out to arrange another payment.",
        ]);
        break;
      }
      case "checkout.session.expired": {
        const orderId = orderIdOf(event.data.object);
        if (orderId) await settlePendingOrder(orderId, "expired");
        break;
      }
      case "invoice.payment_failed": {
        const invoice = event.data.object;
        await alertTeam("Monthly website payment failed", [
          `Invoice ${invoice.number ?? invoice.id} for ${invoice.customer_email ?? "a customer"} failed (${(invoice.amount_due / 100).toFixed(2)} ${invoice.currency.toUpperCase()}).`,
          `Attempt ${invoice.attempt_count}. Stripe retries automatically; check the subscription in the Stripe Dashboard.`,
        ]);
        break;
      }
      default:
        break;
    }
  } catch (error) {
    console.error(`Stripe webhook ${event.type} failed:`, error instanceof Error ? error.message : error);
    return Response.json({ error: "Webhook handler failed." }, { status: 500 });
  }

  return Response.json({ received: true });
}
