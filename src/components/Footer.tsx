/**
 * Footer Component - Foundry Frame
 * ==================================
 * Full-bleed black block at the page bottom: a closing statement with the
 * "Start a project" call to action, contact details, link columns, and a
 * giant condensed wordmark filling the width.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import { BOOKING_URL } from "@/lib/analytics";
import { BUILDER_HREF, BUSINESS_HOURS_LINES, OPTIONAL_CALL_LABEL } from "@/lib/site-facts";

/* --- Footer Navigation Columns ---
   The header only links to the website pages, so this is where every
   other offer (bundles, maintenance, marketing, print, services) lives. */
const footerColumns = [
  {
    title: "Websites",
    links: [
      { label: "Free Homepage Design", href: "/free-homepage" },
      { label: "The Spark", href: "/packages/website/spark" },
      { label: "The Blueprint", href: "/packages/website/blueprint" },
      { label: "The Architect", href: "/packages/website/architect" },
      { label: "The Monument", href: "/packages/website/monument" },
      { label: "Compare Packages", href: "/packages/website" },
      { label: "All Pricing", href: "/pricing" },
      { label: "Build & Check Out", href: BUILDER_HREF },
      { label: "Founding Clients", href: "/founding" },
    ],
  },
  {
    title: "More Services",
    links: [
      { label: "Launch Bundles", href: "/packages/launch" },
      { label: "Shopify Stores", href: "/packages/shopify" },
      { label: "Hosting & Maintenance", href: "/packages/maintenance" },
      { label: "WordPress Repair & Migration", href: "/services/wordpress-rescue" },
      { label: "Marketing Packages", href: "/packages/marketing" },
      { label: "Print Shop", href: "/packages/print-shop" },
      { label: "Branding & Design", href: "/services/branding" },
      { label: "Free Website Audit", href: "/audit" },
    ],
  },
  {
    title: "Who We Serve",
    links: [
      { label: "Lorain Web Design", href: "/locations/lorain-oh" },
      { label: "Elyria Web Design", href: "/locations/elyria-oh" },
      { label: "Cleveland Web Design", href: "/locations/cleveland-oh" },
      { label: "All Areas We Serve", href: "/locations" },
      { label: "Websites by Industry", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Referral Partners", href: "/partners" },
      { label: "Work", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
] as const;

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/foundry_frame/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/foundry-frame/" },
  { label: "X", href: "https://x.com/FoundryFrame" },
  { label: "Facebook", href: "https://www.facebook.com/foundry.frame" },
] as const;

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* --- Closing statement + CTA --- */}
        <div className="px-6 lg:px-10 pt-24 pb-16 lg:pt-36 lg:pb-24 border-b border-white/15">
          <p className="eyebrow">Your turn</p>
          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <h2 className="max-w-4xl font-heading font-semibold text-4xl sm:text-6xl leading-[1] tracking-[-0.035em]">
              Let&apos;s build something{" "}
              <em className="serif-accent text-trail">worth noticing.</em>
            </h2>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href={BUILDER_HREF}
                data-track="Footer: start a project"
                className="btn btn-molten min-h-14 px-7"
              >
                Start a project <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light min-h-14 px-6"
              >
                {OPTIONAL_CALL_LABEL}
              </a>
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
            {/* Contact */}
            <div className="col-span-2 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-white/50">Get in touch</p>
              <a
                href="tel:+12168897822"
                className="mt-5 block py-1 font-heading text-2xl text-white hover:text-molten transition-colors"
              >
                (216) 889-7822
              </a>
              <a
                href="mailto:jlatten@foundryframe.com"
                className="block py-2 text-lg text-white/80 hover:text-molten transition-colors"
              >
                jlatten@foundryframe.com
              </a>
              <p className="pt-4 max-w-xs text-sm leading-relaxed text-white/55">
                Custom, hand-coded websites for small businesses, designed and
                built by James Latten in Lorain, Ohio.
              </p>
              <p className="pt-3 text-sm leading-relaxed text-white/55">
                {BUSINESS_HOURS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>

              {/* Social */}
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="inline-block px-2 py-2 text-sm text-white/80 hover:text-molten transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nav Columns */}
            {footerColumns.map((column) => (
              <div key={column.title} className="lg:col-span-2">
                <h3 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-white/50 mb-5">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] text-white/80 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* --- Giant wordmark --- */}
        <div aria-hidden="true" className="px-4 lg:px-8 select-none overflow-hidden">
          <p className="font-display text-center leading-[0.8] text-[14.5vw] lg:text-[16vw] min-[1400px]:text-[14.6rem] whitespace-nowrap translate-y-[6%]">
            Foundry Frame
          </p>
        </div>

        {/* --- Bottom Bar --- */}
        <div className="border-t border-white/15">
          <div className="px-6 lg:px-10 pt-5 pb-24 sm:pb-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-white/50">
              <p>&copy; {new Date().getFullYear()} Foundry Frame. All rights reserved.</p>
              <p>
                Designed &amp; developed by{" "}
                <Link href="https://www.jameslatten.com/" className="hover:text-white">
                  James Latten
                </Link>
                , with love
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
