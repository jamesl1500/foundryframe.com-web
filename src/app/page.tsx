/**
 * Homepage - Foundry Frame
 * =========================
 * Kept deliberately short: we sell websites, so the page shows websites
 * and nothing else competes for attention.
 *
 * Studio-style layout (inspired by brand-agency sites like Atlas Branding
 * and Onseis): big type, an editorial rhythm of full-width bands, work
 * first, and generous whitespace. Foundry Frame's ink, paper and molten
 * brass colors are unchanged.
 *
 *   1. Hero: an oversized, type-led headline with italic serif accents,
 *      then a wide demo-site band with The Spark ticket
 *   2. "Building for" ticker: who we build for, in a looping band
 *   3. Selected work: case studies from the CMS (demo sites until then)
 *   4. Capabilities: four columns of services (lib/home-content.ts)
 *   5. Manifesto: one oversized statement about the studio
 *   6. The Spark showcase: price, includes, page preview, timeline
 *   7. Website packages as an editorial price list
 *   8. How we work: the four-step, no-meetings process
 *   9. Kind words: reviews and testimonials
 *  10. A contact form to start a project
 *
 * Section copy that changes with the offer (services, ticker, menu) lives
 * in lib/home-content.ts; prices come from lib/packages and site-facts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { BrowserDemo, PhoneDemo } from "@/components/DemoSiteMockups";
import HowWeWork from "@/components/HowWeWork";
import SparkShowcase from "@/components/SparkShowcase";
import Photo from "@/components/media/Photo";
import FadeIn from "@/components/motion/FadeIn";
import Marquee from "@/components/motion/Marquee";
import PointerParallax from "@/components/motion/PointerParallax";
import SpinBadge from "@/components/motion/SpinBadge";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import { BOOKING_URL } from "@/lib/analytics";
import { getHomepageTestimonials, getPublishedCaseStudies } from "@/lib/cms/public-data";
import { CAPABILITIES, HERO_PRIMARY_CTA, TICKER_ITEMS } from "@/lib/home-content";
import { getWebsitePackage, websitePackages } from "@/lib/packages/website";
import {
  BUILDER_HREF,
  CHECKOUT_HREF,
  SPARK_MONTHLY,
  GOOGLE_REVIEWS,
  HOSTING_PROVIDER,
  OPTIONAL_CALL_LABEL,
  OPTIONAL_CALL_MINUTES,
  SPARK_PRICE,
  isInHouseProduct,
} from "@/lib/site-facts";

/* Case studies and testimonials come from the CMS. Admin saves refresh the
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

const Star = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-[0.6em] w-[0.6em] shrink-0 ${className}`}>
    <path
      fill="currentColor"
      d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"
    />
  </svg>
);

/* ============================================================
   COMPONENT: Homepage
   ============================================================ */
