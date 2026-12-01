/**
 * Founding Price Tag - Foundry Frame
 * ====================================
 * Small "Founding price" line under a regular price on the package pages,
 * linking to /founding. Pass the regular starting price, or null for
 * custom-priced packages (shown as "20% off your quote"). Hidden once the
 * founding spots are gone. Numbers come from lib/site-facts.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import { FOUNDING_DISCOUNT_PERCENT, FOUNDING_SPOTS_OPEN, foundingPrice } from "@/lib/site-facts";

export default function FoundingPriceTag({
  price,
  from = false,
  className = "",
}: Readonly<{
  /** Regular starting price in USD; null when custom-priced. */
  price: number | null;
  /** Prefix the founding price with "from". */
  from?: boolean;
  className?: string;
}>) {
  if (FOUNDING_SPOTS_OPEN <= 0) return null;

  const label =
    price === null
      ? `${FOUNDING_DISCOUNT_PERCENT}% off your quote`
      : `${from ? "from " : ""}$${foundingPrice(price).toLocaleString("en-US")}`;

  return (
    <Link
      href="/founding"
      data-track="Founding price tag"
      className={`group inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border-[1.5px] border-ink bg-paper px-3 py-1.5 text-xs text-ink ${className}`}
    >
      <span className="font-bold uppercase tracking-widest text-molten-deep">Founding price</span>
      <span className="font-heading font-bold text-sm">{label}</span>
      <span className="text-muted">
        &middot; {FOUNDING_SPOTS_OPEN} spots &rarr;
      </span>
    </Link>
  );
}
