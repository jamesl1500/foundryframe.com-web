/**
 * Web Design & Development Service - Foundry Frame
 * ===================================================
 * Flagship service page. Deliberately the most detailed of the six —
 * web design/development is the agency's primary selling point.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import AuditCallout from "@/components/AuditCallout";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SparkSpotlight from "@/components/SparkSpotlight";
import { websitePackages } from "@/lib/packages/website";
import { citiesOf, locations } from "@/lib/seo/locations";
import JsonLd from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, breadcrumbList, faqPage } from "@/lib/seo/schema";
import {
  BUILDER_HREF,
  OPTIONAL_CALL_LABEL,
  PROPOSAL_CTA_LABEL,
  PROPOSAL_HREF,
  START_ONLINE_LABEL,
} from "@/lib/site-facts";
import { BOOKING_URL } from "@/lib/analytics";

const siteUrl = "https://www.foundryframe.com";

export const metadata: Metadata = {
  title: "Web Design & Development Services",
  description:
    "Custom, hand-coded websites from $1,500 or $149/mo. Buy online in about 10 minutes, send your details once, and get every update in writing. No meetings.",
  alternates: {
    canonical: "/services/web-design",
  },
  openGraph: {
    title: "Web Design & Development Services",
    description:
      "Custom-coded, conversion-focused websites built with Next.js and React. No templates, no page builders — just fast, mobile-first sites engineered to turn visitors into clients.",
    url: "/services/web-design",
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
    title: "Web Design & Development Services",
    description:
      "Custom-coded, conversion-focused websites built with Next.js and React. No templates, no page builders — just fast, mobile-first sites engineered to turn visitors into clients.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: Capabilities
   ============================================================ */
const capabilities = [
  {
    title: "Custom Design",
    description:
      "Every layout is designed from a blank canvas around your brand, your content, and your customers — never dropped into a theme someone else already used.",
  },
  {
    title: "Hand-Coded Development",
    description:
      "We write real code with Next.js and React instead of assembling drag-and-drop page builders. That means faster load times, cleaner markup, and a site that doesn't fall apart when you need to change something later.",
  },
  {
    title: "Mobile-First & Responsive",
    description:
      "Every page is designed and tested for phones first, then scaled up — because most of your visitors are finding you on a phone, not a desktop.",
  },
  {
    title: "CMS Integration",
    description:
      "Update your own copy, images, and blog posts without touching code or calling us. We wire up a content system that matches how you actually work.",
  },
  {
    title: "E-Commerce Development",
    description:
      "Custom storefronts built on headless commerce architecture — full control over checkout flow, product presentation, and performance, without an off-the-shelf template capping what's possible.",
  },
  {
    title: "Technical SEO Foundations",
    description:
      "Structured data, XML sitemaps, semantic markup, canonical tags, and Core Web Vitals — the technical groundwork search engines actually look for, built in from day one, not bolted on after launch.",
  },
  {
    title: "Performance Optimization",
    description:
      "Image optimization, code-splitting, and caching strategy tuned so your site loads fast on a slow connection — speed is a ranking factor and a conversion factor.",
  },
  {
    title: "Accessibility",
    description:
      "Semantic HTML, keyboard navigation, and color contrast that meets WCAG guidelines — so the site works for every visitor, not just the ones on a fast connection with perfect vision.",
  },
  {
    title: "Third-Party Integrations",
    description:
      "CRM connections, email marketing platforms, booking calendars, payment processors — we plug your website into the tools you already run your business on.",
  },
] as const;

/* ============================================================
   DATA: Types of websites we build
   ============================================================ */
const websiteTypes = [
  {
    title: "Business & Brochure Sites",
    description:
      "The digital front door for service businesses — clear positioning, credibility signals, and a straight path to contact you.",
  },
  {
    title: "E-Commerce Storefronts",
    description:
      "Custom online stores built for browsing and buying, not just listing products.",
  },
  {
    title: "Landing Pages & Campaigns",
    description:
      "High-conversion single-purpose pages built to support a specific ad campaign, launch, or offer.",
  },
  {
    title: "Web Applications & Portals",
    description:
      "Logged-in dashboards, booking systems, and custom tools beyond a standard content site.",
  },
  {
    title: "Portfolio & Creative Sites",
    description:
      "Visually driven sites for brands where the work itself needs to be the hero.",
  },
] as const;

/* ============================================================
   DATA: Technology stack
   ============================================================ */
const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Headless CMS",
  "Structured Data (Schema.org)",
] as const;

/* ============================================================
   DATA: Process
   ============================================================ */
