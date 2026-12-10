/**
 * Not Found Page - Foundry Frame
 * ================================
 * Studio-style 404: giant condensed numerals, left-aligned on the
 * same 1400px container as the header and footer.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-40 pb-24 lg:pt-48 lg:pb-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <p className="eyebrow mb-6">Error 404</p>
        <div
          aria-hidden="true"
          className="font-display text-ink/15 text-[45vw] lg:text-[22rem] select-none"
        >
          404
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-x-10">
          <h1 className="lg:col-span-6 text-4xl sm:text-5xl font-heading font-bold text-ink">
            Page not found
          </h1>
          <div className="lg:col-span-6">
            <p className="text-body text-base mb-8 max-w-md">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Link href="/" className="btn btn-primary">
                Back to Home
              </Link>
              <Link href="/contact" className="btn btn-glass">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
