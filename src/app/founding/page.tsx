/**
 * Founding Clients - Foundry Frame
 * ==================================
 * Landing page for the Founding Client offer: a small number of first
 * clients who get 20% off The Spark or any launch bundle (plus a
 * design-approval guarantee) in exchange for a case study. Short
 * application form.
 *
 * Reviews are deliberately NOT part of the deal: Google's policy forbids
 * offering discounts or other incentives for reviews, and doing so puts the
 * Business Profile at risk. Every client, founding or not, is asked for an
 * honest review after launch with nothing attached.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/schema";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FoundingForm from "@/components/FoundingForm";
import { launchBundles } from "@/lib/packages/launch";
import { BOOKING_URL } from "@/lib/analytics";
import {
  ANY_BUDGET_TEXT,
  BUILDER_CTA_LABEL,
  BUILDER_HREF,
  CLIENT_PORTAL,
  FOUNDING_DISCOUNT_PERCENT,
  FOUNDING_SPARK_PRICE,
  FOUNDING_SPOTS_OPEN,
  OPTIONAL_CALL_LABEL,
  OPTIONAL_CALL_MINUTES,
  SPARK_PRICE,
  sparkSplitText,
} from "@/lib/site-facts";

const formatUsd = (value: number) => `$${value.toLocaleString("en-US")}`;

const pageTitle = "Founding Client Program for Ohio Businesses";
const pageDescription = `Foundry Frame is taking its first ${FOUNDING_SPOTS_OPEN} clients this quarter: The Spark for ${formatUsd(FOUNDING_SPARK_PRICE)} or ${FOUNDING_DISCOUNT_PERCENT}% off any launch bundle, with a design-approval guarantee.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/founding",
  },
  /* Share images come from opengraph-image.tsx / twitter-image.tsx in this
     folder. This object replaces the root openGraph rather than merging with
     it, so siteName and locale are repeated here. */
  openGraph: {
    title: "Become a Foundry Frame Founding Client",
    description: pageDescription,
    url: "/founding",
    type: "website",
    siteName: "Foundry Frame",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Become a Foundry Frame Founding Client",
    description: pageDescription,
  },
};

const benefits = [
  {
    title: `The Spark for ${formatUsd(FOUNDING_SPARK_PRICE)}`,
    body: `A custom, hand-coded website of up to 5 pages, normally ${formatUsd(SPARK_PRICE)}. That's ${FOUNDING_DISCOUNT_PERCENT}% off for our first ${FOUNDING_SPOTS_OPEN} clients this quarter.`,
  },
  {
    title: `${FOUNDING_DISCOUNT_PERCENT}% off any launch bundle`,
    body: "Need a logo, brand, and maintenance too? Every launch bundle (a custom website, brand identity, Print Shop, and months of maintenance in one package) gets founding pricing.",
  },
  {
    title: "Design-approval guarantee",
    body: "If you don't love your homepage design after two revision rounds, you walk away and we refund everything you've paid. Every client gets this, founding or not.",
  },
  {
    title: "Split the payment",
    body: `Pay The Spark's ${formatUsd(FOUNDING_SPARK_PRICE)} in ${sparkSplitText(FOUNDING_SPARK_PRICE)}. Launch bundles can be split into 2 to 4 payments.`,
  },
  {
    title: "Built by the founder",
    body: "No account managers or hand-offs. James designs and codes your site himself, and every update comes straight from him.",
  },
] as const;

const asks = [
  "A case study: permission to show your new site, your logo, and before-and-after numbers on our site",
  "A few written answers about the project for that case study",
] as const;

const steps = [
  { title: "Apply", body: "Fill out the short form below. It takes about a minute." },
  {
    title: "Proposal",
    body: "James reviews it and, if it's a fit, sends a written proposal with your founding price and timeline. No call needed.",
  },
  {
    title: "Build",
    body: `Choose how to pay and we start. You follow progress in your ${CLIENT_PORTAL.name} client portal, with recorded walkthroughs instead of meetings.`,
  },
] as const;

