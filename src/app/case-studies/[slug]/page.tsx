import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyImages from "@/components/CaseStudyImages";
import FormattedText from "@/components/FormattedText";
import WorkCard from "@/components/WorkCard";
import { seoTitle, summarize } from "@/lib/seo/meta";
import JsonLd from "@/components/seo/JsonLd";
import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
  type PublishedCaseStudy,
} from "@/lib/cms/public-data";
import { absoluteUrl, breadcrumbList, ORGANIZATION_ID } from "@/lib/seo/schema";
import { isInHouseProduct, isClientProject, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

/* Reads from the Supabase CMS. Admin saves refresh this page right away
   (see lib/cms/revalidate.ts); this is the fallback for other edits. */
export const revalidate = 60;

interface Params {
  slug: string;
}

/* Only link out to http(s) URLs from the CMS; adds https:// when the
   editor typed a bare domain like "example.com". */
function safeExternalUrl(raw: string | null | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

/* "Scriverly: EdTech Website Case Study" reads better in results than
   "Scriverly | Case Study"; falls back to the short form when there's no industry. */
function caseStudyTitle(study: PublishedCaseStudy) {
  const industry = study.industry?.trim();
  const long = industry ? `${study.title}: ${industry} Case Study` : "";
  return long && long.length <= 44 ? long : `${study.title} | Case Study`;
}

/* Meta description: the CMS summary, topped up with the industry and
   services when the summary alone is too short to describe the page. */
function describeStudy(study: PublishedCaseStudy) {
  const summary = study.summary?.trim() ?? "";
  if (summary.length >= 110) return summarize(summary);
  const services = (study.services ?? []).slice(0, 3).join(", ").toLowerCase();
  const detail = `A Foundry Frame case study${
    study.industry ? ` in ${study.industry.toLowerCase()}` : ""
  }${services ? `: ${services}` : ""}, designed and built in Lorain, Ohio.`;
  return summarize(summary ? `${summary.replace(/[.!?]?$/, ".")} ${detail}` : detail);
}

export async function generateStaticParams() {
  const studies = await getPublishedCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study",
    };
  }

  return {
    title: seoTitle(caseStudyTitle(study)),
    description: describeStudy(study),
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} | Case Study | Foundry Frame`,
      description: describeStudy(study),
      url: `/case-studies/${study.slug}`,
      type: "article",
      images: [
        {
          /* Uploaded covers come in many sizes, so only state the size of our own image. */
          ...(study.cover_image_url
            ? { url: study.cover_image_url }
            : { url: "/opengraph-image", width: 1200, height: 630 }),
          alt: study.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Case Study | Foundry Frame`,
      description: describeStudy(study),
      images: [study.cover_image_url || "/twitter-image"],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  /* The next two studies in the list, wrapping around, so every case study
     is linked from others and not only from the index page. */
  const studies = await getPublishedCaseStudies();
  const position = studies.findIndex((entry) => entry.slug === study.slug);
  const moreStudies = [...studies.slice(position + 1), ...studies.slice(0, Math.max(position, 0))].slice(0, 2);

  const inHouse = isInHouseProduct(study);
  const clientProject = isClientProject(study);
  const metricItems = Array.isArray(study.metrics) ? study.metrics : [];
  /* Only the story sections the CMS entry filled in: an empty one used to
     show "Not specified.", which reads as unfinished to visitors and Google. */
  const storySections = (
    [
      ["Challenge", study.challenge],
      ["Solution", study.solution],
      ["Results", study.results],
    ] as const
  ).filter(([, text]) => Boolean(text?.trim()));
  const galleryImages = Array.isArray(study.gallery_urls)
    ? study.gallery_urls.filter(
        (entry): entry is string =>
          typeof entry === "string" && entry.trim().length > 0,
      )
    : [];
  const projectUrl = safeExternalUrl(study.project_url);
  const testimonialQuote = study.testimonial_quote?.trim();
  const path = `/case-studies/${study.slug}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(path)}#work`,
            name: study.title,
            headline: study.title,
            description: describeStudy(study),
            url: absoluteUrl(path),
            image: study.cover_image_url || undefined,
            creator: { "@id": ORGANIZATION_ID },
            publisher: { "@id": ORGANIZATION_ID },
            about: study.industry || undefined,
            keywords: study.services?.length ? study.services.join(", ") : undefined,
            sameAs: projectUrl ?? undefined,
          },
          breadcrumbList([
            { name: "Case Studies", path: "/case-studies" },
            { name: study.title, path },
          ]),
        ]}
      />
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <Link
            href="/case-studies"
            className="btn btn-glass min-h-10 px-4 text-sm mr-2 mb-6"
          >
            &larr; All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <p className="eyebrow">
              Case Study
            </p>
            {inHouse ? (
              <span className="text-xs uppercase tracking-widest border border-accent/40 text-accent-ink px-2 py-1 rounded-md">
                In-house project
              </span>
            ) : null}
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-ink leading-[0.95] max-w-4xl mb-4">
            {study.title}
          </h1>
          <p className="text-xs uppercase tracking-widest text-muted mb-8">
            {study.client_name}
            {study.industry ? ` · ${study.industry}` : ""}
          </p>

          {inHouse ? (
            <p className="text-sm text-body leading-relaxed border-l-2 border-accent/40 pl-4 mb-8 max-w-3xl">
              {study.client_name || study.title} is one of Foundry Frame&apos;s own
              projects. We designed, built, and run it ourselves, so this is a
              look at our work rather than a client engagement.
            </p>
          ) : null}

          {clientProject ? (
            <p className="text-sm text-body leading-relaxed border-l-2 border-accent/40 pl-4 mb-8 max-w-3xl">
              {study.client_name || study.title} is a client project: we
              designed and built it for the business owner.
            </p>
          ) : null}

          {study.summary ? (
            <p className="text-ink-soft text-base leading-relaxed mb-10 max-w-3xl">
              {study.summary}
            </p>
          ) : null}

          {projectUrl ? (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="Case study: Visit live site"
              className="btn btn-primary mb-10"
            >
              Visit the live site
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}

          <CaseStudyImages
            title={study.title}
            coverUrl={study.cover_image_url}
            galleryUrls={galleryImages}
          />

          {storySections.length > 0 ? (
          <div
            className={`grid grid-cols-1 gap-4 mb-10 ${
              storySections.length === 3 ? "md:grid-cols-3" : storySections.length === 2 ? "md:grid-cols-2" : ""
            }`}
          >
            {storySections.map(([label, text]) => (
              <div key={label} className="glass rounded-card p-6">
                <p className="text-xs uppercase tracking-widest text-muted mb-2">
                  {label}
                </p>
                <FormattedText
                  text={text}
                  className="text-sm text-ink-soft leading-relaxed"
                />
              </div>
            ))}
          </div>
          ) : null}

          {metricItems.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metricItems.map((metric, index) => (
                <div
                  key={`${metric.label || "metric"}-${index}`}
                  className="glass rounded-card p-6 text-center"
                >
                  <p className="text-3xl font-heading font-bold text-ink mb-2">
                    {metric.value || "-"}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-muted">
                    {metric.label || "Metric"}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {testimonialQuote ? (
            <figure className="glass rounded-card p-8 lg:p-12 mt-10">
              <p className="text-xs uppercase tracking-widest text-muted mb-4">
                Client Testimonial
              </p>
              <blockquote className="text-2xl sm:text-3xl font-heading font-semibold tracking-tight text-ink leading-tight">
                &ldquo;{testimonialQuote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                {study.testimonial_author?.trim() || study.client_name}
                {study.testimonial_author?.trim() && study.client_name
                  ? ` · ${study.client_name}`
                  : ""}
              </figcaption>
            </figure>
          ) : null}

          <hr
            aria-hidden="true"
            className="mt-16 lg:mt-20 h-px border-0 bg-linear-to-r from-transparent via-ink/15 to-transparent"
          />
        </div>
      </section>

      {moreStudies.length > 0 ? (
        <section aria-labelledby="more-work-heading" className="pb-4">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h2 id="more-work-heading" className="text-3xl sm:text-4xl font-heading font-bold text-ink leading-tight mb-8">
              More work
            </h2>
            <div className="grid gap-10 md:grid-cols-2 md:gap-6">
              {moreStudies.map((entry) => (
                <WorkCard key={entry.slug} study={entry} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* =============================================
        CASE STUDY CTA
        ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">
            Work With Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink leading-tight mb-4">
            {inHouse
              ? "Want something like this built for you?"
              : "Want results like these for your business?"}
          </h2>
          <p className="text-body text-sm leading-relaxed mb-8 max-w-md">
            We build custom websites and brand experiences for small businesses
            across Ohio and beyond. Tell us about your goals and get a written
            proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={PROPOSAL_HREF}
              data-track="Case study CTA: Request a proposal"
              className="btn btn-primary text-center"
            >
              {PROPOSAL_CTA_LABEL}
            </Link>
            <Link
              href="/case-studies"
              className="btn btn-glass text-center"
            >
              More Case Studies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
