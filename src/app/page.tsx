/**
 * Homepage - Foundry Frame
 * =========================
 * Calm and editorial, in the spirit of studio sites like Atlas Branding:
 * one short headline, one idea per section, one call to action per section,
 * and plenty of whitespace. Foundry Frame's ink, paper and molten brass
 * colors are unchanged.
 *
 *   1. Hero: a short headline, one sentence, one button, a demo site
 *   2. Selected work: case studies from the CMS (demo sites until then)
 *   3. What we do: four plain columns (lib/home-content.ts)
 *   4. Website packages as a simple price list
 *   5. How we work: four steps
 *   6. Kind words: Google reviews
 *   7. A contact form to start a project
 *
 * Prices come from lib/packages and site-facts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { BrowserDemo, PhoneDemo } from "@/components/DemoSiteMockups";
import HowWeWork from "@/components/HowWeWork";
import FadeIn from "@/components/motion/FadeIn";
import WorkCard from "@/components/WorkCard";
import { BOOKING_URL } from "@/lib/analytics";
import { getPublishedCaseStudies } from "@/lib/cms/public-data";
import { CAPABILITIES, HERO_PRIMARY_CTA } from "@/lib/home-content";
import { getWebsitePackage, websitePackages } from "@/lib/packages/website";
import {
  BUILDER_HREF,
  SPARK_MONTHLY,
  GOOGLE_REVIEWS,
  HOSTING_PROVIDER,
  OPTIONAL_CALL_LABEL,
  OPTIONAL_CALL_MINUTES,
  SPARK_PRICE,
} from "@/lib/site-facts";

/* Case studies come from the CMS. Admin saves refresh the
   page right away (lib/cms/revalidate.ts); this is the fallback. */
export const revalidate = 60;

/* Launch timelines come from the package data, so the homepage, its share
   text, and the package pages can't disagree. */
const sparkTimeline = getWebsitePackage("spark")!.timeline;
const timelineWeeks = websitePackages.flatMap((pkg) =>
  /^\d+–\d+ weeks$/.test(pkg.timeline) ? pkg.timeline.match(/\d+/g)!.map(Number) : []
);
/** Fastest to slowest priced tier, e.g. "4–12". */
const launchWeeksRange = `${Math.min(...timelineWeeks)}–${Math.max(...timelineWeeks)}`;
const shareDescription = `Custom websites from $${SPARK_PRICE.toLocaleString("en-US")} or $${SPARK_MONTHLY.monthly}/mo, bought online in about 10 minutes. The Spark goes live in ${sparkTimeline}. No meetings required.`;

