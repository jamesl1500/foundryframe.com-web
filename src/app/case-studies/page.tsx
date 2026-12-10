import type { Metadata } from "next";
import AuditCallout from "@/components/AuditCallout";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import WorkCard from "@/components/WorkCard";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbList, webPage } from "@/lib/seo/schema";
import { getPublishedCaseStudies } from "@/lib/cms/public-data";
import {
  FOUNDING_DISCOUNT_PERCENT,
  FOUNDING_SPARK_PRICE,
  FOUNDING_SPOTS_OPEN,
  OPTIONAL_CALL_LABEL,
  PROPOSAL_CTA_LABEL,
  PROPOSAL_HREF,
} from "@/lib/site-facts";
import { BOOKING_URL } from "@/lib/analytics";

/* Reads from the Supabase CMS. Admin saves refresh this page right away
   (see lib/cms/revalidate.ts); this is the fallback for other edits. */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Web Design Case Studies & Recent Work",
  description:
    "Products Foundry Frame designed, built, and runs, with the strategy, design, and development behind each one.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Web Design Case Studies | Foundry Frame",
    description:
      "Products Foundry Frame designed, built, and runs, with the strategy, design, and development behind each one.",
    url: "/case-studies",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame case studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Foundry Frame",
    description:
      "Products Foundry Frame designed, built, and runs, with the strategy, design, and development behind each one.",
    images: ["/twitter-image"],
  },
};

export default async function CaseStudiesPage() {
  const studies = await getPublishedCaseStudies();

  return (
    <>
      <JsonLd
        data={[
          webPage("CollectionPage", {
            path: "/case-studies",
            name: "Web Design Case Studies",
            description:
              "Products Foundry Frame designed, built, and runs, with the strategy, design, and development behind each one.",
            extra: {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: studies.map((study, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: study.title,
                  url: absoluteUrl(`/case-studies/${study.slug}`),
                })),
              },
            },
          }),
          breadcrumbList([{ name: "Case Studies", path: "/case-studies" }]),
        ]}
      />
      <PageHero
        kicker="Web Design Case Studies"
        eyebrow="Case Studies"
        title={
          <>
            Work we can <em className="serif-accent text-molten-deep">show you.</em>
          </>
        }
        intro={
          <p>
            Foundry Frame is new, so the first projects here are products we
            designed, built, and run ourselves. Each one is labeled. Client work
            gets added as it launches.
          </p>
        }
        actions={
          <Link href="/packages/website/spark" className="btn btn-molten min-h-13 px-7">
            Be our next build &middot; from $1,500 &rarr;
          </Link>
        }
        photo="designDesk"
        photoLabel="Built in-house"
      />

      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

          {studies.length === 0 ? (
            <div className="glass rounded-card p-8 text-sm text-body">
              No published case studies yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14 lg:gap-y-20">
              {studies.map((study, index) => (
                <div key={study.id} className={index % 2 === 1 ? "md:mt-24" : ""}>
                  <WorkCard study={study} index={index} headingLevel="h2" summary />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6">
              Your Project
            </p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-4">
              Want to be our first client case study?
            </h2>
            <p className="text-body text-base leading-relaxed mb-10 max-w-lg">
              We&apos;re taking {FOUNDING_SPOTS_OPEN} Founding Clients this
              quarter: The Spark for $
              {FOUNDING_SPARK_PRICE.toLocaleString("en-US")} or {FOUNDING_DISCOUNT_PERCENT}% off
              any launch bundle, in exchange for a case study. Tell us what you&apos;re building
              and we&apos;ll map out the right scope and next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/founding"
                className="btn btn-primary text-center"
              >
                Become a Founding Client
              </Link>
              <Link
                href={PROPOSAL_HREF}
                className="btn btn-glass text-center"
              >
                {PROPOSAL_CTA_LABEL}
              </Link>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass text-center"
              >
                {OPTIONAL_CALL_LABEL}
              </a>
            </div>
          </div>
        </div>
      </section>
      <AuditCallout />
    </>
  );
}
