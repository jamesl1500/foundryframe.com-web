/**
 * Website Packages - Foundry Frame
 * ===============================
 * Four custom website tiers: The Spark, The Blueprint,
 * The Architect, The Monument. Each card shows the price and what's
 * included; the full explanation lives on the tier's own page.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { PRINT_SHOP } from "@/lib/packages/print-shop";
import { SHOPIFY, SHOPIFY_MIGRATION, SHOPIFY_TIERS, shopifyTierHref } from "@/lib/packages/shopify";
import { websitePackages as packages, wordpressPackages } from "@/lib/packages/website";
import { parsePriceSpecification } from "@/lib/schema-price";
import { absoluteUrl, breadcrumbList } from "@/lib/seo/schema";
import FoundingPriceTag from "@/components/FoundingPriceTag";
import {
  ARCHITECT_PRICE,
  BLUEPRINT_PRICE,
  BUILDER_HREF,
  CHECKOUT_HREF,
  FOUNDING_SPARK_PRICE,
  HOSTING_PROVIDER,
  PROPOSAL_HREF,
  SPARK_MONTHLY,
  SPARK_PRICE,
  websiteMonthlyRate,
} from "@/lib/site-facts";
import RiskFreePromise from "@/components/RiskFreePromise";

/* Build prices for the tiers that can be paid monthly at checkout. */
const monthlyFrom: Record<string, number> = { blueprint: BLUEPRINT_PRICE, architect: ARCHITECT_PRICE };