const process = [
  {
    step: "Discovery & Requirements",
    description:
      "We learn your business, your customers, and what the site actually needs to accomplish from a short written questionnaire, before a single pixel is designed.",
  },
  {
    step: "Sitemap & Information Architecture",
    description:
      "We map every page and how they connect, so navigation makes sense before we design anything.",
  },
  {
    step: "Wireframing",
    description:
      "Low-fidelity layouts establish structure and content priority, so we agree on what goes where before investing in visual design.",
  },
  {
    step: "Visual Design",
    description:
      "Full custom design of every page, built on your brand system — typography, color, imagery, and layout, all intentional.",
  },
  {
    step: "Development",
    description:
      "We build the approved design as a real, hand-coded website — responsive, accessible, and fast from the first commit.",
  },
  {
    step: "QA & Cross-Browser Testing",
    description:
      "Every page is tested across devices and browsers, checked for broken links, and reviewed against the original goals before it ever goes live.",
  },
  {
    step: "Launch & Training",
    description:
      "We deploy the site, connect analytics, and walk you through how to make updates — so you're never locked out of your own website.",
  },
] as const;

/* ============================================================
   DATA: FAQ
   ============================================================ */
const faqs = [
  {
    q: "How long does a website project take?",
    a: "Most custom websites take 4–12 weeks from kickoff to launch, depending on scope. A 5-page Spark site moves faster than a 20-page Architect build with e-commerce and integrations. Your written proposal includes a specific timeline.",
  },
  {
    q: "Will I own the website and the code?",
    a: "Yes. Upon full payment, you own everything — the code, the design files, and the content. There's no vendor lock-in and no proprietary platform holding your site hostage.",
  },
  {
    q: "Do you build WordPress websites?",
    a: "Yes, when it's the right fit. Most of our sites are hand-coded with Next.js and React for speed and security, but we also build on WordPress when it makes more sense, for example if your team already knows it, you need a particular plugin, or you're keeping an existing WordPress site. We'll recommend a platform in your written proposal, and our Maintenance Plans keep either kind of site updated.",
  },
  {
    q: "Can I update the website myself after launch?",
    a: "Yes. Most projects include a CMS so you can edit copy, swap images, and publish blog posts without touching code. We also record a walkthrough so you're not guessing.",
  },
  {
    q: "Do you build e-commerce websites?",
    a: "Yes — custom storefronts built on headless commerce architecture, not a generic template store. See the E-Commerce Setup add-on on our Website Packages page for details.",
  },
  {
    q: "What happens after the site launches?",
    a: "Every package includes a post-launch support window for fixes and questions. After that, our Maintenance Plans keep the site updated, monitored, and backed up — launch is day one, not the finish line.",
  },
] as const;

/* ============================================================
   STRUCTURED DATA
   ============================================================ */
const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Design & Development",
  serviceType: "Web Design & Development",
  category: "Web Design",
  description:
    "Custom web design and development built with Next.js and React — no templates, no page builders.",
  provider: { "@id": ORGANIZATION_ID },
  areaServed: [
    ...locations.flatMap((location) =>
      citiesOf(location).map((name) => ({ "@type": "City", name }))
    ),
    { "@type": "State", name: "Ohio" },
    { "@type": "Country", name: "United States" },
  ],
  url: `${siteUrl}/services/web-design`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website Packages",
    itemListElement: capabilities.map((cap) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: cap.title,
        description: cap.description,
      },
    })),
  },
};

const breadcrumbStructuredData = breadcrumbList([
  { name: "Services", path: "/services" },
  { name: "Web Design & Development", path: "/services/web-design" },
]);

const faqStructuredData = faqPage(faqs, "/services/web-design");

/* ============================================================
   COMPONENT: Web Design & Development Page
   ============================================================ */
