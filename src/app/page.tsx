/**
 * Homepage - Foundry Frame
 * =========================
 * Kept deliberately short: we sell websites, so the page shows websites
 * and nothing else competes for attention.
 *
 *   1. Hero: headline, Spark CTA, and a pointer-reactive collage of demo
 *      sites (desktop + phone) with a Spark "ticket" and a Start Here badge
 *   2. The Spark showcase: price, what's included, an interactive preview
 *      of the five pages, and the launch timeline
 *   3. All four website tiers, with one line on hosting and bundles
 *   4. How we work: the four-step, no-meetings process
 *   5. A contact form to start a project
 *
 * Bundles, maintenance, marketing, Print Shop, services, the audit,
 * industries, and locations are linked from the footer and package pages.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { BrowserDemo, PhoneDemo } from "@/components/DemoSiteMockups";
import HowWeWork from "@/components/HowWeWork";
import SparkShowcase from "@/components/SparkShowcase";
import Photo from "@/components/media/Photo";
import FadeIn from "@/components/motion/FadeIn";
import PointerParallax from "@/components/motion/PointerParallax";
import SpinBadge from "@/components/motion/SpinBadge";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import { BOOKING_URL } from "@/lib/analytics";
import { getWebsitePackage, websitePackages } from "@/lib/packages/website";
import {
  CHECKOUT_HREF,
  SPARK_MONTHLY,
  GOOGLE_REVIEWS,
  HOSTING_PROVIDER,
  OPTIONAL_CALL_LABEL,
  OPTIONAL_CALL_MINUTES,
  SPARK_PRICE,
} from "@/lib/site-facts";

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
export default function Home() {
  const spark = getWebsitePackage("spark")!;
  const review = GOOGLE_REVIEWS[0];

  return (
    <>
      {/* =============================================
          HERO
          ============================================= */}
      <section className="relative overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div aria-hidden="true" className="paper-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Hero copy is static (no FadeIn) so the headline — the page's LCP
              element — paints immediately instead of after hydration. */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-8">
              <span className="eyebrow">Web Design Studio — Lorain, Ohio</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-molten motion-safe:animate-ping opacity-60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-molten" />
                </span>
                Booking new projects
              </span>
            </div>

            <h1 className="font-heading font-bold text-ink text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-[6.4rem] tracking-[-0.045em]">
              <span className="block text-base sm:text-lg font-semibold tracking-normal text-muted mb-6 leading-snug">
                Foundry Frame<span className="sr-only">{": "}</span>
                {/* The slash is drawn by CSS so it stays out of the heading's text */}
                <span aria-hidden="true" className="mx-2 text-molten-deep before:content-['/']" />
                Ohio Web Design &amp; Branding Agency
                <span className="sr-only">{" — "}</span>
              </span>
              Websites that make your business{" "}
              <em className="serif-accent text-molten-deep">impossible to ignore.</em>
            </h1>

            <p className="mt-8 max-w-xl text-body text-lg leading-relaxed">
              Custom, hand-coded websites for busy small business owners across
              Ohio and beyond. Pick a package, send your details in one form, and
              check out online, paying in full or monthly. No sales calls. You work
              directly with James, the founder, and own everything when it&apos;s done.
            </p>

            <div className="flex flex-wrap gap-3 mt-10">
              <Link
                href={`/packages/website/${spark.slug}`}
                data-track="Home hero: The Spark"
                className="btn btn-molten min-h-14 px-7"
              >
                Start with The Spark &middot; {spark.price}
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/packages/website"
                data-track="Home hero: compare packages"
                className="btn btn-glass min-h-14 px-7 text-base"
              >
                Compare website packages
              </Link>
            </div>

            {review && (
              <figure className="mt-10 flex max-w-xl items-start gap-4 border-l-[3px] border-molten pl-5">
                <div>
                  <p
                    className="text-molten-deep tracking-[0.15em] text-sm"
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {"★".repeat(review.rating)}
                  </p>
                  <blockquote className="mt-1 text-[15px] leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-1 text-xs text-muted">
                    {review.author} &middot; Google review
                  </figcaption>
                </div>
              </figure>
            )}
          </div>

          {/* --- Demo-site collage + Spark ticket --- */}
          <PointerParallax className="lg:col-span-5" strength={22}>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem]">
              {/* Desktop demo site */}
              <div data-depth="0.4" className="absolute right-0 top-0 h-[60%] w-[82%]">
                <BrowserDemo preload />
              </div>

              {/* Mobile demo site */}
              <div data-depth="0.9" className="absolute bottom-0 right-[3%] aspect-[9/17] w-[36%] rotate-3">
                <PhoneDemo />
              </div>

              {/* Spinning badge */}
              <div data-depth="-0.6" className="absolute left-[2%] top-[2%] z-10">
                <SpinBadge
                  id="hero-badge"
                  text={`The Spark ✦ Start here ✦ From ${spark.price} ✦ `}
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-paper border-[1.5px] border-ink"
                  center={
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-molten-fill text-white text-2xl">
                      <Star />
                    </span>
                  }
                />
              </div>

              {/* The Spark ticket */}
              <div data-depth="1.3" className="absolute left-0 top-[40%] z-10 w-[64%] -rotate-2">
                <Link
                  href={`/packages/website/${spark.slug}`}
                  data-track="Home hero: Spark ticket"
                  className="lift lift-molten group block rounded-card border-[1.5px] border-ink bg-ink p-5 sm:p-6 text-white"
                >
                  <span className="sticker">{spark.badge ?? "Start Here"}</span>
                  <span className="mt-4 block font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                    {spark.name}
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm text-white/70">
                    {spark.headline}
                  </span>
                  <span className="mt-4 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-white/60">
                        {spark.pricePrefix}
                      </span>
                      <span className="block font-heading text-4xl sm:text-5xl font-bold leading-none text-molten">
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
          THE SPARK SHOWCASE
          ============================================= */}
      <section id="the-spark" className="py-12 lg:py-20 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="on-dark relative isolate overflow-hidden rounded-panel bg-ink text-white px-6 py-12 sm:p-12 lg:p-16">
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
          WEBSITE PACKAGES
          ============================================= */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <FadeIn className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Website Packages</span>
              <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-[-0.035em] leading-[0.95] text-ink">
                Custom websites,{" "}
                <em className="serif-accent text-molten-deep">built for results</em>
              </h2>
              <p className="mt-4 max-w-xl text-body text-lg leading-relaxed">
                Every site is designed from scratch and hand-coded. No
                templates, no shortcuts. Start small with The Spark and grow
                from there.
              </p>
            </div>
            <Link href="/packages/website" className="btn btn-glass shrink-0 self-start lg:self-auto">
              Compare all tiers &rarr;
            </Link>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {websitePackages.map((pkg) => {
              // The Spark, our entry-level package, is the one we point people to first.
              const featured = pkg.slug === "spark";
              return (
                <StaggerItem key={pkg.slug} className="relative">
                  {featured && (
                    <div className="absolute -right-3 -top-10 z-10">
                      <SpinBadge
                        id="tier-badge"
                        text="Most affordable ✦ Start here ✦ "
                        className="h-24 w-24 rounded-full bg-paper border-[1.5px] border-ink"
                        center={<Star className="text-molten-deep text-3xl" />}
                      />
                    </div>
                  )}
                  <div
                    className={`h-full rounded-card p-7 flex flex-col border-[1.5px] ${
                      featured
                        ? "bg-molten-fill border-ink lift text-white"
                        : "glass-card border-ink/15"
                    }`}
                  >
                    <div className="flex min-h-7 items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.14em]">
                        Tier {pkg.tier}
                      </span>
                      {pkg.badge && !featured && (
                        <span className="rounded-full border border-ink/25 px-3 py-1 text-xs font-semibold text-ink-soft">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-6 font-heading font-bold text-3xl tracking-tight ${featured ? "text-white" : "text-ink"}`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${featured ? "text-white/85" : "text-muted"}`}
                    >
                      {pkg.headline}
                    </p>
                    <p
                      className={`mt-6 text-xs uppercase tracking-[0.14em] ${featured ? "text-white/80" : "text-muted"}`}
                    >
                      {pkg.pricePrefix ?? "Custom quote"}
                    </p>
                    <p
                      className={`font-heading font-bold text-5xl tracking-[-0.04em] ${featured ? "text-white" : "text-ink"}`}
                    >
                      {pkg.price}
                    </p>
                    <ul
                      className={`mt-6 mb-8 flex flex-col gap-2.5 border-t pt-5 ${featured ? "border-white/40" : "border-ink/10"}`}
                    >
                      {pkg.features.slice(0, 3).map((feature) => (
                        <li
                          key={feature.title}
                          className={`flex gap-2.5 text-sm ${featured ? "text-white" : "text-ink-soft"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[0.45em] h-1.5 w-1.5 shrink-0 ${featured ? "bg-white" : "bg-molten"}`}
                          />
                          {feature.title}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/packages/website/${pkg.slug}`}
                      className={`btn mt-auto ${featured ? "btn-primary" : "btn-glass"}`}
                    >
                      Full details{" "}
                      <span className="sr-only">on {pkg.name}</span> &rarr;
                    </Link>
                  </div>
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
            pair a website with branding and print.
          </p>
        </div>
      </section>

      {/* =============================================
          HOW WE WORK (NO MEETINGS)
          ============================================= */}
      <HowWeWork proposalHref="#start" trackLabel="Home how we work" />

      {/* =============================================
          START A PROJECT (CONTACT FORM)
          ============================================= */}
      <section id="start" aria-labelledby="start-heading" className="py-16 lg:py-24 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="on-dark relative isolate overflow-hidden rounded-panel border-[1.5px] border-ink bg-ink">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="absolute inset-0 animate-ken-burns">
                <Photo name="welding" alt="" sizes="(min-width: 1400px) 1400px, 100vw" />
              </div>
              <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/60" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-6 sm:p-12 lg:p-16">
              <FadeIn className="lg:col-span-5">
                <span className="eyebrow">Start a Project</span>
                <h2
                  id="start-heading"
                  className="mt-6 text-5xl sm:text-6xl font-heading font-bold tracking-[-0.045em] leading-[0.9] text-white"
                >
                  Let&apos;s forge your next{" "}
                  <em className="serif-accent text-molten">client-winning</em> website.
                </h2>
                <p className="mt-8 text-molten text-xs uppercase tracking-[0.16em] font-semibold">
                  We take on a limited number of projects each quarter
                </p>
                <p className="mt-4 text-white/80 text-base leading-relaxed max-w-lg">
                  Custom websites starting at {spark.price}, hand-coded and built
                  to turn visitors into paying clients. The Spark goes live in{" "}
                  {spark.timeline}; larger builds take up to {launchWeeksRange.split("–")[1]} weeks.
                </p>
                <p className="mt-4 text-white/80 text-base leading-relaxed max-w-lg">
                  Tell us about your project and James replies in writing with
                  next steps and a proposal. Rather talk it through? Book an
                  optional {OPTIONAL_CALL_MINUTES}-minute call.
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="Home start: optional call"
                  className="btn btn-ghost-light mt-8 min-h-13 px-7"
                >
                  {OPTIONAL_CALL_LABEL}
                </a>
              </FadeIn>
              <FadeIn delay={0.1} className="lg:col-span-7">
                <div className="rounded-card border-[1.5px] border-ink bg-paper p-6 sm:p-8 text-ink">
                  <ContactForm />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
