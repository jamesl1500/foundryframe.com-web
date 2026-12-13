/**
 * Pricing page data - Foundry Frame
 * ====================================
 * Everything /pricing lists, plus its structured data. Prices come from the
 * package builder catalog (what online checkout charges), so the page, the
 * JSON-LD, and Stripe can't disagree.
 *
 * Two kinds of markup:
 *   - Packages that can be bought online get Product + Offer, the shape
 *     Google reads for merchant listings, at the exact checkout price.
 *   - Everything else is quoted in a written proposal, so it gets Service +
 *     Offer with a minimum price instead. Google only allows merchant
 *     listings for things a visitor can buy.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { checkoutEligibility } from "@/lib/checkout/plan";
import {
  ADDONS,
  FOUNDATIONS,
  MAINTENANCE_PLANS,
  MARKETING_PLANS,
  type FoundationGroup,
} from "@/lib/package-builder/catalog";
import { PRINT_KITS, printKitText } from "@/lib/packages/print-shop";
import { shopifyTierHref, SHOPIFY_TIERS } from "@/lib/packages/shopify";
import { ORGANIZATION_ID, absoluteUrl } from "@/lib/seo/schema";
import { CHECKOUT_HREF, PROPOSAL_HREF, SPARK_MONTHLY_PRICE_TEXT, websiteMonthlyOptionsText } from "@/lib/site-facts";

export const PRICING_PATH = "/pricing";

export type PriceItem = {
  /** Anchor on /pricing, and the SKU for packages sold online. */
  id: string;
  name: string;
  summary: string;
  /** USD; null means scoped in a written proposal. */
  price: number | null;
  /** True when the price is a starting point. */
  from: boolean;
  monthly: boolean;
  /** Monthly payment options, for builds that can be paid over time. */
  payMonthly?: string;
  /** Page with the full details. */
  href: string;
  /** Set only when the package can be bought at online checkout. */
  buyHref?: string;
};

export type PriceSection = { id: string; title: string; intro: string; items: PriceItem[] };

function payMonthlyText(id: string, price: number) {
  if (id === "spark") return `Or ${SPARK_MONTHLY_PRICE_TEXT}`;
  const terms = FOUNDATIONS.find((option) => option.id === id)?.monthlyTerms;
  return terms ? `Or ${websiteMonthlyOptionsText(price)}, hosting and care included` : undefined;
}

function detailsHref(id: string, group: FoundationGroup, fallback: string) {
  if (group === "website") return `/packages/website/${id}`;
  const tier = SHOPIFY_TIERS.find((option) => option.id === id);
  return tier ? shopifyTierHref(tier) : fallback;
}

function foundations(group: FoundationGroup): PriceItem[] {
  return FOUNDATIONS.filter((option) => option.group === group).map((option) => {
    const buyable = checkoutEligibility({
      foundationId: option.id,
      maintenanceId: null,
      marketingId: null,
      addons: {},
    }).ok;

    return {
      id: option.id,
      name: option.name,
      summary: option.summary,
      price: option.price,
      from: option.price !== null,
      monthly: false,
      payMonthly: option.price === null ? undefined : payMonthlyText(option.id, option.price),
      href: detailsHref(option.id, option.group, option.href ?? PROPOSAL_HREF),
      buyHref: buyable ? `${CHECKOUT_HREF}?package=${option.id}` : undefined,
    };
  });
}

const monthlyPlans = (plans: typeof MAINTENANCE_PLANS, href: string): PriceItem[] =>
  plans.map((plan) => ({ ...plan, price: plan.price, from: true, monthly: true, href }));

