/**
 * Package Builder Catalog - Foundry Frame
 * =========================================
 * The single source of truth for what a visitor can pick in the package
 * builder and what it costs. Prices mirror the public package pages
 * (/packages/website, /launch, /maintenance, /marketing) — update both
 * together. The quote API re-prices every submission with priceQuote(),
 * so the browser's total is never trusted. The Print Shop price comes from
 * lib/packages/print-shop.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { PRINT_SHOP } from "@/lib/packages/print-shop";
import { SHOPIFY, SHOPIFY_MIGRATION, SHOPIFY_TIERS } from "@/lib/packages/shopify";
import {
  SPARK_INSTALLMENTS,
  SPARK_MONTHLY,
  STEADY_CARE_MONTHLY,
  websiteInstallment,
  websiteMonthlyRate,
} from "@/lib/site-facts";

/* --- How the visitor wants to pay ---
   "standard" works with anything: paid in full at online checkout for
   fixed-price packages, or 50/50 in a written proposal otherwise. Split,
   after-design, and Spark Monthly are The Spark's; the 12- and 24-month
   plans belong to The Blueprint and The Architect (see site-facts). An
   unavailable choice falls back to "standard". */
export const PAYMENT_PLAN_IDS = ["standard", "split", "after_design", "spark_monthly", "monthly_12", "monthly_24"] as const;
export type PaymentPlanId = (typeof PAYMENT_PLAN_IDS)[number];

export type PaymentPlanOption = {
  id: PaymentPlanId;
  name: string;
  price: string;
  summary: string;
};

export const PAYMENT_PLANS: PaymentPlanOption[] = [
  {
    id: "standard",
    name: "Pay as usual",
    price: "$0 extra",
    summary: "50% to start and 50% at launch.",
  },
  {
    id: "split",
    name: `${SPARK_INSTALLMENTS} payments`,
    price: "$0 extra",
    summary: `Split the one-time total into ${SPARK_INSTALLMENTS} equal payments.`,
  },
  {
    id: "after_design",
    name: "See your homepage first",
    price: "$0 today",
    summary: "Nothing up front. Pay 50% once you approve your homepage design and 50% at launch.",
  },
  {
    id: "spark_monthly",
    name: SPARK_MONTHLY.name,
    price: `$0 down, $${SPARK_MONTHLY.monthly}/mo`,
    summary: `${SPARK_MONTHLY.months} monthly payments with hosting and Steady care included, then $${SPARK_MONTHLY.after}/mo.`,
  },
  {
    id: "monthly_12",
    name: "12 monthly payments",
    price: "Monthly",
    summary: "Pay the build off over a year with hosting and Steady care included.",
  },
  {
    id: "monthly_24",
    name: "24 monthly payments",
    price: "Monthly",
    summary: "Pay the build off over two years with hosting and Steady care included.",
  },
];

const MONTHLY_PLAN_TERMS: Partial<Record<PaymentPlanId, number>> = { monthly_12: 12, monthly_24: 24 };

/** Whether a payment plan can be used with a starting point. */
export function paymentPlanAvailable(planId: PaymentPlanId, foundationId: string) {
  if (planId === "standard") return true;
  const months = MONTHLY_PLAN_TERMS[planId];
  if (months) return Boolean(findFoundation(foundationId)?.monthlyTerms?.includes(months));
  return foundationId === "spark";
}

/** A monthly plan's numbers: the build installment, Steady care, and how long it runs. */
export type MonthlyTerm = {
  name: string;
  months: number;
  /** Build part of each payment. */
  installment: number;
  /** Steady care and hosting, bundled into each payment. */
  care: number;
  /** installment + care. */
  rate: number;
  /** Monthly care rate once the site is paid off. */
  after: number;
};

