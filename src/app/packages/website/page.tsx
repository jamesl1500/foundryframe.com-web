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
import { websitePackages as packages } from "@/lib/packages/website";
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
      "A custom headless storefront added to The Spark or The Blueprint. The Architect and The Monument already include e-commerce.",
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
  })),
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
          PRICING TIERS — 2x2 grid
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {packages.map((pkg) => {
              const isSpark = pkg.slug === "spark";
              return (
                <div
                  key={pkg.slug}
                  className={`rounded-card p-8 lg:p-10 flex flex-col ${
                    isSpark ? "lift border-[1.5px] border-ink bg-molten" : "glass-card"
                  }`}
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className={`text-xs uppercase tracking-[0.3em] ${isSpark ? "text-ink/75" : "text-muted"}`}>
                      Tier {pkg.tier}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`text-xs uppercase tracking-widest px-3 py-1 font-bold rounded-full ${
                          isSpark ? "bg-ink text-white -rotate-2" : "border border-ink/20 text-ink-soft"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">{pkg.name}</h2>
                  <p className={`mt-1 mb-6 text-sm ${isSpark ? "text-ink/80" : "text-muted"}`}>{pkg.headline}</p>
                  {pkg.pricePrefix && (
                    <span className={`text-xs uppercase tracking-widest block ${isSpark ? "text-ink/75" : "text-muted"}`}>
                      {pkg.pricePrefix}
                    </span>
                  )}
                  <div className="text-5xl font-heading font-bold tracking-[-0.04em] text-ink mb-3">{pkg.price}</div>
                  {pkg.slug in monthlyFrom && (
                    <p className="text-sm text-ink-soft mb-3">
                      or from ${websiteMonthlyRate(monthlyFrom[pkg.slug], 24)}/mo over 24 months, hosting and care included
                    </p>
                  )}
                  {isSpark && (
                    <>
                      <p className="text-sm text-ink mb-3">
                        or <span className="font-bold">{SPARK_MONTHLY.name}</span>: $0 down, ${SPARK_MONTHLY.monthly}/mo for{" "}
                        {SPARK_MONTHLY.months} months, hosting and care included
                      </p>
                      <FoundingPriceTag price={SPARK_PRICE} className="self-start mb-3" />
                    </>
                  )}
                  <div className={`mt-4 border-t flex-1 ${isSpark ? "border-ink/25" : "border-ink/10"}`}>
                    {pkg.features.map(({ label }) => (
                      <div
                        key={label}
                        className={`flex items-start gap-3 py-3 border-b ${isSpark ? "border-ink/25" : "border-ink/10"}`}
                      >
                        <span className={`font-bold shrink-0 ${isSpark ? "text-ink" : "text-accent-ink"}`} aria-hidden="true">
                          &#10003;
                        </span>
                        <span className={`text-sm ${isSpark ? "text-ink/85" : "text-ink-soft"}`}>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={pkg.slug === "monument" ? PROPOSAL_HREF : `${CHECKOUT_HREF}?package=${pkg.slug}`}
                      data-track={`Website packages: ${pkg.name} CTA`}
                      className="btn btn-primary"
                    >
                      {pkg.cta}
                    </Link>
                    <Link
                      href={`/packages/website/${pkg.slug}`}
                      className={`btn btn-glass ${isSpark ? "hover:bg-ink hover:text-white" : ""}`}
                    >
                      Full details <span className="sr-only">on {pkg.name}</span> &rarr;
                    </Link>
                  </div>
                  {pkg.exampleCTA && pkg.exampleUrl && (
                    <a
                      href={pkg.exampleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="Website package: example"
                      className="mt-4 self-start text-sm font-semibold text-ink underline underline-offset-4 decoration-2 hover:text-molten-deep"
                    >
                      {pkg.exampleCTA} &#8599;
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =============================================
          EXTRAS
          ============================================= */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">Extras</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-10">
            Add what you need
          </h2>
          <div className="border-t border-ink/10">
            {extras.map((extra) => (
              <div key={extra.name} className="flex items-start justify-between gap-6 py-5 border-b border-ink/10">
                <div>
                  {extra.href ? (
                    <Link href={extra.href} className="text-ink text-sm font-semibold block underline-offset-4 hover:underline">
                      {extra.name} &rarr;
                    </Link>
                  ) : (
                    <span className="text-ink text-sm font-semibold block">{extra.name}</span>
                  )}
                  <span className="text-muted text-sm mt-1 block">{extra.description}</span>
                </div>
                <span className="text-ink font-heading font-semibold text-sm shrink-0">{extra.price}</span>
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
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-5xl sm:text-6xl font-heading font-bold text-ink leading-[0.95] mb-6">
              Not sure which one fits?
            </h2>
            <p className="text-muted text-sm mb-8 max-w-lg">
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