export default function WebDesignServicePage() {
  return (
    <>
      <JsonLd data={[serviceStructuredData, breadcrumbStructuredData, faqStructuredData]} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        back={{ href: "/services", label: "All Services" }}
        eyebrow="Our Flagship Service"
        title={
          <>
            Web Design &{" "}
            <em className="serif-accent text-molten-deep">Development</em>
          </>
        }
        intro={
          <p>
            Custom-coded, conversion-focused websites — built with Next.js and React, not templates. This is the work we&apos;re best known for, and you can start it online in about ten minutes without a single sales call.
          </p>
        }
        actions={
          <>
            <Link
              href={BUILDER_HREF}
              className="btn btn-primary min-h-13 px-7"
            >
              {START_ONLINE_LABEL}
            </Link>
            <Link
              href="/packages/website/spark"
              data-track="Web design hero: The Spark"
              className="btn btn-molten min-h-13 px-7"
            >
              Start with The Spark — $1,500 &rarr;
            </Link>
          </>
        }
        photo="wireframes"
        photoLabel="Flagship"
      />

      {/* =============================================
          OVERVIEW
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">
                Overview
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink">
                Your website is your hardest-working salesperson
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-body text-base leading-relaxed">
              <p>
                Most small business websites are built from the same handful
                of templates — swap the logo, swap the colors, ship it. They
                load slowly, look like everyone else&apos;s, and quietly
                cost you customers who bounce before the page finishes
                rendering. We build the opposite: fully custom sites,
                hand-coded from a blank canvas, engineered around what your
                specific business needs to convert visitors into leads.
              </p>
              <p>
                Every project starts with your goals, not a theme catalog.
                We design the layout, write the code, and wire up the
                content system — all in-house, all custom. The result is a
                site that loads fast, ranks well, works on every device, and
                actually looks like nothing else in your industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          CAPABILITIES
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">
            What&apos;s Included
          </p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-16">
            Everything a modern website needs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => (
              <div key={cap.title} className="glass rounded-card p-8">
                <p className="text-xs font-mono text-muted mb-4">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-ink font-heading font-bold text-lg mb-3">
                  {cap.title}
                </h3>
                <p className="text-body text-base leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================

          THE SPARK

          ============================================= */}

      <SparkSpotlight />

      {/* =============================================
          TYPES OF WEBSITES
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">
            Range
          </p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-16">
            Types of websites we build
          </h2>
          <div className="border-t border-ink/10">
            {websiteTypes.map((type, i) => (
              <div
                key={type.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-ink/10"
              >
                <div className="md:col-span-1 text-muted text-xs font-mono">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="md:col-span-3 text-ink font-heading font-semibold text-lg">
                  {type.title}
                </h3>
                <p className="md:col-span-8 text-body text-base leading-relaxed">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          TECHNOLOGY + PERFORMANCE
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Tech stack */}
            <div>
              <p className="eyebrow mb-4">
                Technology
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-6">
                What we build with
              </h2>
              <p className="text-body text-base leading-relaxed mb-8">
                No page builders, no bloated plugin stacks. We build on the
                same modern, production-grade technology that powers this
                site you&apos;re reading right now.
              </p>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="btn btn-glass"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance & SEO */}
            <div>
              <p className="eyebrow mb-4">
                Performance & SEO
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink mb-6">
                Built to be found and to load fast
              </h2>
              <div className="space-y-4 text-body text-base leading-relaxed">
                <p>
                  Speed and search visibility aren&apos;t an afterthought —
                  they&apos;re part of the build. Every site ships with
                  structured data, XML sitemaps, semantic markup, and
                  optimized images out of the box, targeting strong Core Web
                  Vitals scores instead of hoping for the best after launch.
                </p>
                <p>
                  That&apos;s not a sales pitch — it&apos;s how we built our
                  own site: manifest, sitemap, robots rules, JSON-LD, and
                  page-speed tuning are baked into every project we ship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          PROCESS
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4">
            How We Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-16">
            Our web design process
          </h2>
          <div className="border-t border-ink/10">
            {process.map((item, i) => (
              <div
                key={item.step}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-ink/10"
              >
                <div className="md:col-span-1 text-muted text-xs font-mono">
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
              <p className="eyebrow mb-4">
                Questions
              </p>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-12">
                Web design FAQ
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
                  <div className="pb-5 text-body text-base leading-relaxed">
                    {faq.a}
                  </div>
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
          <p className="eyebrow mb-6">
            Pairs Well With
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services/branding"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Branding & Identity &rarr;
            </Link>
            <Link
              href="/services/strategy"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Digital Strategy &rarr;
            </Link>
            <Link
              href="/services/wordpress-rescue"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              WordPress Rescue & Migration &rarr;
            </Link>
            <Link
              href="/services/graphic-design"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Graphic Design &rarr;
            </Link>
            <Link
              href="/blog/5-web-design-trends-dominating"
              className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
            >
              Which design trends are worth paying for? &rarr;
            </Link>
          </div>

          <p className="eyebrow mt-12 mb-6">
            Website Packages
          </p>
          <div className="flex flex-wrap gap-4">
            {websitePackages.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`/packages/website/${pkg.slug}`}
                className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
              >
                {pkg.linkLabel} &rarr;
              </Link>
            ))}
          </div>

          <p className="eyebrow mt-12 mb-6">
            Web Design Near You
          </p>
          <div className="flex flex-wrap gap-4">
            {locations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="glass rounded-md inline-flex items-center min-h-11 px-5 text-ink-soft text-sm hover:bg-paper hover:text-ink transition-colors"
              >
                {location.city} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6">
              Next Step
            </p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] mb-4">
              Let&apos;s build your next client-winning website.
            </h2>
            <p className="text-body text-base leading-relaxed mb-10 max-w-lg">
              Custom websites starting at $1,500. No templates, no fluff — built
              to convert visitors into paying clients and delivered in 4–12
              weeks, with no meetings required. Buy a package online in about
              ten minutes, or request a written proposal for anything custom.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={BUILDER_HREF}
                className="btn btn-primary"
              >
                {START_ONLINE_LABEL}
              </Link>
              <Link
                href={PROPOSAL_HREF}
                className="btn btn-glass"
              >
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
