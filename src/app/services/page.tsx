/**
 * Services Hub - Foundry Frame
 * ===============================
 * Category index linking to each individual service detail page.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import AuditCallout from "@/components/AuditCallout";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/schema";
import Photo from "@/components/media/Photo";
import { photoForService } from "@/lib/media/unsplash";
import { getPublishedServices } from "@/lib/cms/public-data";
import { OPTIONAL_CALL_LABEL, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";
import { BOOKING_URL } from "@/lib/analytics";

/* Reads from the Supabase CMS. Admin saves refresh this page right away
   (see lib/cms/revalidate.ts); this is the fallback for other edits. */
export const revalidate = 60;

const siteUrl = "https://www.foundryframe.com";

export const metadata: Metadata = {
  title: "Web Design & Creative Services",
  description:
    "Explore Foundry Frame's creative services: web design & development, branding, social media, graphic design, advertising, digital strategy, and WordPress rescue.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Web Design & Creative Services",
    description:
      "Web design & development, branding, social media, and digital strategy services for growth-focused businesses.",
    url: "/services",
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
    title: "Web Design & Creative Services",
    description:
      "Web design & development, branding, social media, and digital strategy services for growth-focused businesses.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA: Services
   ============================================================ */
const fallbackServices = [
  {
    id: "web-design",
    title: "Web Design & Development",
    href: "/services/web-design",
    tagline: "Our flagship service.",
    description:
      "Custom-coded, conversion-focused websites built with Next.js and React — no templates, no page builders. This is the work we're best known for.",
    highlights: ["Custom Design", "Next.js Development", "E-Commerce", "Technical SEO"],
    featured: true,
  },
  {
    number: "02",
    id: "branding",
    title: "Branding & Identity",
    href: "/services/branding",
    tagline: "Define who you are.",
    description:
      "Comprehensive brand identities — logo, positioning, visual system, and guidelines — that create lasting connections with your audience.",
    highlights: ["Logo Design", "Brand Strategy", "Visual Identity", "Brand Guidelines"],
    featured: false,
  },
  {
    number: "03",
    id: "social-media",
    title: "Social Media",
    href: "/services/social-media",
    tagline: "Build your community.",
    description:
      "Strategic social media management that builds community and drives reach — content, strategy, and engagement handled end to end.",
    highlights: ["Content Strategy", "Content Creation", "Paid Social", "Reporting"],
    featured: false,
  },
  {
    number: "04",
    id: "graphic-design",
    title: "Graphic Design",
    href: "/services/graphic-design",
    tagline: "Visual impact.",
    description:
      "Compelling visual assets that strengthen your brand across every touchpoint — print, digital, and environmental.",
    highlights: ["Marketing Collateral", "Packaging", "Print Design", "Digital Assets"],
    featured: false,
  },
  {
    number: "05",
    id: "advertising",
    title: "Advertising",
    href: "/services/advertising",
    tagline: "Reach the right people.",
    description:
      "Strategic advertising that puts your brand in front of the right audience, combining creative excellence with data-driven targeting.",
    highlights: ["Campaign Strategy", "PPC & Search", "Social Ads", "Analytics"],
    featured: false,
  },
  {
    number: "06",
    id: "strategy",
    title: "Digital Strategy",
    href: "/services/strategy",
    tagline: "Think bigger.",
    description:
      "Data-driven marketing strategies that amplify your brand and maximize ROI — research, roadmap, and conversion optimization.",
    highlights: ["Market Research", "Content Strategy", "Conversion Optimization", "Quarterly Reviews"],
    featured: false,
  },
] as const;

type ServiceCard = {
  number: string;
  id: string;
  title: string;
  href: string;
  tagline: string;
  description: string;
  highlights: readonly string[];
  featured: boolean;
};

const wordpressRescue = {
  id: "wordpress-rescue",
  title: "WordPress Rescue & Migration",
  href: "/services/wordpress-rescue",
  tagline: "Repairs from $500.",
  description:
    "Slow, hacked, outdated, or abandoned WordPress site? We fix it, secure it, and keep it healthy, or move it to a faster custom build when WordPress isn't the right fit.",
  highlights: ["Repairs & Updates", "Security Cleanup", "Speed Fixes", "Migration"],
  featured: false,
} as const;

const supportedServiceDetailSlugs = new Set([
  "web-design",
  "branding",
  "social-media",
  "graphic-design",
  "advertising",
  "strategy",
  "wordpress-rescue",
]);

/* ============================================================
   DATA: Process
   ============================================================ */
const process = [
  {
    step: "Discovery",
    description: "We learn your business, audience, and goals from a short written questionnaire.",
  },
  {
    step: "Strategy",
    description: "We define the approach and build the roadmap.",
  },
  { step: "Design", description: "We craft every page and asset around your brand." },
  { step: "Build", description: "We hand-code and produce the work, then refine every detail." },
  { step: "Launch", description: "We deploy, connect analytics, and measure the results." },
] as const;

/* ============================================================
   COMPONENT: Services Hub
   ============================================================ */
export default async function ServicesPage() {
  const cmsServices = await getPublishedServices();

  const services: ServiceCard[] =
    cmsServices.length > 0
      ? cmsServices.map((service, index) => ({
          number: String(index + 1).padStart(2, "0"),
          id: service.id,
          title: service.name,
          href: supportedServiceDetailSlugs.has(service.slug)
            ? `/services/${service.slug}`
            : "/contact",
          tagline: service.timeline || "Built around your goals.",
          description:
            service.description ||
            service.short_description ||
            "Custom service delivery shaped to your business needs.",
          highlights:
            Array.isArray(service.deliverables) && service.deliverables.length > 0
              ? service.deliverables.slice(0, 4)
              : ["Custom Scope"],
          featured: Boolean(service.is_featured),
        }))
      : fallbackServices.map((service, index) => ({
          number: String(index + 1).padStart(2, "0"),
          ...service,
        }));

  /* Not in the CMS: always listed last, unless the CMS ever adds it. */
  if (!services.some((service) => service.href === wordpressRescue.href)) {
    services.push({ number: String(services.length + 1).padStart(2, "0"), ...wordpressRescue });
  }

  const servicesStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Creative design agency services",
    provider: {
      "@type": "Organization",
      name: "Foundry Frame",
      url: siteUrl,
    },
    areaServed: ["Ohio", "United States"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Foundry Frame Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        url: `${siteUrl}${service.href}`,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: `${siteUrl}${service.href}`,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Services", path: "/services" }])} />
      <JsonLd data={servicesStructuredData} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        kicker="Web Design & Creative Services"
        eyebrow="Services"
        title={
          <>
            What we do <em className="serif-accent text-molten-deep">best.</em>
          </>
        }
        intro={
          <p>
            Seven services, one team. Web design and development is our
            flagship — everything else is built to support it.
          </p>
        }
        actions={
          <>
            <Link href="/packages/website/spark" className="btn btn-molten min-h-13 px-7">
              Websites from $1,500 &rarr;
            </Link>
            <Link href="/contact" className="btn btn-glass min-h-13 px-7">
              Start a project
            </Link>
          </>
        }
        photo="sunlitStudio"
        photoLabel="Seven services"
      />

      {/* =============================================
          SERVICES GRID
          ============================================= */}
      <section>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className={`glass-card group overflow-hidden flex flex-col rounded-panel ${
                  service.featured ? "lg:col-span-2 lg:flex-row" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden border-b border-ink/15 bg-sand ${
                    service.featured
                      ? "aspect-[16/9] lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-r"
                      : "aspect-[16/8]"
                  }`}
                >
                  <Photo
                    name={photoForService(service.href, service.title)}
                    alt=""
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className={`p-8 lg:p-12 flex flex-1 flex-col ${service.featured ? "lg:w-1/2" : ""}`}>
                <div className="flex items-start justify-between mb-8">
                  <span
                    className={`text-xs uppercase tracking-[0.3em] ${
                      service.featured ? "text-muted" : "text-muted"
                    }`}
                  >
                    {service.number}
                  </span>
                  {service.featured ? (
                    <span className="sticker">Flagship Service</span>
                  ) : (
                    <span className="text-xs uppercase tracking-[0.2em] text-muted group-hover:text-ink transition-colors">
                      View &rarr;
                    </span>
                  )}
                </div>
                <h2
                  className={`text-3xl sm:text-4xl font-heading font-bold mb-2 leading-tight ${
                    service.featured ? "text-ink" : "text-ink"
                  }`}
                >
                  {service.title}
                </h2>
                <p
                  className={`text-xs uppercase tracking-widest mb-6 ${
                    service.featured ? "text-muted" : "text-muted"
                  }`}
                >
                  {service.tagline}
                </p>
                <p
                  className={`text-sm leading-relaxed mb-8 max-w-xl ${
                    service.featured ? "text-muted" : "text-body"
                  }`}
                >
                  {service.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {service.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs uppercase tracking-widest border border-ink/15 text-muted px-2 py-1 rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                </div>
              </Link>
            ))}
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
            Our Process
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
                <p className="md:col-span-8 text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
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
            <h2 className="text-5xl sm:text-6xl font-heading font-bold text-ink leading-[0.95] mb-4">
              Get a written proposal
            </h2>
            <p className="text-body text-sm leading-relaxed mb-10 max-w-lg">
              Tell us about your goals. We&apos;ll walk you through exactly
              how we&apos;d approach them — and what it would cost. No
              obligation, no hard sell.
            </p>
            <div className="flex gap-4">
              <Link
                href={PROPOSAL_HREF}
                className="btn btn-primary"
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
