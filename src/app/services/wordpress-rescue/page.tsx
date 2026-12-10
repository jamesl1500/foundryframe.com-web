/**
 * WordPress Rescue & Migration Service - Foundry Frame
 * ======================================================
 *
 * Rescue and repair starts at $500; migrations are quoted in writing.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import AuditCallout from "@/components/AuditCallout";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { AREA_SERVED, ORGANIZATION_ID, breadcrumbList, faqPage } from "@/lib/seo/schema";
import { OPTIONAL_CALL_LABEL, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";
import { BOOKING_URL } from "@/lib/analytics";

const siteUrl = "https://www.foundryframe.com";

export const metadata: Metadata = {
  title: "WordPress Rescue & Migration",
  description:
    "WordPress repair, security, and speed fixes from $500, plus migration to a faster custom build. Written quote from Foundry Frame, no call required.",
  alternates: {
    canonical: "/services/wordpress-rescue",
  },
  openGraph: {
    title: "WordPress Rescue & Migration",
    description:
      "Slow, hacked, or outdated WordPress site? Repairs from $500. We fix it, secure it, or move it to something faster.",
    url: "/services/wordpress-rescue",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame | Ohio Web Design & Branding Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Rescue & Migration",
    description:
      "Slow, hacked, or outdated WordPress site? We repair it, secure it, or move it to something faster.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: Problems we fix
   ============================================================ */
const problems = [
  {
    title: "Slow and failing speed tests",
    description:
      "Heavy themes, stacked plugins, and unoptimized images that hurt your Google ranking and send visitors away before the page loads.",
  },
  {
    title: "Hacked or showing warnings",
    description:
      "Malware, spam pages, redirects, or a browser warning on your own site. We clean it up and close the hole it came through.",
  },
  {
    title: "Outdated and afraid to update",
    description:
      "Years of missed updates, an abandoned theme, or a plugin that breaks things when you touch it. We bring it current safely.",
  },
  {
    title: "Broken after an update or a change",
    description:
      "A white screen, a missing layout, a form that stopped sending, or a checkout that no longer works.",
  },
  {
    title: "Stuck with a developer who vanished",
    description:
      "No logins, no documentation, and no idea what is installed. We take over, document it, and hand you the keys.",
  },
  {
    title: "Not built to grow",
    description:
      "A site held together by page builders and workarounds that can't keep up with what the business needs now.",
  },
] as const;

/* ============================================================
   DATA: Two paths
   ============================================================ */
const paths = [
  {
    label: "Path A",
    title: "Rescue and keep WordPress",
    description:
      "If WordPress still fits how you work, we repair it, speed it up, secure it, and put it on a care plan so it stays healthy.",
    points: [
      "Malware cleanup and security hardening",
      "Plugin and theme audit, removing what you don't need",
      "Speed and Core Web Vitals fixes",
      "A recommended care plan (from $99/mo) for updates, backups, and monitoring",
      "A short written handover so you know what you have",
      "Starts at $500, quoted in writing after a free review",
    ],
  },
  {
    label: "Path B",
    title: "Migrate to a faster custom build",
    description:
      "If the site is fighting you, we rebuild it as a custom-coded site with your content, design, and search rankings carried across.",
    points: [
      "Content and page inventory before anything moves",
      "Redirects for every old URL so rankings carry over",
      "A faster, simpler site with nothing to patch each month",
      "Forms, analytics, and SEO set up and tested",
      "Quoted in writing, and hosting and care included in a Maintenance Plan",
    ],
  },
] as const;

/* ============================================================
   DATA: Process
   ============================================================ */
const process = [
  {
    step: "Free Site Audit",
    description:
      "Run your URL through our site audit, or send it to us. We look at speed, security signals, SEO, and what is installed.",
  },
  {
    step: "Written Recommendation",
    description:
      "You get a plain-language report and an exact quote in writing: rescue, migrate, or leave it alone. We'll say so if it doesn't need work.",
  },
  {
    step: "Backup First",
    description:
      "Before we touch anything, we take a full backup so every step can be undone.",
  },
  {
    step: "Fix or Migrate",
    description:
      "We do the work on a staging copy and send short written updates. Nothing goes live without your sign-off.",
  },
  {
    step: "Launch and Care",
    description:
      "We go live and check everything. We recommend a Maintenance Plan (from $99/mo) after every repair, so the site stays updated, backed up, and monitored instead of drifting back into trouble.",
  },
] as const;

/* ============================================================
   DATA: FAQ
   ============================================================ */
const faqs = [
  {
    q: "Do you only work on sites you built?",
    a: "No. This service is for sites someone else built, including old agency work, freelancers, and DIY builds. We start by reviewing what you have.",
  },
  {
    q: "Should I stay on WordPress or move off it?",
    a: "It depends on the site. If you need to edit pages yourself, run a blog, or rely on specific plugins, WordPress can be the right choice. If the site is mostly static and slow, a custom build is usually faster and cheaper to maintain. We give you an honest recommendation either way.",
  },
  {
    q: "Will I lose my Google rankings if I migrate?",
    a: "Not if it is done properly. We map every existing URL to its new home with redirects, and carry over titles, descriptions, and content, then check search results after launch.",
  },
  {
    q: "My site is hacked. Can you help right away?",
    a: "Send us the URL and what you're seeing through the proposal form and we'll reply in writing. We clean the malware, find how it got in, and harden the site so it doesn't happen again.",
  },
  {
    q: "Do I need a care plan after a repair?",
    a: "We recommend one for every repair. A repair fixes today's problem, and a Maintenance Plan (Steady from $99/mo) keeps it fixed with regular updates, backups, and security and uptime monitoring. It isn't required for a repair, and you can add it at any time.",
  },
  {
    q: "How much does it cost?",
    a: "Updating, fixing, and repairing a WordPress site starts at $500. The final price depends on the size and condition of the site, and migrations to a custom build are quoted separately, so we confirm everything in writing after reviewing it. There is no charge for the review and no obligation.",
  },
  {
    q: "Do I have to get on a call?",
    a: "No. Everything can be handled in writing. If you would rather talk, there is an optional short call.",
  },
] as const;

