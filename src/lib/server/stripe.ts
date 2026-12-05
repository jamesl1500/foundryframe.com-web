/**
 * Stripe - Foundry Frame
 * ========================
 * Server-side Stripe helpers for online checkout:
 *   - createCheckoutSession(): a hosted Stripe Checkout page for an order,
 *     priced from the catalog (inline price data on fixed product IDs, so
 *     the Founding coupon can target products without prices in Stripe).
 *   - scheduleOwnershipHandoff(): for monthly plans, puts the subscription
 *     on a schedule that drops the build installment after the last
 *     payment, leaving only the care plan. That's the moment the site is
 *     theirs, with no manual step.
 *
 * Env: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Stripe from "stripe";
import { STRIPE_PRODUCTS } from "@/lib/checkout/products";
import type { CheckoutIntake } from "@/lib/checkout/intake";
import type { CheckoutPlan } from "@/lib/checkout/plan";

let cachedStripe: Stripe | null = null;

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  if (cachedStripe) return cachedStripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  cachedStripe = new Stripe(key, { appInfo: { name: "foundryframe.com" } });
  return cachedStripe;
}

/** Checkout Session line items for a plan: whole dollars become cents. */
export function checkoutLineItems(plan: CheckoutPlan): Stripe.Checkout.SessionCreateParams.LineItem[] {
  return plan.items.map((item) => ({
    quantity: item.quantity,
    price_data: {
      currency: "usd",
      product: STRIPE_PRODUCTS[item.product].id,
      unit_amount: Math.round(item.unitAmount * 100),
      ...(item.recurring ? { recurring: { interval: "month" as const } } : {}),
    },
  }));
}

export async function createCheckoutSession(args: {
  orderId: string;
  plan: CheckoutPlan;
  intake: CheckoutIntake;
  successUrl: string;
  cancelUrl: string;
  /** Ad-matching details kept on the session for the webhook. */
  tracking?: Record<string, string>;
}): Promise<Stripe.Checkout.Session> {
  const { orderId, plan, intake } = args;
  const metadata = {
    order_id: orderId,
    foundation_id: plan.foundationId,
    payment_plan: plan.paymentPlan,
    business_name: intake.businessName.slice(0, 450),
  };
  const description = `${plan.foundationName} for ${intake.businessName}`.slice(0, 500);

  const params: Stripe.Checkout.SessionCreateParams = {
    mode: plan.mode,
    line_items: checkoutLineItems(plan),
    customer_email: intake.email,
    client_reference_id: orderId,
    metadata: { ...metadata, ...args.tracking },
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    success_url: args.successUrl,
    cancel_url: args.cancelUrl,
  };

  if (plan.mode === "payment") {
    params.customer_creation = "always";
    params.invoice_creation = { enabled: true, invoice_data: { description, metadata } };
    params.payment_intent_data = {
      description,
      metadata,
      /* Save the card when a maintenance plan should start billing at launch. */
      ...(plan.careAtLaunch ? { setup_future_usage: "off_session" as const } : {}),
    };
  } else {
    params.subscription_data = {
      description,
      metadata: { ...metadata, term_months: String(plan.term?.months ?? "") },
    };
  }

  /* One session per order, even if the request is retried. */
  return getStripe().checkout.sessions.create(params, { idempotencyKey: `checkout-session-${orderId}` });
}

function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

/**
 * Ends the build installment after `months` billing periods. The schedule
 * has two phases: everything as bought for the term, then the same
 * subscription without the installment, after which the schedule releases
 * the subscription so care continues month to month. Safe to call twice.
 */
export async function scheduleOwnershipHandoff(args: {
  subscriptionId: string;
  installmentProductId: string;
  months: number;
}): Promise<string> {
  const stripe = getStripe();
  const subscription = await stripe.subscriptions.retrieve(args.subscriptionId);

  const existingId = idOf(subscription.schedule);
  const schedule = existingId
    ? await stripe.subscriptionSchedules.retrieve(existingId)
    : await stripe.subscriptionSchedules.create({ from_subscription: subscription.id });
  if (schedule.phases.length >= 2) return schedule.id;

  const current = schedule.phases[0];
  const items = subscription.items.data.map((item) => ({
    price: item.price.id,
    quantity: item.quantity ?? 1,
    isInstallment: idOf(item.price.product) === args.installmentProductId,
  }));
  const termItems = items.map(({ price, quantity }) => ({ price, quantity }));
  const afterItems = items.filter((item) => !item.isInstallment).map(({ price, quantity }) => ({ price, quantity }));
  if (afterItems.length === termItems.length) {
    throw new Error(`Subscription ${subscription.id} has no installment item for ${args.installmentProductId}.`);
  }

  /* Keep any discount (the Founding coupon) for the term; the update unsets anything not passed. */
  const discounts = (current.discounts ?? [])
    .map((discount) => {
      const discountId = idOf(discount.discount);
      if (discountId) return { discount: discountId };
      const couponId = idOf(discount.coupon);
      return couponId ? { coupon: couponId } : null;
    })
    .filter((discount): discount is { discount: string } | { coupon: string } => discount !== null);

  const updated = await stripe.subscriptionSchedules.update(schedule.id, {
    end_behavior: "release",
    proration_behavior: "none",
    phases: [
      {
        items: termItems,
        start_date: current.start_date,
        duration: { interval: "month", interval_count: args.months },
        ...(discounts.length ? { discounts } : {}),
        metadata: { phase: "build_term" },
      },
      {
        items: afterItems,
        duration: { interval: "month", interval_count: 1 },
        discounts: "",
        metadata: { phase: "care_only" },
      },
    ],
  });
  return updated.id;
}
