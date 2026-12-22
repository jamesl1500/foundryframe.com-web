/**
 * Checkout Plan - Foundry Frame
 * ===============================
 * Decides whether a package from the builder can be bought online, and if
 * so exactly what Stripe charges: today, every month, and for how long.
 * Everything is derived from the package catalog, so the browser never
 * sets a price. Shared by the builder (to show the checkout button), the
 * checkout page, and the checkout API.
 *
 * Rules:
 *   - Fixed-price websites and launch bundles only. The Monument, Ascend, Apex,
 *     and anything with a "from" price (marketing, e-commerce setup, social
 *     media) still go through a written proposal.
 *   - "Pay in full" charges the build and one-time extras today. A chosen
 *     maintenance plan starts billing at launch, from the card saved here.
 *   - Monthly plans charge the first payment today (build installment plus
 *     Steady care, or a bigger care plan) plus any one-time extras. After the
 *     term the installment drops off and the site is theirs.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import {
  ADDONS,
  MAINTENANCE_PLANS,
  addonUnavailableReason,
  findFoundation,
  monthlyTermFor,
  priceQuote,
  type MonthlyOption,
  type MonthlyTerm,
  type PackageSelection,
  type PaymentPlanId,
} from "@/lib/package-builder/catalog";
import { STRIPE_PRODUCTS, type StripeProductKey } from "@/lib/checkout/products";

/** Payment plans that can be completed at online checkout. */
export const CHECKOUT_PLAN_IDS = ["standard", "spark_monthly", "monthly_12", "monthly_24"] as const satisfies readonly PaymentPlanId[];

export function isCheckoutPlan(plan: PaymentPlanId): boolean {
  return (CHECKOUT_PLAN_IDS as readonly string[]).includes(plan);
}

export type CheckoutEligibility = { ok: true } | { ok: false; reason: string };

/** Whether this selection can be bought online, and why not if it can't. */
export function checkoutEligibility(selection: PackageSelection): CheckoutEligibility {
  const foundation = findFoundation(selection.foundationId);
  if (!foundation || foundation.id === "none") {
    return { ok: false, reason: "Online checkout is for new websites. Send your package for a quote sheet instead." };
  }
  if (foundation.price === null || foundation.proposalOnly || !(foundation.id in STRIPE_PRODUCTS)) {
    return { ok: false, reason: `${foundation.name} is scoped and priced in a written proposal.` };
  }
  if (selection.marketingId) {
    return { ok: false, reason: "Marketing plans are priced in a written proposal. Remove it to check out now, and add it any time later." };
  }
  for (const addon of ADDONS) {
    if ((selection.addons[addon.id] ?? 0) <= 0 || addonUnavailableReason(addon.id, selection)) continue;
    if (addon.isFloor || !(addon.id in STRIPE_PRODUCTS)) {
      return { ok: false, reason: `${addon.name} is custom-priced in a written proposal. Remove it to check out now.` };
    }
  }
  const plan = priceQuote(selection).paymentPlan;
  if (plan === "after_design") {
    return { ok: false, reason: "There's nothing to pay yet. Request your free homepage design first, and pay only if you approve it." };
  }
  if (!isCheckoutPlan(plan)) {
    return { ok: false, reason: "Split payments are set up in a written proposal. Pick Pay in full or a monthly plan to check out now." };
  }
  return { ok: true };
}

export type CheckoutItem = {
  product: StripeProductKey;
  label: string;
  /** Whole dollars per unit. */
  unitAmount: number;
  quantity: number;
  recurring: boolean;
  role: "build" | "installment" | "care" | "extra";
};

export type CheckoutPlan = {
  mode: "payment" | "subscription";
  foundationId: string;
  foundationName: string;
  paymentPlan: PaymentPlanId;
  term: MonthlyTerm | null;
  items: CheckoutItem[];
  /** Whole dollars charged at checkout, before any coupon. */
  dueToday: number;
  /** Whole dollars per month during the term (0 when paid in full). */
  monthly: number;
  /** A maintenance plan picked with a paid-in-full build: billed from launch. */
  careAtLaunch: MonthlyOption | null;
  /** Pages the client can ask for: the package's pages plus extra pages bought. */
  pageLimit: number;
  /** Launch bundles design the logo, so they don't need one uploaded. */
  includesLogo: boolean;
  timeline: string;
};

/** What Stripe charges for an eligible selection, or null when it can't be bought online. */
export function buildCheckoutPlan(selection: PackageSelection): CheckoutPlan | null {
  if (!checkoutEligibility(selection).ok) return null;
  const foundation = findFoundation(selection.foundationId)!;
  const paymentPlan = priceQuote(selection).paymentPlan;
  const term = monthlyTermFor(paymentPlan, foundation.id);
  const product = foundation.id as StripeProductKey;
  const maintenance = MAINTENANCE_PLANS.find((plan) => plan.id === selection.maintenanceId) ?? null;
  const items: CheckoutItem[] = [];

  if (term) {
    items.push({
      product,
      label: `${foundation.name}: ${term.months} monthly build payments`,
      unitAmount: term.installment,
      quantity: 1,
      recurring: true,
      role: "installment",
    });
    /* Steady is bundled; a bigger care plan replaces it at its full price. */
    const care = maintenance && maintenance.id !== "steady" ? maintenance : MAINTENANCE_PLANS.find((plan) => plan.id === "steady")!;
    items.push({
      product: care.id as StripeProductKey,
      label: `${care.name} maintenance and hosting`,
      unitAmount: care.id === "steady" ? term.care : care.price,
      quantity: 1,
      recurring: true,
      role: "care",
    });
  } else {
    items.push({ product, label: foundation.name, unitAmount: foundation.price!, quantity: 1, recurring: false, role: "build" });
  }

  let extraPages = 0;
  for (const addon of ADDONS) {
    const requested = Math.floor(Number(selection.addons[addon.id] ?? 0));
    if (!Number.isFinite(requested) || requested <= 0 || addonUnavailableReason(addon.id, selection)) continue;
    const quantity = addon.perUnit ? Math.min(requested, addon.maxQuantity ?? requested) : 1;
    if (addon.id === "extra_pages") extraPages = quantity;
    items.push({
      product: addon.id as StripeProductKey,
      label: addon.name,
      unitAmount: addon.price,
      quantity,
      recurring: addon.billing === "monthly",
      role: "extra",
    });
  }

  const total = (recurring: boolean) =>
    items.filter((item) => item.recurring === recurring).reduce((sum, item) => sum + item.unitAmount * item.quantity, 0);
  const monthly = total(true);

  return {
    mode: term ? "subscription" : "payment",
    foundationId: foundation.id,
    foundationName: foundation.name,
    paymentPlan,
    term,
    items,
    dueToday: total(false) + monthly,
    monthly,
    careAtLaunch: term ? null : maintenance,
    pageLimit: (foundation.pageLimit ?? 5) + extraPages,
    includesLogo: Boolean(foundation.includesLogo),
    timeline: foundation.timeline,
  };
}

/** A builder selection packed into the ?p= query of the checkout link. */
export function encodeSelection(selection: PackageSelection): string {
  const json = JSON.stringify(selection);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Reverses encodeSelection. Returns untrusted JSON for parseSelection(), or null. */
export function decodeSelection(value: string): unknown {
  try {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}
