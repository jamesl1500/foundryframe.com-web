import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/schema";
import { CHECKOUT_REFUND_TEXT, FREE_HOMEPAGE_RULES, SPARK_MONTHLY, STEADY_CARE_MONTHLY, WEBSITE_MONTHLY_TERMS } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review Foundry Frame's terms of service for use of our website and creative services.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service",
    description:
      "Review Foundry Frame's terms of service for website and service usage.",
    url: "/terms",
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
    title: "Terms of Service",
    description:
      "Review Foundry Frame's terms of service for website and service usage.",
    images: ["/twitter-image"],
  },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Terms of Service", path: "/terms" }])} />
    <section className="pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 [&>*]:max-w-4xl">
        <p className="eyebrow mb-4">
          Legal
        </p>
        <h1 className="mb-8 text-4xl font-heading font-bold text-ink sm:text-5xl">
          Terms of Service
        </h1>
        <div className="space-y-6 text-sm leading-relaxed text-ink-soft">
          <p>
            By accessing this website or engaging Foundry Frame services, you
            agree to these terms.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Use of Website
          </h2>
          <p>
            Website content is provided for informational purposes. You agree not
            to misuse, copy, or republish content without written permission.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Service Agreements
          </h2>
          <p>
            Project scope, fees, timelines, and deliverables are defined in
            written proposals or contracts and supersede general website terms
            when applicable.
          </p>

          <h2 id="checkout" className="pt-4 text-xl font-heading font-semibold text-ink scroll-mt-32">
            Buying a Website Online
          </h2>
          <p>
            When you buy a package at checkout, the price covers the scope listed
            on that package&apos;s page, plus any extras you added. Work beyond that
            scope is quoted in writing and only starts once you approve it.
            Payments are processed by Stripe.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Pay in full:</strong> the full package price is charged at
              checkout. A maintenance plan you picked starts billing at launch,
              using the card you paid with.
            </li>
            <li>
              <strong>Monthly plans</strong> ({SPARK_MONTHLY.name}, and{" "}
              {WEBSITE_MONTHLY_TERMS.join(" or ")} months for The Blueprint and The
              Architect): the first payment is charged at checkout and the rest
              monthly on the same date. Each payment includes hosting and Steady
              care. After the final payment the site and its code are yours
              outright, and billing continues at the Steady care rate ({`$${STEADY_CARE_MONTHLY}/mo`})
              until you cancel it or move the site.
            </li>
            <li>
              <strong>Ending a monthly plan early:</strong> you can cancel any time.
              The remaining build balance must be paid before the site and code are
              handed over to you; until then the site stays on our hosting.
            </li>
            <li>
              <strong>Free homepage design:</strong> {FREE_HOMEPAGE_RULES} Spots
              are limited and we may decline a request. If you approve the design,
              you then choose a payment option. Paying for The Spark outright this
              way is 50% on approval and 50% at launch.
            </li>
            <li>
              <strong>Refunds:</strong> {CHECKOUT_REFUND_TEXT} After you approve the
              homepage design, payments for work already done are non-refundable.
            </li>
            <li>
              <strong>What you send us:</strong> you confirm you have the right to
              use the logo, content, and domain you provide.
            </li>
          </ul>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Limitation of Liability
          </h2>
          <p>
            Foundry Frame is not liable for indirect or consequential damages
            resulting from use of this website or services, to the maximum extent
            allowed by law.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Contact
          </h2>
          <p>
            Questions about these terms can be sent to jlatten@foundryframe.com.
          </p>

          <p className="pt-2 text-xs uppercase tracking-wider text-muted">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </section>
    </>
  );
}