/** The monthly terms behind a payment plan, or null for one-time plans. */
export function monthlyTermFor(planId: PaymentPlanId, foundationId: string): MonthlyTerm | null {
  if (!paymentPlanAvailable(planId, foundationId)) return null;
  if (planId === "spark_monthly") {
    return {
      name: SPARK_MONTHLY.name,
      months: SPARK_MONTHLY.months,
      installment: SPARK_MONTHLY.monthly - SPARK_MONTHLY.after,
      care: SPARK_MONTHLY.after,
      rate: SPARK_MONTHLY.monthly,
      after: SPARK_MONTHLY.after,
    };
  }
  const months = MONTHLY_PLAN_TERMS[planId];
  const price = findFoundation(foundationId)?.price;
  if (!months || !price) return null;
  return {
    name: `${months} monthly payments`,
    months,
    installment: websiteInstallment(price, months),
    care: STEADY_CARE_MONTHLY,
    rate: websiteMonthlyRate(price, months),
    after: STEADY_CARE_MONTHLY,
  };
}

/** The payment choices shown for a starting point, priced for it. */
export function paymentPlansFor(foundationId: string): PaymentPlanOption[] {
  const foundation = findFoundation(foundationId);
  if (!foundation || foundation.id === "none") return [];
  const fixedPrice = foundation.price !== null && !foundation.proposalOnly;
  return PAYMENT_PLANS.filter((plan) => paymentPlanAvailable(plan.id, foundation.id)).map((plan) => {
    if (plan.id === "standard" && fixedPrice) {
      return { ...plan, name: "Pay in full", summary: "Pay once at checkout. Nothing more is owed for the build; hosting and care are separate." };
    }
    const term = MONTHLY_PLAN_TERMS[plan.id] ? monthlyTermFor(plan.id, foundation.id) : null;
    if (term) {
      return {
        ...plan,
        price: `$${term.rate}/mo`,
        summary: `${term.months} payments with hosting and Steady care included, then $${term.after}/mo. The site is yours after the last payment.`,
      };
    }
    return plan;
  });
}

export type FoundationGroup = "website" | "wordpress" | "shopify" | "bundle" | "none";

export type FoundationOption = {
  id: string;
  group: FoundationGroup;
  name: string;
  /** One-time starting price in USD; null means scoped in a written proposal. */
  price: number | null;
  summary: string;
  timeline: string;
  /** Months of maintenance a launch bundle already includes. */
  includedMaintenanceMonths?: number;
  includesEcommerce?: boolean;
  /** Launch bundles include a print kit (Print Shop or bigger) at no extra cost. */
  includesPrintShop?: boolean;
  /** Launch bundles include logo design, so checkout doesn't need a logo. */
  includesLogo?: boolean;
  /** Pages included in the price; extra pages are an add-on. */
  pageLimit?: number;
  /** Monthly terms (in months) the build can be paid over. */
  monthlyTerms?: readonly number[];
  /** Fixed price, but scoped and bought through a written proposal, not online checkout. */
  proposalOnly?: boolean;
  /** A Maintenance Plan is required: priced as Steady unless a bigger plan is picked. */
  requiresCare?: boolean;
  /** A repair job, not a build. A care plan is recommended afterward. */
  recommendsCare?: boolean;
  href?: string;
};

export type MonthlyOption = {
  id: string;
  name: string;
  price: number;
  summary: string;
};

export type AddonOption = {
  id: string;
  name: string;
  price: number;
  billing: "one_time" | "monthly";
  /** Per-unit add-ons (extra pages) take a quantity; the rest are on/off. */
  perUnit?: boolean;
  maxQuantity?: number;
  /** True when the listed price is a floor ("$1,000+", "From $250/mo"). */
  isFloor?: boolean;
  /** Short label shown on the card, e.g. "New". */
  badge?: string;
  summary: string;
};

