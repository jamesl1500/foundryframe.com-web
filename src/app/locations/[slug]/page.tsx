/**
 * Location Landing Page - Foundry Frame
 * =======================================
 * "Web design in <city>" pages for the towns Foundry Frame serves. Content
 * lives in src/lib/seo/locations.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/seo/LandingPage";
import {
  citiesOf,
  findLocationByName,
  getLocation,
  locations,
  relatedLocations,
} from "@/lib/seo/locations";
import { getIndustry, industries } from "@/lib/seo/industries";
import { industryPagesInArea } from "@/lib/seo/industry-areas";
import { websitePackages } from "@/lib/packages/website";
import { parsePriceSpecification } from "@/lib/schema-price";
import { getPublishedCaseStudies } from "@/lib/cms/public-data";

/* "Recent work" reads from the Supabase CMS. Admin saves refresh this page
   right away (see lib/cms/revalidate.ts); this is the fallback for other edits. */
export const revalidate = 60;

const siteUrl = "https://www.foundryframe.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};

  const title = `Web Design in ${location.city}, OH`;
  const url = `/locations/${location.slug}`;

  /* Share image comes from opengraph-image.tsx in this folder. This object
     replaces the root openGraph rather than merging with it, so siteName
     and locale are repeated here. */
  return {
    title,
    description: location.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: location.metaDescription,
      url,
      type: "website",
      siteName: "Foundry Frame",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: location.metaDescription,
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const recentWork = await getPublishedCaseStudies(3);
  const pageUrl = `${siteUrl}/locations/${location.slug}`;
  const ohio = { "@type": "State", name: "Ohio" };
  const areaServed = [
    ...citiesOf(location).map((name) => ({ "@type": "City", name, containedInPlace: ohio })),
    ...location.nearby.flatMap((name) =>
      name.split(" & ").map((place) => ({ "@type": "Place", name: `${place}, OH` }))
    ),
    { "@type": "Country", name: "United States" },
    { "@type": "AdministrativeArea", name: `${location.county}, Ohio` },
  ];

  /* The business itself is declared once, in the root layout
     (#organization). Declaring a second business with the same address on
     every city page splits it into look-alike entities, which weakens the
     local signals Google ties to the Business Profile. */
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `Web Design in ${location.city}, OH`,
      description: location.metaDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: `Web Design in ${location.city}, Ohio`,
      serviceType: "Web Design",
      url: pageUrl,
      description: location.metaDescription,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed,
      offers: {
        "@type": "Offer",
        description: "Custom 5-page small business website",
        priceSpecification: parsePriceSpecification("Starting at $1,500"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Areas We Serve", item: `${siteUrl}/locations` },
        { "@type": "ListItem", position: 3, name: location.city, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: location.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <LandingPage
      structuredData={structuredData}
      backLink={{ label: "Areas We Serve", href: "/locations" }}
      photo={location.city === "Cleveland" ? "clevelandSkyline" : "openSign"}
      photoLabel={`${location.city}, OH`}
      eyebrow={`${location.city}, Ohio · ${location.county}`}
      heading={`${location.city} Web Design for Small Businesses`}
      intro={location.intro}
      featuresEyebrow={`Why ${location.city} businesses work with us`}
      featuresHeading={`A local web designer for ${location.city}`}
      features={location.localAngle}
      checklistHeading={`Also serving businesses near ${location.city}`}
      checklist={location.nearby.map((name) => {
        const page = findLocationByName(name);
        return page && page !== location
          ? { label: name, href: `/locations/${page.slug}` }
          : name;
      })}
      faqHeading={`${location.city} web design FAQ`}
      faqs={location.faqs}
      related={[
        {
          heading: "More areas we serve",
          links: [
            ...relatedLocations(location).map((other) => ({
              label: `${other.city} web design`,
              href: `/locations/${other.slug}`,
            })),
            { label: "All areas", href: "/locations" },
          ],
        },
        {
          heading: "Websites for your industry",
          links: [
            /* Industry pages written for this county come first. */
            ...industryPagesInArea(location.county).map((page) => ({
              label: `${getIndustry(page.industrySlug)?.name ?? page.industrySlug} in ${page.area}`,
              href: `/industries/${page.industrySlug}/${page.areaSlug}`,
            })),
            ...industries.map((industry) => ({
              label: industry.name,
              href: `/industries/${industry.slug}`,
            })),
          ],
        },
        {
          heading: "Website packages",
          links: websitePackages.map((pkg) => ({
            label: pkg.linkLabel,
            href: `/packages/website/${pkg.slug}`,
          })),
        },
        {
          heading: "Services and pricing",
          links: [
            { label: "Web design", href: "/services/web-design" },
            { label: "Branding", href: "/services/branding" },
            { label: "Website packages", href: "/packages/website" },
            { label: "Free website audit", href: "/audit" },
          ],
        },
      ]}
      auditHeading={`How does your ${location.city} business website score?`}
      recentWork={recentWork}
      serviceArea={`${location.city}, ${location.county}, and across the United States`}
    />
  );
}
