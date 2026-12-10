/**
 * Shopify Tier Details - Foundry Frame
 * ======================================
 * One page per Shopify tier (/packages/shopify/launch, /growth,
 * /custom-theme): who it's for, what's included, timeline, FAQs and a
 * CTA. Content and prices live in src/lib/packages/shopify.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GoogleReviews from "@/components/GoogleReviews";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { BOOKING_URL } from "@/lib/analytics";
import {
  SHOPIFY,
  SHOPIFY_FAQS,
  SHOPIFY_MIGRATION,
  SHOPIFY_TIERS,
  getShopifyTier,
  shopifyTierHref,
} from "@/lib/packages/shopify";
import { seoTitle } from "@/lib/seo/meta";
import { AREA_SERVED, ORGANIZATION_ID, absoluteUrl, breadcrumbList, faqPage } from "@/lib/seo/schema";
import { BUILDER_HREF, OPTIONAL_CALL_LABEL, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

export const dynamicParams = false;

export function generateStaticParams() {
  return SHOPIFY_TIERS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tier = getShopifyTier(slug);
  if (!tier) return {};
  const url = shopifyTierHref(tier);

  /* Share images come from opengraph-image.tsx / twitter-image.tsx in this
     folder. This object replaces the root openGraph, so siteName and
     locale are repeated here. */
  return {
    title: seoTitle(tier.metaTitle),
    description: tier.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: tier.metaTitle,
      description: tier.metaDescription,
      url,
      type: "website",
      siteName: "Foundry Frame",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: tier.metaTitle,
      description: tier.metaDescription,
    },
  };
}

/* The general Shopify questions every tier page also answers. */
const SHARED_FAQ_QUESTIONS = ["Do I pay Shopify separately?", "Who looks after the store after launch?"];