export default async function Home() {
  const spark = getWebsitePackage("spark")!;
  const [studies, testimonials] = await Promise.all([
    getPublishedCaseStudies(4),
    getHomepageTestimonials(3),
  ]);
  /* Google reviews first (word for word from the profile), then CMS quotes. */
  const kindWords = [
    ...GOOGLE_REVIEWS.map((r) => ({
      id: `google:${r.author}`,
      quote: r.quote,
      name: r.author,
      title: "Google review",
      rating: r.rating as number,
    })),
    ...testimonials.map((t) => ({ ...t, rating: 0 })),
  ].slice(0, 3);

  return (
    <>
      {/* =============================================
          HERO — type-led, studio style
          ============================================= */}
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-44 lg:pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Hero copy is static (no FadeIn) so the headline — the page's LCP
              element — paints immediately instead of after hydration. */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink pb-5">
            <span className="eyebrow">Web Design &amp; Branding Studio — Lorain, Ohio</span>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-molten motion-safe:animate-ping opacity-60" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-molten" />
              </span>
              Booking new projects
            </span>
          </div>

          <h1 className="mt-10 lg:mt-14 font-heading font-bold text-ink text-[3.1rem] leading-[0.95] sm:text-7xl lg:text-[7.4rem] lg:leading-[0.9] tracking-[-0.05em]">
            <span className="block text-base sm:text-lg font-semibold tracking-normal text-muted mb-6 leading-snug">
              Foundry Frame<span className="sr-only">{": "}</span>
              {/* The slash is drawn by CSS so it stays out of the heading's text */}
              <span aria-hidden="true" className="mx-2 text-molten-deep before:content-['/']" />
              Ohio Web Design &amp; Branding Agency
              <span className="sr-only">{" — "}</span>
            </span>
            Websites and brands that make your business{" "}
            <em className="serif-accent text-molten-deep">impossible to ignore.</em>
          </h1>

          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-6 lg:col-start-7 lg:order-2">
              <p className="text-body text-lg sm:text-xl leading-relaxed">
                Custom, hand-coded websites, logos and print for busy small
                business owners. Pick a package, send your details in one form,
                and check out online. <em className="serif-accent text-ink text-[1.15em]">No sales calls.</em>{" "}
                You work directly with James, the founder, and{" "}
                <em className="serif-accent text-ink text-[1.15em]">own everything</em> when it&apos;s done.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href={HERO_PRIMARY_CTA.href}
                  data-track="Home hero: start a project"
                  className="btn btn-primary min-h-14 px-7"
                >
                  {HERO_PRIMARY_CTA.label} <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href={`/packages/website/${spark.slug}`}
                  data-track="Home hero: The Spark"
                  className="btn btn-glass min-h-14 px-7 text-base"
                >
                  Start with The Spark &middot; {spark.price}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-1">
              {kindWords[0] && (
                <figure className="flex max-w-md items-start gap-4 border-l-[3px] border-molten pl-5">
                  <div>
                    {kindWords[0].rating > 0 && (
                      <p
                        className="text-molten-deep tracking-[0.15em] text-sm"
                        role="img"
                        aria-label={`${kindWords[0].rating} out of 5 stars`}
                      >
                        {"★".repeat(kindWords[0].rating)}
                      </p>
                    )}
                    <blockquote className="mt-1 text-[15px] leading-relaxed text-ink">
                      &ldquo;{kindWords[0].quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-1 text-xs text-muted">
                      {kindWords[0].name} &middot; {kindWords[0].title}
                    </figcaption>
                  </div>
                </figure>
              )}
            </div>
          </div>
        </div>

        {/* --- Wide demo-site band with The Spark ticket --- */}
        <div className="mt-14 lg:mt-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <PointerParallax strength={16}>
            <div className="relative isolate overflow-hidden rounded-panel border-[1.5px] border-ink bg-sand aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
              <div aria-hidden="true" className="paper-grid absolute inset-0 -z-10" />

              {/* Desktop demo site */}
              <div data-depth="0.4" className="absolute left-[6%] right-[6%] top-[8%] h-[52%] sm:left-auto sm:right-[18%] sm:w-[56%] sm:h-[78%] lg:right-[22%] lg:w-[46%] lg:h-[82%]">
                <BrowserDemo preload />
              </div>

              {/* Mobile demo site */}
              <div data-depth="0.9" className="absolute bottom-[6%] right-[6%] aspect-[9/17] w-[34%] sm:w-[17%] lg:right-[9%] lg:w-[13%] rotate-3">
                <PhoneDemo />
              </div>

              {/* Spinning badge */}
              <div data-depth="-0.6" className="absolute right-[4%] top-[4%] z-10 hidden sm:block">
                <SpinBadge
                  id="hero-badge"
                  text={`The Spark ✦ Start here ✦ From ${spark.price} ✦ `}
                  className="h-28 w-28 lg:h-32 lg:w-32 rounded-full bg-paper border-[1.5px] border-ink"
                  center={
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-molten-fill text-white text-2xl">
                      <Star />
                    </span>
                  }
                />
              </div>

              {/* The Spark ticket */}
              <div data-depth="1.3" className="absolute left-[5%] bottom-[6%] z-10 w-[58%] sm:w-[38%] lg:left-[6%] lg:bottom-auto lg:top-[22%] lg:w-[26%] -rotate-2">
                <Link
                  href={`/packages/website/${spark.slug}`}
                  data-track="Home hero: Spark ticket"
                  className="lift lift-molten group block rounded-card border-[1.5px] border-ink bg-ink p-5 sm:p-6 text-white"
                >
                  <span className="sticker">{spark.badge ?? "Start Here"}</span>
                  <span className="mt-4 block font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                    {spark.name}
                  </span>
                  <span className="mt-1 hidden sm:block text-xs sm:text-sm text-white/70">
                    {spark.headline}
                  </span>
                  <span className="mt-4 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-white/60">
                        {spark.pricePrefix}
                      </span>
                      <span className="block font-heading text-3xl sm:text-5xl font-bold leading-none text-molten">
                        {spark.price}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-molten-fill text-white text-lg transition-transform duration-300 group-hover:-rotate-45"
                    >
                      &rarr;
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </PointerParallax>
        </div>
      </section>

      {/* =============================================
          "BUILDING FOR" TICKER
          ============================================= */}
      <section aria-label="Who we build for" className="border-y border-ink bg-paper py-5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center gap-8">
          <p className="hidden md:block shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Building for
          </p>
          <Marquee
            className="flex-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
            duration={40}
            items={TICKER_ITEMS.map((item) => (
              <span key={item} className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                {item}
              </span>
            ))}
            separator={<Star className="mx-6 text-molten text-2xl" />}
          />
        </div>
      </section>

      {/* =============================================
          SELECTED WORK
          ============================================= */}
      <section id="work" aria-labelledby="work-heading" className="py-20 lg:py-28 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <FadeIn className="mb-12 lg:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2
                id="work-heading"
                className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-[-0.045em] leading-[0.92] text-ink"
              >
                Work we&apos;re <em className="serif-accent text-molten-deep">proud of.</em>
              </h2>
            </div>
            <Link href="/case-studies" data-track="Home work: see all" className="btn btn-glass shrink-0 self-start lg:self-auto">
              See all work &rarr;
            </Link>
          </FadeIn>

          {studies.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
              {studies.map((study, i) => (
                <StaggerItem key={study.id} className={i % 2 === 1 ? "md:mt-24" : ""}>
                  <Link href={`/case-studies/${study.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card border-[1.5px] border-ink bg-sand">
                      {study.cover_image_url ? (
                        <Image
                          src={study.cover_image_url}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center font-heading text-4xl font-bold text-ink/20">
                          {study.title}
                        </span>
                      )}
                      {isInHouseProduct(study) && (
                        <span className="absolute left-4 top-4 rounded-full border border-ink bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                          In-house product
                        </span>
                      )}
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-6">
                      <div>
                        <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink group-hover:text-molten-deep transition-colors">
                          {study.title}
                        </h3>
                        {Array.isArray(study.services) && study.services.length > 0 && (
                          <p className="mt-1.5 text-sm text-muted">
                            {study.services.slice(0, 4).join(" · ")}
                          </p>
                        )}
                      </div>
                      {study.industry && (
                        <span className="shrink-0 mt-1.5 rounded-full border border-ink/25 px-3 py-1 text-xs font-semibold text-ink-soft">
                          {study.industry}
                        </span>
                      )}
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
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
          CAPABILITIES
          ============================================= */}
      <section id="capabilities" aria-labelledby="capabilities-heading" className="pb-20 lg:pb-28 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 lg:mb-16">
            <div className="lg:col-span-7">
              <span className="eyebrow">What we do</span>
              <h2
                id="capabilities-heading"
                className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-[-0.045em] leading-[0.92] text-ink"
              >
                Everything a brand needs,{" "}
                <em className="serif-accent text-molten-deep">under one roof.</em>
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 self-end text-body text-lg leading-relaxed">
              From the first logo sketch to the business cards in your wallet
              and the website that books your jobs, one studio, one point of
              contact.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-[1.5px] border-ink">
            {CAPABILITIES.map((cap, i) => (
              <StaggerItem
                key={cap.title}
                className={`flex flex-col border-b-[1.5px] border-ink py-8 sm:px-6 lg:border-b-0 ${
                  i % 2 === 1 ? "sm:border-l-[1.5px]" : ""
                } ${i > 0 ? "lg:border-l-[1.5px]" : "sm:pl-0"} ${i === 2 ? "lg:pl-6 sm:pl-0" : ""}`}
              >
                <span className="font-mono text-xs text-molten-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink">{cap.title}</h3>
                <p className="mt-1 text-sm text-muted">{cap.blurb}</p>
                <ul className="mt-6 mb-8 space-y-2.5">
                  {cap.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] text-ink-soft">
                      <span aria-hidden="true" className="mt-[0.5em] h-1.5 w-1.5 shrink-0 bg-molten" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={cap.href}
                  data-track={`Home capabilities: ${cap.title}`}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
                >
                  {cap.cta} <span aria-hidden="true">&rarr;</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =============================================
          MANIFESTO
          ============================================= */}
      <section aria-label="About the studio" className="border-y border-ink bg-paper py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-8">
            <p className="font-heading font-bold text-ink text-4xl sm:text-5xl lg:text-[4.2rem] leading-[1.02] tracking-[-0.04em]">
              We&apos;re a small studio that builds{" "}
              <em className="serif-accent text-molten-deep">brands from scratch</em>{" "}
              &mdash; the logo, the colors, the website, the print &mdash; so
              owners can get back to{" "}
              <em className="serif-accent text-molten-deep">running the business.</em>
            </p>
            <Link
              href="/about"
              data-track="Home manifesto: about"
              className="btn btn-glass mt-10"
            >
              Meet the studio &rarr;
            </Link>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-4">
            <figure className="relative mx-auto max-w-sm -rotate-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card border-[1.5px] border-ink bg-sand shadow-[8px_8px_0_var(--color-molten)]">
                <Image
                  src="/james-latten.jpg"
                  alt="James Latten, founder of Foundry Frame"
                  fill
                  sizes="(min-width: 1024px) 24rem, 80vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-5 text-sm text-muted">
                <span className="font-semibold text-ink">James Latten</span> &middot; Founder, designer &amp; developer
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      {/* =============================================
          THE SPARK SHOWCASE
          ============================================= */}
      <section id="the-spark" className="on-dark relative isolate overflow-hidden bg-ink text-white scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 py-20 lg:px-10 lg:py-28">
          <div>
            {/* Sparks photo, faded into the panel's corner */}
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-[34rem] w-[34rem] opacity-45 [mask-image:radial-gradient(closest-side,black,transparent)]">
              <Photo name="sparkler" alt="" sizes="544px" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
              {/* --- Pitch --- */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="sticker">{spark.badge ?? "Start Here"}</span>
                  <span className="eyebrow">Entry-level website package</span>
                </div>
                <h2 className="mt-7 font-heading font-bold text-6xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.045em]">
                  Meet <em className="serif-accent text-molten">The Spark.</em>
                </h2>
                <p className="mt-5 text-xl font-heading text-white/85">
                  {spark.tagline}
                </p>

                <div className="mt-8 flex items-end gap-5 border-y border-white/15 py-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-white/60">{spark.pricePrefix}</p>
                    <p className="font-heading font-bold text-7xl sm:text-8xl leading-[0.85] tracking-[-0.05em] text-molten pt-4">
                      {spark.price}
                    </p>
                  </div>
                  <p className="pb-1 text-sm leading-snug text-white/70 max-w-[12rem]">
                    A fully custom site, hand-coded. Not a template with your name dropped in.
                  </p>
                </div>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {spark.features.slice(0, 6).map((feature) => (
                    <li key={feature.title} className="flex gap-3 text-[15px] text-white/90">
                      <span aria-hidden="true" className="mt-[0.45em] h-2 w-2 shrink-0 bg-molten" />
                      {feature.title}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Link
                    href={`${CHECKOUT_HREF}?package=${spark.slug}`}
                    data-track="Home Spark showcase: get started"
                    className="btn btn-molten min-h-14 px-7"
                  >
                    {spark.cta}
                  </Link>
                  <Link
                    href={`/packages/website/${spark.slug}`}
                    data-track="Home Spark showcase: details"
                    className="btn btn-ghost-light min-h-14 px-7 text-base"
                  >
                    See everything included &rarr;
                  </Link>
                </div>
              </div>

              {/* --- Interactive page preview --- */}
              <div className="lg:col-span-7 lg:pl-6">
                <p className="mb-4 text-sm text-white/70">
                  Click through the five pages every Spark site includes:
                </p>
                <SparkShowcase />
              </div>
            </div>

            {/* --- Launch timeline --- */}
            <div className="mt-16 border-t border-white/15 pt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                  From proposal to live site in{" "}
                  <span className="serif-accent text-molten">{spark.timeline}</span>
                </h3>
                <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  {spark.glance.map((item) => (
                    <span key={item.label}>
                      <span className="text-white/60">{item.label}: </span>
                      <span className="font-semibold">{item.value}</span>
                    </span>
                  ))}
                </div>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-white/15 rounded-card overflow-hidden border border-white/15">
                {spark.process.map((step, i) => (
                  <li key={step.step} className="group bg-ink p-6 transition-colors hover:bg-[#221d17]">
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-molten font-mono text-xs text-molten transition-colors group-hover:bg-molten-fill group-hover:text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-heading font-semibold text-lg">{step.step}</span>
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          WEBSITE PACKAGES — editorial price list
          ============================================= */}
      <section id="packages" aria-labelledby="packages-heading" className="py-20 lg:py-28 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <FadeIn className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Website Packages</span>
              <h2
                id="packages-heading"
                className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-[-0.045em] leading-[0.92] text-ink"
              >
                Custom websites,{" "}
                <em className="serif-accent text-molten-deep">built for results.</em>
              </h2>
              <p className="mt-5 max-w-xl text-body text-lg leading-relaxed">
                Every site is designed from scratch and hand-coded. No
                templates, no shortcuts. Start small with The Spark and grow
                from there.
              </p>
            </div>
            <Link href="/packages/website" className="btn btn-glass shrink-0 self-start lg:self-auto">
              Compare all tiers &rarr;
            </Link>
          </FadeIn>

          <StaggerContainer className="border-t-[1.5px] border-ink">
            {websitePackages.map((pkg) => {
              // The Spark, our entry-level package, is the one we point people to first.
              const featured = pkg.slug === "spark";
              return (
                <StaggerItem key={pkg.slug}>
                  <Link
                    href={`/packages/website/${pkg.slug}`}
                    data-track={`Home packages: ${pkg.name}`}
                    className={`group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-b-[1.5px] border-ink px-2 py-7 sm:px-4 lg:py-9 transition-colors ${
                      featured ? "bg-molten-soft hover:bg-[#f0dcb5]" : "hover:bg-paper"
                    }`}
                  >
                    <span className="col-span-12 sm:col-span-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      Tier {pkg.tier}
                      {pkg.badge && (
                        <span className="ml-3 sm:ml-0 sm:mt-2 sm:block normal-case tracking-normal font-sans font-semibold text-molten-deep">
                          {pkg.badge}
                        </span>
                      )}
                    </span>
                    <span className="col-span-12 sm:col-span-5">
                      <span className="block font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-ink">
                        {pkg.name}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{pkg.headline}</span>
                    </span>
                    <span className="col-span-6 sm:col-span-2 text-sm text-ink-soft">
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">Launch</span>
                      {pkg.timeline}
                    </span>
                    <span className="col-span-5 sm:col-span-2 text-right sm:text-left">
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">
                        {pkg.pricePrefix ?? "Custom quote"}
                      </span>
                      <span className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-ink">
                        {pkg.price}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`col-span-1 justify-self-end flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink transition-all duration-300 group-hover:-rotate-45 ${
                        featured ? "bg-molten-fill border-molten-fill text-white" : "text-ink group-hover:bg-ink group-hover:text-white"
                      }`}
                    >
                      &rarr;
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-body">
            Every site is hosted on {HOSTING_PROVIDER}, with hosting and care
            included in our{" "}
            <Link href="/packages/maintenance" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Maintenance Plans
            </Link>{" "}
            from $99/mo. Need a logo and brand too?{" "}
            <Link href="/packages/launch" className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Launch Bundles
            </Link>{" "}
            pair a website with branding and print. Not sure what fits?{" "}
            <Link href={BUILDER_HREF} className="font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep">
              Build your own package
            </Link>
            .
          </p>
        </div>
      </section>

      {/* =============================================
          HOW WE WORK (NO MEETINGS)
          ============================================= */}
      <HowWeWork proposalHref="#start" trackLabel="Home how we work" />

      {/* =============================================
          KIND WORDS
          ============================================= */}
      {kindWords.length > 0 && (
        <section aria-labelledby="kind-words-heading" className="border-t border-ink bg-paper py-20 lg:py-28">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <span className="eyebrow">Kind words</span>
            <h2 id="kind-words-heading" className="sr-only">What clients say</h2>
            <div className={`mt-10 grid grid-cols-1 gap-12 ${kindWords.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {kindWords.map((item, i) => (
                <FadeIn key={item.id} delay={i * 0.08}>
                  <figure>
                    <blockquote
                      className={`font-heading font-semibold text-ink tracking-[-0.03em] leading-[1.1] ${
                        i === 0 && kindWords.length === 1 ? "text-4xl sm:text-5xl lg:text-6xl max-w-5xl" : "text-3xl sm:text-4xl"
                      }`}
                    >
                      <span aria-hidden="true" className="serif-accent text-molten-deep">&ldquo;</span>
                      {item.quote}
                      <span aria-hidden="true" className="serif-accent text-molten-deep">&rdquo;</span>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 text-sm">
                      <span aria-hidden="true" className="h-px w-10 bg-ink" />
                      <span className="font-semibold text-ink">{item.name}</span>
                      <span className="text-muted">{item.title}</span>
                      {item.rating > 0 && (
                        <span
                          className="text-molten-deep tracking-[0.15em]"
                          role="img"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {"★".repeat(item.rating)}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =============================================
          START A PROJECT (CONTACT FORM)
          ============================================= */}
      <section id="start" aria-labelledby="start-heading" className="border-t border-ink py-20 lg:py-28 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <FadeIn className="lg:col-span-5">
              <span className="eyebrow">Start a Project</span>
              <h2
                id="start-heading"
                className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-[-0.045em] leading-[0.92] text-ink"
              >
                Tell us what you&apos;re{" "}
                <em className="serif-accent text-molten-deep">building.</em>
              </h2>
              <p className="mt-8 text-molten-deep text-xs uppercase tracking-[0.16em] font-semibold">
                We take on a limited number of projects each quarter
              </p>
              <p className="mt-4 text-body text-base leading-relaxed max-w-lg">
                Custom websites starting at {spark.price}, hand-coded and built
                to turn visitors into paying clients. The Spark goes live in{" "}
                {spark.timeline}; larger builds take up to {launchWeeksRange.split("–")[1]} weeks.
              </p>
              <p className="mt-4 text-body text-base leading-relaxed max-w-lg">
                Tell us about your project and James replies in writing with
                next steps and a proposal. Rather talk it through? Book an
                optional {OPTIONAL_CALL_MINUTES}-minute call.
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
              <div className="rounded-card border-[1.5px] border-ink bg-paper p-6 sm:p-8 text-ink shadow-[8px_8px_0_var(--color-ink)]">
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