export const FOUNDATIONS: FoundationOption[] = [
  {
    id: "spark",
    group: "website",
    name: "The Spark",
    price: 1500,
    summary: "Up to 5 custom pages, mobile-first, SEO foundations, contact form.",
    timeline: "4 to 6 weeks",
    pageLimit: 5,
    href: "/packages/website",
  },
  {
    id: "blueprint",
    group: "website",
    name: "The Blueprint",
    price: 2500,
    summary: "Up to 10 pages, custom design system, CMS, blog, GA4 conversion tracking.",
    timeline: "6 to 8 weeks",
    pageLimit: 10,
    monthlyTerms: [12, 24],
    href: "/packages/website",
  },
  {
    id: "architect",
    group: "website",
    name: "The Architect",
    price: 3500,
    summary: "Up to 20 pages, e-commerce, CRM and email integrations, technical SEO audit.",
    timeline: "8 to 12 weeks",
    includesEcommerce: true,
    pageLimit: 20,
    monthlyTerms: [12, 24],
    href: "/packages/website",
  },
  {
    id: "monument",
    group: "website",
    name: "The Monument",
    price: null,
    summary: "Enterprise build with no page limits, custom integrations, WCAG 2.1 AA.",
    timeline: "Set in your proposal",
    includesEcommerce: true,
    href: "/packages/website",
  },
  {
    id: "wordpress-essentials",
    group: "wordpress",
    name: "WordPress Essentials",
    price: 1000,
    summary: "Up to 5 custom pages on a lightweight WordPress theme you can edit yourself.",
    timeline: "3 to 4 weeks",
    pageLimit: 5,
    proposalOnly: true,
    requiresCare: true,
    href: "/packages/website/wordpress-essentials",
  },
  {
    id: "wordpress-business",
    group: "wordpress",
    name: "WordPress Business",
    price: 2000,
    summary: "Up to 10 pages, a blog, quote and booking forms, advanced SEO, speed work.",
    timeline: "4 to 6 weeks",
    pageLimit: 10,
    proposalOnly: true,
    requiresCare: true,
    href: "/packages/website/wordpress-business",
  },
  {
    id: "wordpress-commerce",
    group: "wordpress",
    name: "WordPress Commerce",
    price: 3500,
    summary: "A WooCommerce store with up to 25 products, secure checkout, shipping and tax setup.",
    timeline: "6 to 8 weeks",
    includesEcommerce: true,
    pageLimit: 10,
    proposalOnly: true,
    requiresCare: true,
    href: "/packages/website/wordpress-commerce",
  },
  {
    id: "wordpress-rescue",
    group: "wordpress",
    name: "WordPress repair and update",
    price: 500,
    summary: "Fix, speed up, secure, or update a WordPress site you already have. Migrations are quoted separately.",
    timeline: "1 to 2 weeks",
    proposalOnly: true,
    recommendsCare: true,
    href: "/services/wordpress-rescue",
  },
  {
    id: SHOPIFY_TIERS[0].id,
    group: "shopify",
    name: SHOPIFY_TIERS[0].name,
    price: SHOPIFY_TIERS[0].price,
    summary: "A Shopify store styled to your brand, up to 25 products, payments, shipping, and taxes set up.",
    timeline: "3 to 4 weeks",
    includesEcommerce: true,
    proposalOnly: true,
    href: SHOPIFY.href,
  },
  {
    id: SHOPIFY_TIERS[1].id,
    group: "shopify",
    name: SHOPIFY_TIERS[1].name,
    price: SHOPIFY_TIERS[1].price,
    summary: "Custom-designed sections, up to 100 products, and welcome and abandoned-cart email flows.",
    timeline: "5 to 7 weeks",
    includesEcommerce: true,
    proposalOnly: true,
    href: SHOPIFY.href,
  },
  {
    id: SHOPIFY_TIERS[2].id,
    group: "shopify",
    name: SHOPIFY_TIERS[2].name,
    price: SHOPIFY_TIERS[2].price,
    summary: "A Shopify theme designed and coded from scratch, with custom integrations.",
    timeline: "8 to 12 weeks",
    includesEcommerce: true,
    proposalOnly: true,
    href: SHOPIFY.href,
  },
  {
    id: "ignite",
    group: "bundle",
    name: "Ignite Launch Bundle",
    price: 2500,
    summary: "Brand from scratch (logo suite, colors, icons, cover photos), Spark site or Shopify store, Print Starter kit.",
    timeline: "6 to 8 weeks",
    includedMaintenanceMonths: 1,
    includesPrintShop: true,
    includesLogo: true,
    pageLimit: 5,
    href: "/packages/launch/ignite",
  },
  {
    id: "velocity",
    group: "bundle",
    name: "Velocity Launch Bundle",
    price: 5500,
    summary: "Full brand identity and voice, Blueprint site or Shopify store, Print Pro kit, SEO strategy.",
    timeline: "8 to 12 weeks",
    includedMaintenanceMonths: 3,
    includesPrintShop: true,
    includesLogo: true,
    pageLimit: 10,
    href: "/packages/launch/velocity",
  },
  {
    id: "ascend",
    group: "bundle",
    name: "Ascend Launch Bundle",
    price: 8500,
    proposalOnly: true,
    summary: "Complete brand system with packaging, Architect site or Shopify store, Print Complete kit, ads and social.",
    timeline: "10 to 14 weeks",
    includedMaintenanceMonths: 6,
    includesEcommerce: true,
    includesPrintShop: true,
    includesLogo: true,
    pageLimit: 20,
    href: "/packages/launch/ascend",
  },
  {
    id: "apex",
    group: "bundle",
    name: "Apex Launch Bundle",
    price: null,
    summary: "Brand strategy and full system, Monument site or custom Shopify theme, Print Complete, SEO and ads.",
    timeline: "12 to 16 weeks",
    includedMaintenanceMonths: 12,
    includesEcommerce: true,
    includesPrintShop: true,
    href: "/packages/launch/apex",
  },
  {
    id: "none",
    group: "none",
    name: "No new website",
    price: 0,
    summary: "I already have a site and only want care, marketing, or add-ons.",
    timeline: "Starts within a week of kickoff",
  },
];