export const metadata: Metadata = {
  title: { absolute: "Foundry Frame | Ohio Web Design & Branding Agency" },
  description: `Ohio web design for busy small business owners. Custom websites from $${SPARK_PRICE.toLocaleString("en-US")} or $${SPARK_MONTHLY.monthly}/mo: pick a package, send one form, and check out online. No meetings.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Foundry Frame | Ohio Web Design & Branding Agency",
    description: shareDescription,
    url: "/",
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
    title: "Foundry Frame | Ohio Web Design & Branding Agency",
    description: shareDescription,
    images: ["/twitter-image"],
  },
};


/* One shared look for section headings keeps the page calm and consistent. */
const H2 = "mt-4 max-w-3xl font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05]";
const SECTION = "py-24 lg:py-32";
const WRAP = "max-w-[1200px] mx-auto px-6 lg:px-10";

export default async function Home() {
  const spark = getWebsitePackage("spark")!;
  const studies = await getPublishedCaseStudies(4);
  /* Google reviews only, word for word from the profile. */
  const kindWords = GOOGLE_REVIEWS.map((r) => ({
    id: `google:${r.author}`,
    quote: r.quote,
    name: r.author,
    rating: r.rating as number,
  })).slice(0, 2);

  return (
    <>
      {/* =============================================
          HERO — short headline, one sentence, one button
          ============================================= */}
      <section className="pt-40 pb-20 lg:pt-52 lg:pb-28">
        <div className={WRAP}>
          {/* Static (no FadeIn) so the headline, the page's LCP element, paints immediately. */}
          <h1 className="max-w-4xl font-heading font-bold text-ink text-5xl sm:text-6xl lg:text-7xl tracking-[-0.04em] leading-[1.02]">
            <span className="block mb-6 text-base sm:text-lg font-semibold tracking-normal text-muted leading-snug">
              Foundry Frame<span className="sr-only">{": "}</span>
              <span aria-hidden="true" className="mx-2 text-molten-deep before:content-['/']" />
              Ohio Web Design &amp; Branding Agency
              <span className="sr-only">{" — "}</span>
            </span>
            Websites that bring in{" "}
            <em className="serif-accent text-molten-deep">more customers.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-body text-xl leading-relaxed">
            Custom websites, logos and print for small businesses. Pick a
            package, fill out one form, and check out online. No sales calls.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={HERO_PRIMARY_CTA.href} data-track="Home hero: start a project" className="btn btn-primary min-h-14 px-8 text-base">
              {HERO_PRIMARY_CTA.label} <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={`/packages/website/${spark.slug}`}
              data-track="Home hero: The Spark"
              className="text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
            >
              Websites from {spark.price} &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative isolate overflow-hidden rounded-panel border-[1.5px] border-ink bg-sand aspect-[4/3] sm:aspect-[16/9]">
            <div aria-hidden="true" className="paper-grid absolute inset-0 -z-10" />
            <div className="absolute left-[6%] right-[6%] top-[8%] h-[56%] sm:left-[10%] sm:right-auto sm:w-[58%] sm:h-[80%] lg:left-[14%]">
              <BrowserDemo preload />
            </div>
            <div className="absolute bottom-[6%] right-[8%] aspect-[9/17] w-[30%] sm:w-[18%] lg:right-[14%] lg:w-[14%]">
              <PhoneDemo />
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          SELECTED WORK
          ============================================= */}
      <section id="work" aria-labelledby="work-heading" className={`${SECTION} border-t border-ink/15 scroll-mt-28`}>
        <div className={WRAP}>
          <FadeIn className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Our work</span>
              <h2 id="work-heading" className={H2}>Recent projects</h2>
            </div>
            <Link href="/case-studies" data-track="Home work: see all" className="text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              See all work &rarr;
            </Link>
          </FadeIn>

          {studies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {studies.map((study) => (
                <WorkCard key={study.id} study={study} />
              ))}
            </div>
          ) : (
            /* No published case studies yet: show the demo builds instead. */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 aspect-[16/10]">
                <BrowserDemo />
              </div>
              <div className="md:col-span-4 flex items-end justify-center rounded-panel border-[1.5px] border-ink bg-sand p-8">
                <div className="aspect-[9/17] w-1/2 md:w-3/4">
                  <PhoneDemo />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =============================================
          WHAT WE DO — four plain columns
          ============================================= */}
      <section id="capabilities" aria-labelledby="capabilities-heading" className={`${SECTION} border-t border-ink/15 bg-paper scroll-mt-28`}>
        <div className={WRAP}>
          <FadeIn className="mb-14">
            <span className="eyebrow">What we do</span>
            <h2 id="capabilities-heading" className={H2}>
              Your website and brand, <em className="serif-accent text-molten-deep">one studio.</em>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="flex flex-col">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-ink">{cap.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-body">{cap.blurb}</p>
                <Link
                  href={cap.href}
                  data-track={`Home capabilities: ${cap.title}`}
                  className="mt-3 inline-flex items-center gap-2 py-2 text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
                >
                  {cap.cta} <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          WEBSITE PACKAGES — a simple price list
          ============================================= */}
      <section id="packages" aria-labelledby="packages-heading" className={`${SECTION} border-t border-ink/15 scroll-mt-28`}>
        <div className={WRAP}>
          <FadeIn className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Website packages</span>
              <h2 id="packages-heading" className={H2}>Pick a package. Start today.</h2>
              <p className="mt-5 max-w-xl text-body text-lg leading-relaxed">
                Every site is designed from scratch and hand-coded. Start small
                with The Spark and grow from there.
              </p>
            </div>
            <Link href="/packages/website" className="text-base font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Compare all packages &rarr;
            </Link>
          </FadeIn>

          <ul className="border-t border-ink/20">
            {websitePackages.map((pkg) => {
              const featured = pkg.slug === "spark";
              return (
                <li key={pkg.slug}>
                  <Link
                    href={`/packages/website/${pkg.slug}`}
                    data-track={`Home packages: ${pkg.name}`}
                    className={`group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-b border-ink/20 px-3 py-7 transition-colors sm:px-5 ${
                      featured ? "bg-molten-soft" : "hover:bg-paper"
                    }`}
                  >
                    <span className="col-span-12 sm:col-span-6">
                      <span className="block font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        {pkg.name}
                        {pkg.badge && (
                          <span className="ml-3 align-middle text-xs font-semibold uppercase tracking-[0.12em] text-molten-deep">
                            {pkg.badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-base text-body">{pkg.headline}</span>
                    </span>
                    <span className="col-span-6 sm:col-span-3 text-base text-body">Live in {pkg.timeline}</span>
                    <span className="col-span-5 sm:col-span-2 text-right font-heading text-2xl font-bold tracking-tight text-ink">
                      {pkg.price}
                    </span>
                    <span aria-hidden="true" className="col-span-1 justify-self-end text-xl text-ink transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-body">
            Hosted on {HOSTING_PROVIDER}. Need a logo and print too? See{" "}
            <Link href="/packages/launch" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Launch Bundles
            </Link>
            , or{" "}
            <Link href={BUILDER_HREF} className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              build your own package
            </Link>
            .
          </p>
        </div>
      </section>

      {/* =============================================
          HOW WE WORK
          ============================================= */}
      <HowWeWork proposalHref="#start" trackLabel="Home how we work" />

      {/* =============================================
          KIND WORDS
          ============================================= */}
      {kindWords.length > 0 && (
        <section aria-labelledby="kind-words-heading" className={`${SECTION} border-t border-ink/15`}>
          <div className={WRAP}>
            <span className="eyebrow">Kind words</span>
            <h2 id="kind-words-heading" className="sr-only">What clients say</h2>
            <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-2">
              {kindWords.map((item) => (
                <figure key={item.id}>
                  <blockquote className="font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-snug text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex flex-wrap items-center gap-3 text-base">
                    <span className="font-semibold text-ink">{item.name}</span>
                    <span className="text-muted">Google review</span>
                    {item.rating > 0 && (
                      <span className="text-molten-deep tracking-[0.15em]" role="img" aria-label={`${item.rating} out of 5 stars`}>
                        {"★".repeat(item.rating)}
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =============================================
          START A PROJECT (CONTACT FORM)
          ============================================= */}
      <section id="start" aria-labelledby="start-heading" className={`${SECTION} border-t border-ink/15 bg-paper scroll-mt-28`}>
        <div className={WRAP}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <FadeIn className="lg:col-span-5">
              <span className="eyebrow">Start a project</span>
              <h2 id="start-heading" className={H2}>
                Tell us what you&apos;re <em className="serif-accent text-molten-deep">building.</em>
              </h2>
              <p className="mt-6 text-body text-lg leading-relaxed">
                Websites start at {spark.price}. The Spark goes live in {spark.timeline}; larger builds
                take up to {launchWeeksRange.split("–")[1]} weeks. James replies in writing with next steps and a proposal.
              </p>
              <p className="mt-4 text-body text-lg leading-relaxed">
                Rather talk it through? Book an optional {OPTIONAL_CALL_MINUTES}-minute call.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="Home start: optional call"
                className="btn btn-glass mt-8 min-h-13 px-7"
              >
                {OPTIONAL_CALL_LABEL}
              </a>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-7">
              <div className="rounded-card border-[1.5px] border-ink bg-canvas p-6 sm:p-8 text-ink">
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
