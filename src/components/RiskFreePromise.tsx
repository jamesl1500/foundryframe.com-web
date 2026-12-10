/**
 * RiskFreePromise
 * ================
 * The design-approval money-back promise as a flat studio-style band.
 * Copy lives in lib/site-facts.ts so every page says the same thing.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import { RISK_FREE_TEXT, RISK_FREE_TITLE } from "@/lib/site-facts";

export default function RiskFreePromise({
  className = "",
  showLink = true,
}: {
  className?: string;
  showLink?: boolean;
}) {
  return (
    <div
      className={`grid gap-4 rounded-card border border-line bg-paper p-6 sm:p-8 lg:grid-cols-12 lg:gap-x-10 lg:items-center ${className}`}
    >
      <div className="lg:col-span-5">
        <p className="eyebrow mb-3">Risk-free start</p>
        <p className="font-heading font-bold text-ink text-2xl sm:text-3xl leading-tight">
          {RISK_FREE_TITLE}
        </p>
      </div>
      <div className="lg:col-span-7">
        <p className="text-body text-base leading-relaxed">{RISK_FREE_TEXT}</p>
        {showLink ? (
          <Link
            href="/terms"
            className="mt-3 inline-block py-1 text-sm font-medium text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep"
          >
            Read the refund terms
          </Link>
        ) : null}
      </div>
    </div>
  );
}
