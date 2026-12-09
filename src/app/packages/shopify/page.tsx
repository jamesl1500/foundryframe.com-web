/**
 * Shopify Stores - Foundry Frame
 * ================================
 * Shopify store builds (Launch, Growth, Custom Theme), the migration
 * add-on, store care, and the Shopify option inside every launch bundle.
 * Content lives in src/lib/packages/shopify.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import GoogleReviews from "@/components/GoogleReviews";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { BOOKING_URL } from "@/lib/analytics";
import { PRINT_SHOP } from "@/lib/packages/print-shop";
import { SHOPIFY, SHOPIFY_FAQS, SHOPIFY_MIGRATION, SHOPIFY_TIERS } from "@/lib/packages/shopify";
import {
  AREA_SERVED,
  ORGANIZATION_ID,
  absoluteUrl,
  breadcrumbList,
  faqPage,
  webPage,
} from "@/lib/seo/schema";
import { PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

const path = SHOPIFY.href;

export const metadata: Metadata = {
  title: { absolute: SHOPIFY.metaTitle },
  description: SHOPIFY.metaDescription,
  alternates: { canonical: path },
  openGraph: {
    title: SHOPIFY.metaTitle,
    description: SHOPIFY.metaDescription,
    url: path,
    type: "website",
    siteName: "Foundry Frame",
    locale: "en_US",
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
    title: SHOPIFY.metaTitle,
    description: SHOPIFY.metaDescription,
    images: ["/twitter-image"],
  },
};

const steps = [
  {
    step: "Tell us about your store",
    description:
      "Share what you sell, how many products you have, and where you sell today. You get a written proposal with the scope, price, and timeline.",
  },
  {
    step: "Design around your brand",
    description:
      "We style the theme, or design custom sections, around your logo, colors, and product photos, and you approve the homepage before we build the rest.",
  },
  {
    step: "Products, payments, and shipping",
    description:
      "We load your products and collections, connect payments, shipping, and taxes, and move your old store over if you have one.",
  },
  {
    step: "Launch and hand over",
    description:
      "We test checkout end to end, connect your domain, go live, and walk you through running the store day to day. The store is yours.",
  },
];

const care = [
  { name: "Steady", price: "$99/mo", note: "App and theme updates, monthly checks, fixes" },
  { name: "Active", price: "$249/mo", note: "Plus a dev hour and 2 product or content updates a month" },
  { name: "Elite", price: "$499/mo", note: "Plus 3 dev hours, 6 updates a month, and priority support" },
];

export default function ShopifyPage() {
  const pageUrl = absoluteUrl(path);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Shopify Store Design & Setup",
      serviceType: "Shopify Development",
      category: "E-commerce",
      url: pageUrl,
      description: SHOPIFY.summary,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: AREA_SERVED,
      offers: [
        ...SHOPIFY_TIERS.map((tier) => ({
          "@type": "Offer",
          name: tier.name,
          url: pageUrl,
          description: tier.summary,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: String(tier.price),
            priceCurrency: "USD",
          },
        })),
        {
          "@type": "Offer",
          name: SHOPIFY_MIGRATION.name,
          url: pageUrl,
          description: SHOPIFY_MIGRATION.summary,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: String(SHOPIFY_MIGRATION.price),
            priceCurrency: "USD",
          },
        },
      ],
    },
    webPage("WebPage", {
      path,
      name: SHOPIFY.metaTitle,
      description: SHOPIFY.metaDescription,
      extra: { mainEntity: { "@id": `${pageUrl}#service` } },
    }),
    breadcrumbList([
      { name: "Packages", path: "/packages" },
      { name: "Shopify Stores", path },
    ]),
    faqPage(SHOPIFY_FAQS, path),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        back={{ href: "/packages", label: "All Packages" }}
        kicker="Shopify Store Design, Setup & Migration"
        eyebrow={<>New &middot; Shopify Stores</>}
        title={
          <>
            Shopify stores, <em className="serif-accent text-molten-deep">built to sell.</em>
          </>
        }
        intro={
          <>
            <p>
              We design, set up, and launch Shopify stores for small businesses and product brands, from{" "}
              <span className="font-semibold text-ink">{SHOPIFY_TIERS[0].priceLabel}</span>. Your store, your
              account, your brand, with products, payments, and shipping ready on day one.
            </p>
            <p className="text-base">
              Starting a brand from scratch? Every{" "}
              <Link href="/packages/launch" className="font-semibold text-molten-deep underline underline-offset-4">
                launch bundle
              </Link>{" "}
              can be built as a Shopify store, with your logo, brand kit, and printed pieces included.
            </p>
          </>
        }
        photo="shopOwners"
      />

      {/* =============================================
          TIERS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">Shopify Packages</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-6 max-w-4xl">
            Three ways to open your store
          </h2>
          <p className="text-body text-lg leading-relaxed mb-14 max-w-2xl">
            Every store is styled to your brand and tested end to end before launch. Shopify&apos;s own monthly plan
            is separate and paid directly to Shopify.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {SHOPIFY_TIERS.map((tier) => (
              <div key={tier.id} className="glass-card rounded-card p-8 flex flex-col">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-ink font-heading font-bold text-2xl">{tier.name}</h3>
                  {tier.badge && <span className="sticker">{tier.badge}</span>}
                </div>
                <p className="text-xs uppercase tracking-widest text-muted">{tier.pricePrefix}</p>
                <p className="text-4xl font-heading font-bold tracking-[-0.04em] text-molten-deep">{tier.priceLabel}</p>
                <p className="mt-1 text-xs text-muted">{tier.timeline}</p>
                <p className="mt-4 text-body text-sm leading-relaxed">{tier.summary}</p>
                <ul className="mt-5 space-y-1.5">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span aria-hidden="true" className="text-accent-ink font-bold">&#10003;</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-xs text-muted">Best for: {tier.bestFor}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-card border-[1.5px] border-ink bg-paper p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-heading font-bold text-lg text-ink">Moving an existing store?</h3>
                <p className="font-heading font-bold text-ink whitespace-nowrap">+{SHOPIFY_MIGRATION.priceLabel}</p>
              </div>
              <p className="mt-2 text-sm text-body leading-relaxed">{SHOPIFY_MIGRATION.summary}</p>
            </div>
            <div className="rounded-card border-[1.5px] border-ink bg-paper p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-heading font-bold text-lg text-ink">Packaging, cards, and inserts</h3>
                <p className="font-heading font-bold text-ink whitespace-nowrap">+{PRINT_SHOP.priceLabel}</p>
              </div>
              <p className="mt-2 text-sm text-body leading-relaxed">
                Add{" "}
                <Link href={PRINT_SHOP.href} className="font-semibold text-ink underline underline-offset-4">
                  Print Shop
                </Link>{" "}
                for business cards, envelopes, brochures, and more in your brand. Stickers, product labels, and
                thank-you cards come in the bigger print kits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          HOW IT WORKS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-6">From idea to first order</h2>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              We build in a Shopify development store, then transfer it to your account at launch.
            </p>
          </div>
          <ol className="lg:col-span-8 border-t border-ink/10">
            {steps.map((item, i) => (
              <li key={item.step} className="grid grid-cols-[3rem_1fr] gap-4 py-6 border-b border-ink/10">
                <span className="text-xs font-mono text-body pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-ink font-heading font-bold text-lg mb-2">{item.step}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =============================================
          STORE CARE
          ============================================= */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">After Launch</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-4 max-w-3xl">
            Keep the store running with a Maintenance Plan
          </h2>
          <p className="text-body mb-10 max-w-2xl">
            Shopify hosts your store, so there&apos;s no hosting fee from us. Your plan covers updates, fixes, and new
            products.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {care.map((plan) => (
              <Link key={plan.name} href="/packages/maintenance" className="glass-card rounded-card p-6 flex flex-col">
                <span className="font-heading font-bold text-lg text-ink">{plan.name}</span>
                <span className="font-heading font-bold text-molten-deep">{plan.price}</span>
                <span className="mt-2 text-sm text-muted">{plan.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          FAQ
          ============================================= */}
      <section className="py-24 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">Questions</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-12">Shopify FAQ</h2>
          <div className="border-t border-ink/10">
            {SHOPIFY_FAQS.map((faq) => (
              <details key={faq.q} className="group border-b border-ink/10">
                <summary className="flex items-center justify-between cursor-pointer py-5 text-ink text-sm font-medium hover:text-ink-soft transition-colors list-none">
                  <span className="pr-6">{faq.q}</span>
                  <span className="text-muted text-lg flex-shrink-0 transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-5 text-body text-sm leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews />

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6">Next Step</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-6">
              Open your store.
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-10 max-w-lg">
              Tell us what you sell and get a written proposal with the scope, price, and timeline. No call needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={PROPOSAL_HREF} data-track="Shopify CTA: proposal" className="btn btn-primary text-center">
                {PROPOSAL_CTA_LABEL}
              </Link>
              <Link href="/packages/builder" data-track="Shopify CTA: builder" className="btn btn-glass text-center">
                Build Your Package
              </Link>
            </div>
            <p className="mt-6 text-muted text-xs">
              Prefer to talk?{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                Book a 15-min call
              </a>{" "}
              or{" "}
              <a href="tel:+12168897822" className="underline hover:text-ink">
                call (216) 889-7822
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
