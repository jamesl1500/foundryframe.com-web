/**
 * Builder Callout - Foundry Frame
 * =================================
 * A full-width band that sends visitors to the package builder: build a
 * package and check out online, or get an itemized quote sheet instead.
 * Used on the homepage and the packages page.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import { BUILDER_CTA_LABEL, BUILDER_HREF, BUILDER_STEPS } from "@/lib/site-facts";

export default function BuilderCallout({ trackLabel }: Readonly<{ trackLabel: string }>) {
  return (
    <section aria-labelledby="builder-callout-heading" className="py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 rounded-panel border-[1.5px] border-ink bg-paper p-8 sm:p-12 lg:p-14">
          <div className="lg:col-span-5">
            <span className="eyebrow">Package Builder</span>
            <h2
              id="builder-callout-heading"
              className="mt-5 text-4xl sm:text-5xl font-heading font-bold tracking-[-0.035em] leading-[0.95] text-ink"
            >
              Start your website{" "}
              <em className="serif-accent text-molten-deep">in ten minutes.</em>
            </h2>
            <p className="mt-5 text-body leading-relaxed max-w-md">
              Built for busy owners: pick what your business needs, send your details once, and check out online,
              paying in full or monthly. Not ready to buy? Get an itemized quote sheet instead. No meetings either way.
            </p>
            <Link
              href={BUILDER_HREF}
              data-track={trackLabel}
              className="btn btn-molten min-h-14 px-7 text-base mt-8"
            >
              {BUILDER_CTA_LABEL}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 self-center">
            {BUILDER_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-card border border-ink/15 bg-canvas p-5 h-full">
                <span className="font-heading text-4xl font-bold text-molten-deep">{index + 1}</span>
                <p className="mt-3 font-heading text-lg font-bold text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-body leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
