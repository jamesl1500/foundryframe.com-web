/**
 * Launch Bundles - Foundry Frame
 * ===============================
 * Four brand launch bundles that start a brand from scratch: Ignite,
 * Velocity, Ascend, Apex. Content lives in src/lib/packages/launch.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PrintShopAddOn from "@/components/PrintShopAddOn";
import FoundingPriceTag from "@/components/FoundingPriceTag";
import { launchBundles as bundles } from "@/lib/packages/launch";
import { parsePriceSpecification } from "@/lib/schema-price";
import JsonLd from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, breadcrumbList, faqPage } from "@/lib/seo/schema";
import RiskFreePromise from "@/components/RiskFreePromise";

const siteUrl = "https://www.foundryframe.com";

export const metadata: Metadata = {
  title: "Brand Launch Bundles: Logo, Website & Print",
  description:
    "Brand launch bundles from $2,500: a new logo and brand, a website or Shopify store, hosting, printed business cards and brochures, and maintenance.",
  alternates: {
    canonical: "/packages/launch",
  },
  openGraph: {
    title: "Brand Launch Bundles: Logo, Website & Print",
    description:
      "Start a brand from scratch: logo, colors, icons, a website or Shopify store, hosting, and print in one package. Ignite, Velocity, Ascend, and Apex from $2,500.",
    url: "/packages/launch",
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
    title: "Brand Launch Bundles: Logo, Website & Print",
    description:
      "Start a brand from scratch: logo, colors, icons, a website or Shopify store, hosting, and print in one package. Ignite, Velocity, Ascend, and Apex from $2,500.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   STRUCTURED DATA
   ============================================================ */
const offersStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Launch Bundles",
  serviceType: "Website design and branding package",
  description:
    "Brand launch packages combining a brand built from scratch, a custom website or Shopify store, hosting, printed materials, and ongoing maintenance in one engagement.",
  url: `${siteUrl}/packages/launch`,
  provider: { "@id": ORGANIZATION_ID },
  areaServed: [
    { "@type": "State", name: "Ohio" },
    { "@type": "Country", name: "United States" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Launch Bundles",
    itemListElement: bundles.map((bundle) => ({
      "@type": "Offer",
      name: `${bundle.name} Launch Bundle`,
      description: bundle.tagline,
      url: `${siteUrl}/packages/launch/${bundle.slug}`,
      priceSpecification: parsePriceSpecification(
        bundle.pricePrefix ? `${bundle.pricePrefix} ${bundle.price}` : bundle.price
      ),
    })),
  },
};

/* ============================================================
   DATA: FAQ
   ============================================================ */
const faqs = [
  {
    q: "What is a launch bundle?",
    a: "A launch bundle starts a brand from scratch: logo suite, colors, fonts, icons, social cover photos, and templates, then a custom website or Shopify store, hosting, printed business cards, envelopes, and brochures, and ongoing maintenance, in one engagement with one team and one timeline. The larger bundles add positioning, packaging, signage, SEO, paid ads, and social media management.",
  },
  {
    q: "How much does a launch bundle cost?",
    a: "Ignite starts at $2,500, Velocity at $3,500, and Ascend at $4,750. Apex is custom-priced after a discovery workshop. Every price is a starting point; you get the exact number in a free, no-obligation written proposal, and every bundle includes a print kit at no extra cost.",
  },
  {
    q: "How is a launch bundle different from a website package?",
    a: "A website package is the site itself. A launch bundle builds the whole brand around it (logo suite, colors, icons, cover photos, templates, and print) plus months of maintenance, and on Velocity and up, positioning, SEO setup, analytics, ads, or social media, so everything launches together.",
  },
  {
    q: "Can a launch bundle be a Shopify store?",
    a: "Yes. Every bundle can be built as a Shopify store instead of a website: Shopify Launch with Ignite, Shopify Growth with Velocity and Ascend, and a custom Shopify theme with Apex. Shopify's monthly plan is paid directly to Shopify.",
  },
  {
    q: "What happens when the included maintenance ends?",
    a: "You can continue on any of our Maintenance Plans: Steady from $99/mo, Active from $249/mo, or Elite from $499/mo.",
  },
  {
    q: "Do launch bundles include printed materials?",
    a: "Yes. Every launch bundle includes a print kit at no additional cost. Ignite includes Print Starter (100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures). Velocity includes Print Pro, which adds letterhead, postcards, and stickers at higher quantities. Ascend and Apex include Print Complete, which adds A6 thank-you cards, presentation folders, and a vinyl banner. On a website package on its own, Print Shop is a $150 add-on.",
  },
];