export const MAINTENANCE_PLANS: MonthlyOption[] = [
  { id: "steady", name: "Steady", price: 99, summary: "WordPress or Next.js updates, security, uptime monitoring, monthly backups." },
  { id: "active", name: "Active", price: 249, summary: "Weekly backups, 1 dev hour and 2 content updates a month." },
  { id: "elite", name: "Elite", price: 499, summary: "Daily backups, 3 dev hours, 6 content updates, 4-hour SLA." },
];

export const MARKETING_PLANS: MonthlyOption[] = [
  { id: "presence", name: "Presence", price: 125, summary: "Local SEO, Google Business Profile, 2 social platforms." },
  { id: "momentum", name: "Momentum", price: 275, summary: "Ongoing SEO, 2 blog posts, email campaign, 3 social platforms." },
  { id: "dominate", name: "Dominate", price: 500, summary: "Full-funnel SEO, Google and Meta ads, weekly email, 4 platforms." },
];

export const ADDONS: AddonOption[] = [
  {
    id: "print_shop",
    name: "Print Shop",
    price: PRINT_SHOP.price,
    billing: "one_time",
    badge: PRINT_SHOP.badge,
    summary:
      "100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, designed and printed. A print kit is included free with every launch bundle. Bigger kits and larger runs are quoted.",
  },
  {
    id: "shopify_migration",
    name: "Store migration to Shopify",
    price: SHOPIFY_MIGRATION.price,
    billing: "one_time",
    isFloor: true,
    summary: "Move up to 250 products, customers, and orders from WooCommerce, Squarespace, Wix, Etsy, or BigCommerce.",
  },
  {
    id: "extra_pages",
    name: "Additional pages",
    price: 500,
    billing: "one_time",
    perUnit: true,
    maxQuantity: 30,
    summary: "More pages designed to match your site.",
  },
  {
    id: "seo_audit",
    name: "SEO audit and optimization",
    price: 800,
    billing: "one_time",
    summary: "Technical and on-page audit with the fixes applied.",
  },
  {
    id: "ecommerce",
    name: "E-commerce setup",
    price: 1000,
    billing: "one_time",
    isFloor: true,
    summary: "Custom storefront, checkout, payments, and inventory.",
  },
  {
    id: "social_media",
    name: "Social media management",
    price: 250,
    billing: "monthly",
    isFloor: true,
    summary: "Platform-native posts scheduled on your existing accounts.",
  },
];

