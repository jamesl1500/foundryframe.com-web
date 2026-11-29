/**
 * Package Builder - Foundry Frame
 * =================================
 * Visitors assemble their own package (website or launch bundle, add-ons,
 * maintenance, marketing), see live pricing, and get an itemized quote
 * sheet to keep (on screen and by email). James follows up with a written
 * proposal within one business day.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/schema";
import PackageBuilder from "@/components/PackageBuilder";
import { BUILDER_STEPS } from "@/lib/site-facts";

const pageTitle = "Build Your Package — Instant Website Quote";
const pageDescription =
  "Build your own website, branding, and marketing package, get an itemized quote sheet instantly, and receive a written proposal within one business day.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/packages/builder",
  },
  openGraph: {
    title: `${pageTitle} | Foundry Frame`,
    description: pageDescription,
    url: "/packages/builder",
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
    title: `${pageTitle} | Foundry Frame`,
    description: pageDescription,
    images: ["/twitter-image"],
  },
};

export default function PackageBuilderPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Packages", path: "/packages" }, { name: "Package Builder", path: "/packages/builder" }])} />
      <section className="pt-32 pb-10 lg:pt-40 lg:pb-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-6">Package Builder</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-ink leading-[0.9] tracking-tight max-w-4xl">
            Build your package. Get your quote.
          </h1>
          <p className="text-body text-base mt-6 max-w-2xl">
            Pick exactly what your business needs and watch the total update as you go. Send it and you get an
            itemized quote sheet on the spot, yours to save or print, plus a copy by email. James then sends your
            written proposal within one business day. No meetings, no obligation.
          </p>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3 max-w-5xl">
            {BUILDER_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-card border-[1.5px] border-ink bg-paper p-5">
                <span className="text-xs uppercase tracking-[0.3em] text-molten-deep font-bold">
                  Step {index + 1}
                </span>
                <p className="mt-2 font-heading text-xl font-bold text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-body leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <PackageBuilder />
        </div>
      </section>
    </>
  );
}
