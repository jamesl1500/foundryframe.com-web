/**
 * ScrollShift - Foundry Frame
 * =============================
 * A row of oversized words that slides sideways as the page scrolls past
 * it: the scroll-linked type band studio sites use between sections. The
 * words are real text (one visible copy for screen readers), and the band
 * holds still for visitors who prefer reduced motion.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollShift({
  children,
  /** How far the row travels across the band's time on screen, in % of its width. */
  distance = 25,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  reverse?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const row = rowRef.current;
    if (!wrap || !row) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the band enters at the bottom, 1 when it leaves at the top.
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const shift = (reverse ? progress - 1 : -progress) * distance;
      row.style.transform = `translate3d(${shift}%, 0, 0)`;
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
  }, [distance, reverse]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <div ref={rowRef} className="flex w-max whitespace-nowrap will-change-transform">
        {children}
      </div>
    </div>
  );
}