export const metadata: Metadata = {
  title: "Custom Website Packages from $1,500",
  description:
    "Custom, hand-coded websites from $1,500 or $149/mo. Pick a package, send your logo and details in one form, and check out online. Pay in full or monthly.",
  alternates: {
    canonical: "/packages/website",
  },
  openGraph: {
    title: "Custom Website Packages from $1,500",
    description:
      "Custom websites from $1,500 or $149/mo. Buy online in about 10 minutes: one form, secure checkout, no meetings.",
    url: "/packages/website",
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
    title: "Custom Website Packages from $1,500",
    description:
      "Custom websites from $1,500 or $149/mo. Buy online in about 10 minutes: one form, secure checkout, no meetings.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: Extras
   ============================================================ */
const extras: { name: string; price: string; description: string; href?: string }[] = [
  {
    name: "Hosting & maintenance",
    price: "From $99/mo",
    description: `Hosting on ${HOSTING_PROVIDER}, updates, security monitoring, and backups.`,
    href: "/packages/maintenance",
  },
  {
    name: "Additional pages",
    price: "$500/page",
    description: "More pages, designed to match the rest of your site.",
  },
  {
    name: "E-commerce setup",
    price: "$1,000+",
    description:
      "A custom headless storefront added to The Spark or The Blueprint. The Architect and The Monument already include e-commerce. Want Shopify instead? See Shopify stores above.",
  },
  {
    name: "Store migration to Shopify",
    price: SHOPIFY_MIGRATION.priceLabel,
    description: "Products, customers, and order history moved to Shopify, with redirects to keep your rankings.",
    href: SHOPIFY.href,
  },
  {
    name: "SEO audit & optimization",
    price: "$800",
    description: "A technical and on-page SEO audit, with the fixes made for you.",
  },
  {
    name: "Print Shop",
    price: PRINT_SHOP.priceLabel,
    description: "Business cards, envelopes, brochures, and postcards designed and printed to match your site.",
    href: PRINT_SHOP.href,
  },
];

/* ============================================================
   STRUCTURED DATA
   ============================================================ */
const offersStructuredData = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Website Packages",
  url: absoluteUrl("/packages/website"),
  itemListElement: packages.map((pkg) => ({
    "@type": "Offer",
    name: pkg.name,
    description: pkg.tagline,
    url: absoluteUrl(`/packages/website/${pkg.slug}`),
    priceSpecification: parsePriceSpecification(
      pkg.pricePrefix ? `${pkg.pricePrefix} ${pkg.price}` : pkg.price
    ),
  })).concat(
    SHOPIFY_TIERS.map((tier) => ({
      "@type": "Offer",
      name: tier.name,
      description: tier.summary,
      url: absoluteUrl(SHOPIFY.href),
      priceSpecification: parsePriceSpecification(
        tier.pricePrefix ? `${tier.pricePrefix} ${tier.priceLabel}` : tier.priceLabel
      ),
    }))
  ),
};

const breadcrumbStructuredData = breadcrumbList([
  { name: "Packages", path: "/packages" },
  { name: "Website Packages", path: "/packages/website" },
]);

/* ============================================================
   COMPONENT: Website Packages Page
   ============================================================ */
export default function WebsitePackagesPage() {
  return (
    <>
      <JsonLd data={[offersStructuredData, breadcrumbStructuredData]} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        eyebrow="Website Packages"
        title={
          <>
            Custom websites, <em className="serif-accent text-molten-deep">built for results.</em>
          </>
        }
        intro={
          <p>
            Every website we build is designed from scratch and hand-coded. No
            templates, no shortcuts. Pick the size that fits your business today
            and check out online in about ten minutes, paying in full or monthly.
            No sales calls, and you can always grow into the next tier.
            Selling products? <Link href="#shopify" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">Shopify stores</Link> start
            at {SHOPIFY_TIERS[0].priceLabel}.
          </p>
        }
        actions={
          <>
            <Link href="/packages/website/spark" className="btn btn-molten min-h-13 px-7">
              Start with The Spark &middot; {packages[0].price} &rarr;
            </Link>
            <Link href="/founding" className="btn btn-glass min-h-13 px-7">
              Founding price &middot; ${FOUNDING_SPARK_PRICE.toLocaleString("en-US")} &rarr;
            </Link>
          </>
        }
        photo="designSystem"
        photoLabel="Hand-coded"
      />

      {/* =============================================
          PRICING TIERS: four cards, a short list each
          ============================================= */}
      <section className="py-20 lg:py-28 border-t border-ink/15">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map((pkg) => {
              const isSpark = pkg.slug === "spark";
              return (
                <div
                  key={pkg.slug}
                  className={`flex flex-col rounded-card border p-8 lg:p-10 ${
                    isSpark ? "border-ink bg-molten-soft" : "border-ink/20 bg-paper"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">{pkg.name}</h2>
                    {pkg.badge && <span className="sticker">{pkg.badge}</span>}
                  </div>
                  <p className="mt-2 text-base text-body">{pkg.headline}</p>
                  <div className="mt-6">
                    {pkg.pricePrefix && (
                      <span className="block text-xs uppercase tracking-[0.14em] text-muted">{pkg.pricePrefix}</span>
                    )}
                    <div className="font-heading text-5xl font-bold tracking-[-0.04em] text-ink">{pkg.price}</div>
                    {pkg.slug in monthlyFrom && (
                      <p className="mt-2 text-base text-body">
                        or from ${websiteMonthlyRate(monthlyFrom[pkg.slug], 24)}/mo over 24 months, hosting and care included
                      </p>
                    )}
                    {isSpark && (
                      <>
                        <p className="mt-2 text-base text-body">
                          or <span className="font-semibold text-ink">{SPARK_MONTHLY.name}</span>: $0 down, ${SPARK_MONTHLY.monthly}/mo for{" "}
                          {SPARK_MONTHLY.months} months, hosting and care included
                        </p>
                        <FoundingPriceTag price={SPARK_PRICE} className="mt-3 self-start" />
                      </>
                    )}
                  </div>
                  <ul className="mt-8 flex-1 space-y-3 border-t border-ink/15 pt-6">
                    {pkg.features.slice(0, 4).map(({ label }) => (
                      <li key={label} className="flex items-start gap-3 text-base text-ink-soft">
                        <span className="text-accent-ink font-bold shrink-0" aria-hidden="true">&#10003;</span>
                        {label}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={pkg.slug === "monument" ? PROPOSAL_HREF : `${CHECKOUT_HREF}?package=${pkg.slug}`}
                      data-track={`Website packages: ${pkg.name} CTA`}
                      className="btn btn-primary min-h-12 px-7"
                    >
                      {pkg.cta}
                    </Link>
                    <Link
                      href={`/packages/website/${pkg.slug}`}
                      className="py-2 text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
                    >
                      See everything included <span className="sr-only">in {pkg.name}</span> &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <RiskFreePromise className="mt-10" />
        </div>
      </section>

      {/* =============================================
          SHOPIFY + WORDPRESS: simple lists
          ============================================= */}
      <section id="shopify" className="pb-20 lg:pb-28 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <p className="eyebrow mb-4">Shopify</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-4 leading-[1.1]">
              Selling products? Get a Shopify store.
            </h2>
            <p className="text-body text-base leading-relaxed mb-6">
              Checkout, inventory and shipping are built in, and you can run the store yourself.
              Shopify&apos;s own monthly plan is paid directly to Shopify.
            </p>
            <ul className="border-t border-ink/20">
              {SHOPIFY_TIERS.map((tier) => (
                <li key={tier.id} className="border-b border-ink/20">
                  <Link
                    href={shopifyTierHref(tier)}
                    data-track={`Website packages: ${tier.name}`}
                    className="flex items-baseline justify-between gap-4 py-4 hover:text-molten-deep"
                  >
                    <span className="font-heading text-xl font-bold text-ink">{tier.name}</span>
                    <span className="text-base text-body">{tier.priceLabel} &rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base text-body">
              Moving from another platform?{" "}
              <Link href={SHOPIFY.href} className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
                Store migration is {SHOPIFY_MIGRATION.priceLabel}
              </Link>
              .
            </p>
          </div>
          <div>
            <p className="eyebrow mb-4">WordPress</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-4 leading-[1.1]">
              Prefer WordPress?
            </h2>
            <p className="text-body text-base leading-relaxed mb-6">
              The right tool when you want to edit pages yourself, run a blog, or sell with WooCommerce.
              Built on a lightweight theme with vetted plugins and a care plan from $99/mo.
            </p>
            <ul className="border-t border-ink/20">
              {wordpressPackages.map((pkg) => (
                <li key={pkg.slug} className="border-b border-ink/20">
                  <Link
                    href={`/packages/website/${pkg.slug}`}
                    className="flex items-baseline justify-between gap-4 py-4 hover:text-molten-deep"
                  >
                    <span className="font-heading text-xl font-bold text-ink">{pkg.name}</span>
                    <span className="text-base text-body">{pkg.price} &rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base text-body">
              Already have a slow or broken WordPress site?{" "}
              <Link href="/services/wordpress-rescue" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
                Rescue and migration starts at $500
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =============================================
          EXTRAS
          ============================================= */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">Extras</p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-10">
                Add what you need
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-ink/10">
              {extras.map((extra) => (
                <div key={extra.name} className="flex items-start justify-between gap-6 py-5 border-b border-ink/10">
                  <div>
                    {extra.href ? (
                      <Link href={extra.href} className="text-ink text-base font-semibold block underline-offset-4 hover:underline">
                        {extra.name} &rarr;
                      </Link>
                    ) : (
                      <span className="text-ink text-base font-semibold block">{extra.name}</span>
                    )}
                    <span className="text-body text-base mt-1 block">{extra.description}</span>
                  </div>
                  <span className="text-ink font-heading font-semibold text-base shrink-0">{extra.price}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-body">
              Want a logo and brand with your site?{" "}
              <Link href="/packages/launch" className="font-semibold text-ink underline underline-offset-4 hover:text-molten-deep">
                Launch Bundles
              </Link>{" "}
              pair each website with branding, print, and months of care.
            </p>
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-6">
              Not sure which one fits?
            </h2>
            <p className="text-body text-lg leading-relaxed mb-8 max-w-lg">
              Build your package and check out online in about ten minutes, or get an
              itemized quote sheet instantly. Still torn? Tell us about your business
              and James will recommend a tier in a written proposal.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={BUILDER_HREF} className="btn btn-primary">
                Build your package
              </Link>
              <Link href={PROPOSAL_HREF} className="btn btn-glass">
                Request a proposal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
