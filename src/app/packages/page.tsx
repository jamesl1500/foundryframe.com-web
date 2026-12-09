/**
 * Packages Hub - Foundry Frame
 * ===============================
 * Category index linking to Website, Launch, Maintenance,
 * and Marketing package sub-pages.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbList, webPage } from "@/lib/seo/schema";
import {
  formatPriceLabel,
  getPublishedPackages,
  type PublishedPackage,
} from "@/lib/cms/public-data";
import {
  ANY_BUDGET_TEXT,
  FOUNDING_DISCOUNT_PERCENT,
  FOUNDING_SPARK_PRICE,
  FOUNDING_SPOTS_OPEN,
  PROPOSAL_CTA_LABEL,
  PROPOSAL_HREF,
} from "@/lib/site-facts";

/* Reads from the Supabase CMS. Admin saves refresh this page right away
   (see lib/cms/revalidate.ts); this is the fallback for other edits. */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Web Design Packages & Pricing",
  description:
    "Buy your website online from $1,500 or $149/mo with $0 down. Shopify stores, brand launch bundles from $2,500, and maintenance from $99/mo. No meetings.",
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: "Web Design Packages & Pricing",
    description:
      "Website packages you can buy online, in full or monthly, plus launch bundles, maintenance, marketing, and the $150 Print Shop add-on. No meetings.",
    url: "/packages",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame | Ohio Web Design & Branding Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design Packages & Pricing",
    description:
      "Website packages you can buy online, in full or monthly, plus launch bundles, maintenance, marketing, and the $150 Print Shop add-on. No meetings.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: Categories
   ============================================================ */
const fallbackCategories = [
  {
    name: "Website Packages",
    href: "/packages/website",
    tagline: "Custom-built. Performance-first.",
    description:
      "From a clean 5-page launch site to a full enterprise build, every website we deliver is custom-designed and engineered for results — no templates, no shortcuts.",
    priceRange: "Starting at $1,500",
    tiers: ["The Spark", "The Blueprint", "The Architect", "The Monument"],
  },
  {
    name: "Launch Bundles",
    href: "/packages/launch",
    tagline: "A whole brand, from scratch.",
    description:
      "Logo, colors, icons, cover photos, a website or Shopify store, hosting, and printed business cards, envelopes, and brochures, delivered by one team, on one timeline.",
    priceRange: "Starting at $2,500",
    tiers: ["Ignite", "Velocity", "Ascend", "Apex"],
  },
  {
    name: "Maintenance Plans",
    href: "/packages/maintenance",
    tagline: "Launch is day one, not the finish line.",
    description:
      "Keep your site fast, secure, and continuously improving. From essential protection to full white-glove retainer support — we handle it all.",
    priceRange: "From $99/mo",
    tiers: ["Steady", "Active", "Elite"],
  },
  {
    name: "Marketing Packages",
    href: "/packages/marketing",
    tagline: "Traffic. Leads. Growth.",
    description:
      "A great website only works when people can find it. Our marketing packages turn your digital presence into a consistent, measurable lead generation engine.",
    priceRange: "From $500/mo",
    tiers: ["Presence", "Momentum", "Dominate"],
  },
];

function getCategoryHref(slug: string) {
  switch (slug) {
    case "website-packages":
      return "/packages/website";
    case "launch-bundles":
      return "/packages/launch";
    case "maintenance-plans":
      return "/packages/maintenance";
    case "marketing-packages":
      return "/packages/marketing";
    default:
      return "/contact";
  }
}

function buildCategoryCards(packages: PublishedPackage[]) {
  const grouped = packages.reduce<Map<string, { name: string; href: string; tagline: string; description: string; priceRange: string; tiers: string[] }>>(
    (acc, pkg) => {
      const categorySlug = pkg.category?.slug || "";
      const key = categorySlug || pkg.category?.name || "featured-packages";
      const fallbackCategory =
        fallbackCategories.find((category) => getCategoryHref(categorySlug) === category.href) ||
        fallbackCategories[0];

      if (!acc.has(key)) {
        acc.set(key, {
          name: pkg.category?.name || fallbackCategory.name,
          href: getCategoryHref(categorySlug),
          tagline: fallbackCategory.tagline,
          description: fallbackCategory.description,
          priceRange: formatPriceLabel(pkg.price, pkg.billing_period),
          tiers: [],
        });
      }

      const entry = acc.get(key);
      if (entry) {
        entry.tiers.push(pkg.name);
      }

      return acc;
    },
    new Map()
  );

  return Array.from(grouped.values()).map((category, index) => ({
    number: String(index + 1).padStart(2, "0"),
    ...category,
  }));
}

/* ============================================================
   COMPONENT: Packages Hub
   ============================================================ */
