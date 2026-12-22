/**
 * Homepage - Foundry Frame
 * =========================
 * Independent-studio layout: giant condensed type, a moving strip of
 * imagery, a bold statement that trails off into a lighter serif, a big
 * staggered work grid, and the services as full-width panels that stack
 * over each other as you scroll. Brass stays the one accent color.
 *
 *   1. Hero: giant condensed headline, one paragraph, two buttons
 *   2. Image strip + "building for" ticker
 *   3. The studio: one statement, what we build / who we build for
 *   4. Selected work: case studies from the CMS (demo sites until then)
 *   5. Services: stacked panels (lib/home-content.ts)
 *   6. Three ways to buy (components/OfferChoices)
 *   7. Meet James
 *   8. How we work
 *   9. Kind words: Google reviews
 *  10. Free website audit
 *  11. A contact form to start a project
 *
 * The lead offer (see your homepage before you pay, /free-homepage) sits in
 * the hero and in its own band under the image strip.
 *
 * Prices come from lib/packages and site-facts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import AuditCallout from "@/components/AuditCallout";
import ContactForm from "@/components/ContactForm";
import { BrowserDemo, PhoneDemo } from "@/components/DemoSiteMockups";
import HowWeWork from "@/components/HowWeWork";
import FadeIn from "@/components/motion/FadeIn";
import Image from "next/image";
import ImageStrip from "@/components/ImageStrip";
import Marquee from "@/components/motion/Marquee";
import OfferChoices from "@/components/OfferChoices";
import WorkCard from "@/components/WorkCard";
import { BOOKING_URL } from "@/lib/analytics";
import { getPublishedCaseStudies } from "@/lib/cms/public-data";
import { CAPABILITIES, HERO_PRIMARY_CTA, IMAGE_STRIP, TICKER_ITEMS } from "@/lib/home-content";
import { getWebsitePackage, websitePackages } from "@/lib/packages/website";
import {
  BUILDER_HREF,
  FREE_HOMEPAGE_CTA,
  FREE_HOMEPAGE_HREF,
  FREE_HOMEPAGE_SPOTS,
  FREE_HOMEPAGE_STEPS,
  PHONE_HREF,
  PHONE_PROMPT,
  SPARK_MONTHLY,
  GOOGLE_REVIEWS,
  HOSTING_PROVIDER,
  OPTIONAL_CALL_LABEL,
  OPTIONAL_CALL_MINUTES,
  SPARK_PRICE,
} from "@/lib/site-facts";
import RiskFreePromise from "@/components/RiskFreePromise";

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
const shareDescription = `Custom websites from $${SPARK_PRICE.toLocaleString("en-US")} or $${SPARK_MONTHLY.monthly}/mo. Home-service businesses can see their homepage design before paying. The Spark goes live in ${sparkTimeline}.`;

export const metadata: Metadata = {
  title: { absolute: "Foundry Frame | Ohio Web Design & Branding Agency" },
  description: `Ohio web design for contractors, trades and local businesses. Custom websites from $${SPARK_PRICE.toLocaleString("en-US")} or $${SPARK_MONTHLY.monthly}/mo. See your homepage before you pay.`,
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


const SECTION = "py-24 lg:py-36";
const WRAP = "max-w-[1400px] mx-auto px-6 lg:px-10";
/* Giant condensed section titles */
const DISPLAY_H2 = "font-display text-ink text-[4.25rem] sm:text-8xl lg:text-[10rem]";
const TEXT_LINK = "inline-block py-1 link-draw text-base font-medium text-ink hover:text-molten-deep";