export default async function ShopifyTierPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tier = getShopifyTier(slug);
  if (!tier) notFound();

  const path = shopifyTierHref(tier);
  const pageUrl = absoluteUrl(path);
  const faqs = [...tier.faqs, ...SHOPIFY_FAQS.filter((faq) => SHARED_FAQ_QUESTIONS.includes(faq.q))];
  const others = SHOPIFY_TIERS.filter((t) => t.slug !== tier.slug);
  const isCustom = tier.slug === "custom-theme";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: tier.name,
      serviceType: "Shopify Store Design & Development",
      category: "E-commerce",
      url: pageUrl,
      description: tier.metaDescription,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: AREA_SERVED,
      offers: {
        "@type": "Offer",
        name: tier.name,
        url: pageUrl,
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: tier.price,
          priceCurrency: "USD",
        },
      },
    },
    breadcrumbList([
      { name: "Packages", path: "/packages" },
      { name: "Shopify Stores", path: SHOPIFY.href },
      { name: tier.name, path },
    ]),
    faqPage(faqs, path),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* =============================================
          HERO with a price card
          ============================================= */}
      <PageHero
        back={{ href: SHOPIFY.href, label: "Shopify Stores" }}
        eyebrow={<>Shopify Store Package</>}
        titleClassName="text-4xl sm:text-5xl lg:text-6xl"
        title={
          <>
            {tier.name}
            <span className="sr-only">: </span>
            <span className="block mt-5 text-2xl sm:text-3xl text-body font-semibold tracking-[-0.02em] leading-tight">
              {tier.headline}
            </span>
          </>
        }
        intro={
          <>
            {tier.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </>
        }
        photo="shopOwners"
        aside={
          <div className="rounded-card border border-line bg-paper p-8">
            {tier.badge && <span className="sticker mb-4">{tier.badge}</span>}
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{tier.pricePrefix}</p>
            <p className="font-heading text-6xl font-bold tracking-[-0.04em] text-ink">{tier.priceLabel}</p>
            <dl className="mt-6 space-y-3 border-t border-ink/15 pt-5 text-base">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Launch</dt>
                <dd className="font-semibold text-ink">{tier.timeline}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Platform</dt>
                <dd className="font-semibold text-ink">Your own Shopify account</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Store move</dt>
                <dd className="font-semibold text-ink">+{SHOPIFY_MIGRATION.priceLabel}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3">
              <Link href={PROPOSAL_HREF} data-track={`${tier.name} hero: proposal`} className="btn btn-primary min-h-13 justify-center">
                {isCustom ? "Request a custom quote" : PROPOSAL_CTA_LABEL} &rarr;
              </Link>
              <Link href={BUILDER_HREF} data-track={`${tier.name} hero: builder`} className="btn btn-glass min-h-13 justify-center">
                Build your package
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">Shopify&apos;s own plan is separate and paid to Shopify.</p>
          </div>
        }
      />

      {/* =============================================
          WHAT'S INCLUDED + WHO IT'S FOR
          ============================================= */}
      <section aria-labelledby="included-heading" className="py-20 lg:py-28 border-t border-ink/15">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7">
            <span className="eyebrow">What&apos;s included</span>
            <h2 id="included-heading" className="mt-4 font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05]">
              Everything in {tier.name}
            </h2>
            <ul className="mt-10 border-t border-ink/15">
              {tier.includes.map((item) => (
                <li key={item} className="flex items-start gap-4 border-b border-ink/15 py-4 text-lg text-ink-soft">
                  <span className="text-accent-ink font-bold shrink-0" aria-hidden="true">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-card bg-sand/70 p-8">
              <h2 className="font-heading text-2xl font-bold text-ink">Who it&apos;s for</h2>
              <p className="mt-3 text-lg leading-relaxed text-body">{tier.bestFor}.</p>
            </div>
            <div className="rounded-card bg-sand/70 p-8">
              <h2 className="font-heading text-2xl font-bold text-ink">How it runs</h2>
              <ol className="mt-4 space-y-3 text-base leading-relaxed text-body">
                <li><span className="font-semibold text-ink">1. Plan.</span> Tell us what you sell and get a written plan and firm price.</li>
                <li><span className="font-semibold text-ink">2. Build.</span> We build in a development store and load your products.</li>
                <li><span className="font-semibold text-ink">3. Launch.</span> We test real orders, connect your domain, and hand it over in about {tier.timeline}.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* =============================================
          COMPARE: the other tiers
          ============================================= */}
      <section aria-labelledby="compare-heading" className="py-20 lg:py-28 border-t border-ink/15 bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <span className="eyebrow">Compare</span>
          <h2 id="compare-heading" className="mt-4 font-heading font-bold text-ink text-3xl sm:text-4xl tracking-[-0.035em] leading-[1.1]">
            Other Shopify packages
          </h2>
          <ul className="mt-10 border-t border-ink/20">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={shopifyTierHref(t)}
                  data-track={`${tier.name} compare: ${t.name}`}
                  className="group grid grid-cols-12 items-center gap-x-4 gap-y-1 border-b border-ink/20 px-3 py-6 transition-colors hover:bg-canvas sm:px-5"
                >
                  <span className="col-span-12 sm:col-span-7">
                    <span className="block font-heading text-2xl font-bold tracking-tight text-ink">{t.name}</span>
                    <span className="mt-1 block text-base text-body">{t.summary}</span>
                  </span>
                  <span className="col-span-6 sm:col-span-2 text-base text-body">{t.timeline}</span>
                  <span className="col-span-5 sm:col-span-2 text-right font-heading text-xl font-bold text-ink">{t.priceLabel}</span>
                  <span aria-hidden="true" className="col-span-1 justify-self-end text-xl text-ink transition-transform group-hover:translate-x-1">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-body">
            Starting a brand from scratch? Every{" "}
            <Link href="/packages/launch" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              launch bundle
            </Link>{" "}
            can be built as a Shopify store, with your logo and print included.
          </p>
        </div>
      </section>

      {/* =============================================
          FAQ
          ============================================= */}
      <section aria-labelledby="faq-heading" className="py-20 lg:py-28 border-t border-ink/15">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Questions</span>
              <h2 id="faq-heading" className="mt-4 mb-10 font-heading font-bold text-ink text-3xl sm:text-4xl tracking-[-0.035em]">
                {tier.name} FAQ
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-ink/15">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-ink/15">
                  <summary className="flex items-center justify-between cursor-pointer py-5 text-ink text-base font-medium list-none">
                    <span className="pr-6">{faq.q}</span>
                    <span aria-hidden="true" className="text-muted text-lg shrink-0 transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-5 text-body text-base leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoogleReviews />

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-20 lg:py-28 border-t border-ink/15 bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 [&>*]:max-w-3xl">
          <h2 className="font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05]">
            Ready to open your store?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            Tell us what you sell and get a written plan with the scope, price and timeline. No call needed.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href={PROPOSAL_HREF} data-track={`${tier.name} CTA: proposal`} className="btn btn-primary min-h-14 px-8 text-base text-center">
              {PROPOSAL_CTA_LABEL}
            </Link>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-track={`${tier.name} CTA: call`} className="btn btn-glass min-h-14 px-8 text-base text-center">
              {OPTIONAL_CALL_LABEL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