/* ============================================================
   STRUCTURED DATA
   ============================================================ */
const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "WordPress Rescue & Migration",
  serviceType: "WordPress Repair and Migration",
  category: "Web Design & Development",
  description:
    "Repair, speed, security, and migration for existing WordPress sites, including moving to a custom-coded build.",
  provider: { "@id": ORGANIZATION_ID },
  areaServed: AREA_SERVED,
  url: `${siteUrl}/services/wordpress-rescue`,
  offers: {
    "@type": "Offer",
    url: `${siteUrl}/services/wordpress-rescue`,
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 500,
      priceCurrency: "USD",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "WordPress Rescue & Migration Services",
    itemListElement: problems.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
      },
    })),
  },
};

const breadcrumbStructuredData = breadcrumbList([
  { name: "Services", path: "/services" },
  { name: "WordPress Rescue & Migration", path: "/services/wordpress-rescue" },
]);

const faqStructuredData = faqPage(faqs, "/services/wordpress-rescue");

/* ============================================================
   COMPONENT: WordPress Rescue & Migration Page
   ============================================================ */
export default function WordPressRescuePage() {
  return (
    <>
      <JsonLd data={[serviceStructuredData, breadcrumbStructuredData, faqStructuredData]} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        kicker="WordPress Rescue & Migration"
        back={{ href: "/services", label: "All Services" }}
        eyebrow="WordPress Rescue & Migration"
        title={
          <>
            Your WordPress site,{" "}
            <em className="serif-accent text-molten-deep">fixed</em>
          </>
        }
        intro={
          <p>
            Slow, hacked, outdated, or abandoned by whoever built it? We repair it and keep
            it healthy, or move it to a faster custom build when WordPress is no longer the
            right fit. Repairs start at $500, and you get an honest recommendation in
            writing first.
          </p>
        }
        actions={
          <>
            <Link href={PROPOSAL_HREF} className="btn btn-primary min-h-13 px-7">
              {PROPOSAL_CTA_LABEL}
            </Link>
            <Link href="/audit" className="btn btn-glass min-h-13 px-7">
              Run a free site audit
            </Link>
          </>
        }
        photo="codeDesk"
        photoLabel="Repairs"
      />

      {/* =============================================
          PROBLEMS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">What We Fix</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-16">
            Problems we get called in for
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((item, i) => (
              <div key={item.title} className="glass rounded-card p-8">
                <p className="text-xs font-mono text-muted mb-4">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-ink font-heading font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-body text-base leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          TWO PATHS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">Your Options</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-4">
            Keep WordPress, or move on
          </h2>
          <p className="text-body text-base leading-relaxed max-w-2xl mb-16">
            We work with WordPress and we build without it, so our recommendation is based
            on what fits your business, not on what we would rather build.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {paths.map((path) => (
              <div key={path.title} className="glass-card rounded-card p-8 lg:p-10 flex flex-col">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-muted mb-4">
                  {path.label}
                </p>
                <h3 className="font-heading font-bold text-2xl text-ink mb-3">{path.title}</h3>
                <p className="text-body text-base leading-relaxed mb-6">{path.description}</p>
                <ul className="mt-auto flex flex-col gap-2.5 border-t border-ink/10 pt-5">
                  {path.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-base text-ink-soft">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-molten"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          PROCESS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">How We Work</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-16">
            From first look to launch
          </h2>
          <div className="border-t border-ink/10">
            {process.map((item, i) => (
              <div
                key={item.step}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-ink/10"
              >
                <div className="md:col-span-1 text-body text-xs font-mono">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="md:col-span-3 text-ink font-heading font-semibold text-lg">
                  {item.step}
                </h3>
                <p className="md:col-span-8 text-body text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          FAQ
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">Questions</p>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-12">
                WordPress rescue FAQ
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-ink/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-ink/10">
                  <summary className="flex items-center justify-between cursor-pointer py-5 text-ink text-base font-medium hover:text-ink-soft transition-colors list-none">
                    <span className="pr-6">{faq.q}</span>
                    <span className="text-muted text-lg flex-shrink-0 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="pb-5 text-body text-base leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          RELATED SERVICES
          ============================================= */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-6">Pairs Well With</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services/web-design"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Web Design & Development &rarr;
            </Link>
            <Link
              href="/packages/website/wordpress-essentials"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              New WordPress Website from $1,000 &rarr;
            </Link>
            <Link
              href="/packages/maintenance"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Maintenance Plans &rarr;
            </Link>
            <Link
              href="/services/strategy"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Digital Strategy &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6">Next Step</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-4">
              Not sure what your site needs?
            </h2>
            <p className="text-body text-base leading-relaxed mb-10 max-w-lg">
              Send us the address. We&apos;ll review it and reply in writing with what we
              found, what we&apos;d do, and an exact quote. No obligation, no hard sell.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={PROPOSAL_HREF} className="btn btn-primary">
                {PROPOSAL_CTA_LABEL}
              </Link>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                {OPTIONAL_CALL_LABEL}
              </a>
            </div>
          </div>
        </div>
      </section>
      <AuditCallout />
    </>
  );
}
