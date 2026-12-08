/**
 * ImageStrip - Foundry Frame
 * ============================
 * A full-bleed, slowly looping band of large photos in mixed shapes
 * (portrait, landscape, square), the "asset strip" studios use to show
 * the texture of their work. Decorative: the photos carry empty alt text
 * and the duplicate loop is hidden from screen readers by <Marquee>.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Photo from "@/components/media/Photo";
import Marquee from "@/components/motion/Marquee";
import type { PhotoKey } from "@/lib/media/unsplash";

export type StripItem = { photo: PhotoKey; shape: "portrait" | "landscape" | "square"; label?: string };

const shapeClass = {
  portrait: "w-[15rem] sm:w-[19rem] aspect-[3/4]",
  landscape: "w-[22rem] sm:w-[30rem] aspect-[4/3]",
  square: "w-[17rem] sm:w-[22rem] aspect-square",
} as const;

export default function ImageStrip({ items, duration = 70 }: { items: readonly StripItem[]; duration?: number }) {
  return (
    <Marquee
      duration={duration}
      itemClassName="pr-4 sm:pr-6"
      items={items.map((item, i) => (
        <figure
          key={`${item.photo}-${i}`}
          className={`relative shrink-0 overflow-hidden rounded-card border-[1.5px] border-ink bg-sand ${shapeClass[item.shape]} ${
            i % 2 ? "mt-10 sm:mt-16" : ""
          }`}
        >
          <Photo name={item.photo} alt="" sizes="(min-width: 640px) 30rem, 22rem" />
          {item.label && (
            <figcaption className="absolute left-3 bottom-3 rounded-full border border-ink bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
              {item.label}
            </figcaption>
          )}
        </figure>
      ))}
    />
  );
}
