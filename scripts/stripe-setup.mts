/**
 * Stripe setup - Foundry Frame
 * ==============================
 * Creates (or updates) the products online checkout charges for, plus the
 * Founding Client coupon and its FOUNDING promotion code, in the Stripe
 * account STRIPE_SECRET_KEY points at. Safe to run again: it only creates
 * what's missing and refreshes product names and descriptions.
 *
 *   STRIPE_SECRET_KEY=sk_test_... node scripts/stripe-setup.mts
 *
 * Run it against test mode first, then once with the live key. The coupon
 * only discounts products marked `founding` in src/lib/checkout/products.ts
 * (The Spark only), never bundles, care plans or extras. Existing discounts on
 * past orders are left alone; only the old FOUNDING code is turned off.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Stripe from "stripe";
import { FOUNDING_COUPON, RETIRED_FOUNDING_CODE, STRIPE_PRODUCTS } from "../src/lib/checkout/products.ts";

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("Set STRIPE_SECRET_KEY first, e.g. STRIPE_SECRET_KEY=sk_test_... node scripts/stripe-setup.mts");
  process.exit(1);
}

const stripe = new Stripe(key);
const mode = /^(sk|rk)_live_/.test(key) ? "LIVE" : "test";
console.log(`Setting up Stripe products in ${mode} mode.\n`);

function isMissing(error: unknown) {
  return (error as { code?: string } | null)?.code === "resource_missing";
}

for (const product of Object.values(STRIPE_PRODUCTS)) {
  try {
    await stripe.products.update(product.id, { name: product.name, description: product.description, active: true });
    console.log(`  updated  ${product.id}  ${product.name}`);
  } catch (error) {
    if (!isMissing(error)) throw error;
    await stripe.products.create({ id: product.id, name: product.name, description: product.description });
    console.log(`  created  ${product.id}  ${product.name}`);
  }
}

const foundingProducts = Object.values(STRIPE_PRODUCTS)
  .filter((product) => product.founding)
  .map((product) => product.id);

try {
  await stripe.coupons.retrieve(FOUNDING_COUPON.id);
  console.log(`\n  exists   coupon ${FOUNDING_COUPON.id} (applies-to products can't change; delete it in Stripe to rebuild)`);
} catch (error) {
  if (!isMissing(error)) throw error;
  await stripe.coupons.create({
    id: FOUNDING_COUPON.id,
    name: FOUNDING_COUPON.name,
    percent_off: FOUNDING_COUPON.percentOff,
    duration: "forever",
    applies_to: { products: foundingProducts },
    max_redemptions: FOUNDING_COUPON.maxRedemptions,
    redeem_by: Math.floor(Date.parse(FOUNDING_COUPON.redeemBy) / 1000),
  });
  console.log(`\n  created  coupon ${FOUNDING_COUPON.id} for ${foundingProducts.join(", ")}`);
}

const codes = await stripe.promotionCodes.list({ code: FOUNDING_COUPON.promotionCode, limit: 1 });
if (codes.data.length) {
  console.log(`  exists   promotion code ${FOUNDING_COUPON.promotionCode}`);
} else {
  await stripe.promotionCodes.create({
    promotion: { type: "coupon", coupon: FOUNDING_COUPON.id },
    code: FOUNDING_COUPON.promotionCode,
  });
  console.log(`  created  promotion code ${FOUNDING_COUPON.promotionCode}`);
}

const retired = await stripe.promotionCodes.list({ code: RETIRED_FOUNDING_CODE, active: true, limit: 10 });
for (const code of retired.data) {
  await stripe.promotionCodes.update(code.id, { active: false });
  console.log(`  retired  promotion code ${RETIRED_FOUNDING_CODE}`);
}

console.log("\nDone. Next: add a webhook endpoint for /api/stripe/webhook (see README).");