/* Inside business hours: Mon-Fri 9am to 5pm, Sat 10am to 4pm ET (see site-facts). */
export const MEETING_WINDOWS = [
  "Weekday morning (9am to 12pm)",
  "Weekday afternoon (12pm to 5pm)",
  "Saturday (10am to 4pm)",
] as const;

export type PackageSelection = {
  foundationId: string;
  maintenanceId: string | null;
  marketingId: string | null;
  addons: Record<string, number>;
  /** Missing on quotes saved before payment plans existed; treated as "standard". */
  paymentPlan?: PaymentPlanId;
};

export type QuoteLine = {
  label: string;
  detail: string;
  amount: number | null;
  billing: "one_time" | "monthly";
  isFloor: boolean;
};

export type PricedQuote = {
  lines: QuoteLine[];
  oneTimeTotal: number;
  monthlyTotal: number;
  /** True when some item is scoped on the call, so the total is a partial. */
  hasCustomItems: boolean;
  /** True when some item is a floor price, so the real number may be higher. */
  hasFloorPrices: boolean;
  timeline: string;
  includedMaintenanceMonths: number;
  notes: string[];
  /** The payment plan actually applied (unavailable choices fall back to "standard"). */
  paymentPlan: PaymentPlanId;
  /** One-time total plus fixed-term payments (Spark Monthly's 24 months), for conversion values. */
  committedTotal: number;
};

export function findFoundation(id: string) {
  return FOUNDATIONS.find((option) => option.id === id) ?? null;
}

/** Why an add-on can't be picked with the current selection, or null if it can. */
export function addonUnavailableReason(
  addonId: string,
  selection: Pick<PackageSelection, "foundationId" | "marketingId"> & Partial<Pick<PackageSelection, "maintenanceId">>
) {
  const foundation = findFoundation(selection.foundationId);
  if (
    addonId === "print_shop" &&
    foundation?.id === "none" &&
    !selection.maintenanceId &&
    !selection.marketingId
  ) {
    return "Add it to any package";
  }
  if (addonId === "print_shop" && foundation?.includesPrintShop) {
    return `Included with ${foundation.name}`;
  }
  if (addonId === "ecommerce" && foundation?.includesEcommerce) {
    return `Included with ${foundation.name}`;
  }
  if (addonId === "ecommerce" && foundation?.group === "wordpress") {
    return foundation.recommendsCare ? "Not part of a repair" : "Choose WordPress Commerce for a store";
  }
  if (addonId === "shopify_migration" && foundation?.group !== "shopify" && foundation?.group !== "bundle") {
    return "Needs a Shopify store";
  }
  if (addonId === "extra_pages" && (foundation?.id === "none" || foundation?.recommendsCare)) {
    return foundation.id === "none" ? "Needs a website package" : "Not part of a repair";
  }
  if (addonId === "social_media" && selection.marketingId) {
    return "Included in your marketing plan";
  }
  return null;
}

