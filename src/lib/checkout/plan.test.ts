import { describe, expect, it } from "vitest";
import { buildCheckoutPlan, checkoutEligibility, decodeSelection, encodeSelection } from "@/lib/checkout/plan";
import { FOUNDING_COUPON, STRIPE_PRODUCTS } from "@/lib/checkout/products";
import {
  findFoundation,
  formatUsd,
  monthlyTermFor,
  parseSelection,
  paymentPlansFor,
  priceQuote,
  type PackageSelection,
} from "@/lib/package-builder/catalog";
import { FOUNDING_BUDGETS } from "@/lib/founding/options";
import {
  ARCHITECT_PRICE,
  BLUEPRINT_PRICE,
  FOUNDING_DISCOUNT_PERCENT,
  FOUNDING_ENDS,
  FOUNDING_SPARK_MONTHLY,
  FOUNDING_SPARK_PRICE,
  FOUNDING_SPOTS_OPEN,
  SPARK_MONTHLY,
  STEADY_CARE_MONTHLY,
} from "@/lib/site-facts";

const base: PackageSelection = { foundationId: "blueprint", maintenanceId: null, marketingId: null, addons: {}, paymentPlan: "standard" };
const pick = (patch: Partial<PackageSelection>): PackageSelection => ({ ...base, ...patch });

describe("checkout eligibility", () => {
  it("allows fixed-price websites and bundles", () => {
    for (const foundationId of ["spark", "blueprint", "architect", "ignite", "velocity"]) {
      expect(checkoutEligibility(pick({ foundationId })).ok, foundationId).toBe(true);
    }
  });

  it("sends custom and proposal-only packages to a proposal", () => {
    for (const foundationId of ["monument", "ascend", "apex", "none"]) {
      expect(checkoutEligibility(pick({ foundationId })).ok, foundationId).toBe(false);
    }
    expect(checkoutEligibility(pick({ marketingId: "presence" })).ok).toBe(false);
    expect(checkoutEligibility(pick({ addons: { ecommerce: 1 } })).ok).toBe(false);
    expect(checkoutEligibility(pick({ addons: { social_media: 1 } })).ok).toBe(false);
    expect(checkoutEligibility(pick({ foundationId: "spark", paymentPlan: "split" })).ok).toBe(false);
    expect(checkoutEligibility(pick({ foundationId: "spark", paymentPlan: "after_design" }))).toMatchObject({
      ok: false,
      reason: expect.stringMatching(/free homepage/),
    });
  });

  it("ignores add-ons that the package already includes", () => {
    // E-commerce is part of The Architect, so the selection is dropped rather than blocking checkout.
    expect(checkoutEligibility(pick({ foundationId: "architect", addons: { ecommerce: 1 } })).ok).toBe(true);
  });

  it("has a Stripe product for every website and bundle it sells", () => {
    for (const foundationId of ["spark", "blueprint", "architect", "ignite", "velocity", "ascend"]) {
      expect(foundationId in STRIPE_PRODUCTS).toBe(true);
    }
  });
});

describe("monthly plans", () => {
  it("keeps site-facts prices in step with the catalog", () => {
    expect(findFoundation("blueprint")?.price).toBe(BLUEPRINT_PRICE);
    expect(findFoundation("architect")?.price).toBe(ARCHITECT_PRICE);
  });

  it("spreads the build evenly, rounded up, with Steady care on top", () => {
    expect(monthlyTermFor("monthly_24", "blueprint")).toMatchObject({ months: 24, installment: 105, care: 99, rate: 204 });
    expect(monthlyTermFor("monthly_12", "blueprint")).toMatchObject({ months: 12, installment: 209, rate: 308 });
    expect(monthlyTermFor("monthly_24", "architect")).toMatchObject({ installment: 146, rate: 245 });
    expect(monthlyTermFor("monthly_12", "architect")).toMatchObject({ installment: 292, rate: 391 });
    for (const [plan, months] of [["monthly_12", 12], ["monthly_24", 24]] as const) {
      const term = monthlyTermFor(plan, "blueprint")!;
      expect(term.installment * months).toBeGreaterThanOrEqual(BLUEPRINT_PRICE);
      expect(term.installment * months - BLUEPRINT_PRICE).toBeLessThan(months);
    }
  });

  it("keeps Spark Monthly at its published numbers", () => {
    expect(monthlyTermFor("spark_monthly", "spark")).toMatchObject({ months: 24, rate: SPARK_MONTHLY.monthly, care: SPARK_MONTHLY.after, installment: 50 });
  });

  it("only offers monthly terms where they apply", () => {
    expect(paymentPlansFor("blueprint").map((plan) => plan.id)).toEqual(["standard", "monthly_12", "monthly_24"]);
    expect(paymentPlansFor("spark").map((plan) => plan.id)).toEqual(["standard", "split", "after_design", "spark_monthly"]);
    expect(paymentPlansFor("ignite").map((plan) => plan.id)).toEqual(["standard"]);
    expect(monthlyTermFor("monthly_24", "spark")).toBeNull();
    expect(priceQuote(pick({ foundationId: "ignite", paymentPlan: "monthly_24" })).paymentPlan).toBe("standard");
  });

  it("prices a monthly quote like the checkout charges it", () => {
    const quote = priceQuote(pick({ paymentPlan: "monthly_24", maintenanceId: "active" }));
    const plan = buildCheckoutPlan(pick({ paymentPlan: "monthly_24", maintenanceId: "active" }))!;
    expect(quote.monthlyTotal).toBe(plan.monthly);
    expect(quote.committedTotal).toBe(204 * 24);
  });
});

