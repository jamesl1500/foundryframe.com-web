/**
 * Free Website Audit - Foundry Frame
 * =====================================
 * Lead-gen flow: visitors submit a URL, unlock a live audit powered by
 * our in-house audit (src/lib/audit/run.ts, results saved in Supabase),
 * and get tailored service recommendations.
 *
 * SEO: keyword-targeted metadata, Service + FAQPage + BreadcrumbList
 * structured data, and enough on-page content (what we check, what you get,
 * FAQ) for the page to rank for "free website audit" style searches.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import AuditForm from "@/components/AuditForm";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { AREA_SERVED, ORGANIZATION_ID, breadcrumbList, faqPage } from "@/lib/seo/schema";
import { PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

const siteUrl = "https://www.foundryframe.com";
const pageTitle = "Free Website Audit: SEO, Speed & Design";
const pageDescription =
  "Get a free website audit in about a minute. Score your site's SEO, speed, mobile design, and accessibility, with a prioritized fix list. No credit card needed.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "free website audit",
    "website audit tool",
    "free SEO audit",
    "website speed test",
    "website review",
    "Ohio web design audit",
  ],
  alternates: {
    canonical: "/audit",
  },
  openGraph: {
    title: `${pageTitle} | Foundry Frame`,
    description:
      "Score your website's SEO, speed, design, and accessibility in about a minute — free, with a prioritized fix list.",
    url: "/audit",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame free website audit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Foundry Frame`,
    description:
      "Score your website's SEO, speed, design, and accessibility in about a minute — free, with a prioritized fix list.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: What we check
   ============================================================ */
const checks = [
  {
    title: "SEO fundamentals",
    description:
      "Titles, meta descriptions, headings, structured data, and crawlability — the basics that decide whether Google can find and understand your pages.",
  },
  {
    title: "Speed & performance",
    description:
      "Google Lighthouse metrics like load time and Core Web Vitals, plus the specific opportunities that would make your site faster.",
  },
  {
    title: "Design & user experience",
    description:
      "Layout, navigation, and clarity of your calls to action — whether visitors can quickly see what you do and how to contact you.",
  },
  {
    title: "Mobile friendliness",
    description:
      "How your site behaves on phones, where most of your visitors are arriving from.",
  },
  {
    title: "Accessibility",
    description:
      "Common barriers for keyboard and screen-reader users, which also protect you from compliance headaches.",
  },
  {
    title: "Best practices & security",
    description:
      "Browser-level best practices that affect trust, safety, and how your site is treated by search engines.",
  },
] as const;

/* ============================================================
   DATA: How It Works
   ============================================================ */
const steps = [
  {
    number: "01",
    title: "Enter Your URL",
    description: "Tell us the website you want scanned. That's it to get started.",
  },
  {
    number: "02",
    title: "We Scan Your Site",
    description:
      "Our audit engine crawls your site and analyzes SEO, performance, design, and accessibility in real time.",
  },
  {
    number: "03",
    title: "Get Your Results",
    description:
      "See your score, the exact issues we found, and what to fix first — no fluff.",
  },
  {
    number: "04",
    title: "We Recommend A Fix",
    description:
      "Based on your results, we point you to the specific services or packages that solve your biggest problems.",
  },
] as const;

/* ============================================================
   DATA: FAQ
   ============================================================ */
const faqs = [
  {
    q: "Is the website audit really free?",
    a: "Yes. The audit is completely free — no credit card, no trial, and no obligation to hire us. You get your score and a prioritized list of what to fix.",
  },
  {
    q: "How long does the audit take?",
    a: "Most audits finish in about a minute. When the scan is done you're taken straight to your results page, and we email you a link so you can come back to it any time.",
  },
  {
    q: "What does the audit check?",
    a: "We analyze your site's SEO fundamentals, speed and performance (using Google Lighthouse), design and user experience, mobile friendliness, accessibility, and best practices — then summarize what matters most in plain English.",
  },
  {
    q: "Why do you need my email address?",
    a: "We email you a permanent link to your report so you can share it with your team or developer. We never spam you, and you can reply to that email to talk with James directly.",
  },
  {
    q: "Will I be pressured to buy something?",
    a: "No. The audit is genuinely useful on its own — you can take the fix list to any developer. If you'd like help, we'll point you to the services that address your biggest issues, and a short call is always optional.",
  },
  {
    q: "Can you audit any website?",
    a: "You can scan any publicly accessible website. Sites that are behind a login or block automated visitors may not scan completely.",
  },
] as const;