export const PRICE_SECTIONS: PriceSection[] = [
  {
    id: "websites",
    title: "Website packages",
    intro: "Custom, hand-coded websites. The Spark, The Blueprint, and The Architect can be bought online.",
    items: foundations("website"),
  },
  {
    id: "launch-bundles",
    title: "Launch bundles",
    intro: "Brand, website or Shopify store, print kit, and maintenance in one package.",
    items: foundations("bundle"),
  },
  {
    id: "shopify",
    title: "Shopify stores",
    intro: "Quoted in a written proposal. Shopify's monthly plan and card fees are paid to Shopify.",
    items: foundations("shopify"),
  },
  {
    id: "wordpress",
    title: "WordPress",
    intro: "Quoted in a written proposal. New WordPress builds require a maintenance plan.",
    items: foundations("wordpress"),
  },
  {
    id: "maintenance",
    title: "Maintenance and hosting",
    intro: "Monthly plans that host, update, and protect your site.",
    items: monthlyPlans(MAINTENANCE_PLANS, "/packages/maintenance"),
  },
  {
    id: "marketing",
    title: "Marketing",
    intro: "Monthly plans. Ad spend is billed separately by Google and Meta.",
    items: monthlyPlans(MARKETING_PLANS, "/packages/marketing"),
  },
  {
    id: "add-ons",
    title: "Add-ons",
    intro: "Extras you can add to a package.",
    /* Print Shop is listed with the print kits below. */
    items: ADDONS.filter((addon) => addon.id !== "print_shop").map((addon) => ({
      id: addon.id,
      name: addon.name,
      summary: addon.summary,
      price: addon.price,
      from: Boolean(addon.isFloor),
      monthly: addon.billing === "monthly",
      href: "/packages/builder",
    })),
  },
  {
    id: "print",
    title: "Print kits",
    intro: "Designed and printed to match your brand. Launch bundles include one at no extra cost.",
    items: PRINT_KITS.map((kit) => ({
      id: `print-${kit.id}`,
      name: kit.name,
      summary: `${printKitText(kit)}.`,
      price: kit.price,
      from: false,
      monthly: false,
      href: "/packages/print-shop",
    })),
  },
];

/** "From $1,500", "$99/mo", or "Custom". */
export function priceLabel({ price, from, monthly }: Pick<PriceItem, "price" | "from" | "monthly">) {
  if (price === null) return "Custom";
  return `${from ? "From " : ""}$${price.toLocaleString("en-US")}${monthly ? "/mo" : ""}`;
}

/* Share images of the package pages double as the product photos. */
const productImage = (item: PriceItem) => {
  const detail = item.href.startsWith("/packages/website/") || item.href.startsWith("/packages/launch/");
  return absoluteUrl(detail ? `${item.href}/opengraph-image` : "/opengraph-image");
};

function productData(item: PriceItem, url: string, id = url) {
  return {
    "@type": "Product",
    "@id": id,
    name: item.name,
    description: item.summary,
    sku: item.id,
    image: productImage(item),
    brand: { "@type": "Brand", name: "Foundry Frame" },
    offers: {
      "@type": "Offer",
      url,
      price: item.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORGANIZATION_ID },
      /* The refund runs until the homepage design is approved, not for a set
         number of days, so link to the terms instead of stating a window. */
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        merchantReturnLink: absoluteUrl("/terms"),
      },
    },
  };
}

function serviceData(item: PriceItem) {
  const url = `${absoluteUrl(PRICING_PATH)}#${item.id}`;
  const specification = {
    "@type": item.monthly ? "UnitPriceSpecification" : "PriceSpecification",
    ...(item.from ? { minPrice: item.price } : { price: item.price }),
    priceCurrency: "USD",
    ...(item.monthly ? { unitText: "MONTH" } : {}),
  };

  return {
    "@type": "Service",
    "@id": url,
    name: item.name,
    description: item.summary,
    provider: { "@id": ORGANIZATION_ID },
    ...(item.price === null ? {} : { offers: { "@type": "Offer", url, priceSpecification: specification } }),
  };
}

/** The same Product for a package's own page, or null when it can't be bought online. */
export function packageProductData(id: string) {
  const item = PRICE_SECTIONS.flatMap((section) => section.items).find((entry) => entry.id === id);
  if (!item?.buyHref) return null;
  const url = absoluteUrl(item.href);
  return { "@context": "https://schema.org", ...productData(item, url, `${url}#product`) };
}

/** One @graph covering every item on the page. */
export function pricingStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": PRICE_SECTIONS.flatMap((section) => section.items).map((item) =>
      item.buyHref ? productData(item, `${absoluteUrl(PRICING_PATH)}#${item.id}`) : serviceData(item)
    ),
  };
}
