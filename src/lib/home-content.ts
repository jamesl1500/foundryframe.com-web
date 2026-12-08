/**
 * Homepage + navigation content - Foundry Frame
 * ===============================================
 * The editable copy behind the studio-style homepage and the header's
 * "Services" menu. Kept in one data file so a new offer (a Shopify service,
 * a renamed bundle line-up, a new print item) is a one-line change here
 * instead of a markup edit in three components.
 *
 * Prices are never written here: they come from lib/packages and
 * lib/site-facts so this file can't drift from the package pages.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { BUILDER_HREF } from "@/lib/site-facts";

/* --- Header "Services" menu --- */
export const SERVICE_MENU: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Website Packages", href: "/packages/website", note: "Custom, hand-coded sites" },
  { label: "Shopify Stores", href: "/packages/shopify", note: "Online stores, built and launched" },
  { label: "Launch Bundles", href: "/packages/launch", note: "Brand, website and print together" },
  { label: "Branding & Design", href: "/services/branding", note: "Logos, color, identity" },
  { label: "Print Shop", href: "/packages/print-shop", note: "Cards, brochures, envelopes" },
  { label: "Hosting & Care", href: "/packages/maintenance", note: "Hosting, updates, support" },
  { label: "Marketing", href: "/packages/marketing", note: "SEO, social, ads" },
  { label: "WordPress Rescue", href: "/services/wordpress-rescue", note: "Fix, speed up, migrate" },
  { label: "All Services", href: "/services", note: "Everything we do" },
];

/* --- "Building for" ticker under the hero ---
   Who we build for, the way Atlas-style studios show a client-logo strip.
   Plain words, not logos, until there are client logos to show. */
export const TICKER_ITEMS: readonly string[] = [
  "Contractors",
  "Coffee shops",
  "Salons & barbers",
  "Restaurants",
  "Fitness studios",
  "Consultants",
  "Makers & retail",
  "Nonprofits",
  "Lorain",
  "Elyria",
  "Cleveland",
  "Columbus",
];

/* --- Capabilities: four columns, each a list of services --- */
export type Capability = {
  title: string;
  /** One short line under the title. */
  blurb: string;
  items: readonly string[];
  href: string;
  cta: string;
};

export const CAPABILITIES: readonly Capability[] = [
  {
    title: "Websites",
    blurb: "Designed from scratch and hand-coded.",
    items: [
      "Custom website design",
      "Hand-coded development",
      "Booking & contact forms",
      "On-page SEO",
      "Analytics setup",
      "WordPress rescue",
    ],
    href: "/packages/website",
    cta: "Website packages",
  },
  {
    title: "Brand",
    blurb: "A look people remember.",
    items: [
      "Logo design",
      "Color & type systems",
      "Brand icons",
      "Social cover photos",
      "Brand guidelines",
    ],
    href: "/packages/launch",
    cta: "Launch bundles",
  },
  {
    title: "Print",
    blurb: "The brand, in people's hands.",
    items: ["Business cards", "Tri-fold brochures", "Custom envelopes", "Postcards"],
    href: "/packages/print-shop",
    cta: "Print Shop",
  },
  {
    title: "Ongoing",
    blurb: "Hosting, care and growth after launch.",
    items: ["Fast hosting", "Updates & backups", "Content edits", "Local SEO", "Social & ads"],
    href: "/packages/maintenance",
    cta: "Hosting & care plans",
  },
];

/* --- Homepage hero CTAs --- */
export const HERO_PRIMARY_CTA = { label: "Start a project", href: BUILDER_HREF } as const;