/** Plain-English payment schedule for the quote's notes. */
function paymentNotes(plan: PaymentPlanId, oneTimeTotal: number, term: MonthlyTerm | null): string[] {
  if (term && plan !== "spark_monthly") {
    return [
      `${term.months} monthly payments of ${formatUsd(term.rate)} (${formatUsd(term.installment)} toward the build plus ${formatUsd(term.care)} for hosting and Steady care), then ${formatUsd(term.after)}/mo for Steady care. The site is yours after the ${term.months}th payment.`,
      ...(oneTimeTotal > 0 ? ["Other one-time items are paid with your first monthly payment."] : []),
    ];
  }
  switch (plan) {
    case "split":
      return oneTimeTotal > 0
        ? [`You chose ${SPARK_INSTALLMENTS} payments: about ${formatUsd(Math.round(oneTimeTotal / SPARK_INSTALLMENTS))} each, spread across the project.`]
        : [];
    case "after_design":
      return oneTimeTotal > 0
        ? [`You chose to pay after design approval: nothing up front, about ${formatUsd(Math.round(oneTimeTotal / 2))} once you approve your homepage design, and the rest at launch.`]
        : [];
    case "spark_monthly":
      return [
        `${SPARK_MONTHLY.name}: $0 down, ${formatUsd(SPARK_MONTHLY.monthly)}/mo for ${SPARK_MONTHLY.months} months (about ${formatUsd(SPARK_MONTHLY.total)} total), then ${formatUsd(SPARK_MONTHLY.after)}/mo for hosting and Steady care. The site is yours after the ${SPARK_MONTHLY.months}th payment.`,
        ...(oneTimeTotal > 0 ? ["Other one-time items are paid with your first monthly payment."] : []),
      ];
    default:
      return [];
  }
}

/** Prices a selection. Unknown ids and unavailable add-ons are dropped. */
export function priceQuote(selection: PackageSelection): PricedQuote {
  const lines: QuoteLine[] = [];
  const notes: string[] = [];
  const foundation = findFoundation(selection.foundationId) ?? findFoundation("none")!;
  const requestedPlan = selection.paymentPlan ?? "standard";
  const paymentPlan: PaymentPlanId = paymentPlanAvailable(requestedPlan, foundation.id) ? requestedPlan : "standard";
  const term = monthlyTermFor(paymentPlan, foundation.id);

  if (term) {
    lines.push({
      label: `${foundation.name} (${term.name})`,
      detail: `${foundation.summary} Hosting and Steady care included. ${term.months} monthly payments, then $${term.after}/mo.`,
      amount: term.rate,
      billing: "monthly",
      isFloor: false,
    });
  } else if (foundation.id !== "none") {
    lines.push({
      label: foundation.name,
      detail: foundation.summary,
      amount: foundation.price,
      billing: "one_time",
      isFloor: foundation.price !== null,
    });
  }

  for (const addon of ADDONS) {
    const requested = Math.floor(Number(selection.addons[addon.id] ?? 0));
    if (!Number.isFinite(requested) || requested <= 0) continue;
    if (addonUnavailableReason(addon.id, selection)) continue;

    const quantity = addon.perUnit ? Math.min(requested, addon.maxQuantity ?? requested) : 1;
    lines.push({
      label: addon.perUnit ? `${addon.name} × ${quantity}` : addon.name,
      detail: addon.summary,
      amount: addon.price * quantity,
      billing: addon.billing,
      isFloor: Boolean(addon.isFloor),
    });
  }

  /* WordPress builds can't launch without a care plan, so Steady is the floor. */
  const careId = selection.maintenanceId ?? (foundation.requiresCare ? "steady" : null);
  const maintenance = MAINTENANCE_PLANS.find((plan) => plan.id === careId);
  if (foundation.requiresCare) {
    notes.push(
      "A Maintenance Plan is required with every WordPress build. It covers hosting on AWS, updates, backups, and security monitoring."
    );
  } else if (foundation.recommendsCare && !maintenance) {
    notes.push(
      "We recommend adding a Maintenance Plan (Steady, from $99/mo) after a repair, so the site stays updated, backed up, and monitored."
    );
  }
  if (maintenance && term) {
    /* Monthly plans already pay for Steady, so only an upgrade costs extra. */
    if (maintenance.id === "steady") {
      notes.push(`Steady care is already included in your monthly payment.`);
    } else {
      lines.push({
        label: `${maintenance.name} maintenance (upgrade from Steady)`,
        detail: maintenance.summary,
        amount: maintenance.price - term.care,
        billing: "monthly",
        isFloor: true,
      });
    }
  } else if (maintenance) {
    lines.push({
      label: `${maintenance.name} maintenance`,
      detail: maintenance.summary,
      amount: maintenance.price,
      billing: "monthly",
      isFloor: true,
    });
  }

  const marketing = MARKETING_PLANS.find((plan) => plan.id === selection.marketingId);
  if (marketing) {
    lines.push({
      label: `${marketing.name} marketing`,
      detail: marketing.summary,
      amount: marketing.price,
      billing: "monthly",
      isFloor: true,
    });
  }

  const includedMaintenanceMonths = foundation.includedMaintenanceMonths ?? 0;
  if (includedMaintenanceMonths > 0) {
    notes.push(
      maintenance
        ? `${foundation.name} already includes ${includedMaintenanceMonths} month${includedMaintenanceMonths === 1 ? "" : "s"} of maintenance, so ${maintenance.name} billing starts after that.`
        : `${foundation.name} includes ${includedMaintenanceMonths} month${includedMaintenanceMonths === 1 ? "" : "s"} of maintenance.`
    );
  }
  if (marketing?.id === "dominate" || foundation.id === "ascend" || foundation.id === "apex") {
    notes.push("Ad spend on Google and Meta is billed separately from management fees.");
  }
  if (foundation.group === "shopify") {
    notes.push("Shopify's monthly plan and card fees are paid directly to Shopify. Your store is hosted there, so care plans cover updates and fixes, not hosting.");
  }

  const sum = (billing: QuoteLine["billing"]) =>
    lines.filter((line) => line.billing === billing).reduce((total, line) => total + (line.amount ?? 0), 0);
  const oneTimeTotal = sum("one_time");
  notes.push(...paymentNotes(paymentPlan, oneTimeTotal, term));

  return {
    lines,
    oneTimeTotal,
    monthlyTotal: sum("monthly"),
    paymentPlan,
    committedTotal: oneTimeTotal + (term ? term.rate * term.months : 0),
    hasCustomItems: lines.some((line) => line.amount === null),
    hasFloorPrices: lines.some((line) => line.isFloor),
    timeline: foundation.timeline,
    includedMaintenanceMonths,
    notes,
  };
}

