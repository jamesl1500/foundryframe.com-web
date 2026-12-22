/**
 * Stripe Products - Foundry Frame
 * =================================
 * Every Stripe product online checkout can charge for, under a fixed ID so
 * coupons (the Founding Client discount) can target them. Prices are NOT
 * stored in Stripe: checkout sends each amount from the package catalog as
 * inline price data, so the catalog stays the only place prices live.
 *
 * scripts/stripe-setup.ts creates these products (and the Founding coupon)
 * in whichever Stripe account STRIPE_SECRET_KEY points at. Run it once per
 * account, and again after adding a product here.
 *
 * No imports on purpose: the setup script loads this file directly with Node.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

export type StripeProductDef = {
  id: string;
  name: string;
  description: string;
  /** Whether the Founding Client coupon discounts this product. */
  founding: boolean;
};

export const STRIPE_PRODUCTS = {
  spark: { id: "ff_spark", name: "The Spark website", description: "Up to 5 custom pages, mobile-first, SEO foundations, contact form.", founding: true },
  blueprint: { id: "ff_blueprint", name: "The Blueprint website", description: "Up to 10 pages, custom design system, CMS, blog, GA4 conversion tracking.", founding: false },
  architect: { id: "ff_architect", name: "The Architect website", description: "Up to 20 pages, e-commerce, CRM and email integrations, technical SEO audit.", founding: false },
  ignite: { id: "ff_ignite", name: "Ignite Launch Bundle", description: "Spark website, logo design, social profile setup, domain and hosting.", founding: false },
  velocity: { id: "ff_velocity", name: "Velocity Launch Bundle", description: "Blueprint website, full brand identity kit, SEO strategy, competitor analysis.", founding: false },
  ascend: { id: "ff_ascend", name: "Ascend Launch Bundle", description: "Architect website, brand identity, ad funnel, 3 months of social management.", founding: false },
  steady: { id: "ff_care_steady", name: "Steady maintenance and hosting", description: "Hosting, updates, security, uptime monitoring, monthly backups.", founding: false },
  active: { id: "ff_care_active", name: "Active maintenance and hosting", description: "Weekly backups, 1 dev hour and 2 content updates a month.", founding: false },
  elite: { id: "ff_care_elite", name: "Elite maintenance and hosting", description: "Daily backups, 3 dev hours, 6 content updates, 4-hour SLA.", founding: false },
  print_shop: { id: "ff_print_shop", name: "Print Shop", description: "Business cards, envelopes, and brochures, designed and printed.", founding: false },
  extra_pages: { id: "ff_extra_page", name: "Additional page", description: "An extra page designed to match your site.", founding: false },
  seo_audit: { id: "ff_seo_audit", name: "SEO audit and optimization", description: "Technical and on-page audit with the fixes applied.", founding: false },
} as const satisfies Record<string, StripeProductDef>;

export type StripeProductKey = keyof typeof STRIPE_PRODUCTS;

/** The Founding Client offer as a Stripe coupon plus a code clients type at checkout.
    Stripe can't change a coupon's products, so this replaced ff_founding_20 /
    FOUNDING (which also covered bundles); the setup script turns that code off. */
export const RETIRED_FOUNDING_CODE = "FOUNDING";
export const FOUNDING_COUPON = {
  id: "ff_founding_spark_20",
  name: "Founding Client: The Spark (20% off)",
  percentOff: 20,
  promotionCode: "FOUNDINGSPARK",
  maxRedemptions: 3,
  /** End of March 31, 2027, Eastern (FOUNDING_ENDS in lib/site-facts.ts). */
  redeemBy: "2027-03-31T23:59:59-04:00",
} as const;