export default async function PackagesPage() {
  const cmsPackages = await getPublishedPackages();

  const categories =
    cmsPackages.length > 0
      ? buildCategoryCards(cmsPackages)
      : fallbackCategories.map((category, index) => ({
          number: String(index + 1).padStart(2, "0"),
          ...category,
        }));

  /* Price labels come from the CMS when it has them, else from the fallbacks. */
  const priceFor = (href: string, fallback: string) =>
    categories.find((c) => c.href === href)?.priceRange ?? fallback;
  const offers = [
    {
      name: "Website Packages",
      href: "/packages/website",
      summary: "Custom, hand-coded sites. Start with The Spark.",
      bestFor: "A new or rebuilt business website",
      price: priceFor("/packages/website", "From $1,500"),
    },
    {
      name: "Shopify Stores",
      href: "/packages/shopify",
      summary: "Online stores set up to sell.",
      bestFor: "Makers, retail and product brands",
      price: "From $1,500",
    },
    {
      name: "Launch Bundles",
      href: "/packages/launch",
      summary: "Logo, website or store, hosting and print in one.",
      bestFor: "A brand-new business",
      price: priceFor("/packages/launch", "From $2,500"),
    },
    {
      name: "Maintenance Plans",
      href: "/packages/maintenance",
      summary: "Hosting, updates and support after launch.",
      bestFor: "Keeping your site fast and safe",
      price: priceFor("/packages/maintenance", "From $99/mo"),
    },
    {
      name: "Marketing",
      href: "/packages/marketing",
      summary: "SEO, social and ads that bring in leads.",
      bestFor: "Getting found online",
      price: priceFor("/packages/marketing", "From $500/mo"),
    },
    {
      name: "Print Shop",
      href: "/packages/print-shop",
      summary: "Cards, brochures and signs that match your brand.",
      bestFor: "Looking the part offline",
      price: "$150 add-on",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPage("CollectionPage", {
            path: "/packages",
            name: "Web Design Packages & Pricing",
            description:
              "Website packages, Shopify stores, brand launch bundles, maintenance plans, marketing packages, and the Print Shop add-on from Foundry Frame.",
            extra: {
              hasPart: [
                { "@type": "WebPage", name: "Website Packages", url: absoluteUrl("/packages/website") },
                { "@type": "WebPage", name: "Launch Bundles", url: absoluteUrl("/packages/launch") },
                { "@type": "WebPage", name: "Maintenance Plans", url: absoluteUrl("/packages/maintenance") },
                { "@type": "WebPage", name: "Marketing Packages", url: absoluteUrl("/packages/marketing") },
                { "@type": "WebPage", name: "Print Shop Add-On", url: absoluteUrl("/packages/print-shop") },
                { "@type": "WebPage", name: "Shopify Stores", url: absoluteUrl("/packages/shopify") },
                { "@type": "WebPage", name: "Package Builder", url: absoluteUrl("/packages/builder") },
              ],
            },
          }),
          breadcrumbList([{ name: "Packages", path: "/packages" }]),
        ]}
      />
      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        kicker="Web Design Packages & Pricing"
        eyebrow="Packages"
        title={
          <>
            Simple, <em className="serif-accent text-molten-deep">transparent</em> pricing.
          </>
        }
        intro={
          <p>
            Choose what you need below. Every price is a starting point, and
            you get the exact number in a written proposal with no obligation.{" "}
            <strong className="text-ink">{ANY_BUDGET_TEXT}</strong>
          </p>
        }
        actions={
          <>
            <Link href="/packages/builder" data-track="Packages hero: Package builder" className="btn btn-primary min-h-14 px-8 text-base">
              Build your package &rarr;
            </Link>
            <Link href={PROPOSAL_HREF} className="btn btn-glass min-h-14 px-8 text-base">
              {PROPOSAL_CTA_LABEL}
            </Link>
          </>
        }
        photo="shopOwners"
      />

      {/* =============================================
          CHOOSE WHAT YOU NEED: one row per offer
          ============================================= */}
      <section aria-labelledby="choose-heading" className="py-20 lg:py-28 border-t border-ink/15">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <span className="eyebrow">Compare</span>
          <h2 id="choose-heading" className="mt-4 max-w-3xl font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05]">
            What do you need?
          </h2>
          <ul className="mt-12 border-t border-ink/20">
            {offers.map((offer) => (
              <li key={offer.href}>
                <Link
                  href={offer.href}
                  data-track={`Packages: ${offer.name}`}
                  className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-b border-ink/20 px-3 py-8 transition-colors hover:bg-paper sm:px-5"
                >
                  <span className="col-span-12 sm:col-span-5">
                    <span className="block font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                      {offer.name}
                    </span>
                    <span className="mt-1 block text-base text-body">{offer.summary}</span>
                  </span>
                  <span className="col-span-12 sm:col-span-4 text-base text-body">
                    <span className="block text-xs uppercase tracking-[0.14em] text-muted">Best for</span>
                    {offer.bestFor}
                  </span>
                  <span className="col-span-9 sm:col-span-2 font-heading text-xl font-bold tracking-tight text-ink">
                    {offer.price}
                  </span>
                  <span aria-hidden="true" className="col-span-3 sm:col-span-1 justify-self-end text-xl text-ink transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-body">
            <Link href="/founding" data-track="Packages: Founding" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Founding offer
            </Link>
            : The Spark for ${FOUNDING_SPARK_PRICE.toLocaleString("en-US")} or {FOUNDING_DISCOUNT_PERCENT}% off launch bundles
            ({FOUNDING_SPOTS_OPEN} spots). Print Shop is free with launch bundles and $150 with any other package.
          </p>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-20 lg:py-28 border-t border-ink/15 bg-paper">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05] mb-6">
              Not sure what fits?
            </h2>
            <p className="text-body text-lg leading-relaxed mb-8">
              Build your own mix in the package builder for an instant quote,
              or tell us your goals and we&apos;ll scope it for you in writing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/packages/builder" className="btn btn-primary min-h-14 px-8 text-base text-center">
                Build your package
              </Link>
              <Link href="/contact" className="btn btn-glass min-h-14 px-8 text-base text-center">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
