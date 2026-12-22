/**
 * Pricing - Foundry Frame
 * =========================
 * The three main choices first, then every other price folded into sections,
 * with structured data for Google. The content
 * and the JSON-LD both come from lib/seo/pricing.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import OfferChoices from "@/components/OfferChoices";
import PageHero from "@/components/PageHero";
import RiskFreePromise from "@/components/RiskFreePromise";
import JsonLd from "@/components/seo/JsonLd";
import { PRICE_SECTIONS, PRICING_PATH, priceLabel, pricingStructuredData } from "@/lib/seo/pricing";
import { breadcrumbList, webPage } from "@/lib/seo/schema";
import { FREE_HOMEPAGE_CTA, FREE_HOMEPAGE_HREF, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

const IGNITE = PRICE_SECTIONS.flatMap((section) => section.items).find((item) => item.id === "ignite")!;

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
            Clear prices, <em className="serif-accent text-molten-deep">three choices</em>
          </>
        }
        intro={
          <p>
            Home-service businesses can see their homepage design before paying anything. All prices are in US
            dollars. Prices marked &ldquo;From&rdquo; are starting points; extra scope is
            quoted in writing before any work starts.
          </p>
        }
        actions={
          <>
            <Link href={FREE_HOMEPAGE_HREF} data-track="Pricing hero: free homepage" className="btn btn-primary min-h-14 px-8 text-base">
              {FREE_HOMEPAGE_CTA}
            </Link>
            <Link href={PROPOSAL_HREF} className="btn btn-glass min-h-14 px-8 text-base">
              {PROPOSAL_CTA_LABEL}
            </Link>
          </>
        }
        photo="shopOwners"
      />

      <section aria-labelledby="choices-heading" className="pb-16 lg:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 id="choices-heading" className="font-heading font-bold text-ink text-3xl sm:text-4xl tracking-[-0.035em]">
            Start with one of these
          </h2>
          <OfferChoices trackLabel="Pricing choices" className="mt-8" />
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-body">
            Starting a brand-new business?{" "}
            <Link href="/packages/launch/ignite" data-track="Pricing: Ignite" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Ignite adds a logo, brand and print kit from {priceLabel(IGNITE).replace("From ", "")}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Everything else stays on the page (and in the structured data), folded away. */}
      <section aria-labelledby="all-prices-heading" className="border-t border-line pt-16 lg:pt-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 id="all-prices-heading" className="font-heading font-bold text-ink text-3xl sm:text-4xl tracking-[-0.035em]">
            Every other price
          </h2>
          <div className="mt-8 border-t border-ink/20">
            {PRICE_SECTIONS.map((section) => (
              <details key={section.id} id={section.id} className="group scroll-mt-28 border-b border-ink/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-2xl font-bold text-ink">{section.title}</h3>
                  <span aria-hidden="true" className="text-2xl text-ink transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl text-body">{section.intro}</p>
            <ul className="mt-6 border-t border-ink/20">
              {section.items.map((item) => (
                <li key={item.id} id={item.id} className="scroll-mt-28 grid grid-cols-12 gap-x-6 gap-y-3 border-b border-ink/20 py-6">
                  <div className="col-span-12 md:col-span-7">
                    <h4 className="font-heading text-xl font-bold text-ink">{item.name}</h4>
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
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <RiskFreePromise />
      </div>
    </>
  );
}