const faqStructuredData = faqPage(faqs, "/packages/launch");

const breadcrumbStructuredData = breadcrumbList([
  { name: "Packages", path: "/packages" },
  { name: "Launch Bundles", path: "/packages/launch" },
]);

/* ============================================================
   COMPONENT: Launch Bundles Page
   ============================================================ */
export default function LaunchBundlesPage() {
  return (
    <>
      <JsonLd data={[offersStructuredData, breadcrumbStructuredData, faqStructuredData]} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        kicker="Brand Launch Bundles: Logo, Website & Print"
        back={{ href: "/packages", label: "All Packages" }}
        eyebrow={<>Launch Bundles &middot; From $2,500</>}
        title={
          <>
            A whole brand, from{" "}
            <em className="serif-accent text-molten-deep">scratch</em>
          </>
        }
        intro={
          <>
            <p>
              Our launch bundles build your brand from nothing: logo, colors,
              icons, and cover photos, then a website or Shopify store, hosting,
              and business cards, envelopes, and brochures in hand. One team. One
              timeline. One point of contact.
            </p>
          </>
        }
        photo="moltenAbstract"
        photoLabel="From $2,500"
      />

      {/* =============================================
          BUNDLES: four cards, a short list each. The full
          list lives on each bundle's own page.
          ============================================= */}
      <section className="py-20 lg:py-28 border-t border-ink/15">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bundles.map((b) => {
              const recommended = b.slug === "velocity";
              return (
                <div
                  key={b.slug}
                  className={`flex flex-col rounded-card border p-8 lg:p-10 ${
                    recommended ? "border-ink bg-molten-soft" : "border-ink/20 bg-paper"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">{b.name}</h2>
                    {recommended && <span className="sticker">Recommended</span>}
                  </div>
                  <p className="mt-2 text-base text-body">{b.tagline}</p>
                  <div className="mt-6">
                    {b.pricePrefix && (
                      <span className="block text-xs uppercase tracking-[0.14em] text-muted">{b.pricePrefix}</span>
                    )}
                    <div className="font-heading text-5xl font-bold tracking-[-0.04em] text-ink">{b.price}</div>
                    <FoundingPriceTag price={b.priceValue} from className="mt-3 self-start" />
                  </div>
                  <ul className="mt-8 flex-1 space-y-3 border-t border-ink/15 pt-6">
                    {b.items.slice(0, 4).map(({ label }) => (
                      <li key={label} className="flex items-start gap-3 text-base text-ink-soft">
                        <span className="text-accent-ink font-bold shrink-0" aria-hidden="true">&#10003;</span>
                        {label}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={b.slug === "apex" ? "/contact" : `/checkout?package=${b.slug}`}
                      className="btn btn-primary min-h-12 px-7"
                    >
                      {b.cta}
                    </Link>
                    <Link
                      href={`/packages/launch/${b.slug}`}
                      className="py-2 text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
                    >
                      See everything included &rarr;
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
          PRINT SHOP (INCLUDED WITH EVERY BUNDLE)
          ============================================= */}
      <PrintShopAddOn included variant="banner" trackLabel="Launch bundles: Print Shop" />

      {/* =============================================
          FAQ
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">
                Questions
              </p>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-12">
                Launch bundle FAQ
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-ink/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-ink/10">
                  <summary className="flex items-center justify-between cursor-pointer py-5 text-ink text-base font-medium hover:text-ink-soft transition-colors list-none">
                    <span className="pr-6">{faq.q}</span>
                    <span className="text-muted text-lg flex-shrink-0 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="pb-5 text-body text-base leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
            <p className="text-muted text-sm mt-10">
              Already have a website?{" "}
              <Link
                href="/packages/maintenance"
                className="text-ink border-b border-ink/20 pb-0.5 hover:border-ink transition-colors"
              >
                Website Maintenance Plans
              </Link>{" "}
              start at $99/mo.
            </p>
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-6">
              Not sure which bundle fits?
            </h2>
            <p className="text-muted text-sm mb-8 max-w-lg">
              Every Foundry Frame engagement starts with a conversation. Tell us
              where you are and where you want to go — we&apos;ll recommend the
              right bundle or build a custom scope.
            </p>
            <Link
              href="/contact"
              className="btn btn-primary"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
