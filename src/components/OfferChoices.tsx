/**
 * Offer Choices - Foundry Frame
 * ===============================
 * The three ways to buy, shown on the homepage and at the top of /pricing:
 * Spark Monthly, The Spark owned outright, and The Blueprint. Kept to three
 * on purpose; everything else is a link away. Numbers come from
 * lib/site-facts.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import {
  BLUEPRINT_PRICE,
  CHECKOUT_HREF,
  FREE_HOMEPAGE_CTA,
  FREE_HOMEPAGE_HREF,
  SPARK_MONTHLY,
  SPARK_PRICE,
  STEADY_CARE_MONTHLY,
  websiteMonthlyRate,
} from "@/lib/site-facts";

const usd = (value: number) => `$${value.toLocaleString("en-US")}`;

const CHOICES = [
  {
    name: SPARK_MONTHLY.name,
    badge: "Start here",
    price: `${usd(SPARK_MONTHLY.monthly)}/mo`,
    terms: `$0 down, ${SPARK_MONTHLY.months} months, then ${usd(SPARK_MONTHLY.after)}/mo`,
    points: ["Custom site, up to 5 pages", "Hosting, updates and backups included", "Yours after the last build payment"],
    primary: { label: FREE_HOMEPAGE_CTA, href: FREE_HOMEPAGE_HREF },
    details: "/packages/website/spark",
  },
  {
    name: "The Spark, owned",
    badge: null,
    price: usd(SPARK_PRICE),
    terms: "See your homepage first: 50% on approval, 50% at launch",
    points: ["The same custom site, up to 5 pages", "No build payments after launch", `Hosting and care from ${usd(STEADY_CARE_MONTHLY)}/mo`],
    primary: { label: FREE_HOMEPAGE_CTA, href: FREE_HOMEPAGE_HREF },
    details: "/packages/website/spark",
  },
  {
    name: "The Blueprint",
    badge: null,
    price: usd(BLUEPRINT_PRICE),
    terms: `Or ${usd(websiteMonthlyRate(BLUEPRINT_PRICE, 24))}/mo for 24 months, hosting and care included`,
    points: ["Up to 10 pages", "Edit it yourself, with a blog", "Tracking that shows which pages bring leads"],
    primary: { label: "Buy online", href: `${CHECKOUT_HREF}?package=blueprint` },
    details: "/packages/website/blueprint",
  },
] as const;

export default function OfferChoices({ trackLabel, className = "" }: Readonly<{ trackLabel: string; className?: string }>) {
  return (
    <ul className={`grid grid-cols-1 gap-4 lg:grid-cols-3 ${className}`}>
      {CHOICES.map((choice, i) => (
        <li
          key={choice.name}
          className={`flex flex-col rounded-card border p-7 sm:p-8 ${i === 0 ? "border-ink bg-molten-soft" : "border-line bg-paper"}`}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-ink">{choice.name}</h3>
            {choice.badge && <span className="sticker">{choice.badge}</span>}
          </div>
          <p className="mt-6 font-heading text-5xl font-bold tracking-[-0.04em] text-ink">{choice.price}</p>
          <p className="mt-2 text-base text-body">{choice.terms}</p>
          <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
            {choice.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-ink-soft">
                <span className="shrink-0 font-bold text-accent-ink" aria-hidden="true">&#10003;</span>
                {point}
              </li>
            ))}
          </ul>
          <Link
            href={choice.primary.href}
            data-track={`${trackLabel}: ${choice.name}`}
            className={`btn mt-8 min-h-12 px-6 text-center ${i === 0 ? "btn-molten" : "btn-primary"}`}
          >
            {choice.primary.label}
          </Link>
          <Link
            href={choice.details}
            className="mt-3 self-center py-2 text-sm font-semibold text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
          >
            What&apos;s included<span className="sr-only"> in {choice.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
