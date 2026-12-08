/**
 * WorkCard - Foundry Frame
 * ==========================
 * One case study in the studio-style work grid (homepage "Selected work"
 * and /case-studies): a large framed cover that eases in on hover, then
 * the title, services and industry underneath, magazine style.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Image from "next/image";
import Link from "next/link";
import type { PublishedCaseStudy } from "@/lib/cms/public-data";
import { isInHouseProduct } from "@/lib/site-facts";

export default function WorkCard({
  study,
  index,
  headingLevel = "h3",
  summary = false,
}: {
  study: PublishedCaseStudy;
  index?: number;
  headingLevel?: "h2" | "h3";
  /** Show the study's summary under the title. */
  summary?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/case-studies/${study.slug}`} className="group block">
      <div className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden rounded-card border-[1.5px] border-ink bg-sand">
        {study.cover_image_url ? (
          <Image
            src={study.cover_image_url}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-heading text-4xl font-bold text-ink/20">
            {study.title}
          </span>
        )}
        {isInHouseProduct(study) && (
          <span className="absolute left-4 top-4 rounded-full border border-ink bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
            In-house product
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute right-4 bottom-4 flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-ink text-lg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:-rotate-45"
        >
          &rarr;
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          {index !== undefined && (
            <p className="mb-2 font-mono text-xs text-molten-deep">{String(index + 1).padStart(2, "0")}</p>
          )}
          <Heading className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink transition-colors group-hover:text-molten-deep">
            {study.title}
          </Heading>
          {Array.isArray(study.services) && study.services.length > 0 && (
            <p className="mt-1.5 text-sm text-muted">{study.services.slice(0, 4).join(" · ")}</p>
          )}
          {summary && study.summary && (
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">{study.summary}</p>
          )}
        </div>
        {study.industry && (
          <span className="shrink-0 mt-1.5 rounded-full border border-ink/25 px-3 py-1 text-xs font-semibold text-ink-soft">
            {study.industry}
          </span>
        )}
      </div>
    </Link>
  );
}
