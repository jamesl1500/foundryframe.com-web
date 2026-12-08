/**
 * WordReveal - Foundry Frame
 * ============================
 * Statement text whose words light up one by one as it scrolls through
 * the viewport, the "manifesto" treatment from editorial studio sites.
 * The full text is always in the DOM (and readable before JS runs); only
 * each word's opacity changes. Reduced-motion visitors see it fully lit.
 *
 * Pass plain strings and <em> accents as children segments:
 *   <WordReveal segments={["We build ", { em: "brands" }, " from scratch."]} />
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect, useRef } from "react";

type Segment = string | { em: string };

export default function WordReveal({
  segments,
  className = "",
  emClassName = "serif-accent text-molten-deep",
}: {
  segments: Segment[];
  className?: string;
  emClassName?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts lighting when the top reaches 85% of the screen, done by 35%.
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.5 + rect.height * 0.6)));
      const lit = progress * words.length;
      words.forEach((w, i) => {
        w.style.opacity = String(Math.min(1, Math.max(0.18, lit - i + 0.18)));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const split = (text: string) =>
    text.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) || part === "" ? (
        part
      ) : (
        <span key={i} data-word className="transition-opacity duration-150">
          {part}
        </span>
      )
    );

  return (
    <p ref={ref} className={className}>
      {segments.map((seg, i) =>
        typeof seg === "string" ? (
          <span key={i}>{split(seg)}</span>
        ) : (
          <em key={i} className={emClassName}>
            {split(seg.em)}
          </em>
        )
      )}
    </p>
  );
}
