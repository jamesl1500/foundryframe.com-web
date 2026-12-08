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
import AuditCallout from "@/components/AuditCallout";
import PackageHighlights from "@/components/PackageHighlights";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbList, webPage } from "@/lib/seo/schema";
import SparkSpotlight from "@/components/SparkSpotlight";
import PrintShopAddOn from "@/components/PrintShopAddOn";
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
    "Buy your website online: from $1,500 or $149/mo with $0 down, larger sites over 12 or 24 months, launch bundles from $2,500. Maintenance from $99/mo. No meetings.",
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
            Four categories. Every scope. One team. Every price below is a
            starting point — you&apos;ll get the exact number in a written proposal,
            with no obligation to move forward.{" "}
            <strong className="text-ink">{ANY_BUDGET_TEXT}</strong>
          </p>
        }
        actions={
          <>
            <Link href="/packages/website/spark" className="btn btn-molten min-h-13 px-7">
              The Spark &middot; $1,500 or $149/mo &rarr;
            </Link>
            <Link
              href="/packages/builder"
              data-track="Packages hero: Package builder"
              className="btn btn-primary min-h-13 px-7"
            >
              Build your package &middot; instant quote
            </Link>
            <Link href={PROPOSAL_HREF} className="btn btn-glass min-h-13 px-7">
              {PROPOSAL_CTA_LABEL}
            </Link>
          </>
        }
        photo="shopOwners"
        photoLabel="No hidden fees"
      >
        <Link
          href="/founding"
          data-track="Packages hero: Founding"
          className="group inline-flex min-h-11 items-center gap-3 rounded-full border-[1.5px] border-ink bg-paper py-1.5 pl-1.5 pr-4 text-sm text-ink mb-3 mr-3"
        >
          <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
            Founding
          </span>
          <span>
            <span className="font-semibold">The Spark for ${FOUNDING_SPARK_PRICE.toLocaleString("en-US")}</span> or{" "}
            {FOUNDING_DISCOUNT_PERCENT}% off launch bundles, {FOUNDING_SPOTS_OPEN} spots
          </span>
          <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">&rarr;</span>
        </Link>
        <Link
          href="/packages/print-shop"
          data-track="Packages hero: Print Shop"
          className="group inline-flex min-h-11 items-center gap-3 rounded-full border-[1.5px] border-ink bg-paper py-1.5 pl-1.5 pr-4 text-sm text-ink"
        >
          <span className="shrink-0 rounded-full bg-molten-fill px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
            New
          </span>
          <span>
            <span className="font-semibold">Print Shop</span> free with launch bundles, $150 with any other package
          </span>
          <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">&rarr;</span>
        </Link>
        <Link
          href="/packages/shopify"
          data-track="Packages hero: Shopify"
          className="group inline-flex min-h-11 items-center gap-3 rounded-full border-[1.5px] border-ink bg-paper py-1.5 pl-1.5 pr-4 text-sm text-ink mt-3"
        >
          <span className="shrink-0 rounded-full bg-molten-fill px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
            New
          </span>
          <span>
            <span className="font-semibold">Shopify stores</span> from $1,500, or inside any launch bundle
          </span>
          <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">&rarr;</span>
        </Link>
      </PageHero>

      {/* =============================================
          THE SPARK
          ============================================= */}
      <SparkSpotlight heading="New here? Start with The Spark" />

      {/* =============================================
          PRINT SHOP (NEW)
          ============================================= */}
      <PrintShopAddOn trackLabel="Packages hub: Print Shop" />

      {/* =============================================
          FEATURED: LAUNCH BUNDLES + MAINTENANCE PLANS
          ============================================= */}
      <PackageHighlights
        heading="Start with a launch bundle. Stay sharp with a maintenance plan."
        showAllLink={false}
      />


      {/* =============================================
          CATEGORY GRID
          ============================================= */}
      <section>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <a
                key={cat.number}
                href={cat.href}
                className="glass-card rounded-card group p-10 lg:p-14 flex flex-col"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="text-xs uppercase tracking-[0.3em] text-muted">
                    {cat.number}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted group-hover:text-ink transition-colors">
                    View &rarr;
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-2 leading-tight">
                  {cat.name}
                </h2>
                <p className="text-xs uppercase tracking-widest text-muted mb-6">
                  {cat.tagline}
                </p>
                <p className="text-body text-sm leading-relaxed mb-8 max-w-sm">
                  {cat.description}
                </p>
                <div className="mt-auto">
                  <p className="text-xs text-muted uppercase tracking-widest mb-3">
                    Tiers
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.tiers.map((tier) => (
                      <span
                        key={tier}
                        className="text-xs uppercase tracking-widest border border-ink/10 text-muted px-2 py-1 rounded-full"
                      >
                        {tier}
                      </span>
                    ))}
                  </div>
                  <p className="text-ink font-heading font-bold text-lg mt-6">
                    {cat.priceRange}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-5xl sm:text-6xl font-heading font-bold text-ink leading-[0.95] mb-6">
              Need a custom mix?
            </h2>
            <p className="text-muted text-sm mb-8 max-w-lg">
              Build your own mix in the package builder and get an itemized
              quote sheet instantly, then a written proposal within one
              business day. Or tell us your goals and we&apos;ll scope it for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/packages/builder"
                className="btn btn-primary text-center"
              >
                Build Your Package
              </Link>
              <Link
                href="/contact"
                className="btn btn-glass text-center"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
      <AuditCallout />
    </>
  );
}