/* ============================================================
   STRUCTURED DATA
   ============================================================ */
const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteUrl}/audit#service`,
  name: "Free Website Audit",
  serviceType: "Website audit",
  description: pageDescription,
  url: `${siteUrl}/audit`,
  provider: { "@id": ORGANIZATION_ID },
  areaServed: AREA_SERVED,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    url: `${siteUrl}/audit`,
  },
};

const breadcrumbStructuredData = breadcrumbList([
  { name: "Free Website Audit", path: "/audit" },
]);

const faqStructuredData = faqPage(faqs, "/audit");

/* ============================================================
   COMPONENT
   ============================================================ */
export default function AuditPage() {
  return (
    <>
      <JsonLd data={[serviceStructuredData, breadcrumbStructuredData, faqStructuredData]} />

      {/* =============================================
          HERO + FORM
          ============================================= */}
      <PageHero
        eyebrow="Free Website Audit"
        title={
          <>
            Free website audit:{" "}
            <em className="serif-accent text-molten-deep">what&apos;s holding your site back?</em>
          </>
        }
        titleClassName="text-4xl sm:text-5xl lg:text-6xl"
        intro={
          <p>
            Drop your URL in below. In about a minute, you&apos;ll see your site&apos;s
            SEO, speed, design, and accessibility score — plus a prioritized list
            of what to fix first. Free, no credit card, no obligation.
          </p>
        }
        photo="codeDesk"
        photoLabel="Results in ~1 min"
        hidePhoto
      >
        <div className="max-w-2xl rounded-card border border-line bg-paper p-5 sm:p-6">
          <AuditForm />
        </div>
        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-ink-soft">
          {["100% free", "Results in ~1 minute", "No pushy sales calls"].map((point) => (
            <li key={point} className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-molten" />
              {point}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* =============================================
          WHAT WE CHECK
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-muted mb-3 text-center">
            What&apos;s Inside
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink text-center mb-12">
            What our website audit checks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {checks.map((check) => (
              <div key={check.title} className="glass-card rounded-card p-6">
                <h3 className="text-ink font-heading font-bold text-lg mb-2">
                  {check.title}
                </h3>
                <p className="text-body text-sm leading-relaxed">
                  {check.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          HOW IT WORKS
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-muted mb-10 text-center">
            How It Works
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => (
              <div key={step.number} className="glass rounded-card p-6">
                <p className="text-3xl font-heading font-bold text-accent-ink mb-3">
                  {step.number}
                </p>
                <h3 className="text-ink font-heading font-bold text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-body text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          FAQ
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">
                Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-10">
                Website audit FAQ
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-ink/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-ink/10">
                  <summary className="flex items-center justify-between cursor-pointer py-5 text-ink text-sm font-medium hover:text-ink-soft transition-colors list-none">
                    <span className="pr-6">{faq.q}</span>
                    <span className="text-muted text-lg flex-shrink-0 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="pb-5 text-muted text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          NEXT STEP
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-4">
            Want a human to fix what the audit found?
          </h2>
          <p className="text-body text-base leading-relaxed mb-8 max-w-xl">
            Run your audit first, then request a proposal and we&apos;ll reply in writing
            with how we&apos;d fix what it found. No pitch, no pressure.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href={PROPOSAL_HREF}
              className="btn btn-primary"
            >
              {PROPOSAL_CTA_LABEL}
            </Link>
            <Link
              href="/services/web-design"
              className="btn btn-glass"
            >
              Explore Web Design
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