/* Services panels stack over each other as you scroll; each gets its own tint. */
const PANEL_TINTS = ["bg-sand", "bg-clay", "bg-sage", "bg-ink text-white on-dark"] as const;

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
          HERO — giant condensed type
          ============================================= */}
      <section className="pt-32 pb-14 sm:pt-36 lg:pt-44 lg:pb-20">
        <div className={WRAP}>
          {/* Mono label row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-xs uppercase tracking-[0.06em] text-ink-soft">
            <span>Web design &amp; branding studio</span>
            <span className="hidden sm:inline">Lorain, Ohio</span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-molten motion-safe:animate-ping opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-molten" />
              </span>
              Booking new projects
            </span>
          </div>

          {/* Static (no FadeIn) so the headline, the page's LCP element, paints immediately. */}
          <h1 className="mt-10 lg:mt-14 font-display text-ink text-[16.5vw] sm:text-[13vw] lg:text-[10.5rem] xl:text-[13rem] min-[1400px]:text-[14.5rem]">
            <span className="block mb-6 lg:mb-8 font-mono text-xs sm:text-sm font-normal normal-case tracking-[0.04em] leading-snug text-muted [font-stretch:100%]">
              Foundry Frame<span className="sr-only">{": "}</span>
              <span aria-hidden="true" className="mx-2 text-molten-deep before:content-['/']" />
              Ohio Web Design &amp; Branding Agency
              <span className="sr-only">{" — "}</span>
            </span>
            Websites that <br className="hidden sm:block" />
            bring in{" "}
            <em className="serif-accent text-trail">more customers.</em>
          </h1>

          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <p className="lg:col-span-5 text-lg sm:text-xl leading-relaxed text-body">
              Custom websites for contractors, landscapers, cleaners and other
              local businesses. See your new homepage before you pay a dollar.
              Love it, and it&apos;s ${SPARK_MONTHLY.monthly}/mo or {spark.price}. Don&apos;t, and
              you owe nothing.
            </p>
            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-2 sm:flex-row lg:justify-end [&>*]:whitespace-nowrap">
              <Link href={HERO_PRIMARY_CTA.href} data-track="Home hero: start a project" className="btn btn-primary min-h-14 px-7 text-base">
                {HERO_PRIMARY_CTA.label} <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/pricing"
                data-track="Home hero: pricing"
                className="btn btn-glass min-h-14 px-7 text-base"
              >
                See pricing
              </Link>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-line font-mono text-xs uppercase tracking-[0.06em] text-ink-soft">
            <li className="border-b sm:border-b-0 sm:border-r border-line py-4 sm:pr-6">(01) Hand-coded, never a template</li>
            <li className="border-b sm:border-b-0 sm:border-r border-line py-4 sm:px-6">(02) Live in {spark.timeline}</li>
            <li className="py-4 sm:pl-6">(03) You own everything</li>
          </ul>
        </div>
      </section>

      {/* =============================================
          IMAGE STRIP + WHO WE BUILD FOR
          ============================================= */}
      <section aria-label="Studio work and who we build for" className="pb-6">
        <ImageStrip items={IMAGE_STRIP} />
        <div className="mt-16 border-y border-line">
          <Marquee
            duration={45}
            className="py-6 sm:py-8"
            itemClassName="font-display text-5xl sm:text-7xl text-ink"
            separator={<span className="mx-6 sm:mx-10 text-molten text-3xl sm:text-5xl">/</span>}
            items={TICKER_ITEMS.map((item) => <span key={item}>{item}</span>)}
          />
        </div>
      </section>

      {/* =============================================
          THE LEAD OFFER — see your homepage first
          ============================================= */}
      <section aria-labelledby="free-homepage-heading" className="pt-24 lg:pt-32">
        <div className={WRAP}>
          <div className="rounded-panel border border-line bg-molten-soft p-7 sm:p-12 lg:p-16">
            <span className="eyebrow">For home-service businesses</span>
            <h2 id="free-homepage-heading" className="mt-5 max-w-4xl font-heading font-bold text-ink text-4xl sm:text-6xl leading-[1] tracking-[-0.035em]">
              See it first. <em className="serif-accent text-molten-deep">Then decide.</em>
            </h2>
            <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ink/15 pt-8">
              {FREE_HOMEPAGE_STEPS.map((step, i) => (
                <li key={step.title}>
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-body">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={FREE_HOMEPAGE_HREF} data-track="Home offer: free homepage" className="btn btn-primary min-h-14 px-7 text-base">
                {FREE_HOMEPAGE_CTA} <span aria-hidden="true">&rarr;</span>
              </Link>
              <a href={PHONE_HREF} data-track="Home offer: phone" className={TEXT_LINK}>
                {PHONE_PROMPT}
              </a>
              <span className="text-base text-body">{FREE_HOMEPAGE_SPOTS} businesses a month. No card needed.</span>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          THE STUDIO — one statement
          ============================================= */}
      <section aria-labelledby="studio-heading" className={SECTION}>
        <div className={WRAP}>
          <FadeIn>
            <span className="eyebrow">The studio</span>
            <h2
              id="studio-heading"
              className="mt-8 max-w-6xl font-heading font-semibold text-ink text-[2.4rem] sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-[-0.035em]"
            >
              A small studio for businesses ready to be noticed.{" "}
              <em className="serif-accent text-trail">
                Websites, logos, Shopify stores and print, made by one person you can actually talk to.
              </em>
            </h2>
          </FadeIn>
          <div className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-line pt-8">
            <div>
              <p className="eyebrow">What we build</p>
              <p className="mt-4 text-base leading-relaxed text-body">
                Custom websites, Shopify stores, logos and brand systems, and the
                business cards and brochures that carry them.
              </p>
            </div>
            <div>
              <p className="eyebrow">Who we build for</p>
              <p className="mt-4 text-base leading-relaxed text-body">
                Home-service businesses first: contractors, landscapers,
                cleaners and trades. Shops, cafés and salons are welcome too.
              </p>
            </div>
            <div className="lg:col-span-2 flex lg:justify-end items-start">
              <Link href="/about" data-track="Home meet: about" className={TEXT_LINK}>
                Meet the studio &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          SELECTED WORK — big staggered grid
          ============================================= */}
      <section id="work" aria-labelledby="work-heading" className={`${SECTION} pt-0 scroll-mt-28`}>
        <div className={WRAP}>
          <FadeIn className="mb-14 lg:mb-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 id="work-heading" className={DISPLAY_H2}>
              Selected work
              {studies.length > 0 && (
                <sup className="ml-2 align-top font-mono text-sm sm:text-base font-normal text-molten-deep [font-stretch:100%]">
                  {String(studies.length).padStart(2, "0")}
                </sup>
              )}
            </h2>
            <Link href="/case-studies" data-track="Home work: see all" className={TEXT_LINK}>
              See all work &rarr;
            </Link>
          </FadeIn>

          {studies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-16">
              {studies.map((study, i) => (
                <div key={study.id} className={i % 2 ? "md:mt-32" : ""}>
                  <WorkCard study={study} index={i} />
                </div>
              ))}
            </div>
          ) : (
            /* No published case studies yet: show the demo builds instead. */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 aspect-[16/10]">
                <BrowserDemo />
              </div>
              <div className="md:col-span-4 md:mt-32 flex items-end justify-center rounded-panel bg-sand p-8">
                <div className="aspect-[9/17] w-1/2 md:w-3/4">
                  <PhoneDemo />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =============================================
          SERVICES — panels that stack as you scroll
          ============================================= */}
      <section id="capabilities" aria-labelledby="capabilities-heading" className="pt-24 lg:pt-36 scroll-mt-28">
        <div className={WRAP}>
          <FadeIn className="text-center">
            <span className="eyebrow">What we do</span>
            <h2 id="capabilities-heading" className={`mt-6 ${DISPLAY_H2}`}>
              Services
            </h2>
          </FadeIn>
        </div>
        <div className="mt-14 lg:mt-20">
          {CAPABILITIES.map((cap, i) => (
            <div
              key={cap.title}
              className={`lg:sticky ${PANEL_TINTS[i % PANEL_TINTS.length]} border-t border-line`}
              style={{ top: `calc(4rem + ${i * 3.5}rem)` }}
            >
              <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 lg:py-16 lg:min-h-[70vh]`}>
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-60">
                    ({i + 1}&mdash;{CAPABILITIES.length})
                  </p>
                  <h3 className="mt-3 font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em]">
                    {cap.title}
                  </h3>
                </div>
                <div className="lg:col-span-4 lg:pt-8">
                  <p className="text-xl sm:text-2xl leading-snug">{cap.blurb}</p>
                  <Link
                    href={cap.href}
                    data-track={`Home capabilities: ${cap.title}`}
                    className="mt-6 inline-flex items-center gap-2 py-2 link-draw text-base font-medium"
                  >
                    {cap.cta} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
                <ul className="lg:col-span-3 lg:pt-8 font-mono text-xs uppercase tracking-[0.06em]">
                  {cap.items.map((item) => (
                    <li key={item} className="border-b border-current/15 py-2.5 opacity-80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =============================================
          WEBSITE PACKAGES — a simple price list
          ============================================= */}
      <section id="packages" aria-labelledby="packages-heading" className={`${SECTION} scroll-mt-28`}>
        <div className={WRAP}>
          <FadeIn className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow">Pricing</span>
              <h2 id="packages-heading" className={`mt-6 ${DISPLAY_H2}`}>
                Pick a package
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-body text-lg leading-relaxed">
                Every site is designed from scratch and hand-coded. Three
                choices, with the full price list one click away.
              </p>
              <Link href="/pricing" className={`mt-4 inline-block ${TEXT_LINK}`}>
                See every price &rarr;
              </Link>
            </div>
          </FadeIn>

          <OfferChoices trackLabel="Home packages" />
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-body">
            Hosted on {HOSTING_PROVIDER}. Starting a brand-new business? See{" "}
            <Link href="/packages/launch/ignite" className="font-medium text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Ignite, with a logo and print included
            </Link>
            , or{" "}
            <Link href={BUILDER_HREF} className="font-medium text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              build your own package
            </Link>
            .
          </p>
          <RiskFreePromise className="mt-12" />
        </div>
      </section>

      {/* =============================================
          MEET JAMES — the person behind the studio
          ============================================= */}
      <section aria-labelledby="meet-heading" className={`${SECTION} border-t border-line`}>
        <div className={`${WRAP} grid grid-cols-1 md:grid-cols-12 gap-12 items-end`}>
          <FadeIn className="md:col-span-5">
            <figure>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-panel bg-sand">
                <Image
                  src="/james-latten.jpg"
                  alt="James Latten, founder of Foundry Frame"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="zoom-media object-cover"
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                <span>James Latten</span>
                <span>Founder, designer &amp; developer</span>
              </figcaption>
            </figure>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-6 md:col-start-7">
            <span className="eyebrow">Meet the studio</span>
            <h2 id="meet-heading" className="mt-6 font-heading font-semibold text-ink text-4xl sm:text-6xl leading-[1] tracking-[-0.035em]">
              Hi, I&apos;m James. <em className="serif-accent text-trail">Nice to meet you.</em>
            </h2>
            <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-body">
              <p>
                Foundry Frame is my studio in Lorain, Ohio. I design and build
                every site myself, so you always know who&apos;s working on your
                project and who to call.
              </p>
              <p>
                I keep things simple: clear prices, plain updates in writing,
                and a site you own when we&apos;re done.
              </p>
            </div>
            <Link href="/about" className="btn btn-glass mt-10 min-h-12 px-6">
              More about the studio <span aria-hidden="true">&rarr;</span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* =============================================
          HOW WE WORK
          ============================================= */}
      <HowWeWork proposalHref="#start" trackLabel="Home how we work" eyebrow="How it works" />

      {/* =============================================
          KIND WORDS
          ============================================= */}
      {kindWords.length > 0 && (
        <section aria-labelledby="kind-words-heading" className={`${SECTION} border-t border-line`}>
          <div className={WRAP}>
            <span className="eyebrow">Kind words</span>
            <h2 id="kind-words-heading" className="sr-only">What clients say</h2>
            <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-2">
              {kindWords.map((item) => (
                <figure key={item.id}>
                  <blockquote className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.1] text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.06em]">
                    <span className="text-ink">{item.name}</span>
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

      <AuditCallout
        heading="Already have a website? See how it scores."
        body="Enter your address and get your speed, search and design score in about a minute. It's free, with a list of what to fix first."
      />

      {/* =============================================
          START A PROJECT (CONTACT FORM)
          ============================================= */}
      <section id="start" aria-labelledby="start-heading" className={`${SECTION} border-t border-line scroll-mt-28`}>
        <div className={WRAP}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <FadeIn className="lg:col-span-5">
              <span className="eyebrow">Say hello</span>
              <h2 id="start-heading" className="mt-6 font-display text-ink text-7xl sm:text-8xl lg:text-[8.5rem]">
                Tell us what you&apos;re <em className="serif-accent text-trail">building.</em>
              </h2>
              <p className="mt-8 text-body text-lg leading-relaxed">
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
              <div className="rounded-panel bg-paper p-6 sm:p-10 text-ink">
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