describe("founding coupon", () => {
  it("discounts The Spark only, on the terms the site states", () => {
    const discounted = Object.entries(STRIPE_PRODUCTS).filter(([, product]) => product.founding).map(([key]) => key);
    expect(discounted).toEqual(["spark"]);
    expect(FOUNDING_COUPON.percentOff).toBe(FOUNDING_DISCOUNT_PERCENT);
    expect(FOUNDING_SPOTS_OPEN).toBeLessThanOrEqual(FOUNDING_COUPON.maxRedemptions);
    const ends = new Date(FOUNDING_COUPON.redeemBy).toLocaleDateString("en-US", { timeZone: "America/New_York", dateStyle: "long" });
    expect(ends).toBe(FOUNDING_ENDS);
    expect(FOUNDING_BUDGETS[0]).toContain(formatUsd(FOUNDING_SPARK_PRICE));
    expect(FOUNDING_BUDGETS[1]).toContain(`${formatUsd(FOUNDING_SPARK_MONTHLY)}/mo`);
  });
});

describe("buildCheckoutPlan", () => {
  it("charges the build and extras today when paid in full, with care from launch", () => {
    const plan = buildCheckoutPlan(pick({ maintenanceId: "steady", addons: { print_shop: 1, extra_pages: 2 } }))!;
    expect(plan.mode).toBe("payment");
    expect(plan.items.every((item) => !item.recurring)).toBe(true);
    expect(plan.dueToday).toBe(2500 + 150 + 1000);
    expect(plan.monthly).toBe(0);
    expect(plan.careAtLaunch?.id).toBe("steady");
    expect(plan.pageLimit).toBe(12);
  });

  it("charges the first monthly payment plus one-time extras on a monthly plan", () => {
    const plan = buildCheckoutPlan(pick({ paymentPlan: "monthly_24", addons: { print_shop: 1 } }))!;
    expect(plan.mode).toBe("subscription");
    expect(plan.items.map((item) => [item.product, item.role, item.unitAmount, item.recurring])).toEqual([
      ["blueprint", "installment", 105, true],
      ["steady", "care", STEADY_CARE_MONTHLY, true],
      ["print_shop", "extra", 150, false],
    ]);
    expect(plan.monthly).toBe(204);
    expect(plan.dueToday).toBe(204 + 150);
    expect(plan.careAtLaunch).toBeNull();
  });

  it("swaps Steady for a bigger care plan at its full price", () => {
    const plan = buildCheckoutPlan(pick({ foundationId: "spark", paymentPlan: "spark_monthly", maintenanceId: "elite" }))!;
    expect(plan.items.find((item) => item.role === "care")).toMatchObject({ product: "elite", unitAmount: 499 });
    expect(plan.monthly).toBe(50 + 499);
  });

  it("doesn't charge for Print Shop on a bundle that includes it", () => {
    const plan = buildCheckoutPlan(pick({ foundationId: "ignite", addons: { print_shop: 1 } }))!;
    expect(plan.items.map((item) => item.product)).toEqual(["ignite"]);
    expect(plan.includesLogo).toBe(true);
  });

  it("returns null when the package can't be bought online", () => {
    expect(buildCheckoutPlan(pick({ foundationId: "monument" }))).toBeNull();
  });
});

describe("selection links", () => {
  it("round-trips a selection through the checkout URL", () => {
    const selection = pick({ paymentPlan: "monthly_12", maintenanceId: "active", addons: { print_shop: 1, extra_pages: 3 } });
    const encoded = encodeSelection(selection);
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(parseSelection(decodeSelection(encoded))).toEqual(selection);
  });

  it("returns null for garbage", () => {
    expect(decodeSelection("%%%")).toBeNull();
    expect(parseSelection(decodeSelection("bm90IGpzb24"))).toBeNull();
  });
});
