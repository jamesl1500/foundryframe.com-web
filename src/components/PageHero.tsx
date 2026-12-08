/**
 * PageHero - Foundry Frame
 * ==========================
 * The shared hero for interior pages, in the same studio style as the
 * homepage: an eyebrow on a ruled line, an oversized headline across the
 * full width, the intro and actions offset to the right, then a wide,
 * framed photo band with a slow Ken Burns push-in. Pages that pass an
 * `aside` (a price card, a form) get copy left and the aside right instead
 * of the photo band.
 *
 * The h1 and copy are server-rendered with no reveal animation, so they
 * paint immediately (they're usually the page's LCP element).
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { ReactNode } from "react";
import Link from "next/link";
import Photo from "@/components/media/Photo";
import type { PhotoKey } from "@/lib/media/unsplash";

type PageHeroProps = {
  eyebrow: ReactNode;
  /** h1 content. Wrap a word or phrase in <em className="serif-accent"> for the italic accent. */
  title: ReactNode;
  /** Small keyword line shown above the title, inside the h1, so slogan
      headlines still tell search engines what the page is about. */
  kicker?: string;
  intro?: ReactNode;
  /** Buttons row under the intro. */
  actions?: ReactNode;
  /** Extra content under the actions (notes, badges, small print). */
  children?: ReactNode;
  back?: { href: string; label: string };
  photo: PhotoKey;
  /** Short label on a sticker over the photo. */
  photoLabel?: string;
  /** Replaces the photo column entirely (e.g. a price card). */
  aside?: ReactNode;
  /** Extra classes for the h1 (e.g. a smaller size for long titles). */
  titleClassName?: string;
  /** Leave out the wide photo band, e.g. where a form should sit right under the hero. */
  hidePhoto?: boolean;
};

export default function PageHero({
  eyebrow,
  title,
  kicker,
  intro,
  actions,
  children,
  back,
  photo,
  photoLabel,
  aside,
  titleClassName = "text-5xl sm:text-7xl lg:text-[6.6rem]",
  hidePhoto = false,
}: PageHeroProps) {
  const copy = (
    <>
      {intro && (
        <div className="space-y-4 text-body text-lg sm:text-xl leading-relaxed">{intro}</div>
      )}
      {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      {children && <div className="mt-6">{children}</div>}
    </>
  );

  return (
    <section className="relative isolate overflow-hidden pt-36 pb-14 lg:pt-44 lg:pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* --- Rule row: eyebrow and back link --- */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink pb-5">
          <span className="eyebrow">{eyebrow}</span>
          {back && (
            <Link
              href={back.href}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-ink transition-colors group-hover:bg-ink group-hover:text-white"
              >
                &larr;
              </span>
              {back.label}
            </Link>
          )}
        </div>

        {/* --- Oversized headline --- */}
        <h1
          className={`mt-10 lg:mt-14 max-w-6xl font-heading font-bold text-ink leading-[0.92] tracking-[-0.045em] ${titleClassName}`}
        >
          {kicker && (
            <span className="block mb-5 text-base sm:text-lg font-semibold tracking-normal leading-snug text-muted">
              {kicker}
              <span className="sr-only">{": "}</span>
            </span>
          )}
          {title}
        </h1>

        {aside ? (
          /* Copy on the left, the page's own card (e.g. a price card) on the right */
          <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 max-w-2xl">{copy}</div>
            <div className="lg:col-span-5">{aside}</div>
          </div>
        ) : (
          <>
            {(intro || actions || children) && (
              <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 lg:col-start-6">{copy}</div>
              </div>
            )}

            {/* --- Wide photo band --- */}
            {!hidePhoto && (
            <div className="relative mt-12 lg:mt-16 aspect-[16/10] sm:aspect-[2/1] lg:aspect-[21/8] overflow-hidden rounded-panel border-[1.5px] border-ink bg-sand">
              <div className="absolute inset-0 animate-ken-burns">
                <Photo name={photo} sizes="(min-width: 1400px) 1320px, 100vw" preload />
              </div>
              {photoLabel && (
                <span className="sticker absolute left-4 top-4 sm:left-6 sm:top-6">{photoLabel}</span>
              )}
            </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
