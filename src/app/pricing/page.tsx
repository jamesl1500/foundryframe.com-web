/**
 * Pricing - Foundry Frame
 * =========================
 * Every price on one page, with structured data for Google. The content
 * and the JSON-LD both come from lib/seo/pricing.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RiskFreePromise from "@/components/RiskFreePromise";
import JsonLd from "@/components/seo/JsonLd";
import { PRICE_SECTIONS, PRICING_PATH, priceLabel, pricingStructuredData } from "@/lib/seo/pricing";
import { breadcrumbList, webPage } from "@/lib/seo/schema";
import { BUILDER_CTA_LABEL, BUILDER_HREF, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

const title = "Pricing: Websites, Bundles & Monthly Plans";
const description =
  "Every Foundry Frame price on one page: websites from $1,500, launch bundles from $2,500, Shopify, WordPress, maintenance from $99/mo, and marketing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PRICING_PATH },
  openGraph: {
    title,
    description,
    url: PRICING_PATH,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Foundry Frame | Ohio Web Design & Branding Agency" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          pricingStructuredData(),
          webPage("WebPage", { path: PRICING_PATH, name: title, description }),
          breadcrumbList([{ name: "Pricing", path: PRICING_PATH }]),
        ]}
      />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Every price, <em className="serif-accent text-molten-deep">one page</em>
          </>
        }
        intro={
          <p>
            All prices are in US dollars. Prices marked &ldquo;From&rdquo; are starting points; extra scope is
            quoted in writing before any work starts.
          </p>
        }
        actions={
          <>
            <Link href={BUILDER_HREF} data-track="Pricing hero: Package builder" className="btn btn-primary min-h-14 px-8 text-base">
              {BUILDER_CTA_LABEL}
            </Link>
            <Link href={PROPOSAL_HREF} className="btn btn-glass min-h-14 px-8 text-base">
              {PROPOSAL_CTA_LABEL}
            </Link>
          </>
        }
        photo="shopOwners"
      />

      <nav aria-label="Pricing sections" className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <ul className="flex flex-wrap gap-2">
          {PRICE_SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="glass rounded-md inline-flex items-center min-h-11 px-5 text-sm text-ink-soft hover:text-ink">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {PRICE_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28 pt-20 lg:pt-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h2 id={`${section.id}-heading`} className="font-heading font-bold text-ink text-3xl sm:text-4xl tracking-[-0.035em]">
              {section.title}
            </h2>
            <p className="mt-3 max-w-2xl text-body">{section.intro}</p>
            <ul className="mt-8 border-t border-ink/20">
              {section.items.map((item) => (
                <li key={item.id} id={item.id} className="scroll-mt-28 grid grid-cols-12 gap-x-6 gap-y-3 border-b border-ink/20 py-6">
                  <div className="col-span-12 md:col-span-7">
                    <h3 className="font-heading text-xl font-bold text-ink">{item.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">{item.summary}</p>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <p className="font-heading text-xl font-bold text-ink">{priceLabel(item)}</p>
                    {item.payMonthly && <p className="mt-1 text-sm text-muted">{item.payMonthly}</p>}
                  </div>
                  <div className="col-span-12 md:col-span-2 flex md:flex-col md:items-end gap-x-5 gap-y-2 text-sm font-semibold text-ink">
                    {item.buyHref && (
                      <Link href={item.buyHref} data-track={`Pricing buy: ${item.name}`} className="btn btn-primary min-h-10 px-5 text-sm">
                        Buy online
                      </Link>
                    )}
                    <Link href={item.href} className="py-2 underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
                      Details<span className="sr-only"> about {item.name}</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <RiskFreePromise />
      </div>
    </>
  );
}