/** Coerces untrusted JSON into a selection limited to known ids. */
export function parseSelection(input: unknown): PackageSelection | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;

  const foundationId = typeof raw.foundationId === "string" ? raw.foundationId : "";
  if (!findFoundation(foundationId)) return null;

  const maintenanceId =
    typeof raw.maintenanceId === "string" && MAINTENANCE_PLANS.some((plan) => plan.id === raw.maintenanceId)
      ? raw.maintenanceId
      : null;
  const marketingId =
    typeof raw.marketingId === "string" && MARKETING_PLANS.some((plan) => plan.id === raw.marketingId)
      ? raw.marketingId
      : null;

  const addons: Record<string, number> = {};
  const rawAddons = raw.addons && typeof raw.addons === "object" ? (raw.addons as Record<string, unknown>) : {};
  for (const addon of ADDONS) {
    const quantity = Math.floor(Number(rawAddons[addon.id] ?? 0));
    if (Number.isFinite(quantity) && quantity > 0) {
      addons[addon.id] = Math.min(quantity, addon.maxQuantity ?? 1);
    }
  }

  const paymentPlan: PaymentPlanId =
    typeof raw.paymentPlan === "string" && (PAYMENT_PLAN_IDS as readonly string[]).includes(raw.paymentPlan)
      ? (raw.paymentPlan as PaymentPlanId)
      : "standard";

  return { foundationId, maintenanceId, marketingId, addons, paymentPlan };
}

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

/** "$3,500+" for floor prices, "Custom" for scoped items. */
export function formatLineAmount(line: QuoteLine) {
  if (line.amount === null) return "Custom";
  const base = formatUsd(line.amount);
  const suffix = line.billing === "monthly" ? "/mo" : "";
  return `${base}${line.isFloor ? "+" : ""}${suffix}`;
}