export default function FoundingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([{ name: "Founding Clients", path: "/founding" }])}
      />
      {/* HERO */}
      <PageHero
        kicker="Founding Client Program for Ohio Businesses"
        eyebrow={<>{FOUNDING_SPOTS_OPEN} Founding Client spots this quarter</>}
        title={
          <>
            Be one of our first clients.{" "}
            <em className="serif-accent text-molten-deep">
              Get a better deal for it.
            </em>
          </>
        }
        intro={
          <>
            <p>
              Foundry Frame is a new, founder-led studio in Lorain, Ohio, and
              we&apos;re taking our first clients. {FOUNDING_SPOTS_OPEN} small
              businesses this quarter get The Spark for{" "}
              {formatUsd(FOUNDING_SPARK_PRICE)} instead of{" "}
              {formatUsd(SPARK_PRICE)}, or {FOUNDING_DISCOUNT_PERCENT}% off any
              launch bundle. In return, you let us write up your project as a
              case study.
            </p>
          </>
        }
        actions={
          <>
            <a href="#apply" className="btn btn-primary min-h-13 px-7">
              Apply for a spot
            </a>
            <a href="#how-it-works" className="btn btn-glass min-h-13 px-7">
              How it works
            </a>
          </>
        }
        photo="restaurantOwner"
        photoLabel="Limited spots"
      />

      {/* WHAT YOU GET */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-8">What you get</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="glass rounded-card p-8 lg:p-10"
              >
                <h2 className="text-2xl font-heading font-bold text-ink mb-3">
                  {benefit.title}
                </h2>
                <p className="text-sm text-body leading-relaxed">
                  {benefit.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <p className="eyebrow mb-6">Founding pricing</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/packages/website/spark"
                className="glass-card rounded-card p-6 lg:p-8 block max-w-sm"
              >
                <p className="text-ink font-heading font-bold text-xl mb-3">
                  The Spark
                </p>
                <p className="text-muted text-sm line-through">
                  {formatUsd(SPARK_PRICE)}
                </p>
                <p className="text-accent-ink text-3xl font-heading font-bold">
                  {formatUsd(FOUNDING_SPARK_PRICE)}
                </p>
                <p className="text-muted text-xs uppercase tracking-widest mt-2">
                  Founding price &middot; {FOUNDING_SPOTS_OPEN} spots
                </p>
                <p className="mt-4 text-sm font-semibold text-accent-ink">
                  What&apos;s included &rarr;
                </p>
              </Link>
              {launchBundles.map((bundle) => (
                <Link
                  key={bundle.slug}
                  href={`/packages/launch/${bundle.slug}`}
                  className="glass-card rounded-card p-6 lg:p-8 block max-w-sm"
                >
                  <p className="text-ink font-heading font-bold text-xl mb-3">
                    {bundle.name}
                  </p>
                  {bundle.priceValue === null ? (
                    <>
                      <p className="text-muted text-sm">{bundle.price}</p>
                      <p className="text-accent-ink text-3xl font-heading font-bold">
                        {FOUNDING_DISCOUNT_PERCENT}% off
                      </p>
                      <p className="text-muted text-xs uppercase tracking-widest mt-2">
                        Your scoped quote
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-muted text-sm line-through">
                        {formatUsd(bundle.priceValue)}
                      </p>
                      <p className="text-accent-ink text-3xl font-heading font-bold">
                        {formatUsd(
                          Math.round(
                            bundle.priceValue *
                              (1 - FOUNDING_DISCOUNT_PERCENT / 100),
                          ),
                        )}
                      </p>
                      <p className="text-muted text-xs uppercase tracking-widest mt-2">
                        Founding starting price
                      </p>
                    </>
                  )}
                  <p className="mt-4 text-sm font-semibold text-accent-ink">
                    What&apos;s included &rarr;
                  </p>
                </Link>
              ))}
            </div>
            <p className="text-muted text-xs mt-4 max-w-md">
              Founding pricing covers The Spark and every launch bundle. Want to build your own package?{" "}
              <Link
                href={BUILDER_HREF}
                className="text-ink underline underline-offset-4"
              >
                {BUILDER_CTA_LABEL}
              </Link>{" "}
              for an instant quote at regular prices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-20">
            <div>
              <p className="eyebrow mb-6">What we ask in return</p>
              <ul className="border-t border-ink/10">
                {asks.map((ask) => (
                  <li
                    key={ask}
                    className="py-4 border-b border-ink/10 text-ink text-sm"
                  >
                    {ask}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-muted text-xs leading-relaxed max-w-md">
                Reviews aren&apos;t part of the deal. After launch we ask every
                client, founding or not, for an honest Google review, and the
                discount never depends on it.
              </p>
            </div>
            <div id="how-it-works" className="scroll-mt-28">
              <p className="eyebrow mb-6">How it works</p>
              <ol className="border-t border-ink/10">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="py-4 border-b border-ink/10 flex gap-6"
                  >
                    <span className="text-xs text-muted pt-0.5">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-ink text-sm font-medium">
                        {step.title}
                      </span>
                      <span className="block text-muted text-sm">
                        {step.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* APPLY */}
      <section id="apply" className="py-24 lg:py-32 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-6">Apply</p>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[0.95] mb-6">
                Claim a founding spot
              </h2>
              <p className="text-body text-sm leading-relaxed mb-6">
                Spots go to small businesses and brands that need a new website
                and are ready to start in the next few months. Not sure
                you&apos;re a fit? Apply anyway, or{" "}
                <Link
                  href="/audit"
                  className="text-ink underline underline-offset-4"
                >
                  run a free audit
                </Link>{" "}
                of your current site first.
              </p>
              <p className="text-ink text-sm font-semibold leading-relaxed mb-6">
                {ANY_BUDGET_TEXT}
              </p>
              <p className="text-muted text-xs leading-relaxed">
                Everything runs in writing, so you never need to make time for a
                meeting. Rather talk first?{" "}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4"
                >
                  {OPTIONAL_CALL_LABEL}
                </a>{" "}
                ({OPTIONAL_CALL_MINUTES} minutes, optional).
              </p>
            </div>
            <div className="lg:col-span-8">
              <FoundingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
