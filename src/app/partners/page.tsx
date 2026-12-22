/**
 * Referral Partners - Foundry Frame
 * ===================================
 * $150 for each referred business that launches a site. The fee and rules
 * live here and nowhere else. Introductions arrive by email or phone.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList, webPage } from "@/lib/seo/schema";
import { BUSINESS_EMAIL, FREE_HOMEPAGE_TEXT, PHONE_HREF, PHONE_PROMPT } from "@/lib/site-facts";

const REFERRAL_FEE = 150;
const path = "/partners";
const title = "Referral Partners: Earn $150 per Website";
const description = `Know a home-service business that needs a website? Introduce them to Foundry Frame and earn $${REFERRAL_FEE} when their new site launches.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Foundry Frame | Ohio Web Design & Branding Agency" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
};

const rules = [
  { title: "Who can refer", body: "Anyone who works with local businesses: sign shops, bookkeepers, insurance agents, printers, suppliers and past clients." },
  { title: "What counts", body: "A new client who you introduced before we'd spoken with them, and who buys any website package or launch bundle." },
  { title: "When you're paid", body: `$${REFERRAL_FEE} within 30 days of their site launching, as long as their payments are up to date.` },
  { title: "What to tell them", body: "Please let them know you receive a referral fee. We'll tell them too. It never changes their price." },
];

const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent("Referral introduction")}&body=${encodeURIComponent(
  "Business name:\nOwner's name:\nBest way to reach them:\nDo they know I'm introducing you? (yes/no)\n\nMy name and phone:\n"
)}`;

export default function PartnersPage() {
  return (
    <>
      <JsonLd data={[webPage("WebPage", { path, name: title, description }), breadcrumbList([{ name: "Referral Partners", path }])]} />
      <PageHero
        eyebrow="Referral partners"
        title={
          <>
            Send us a business. <em className="serif-accent text-molten-deep">Earn ${REFERRAL_FEE}.</em>
          </>
        }
        intro={
          <>
            <p>Know a contractor, landscaper or cleaner with an old website, or none at all? Introduce us, and we&apos;ll pay you when their new site launches.</p>
            <p>It&apos;s an easy introduction to make. {FREE_HOMEPAGE_TEXT}</p>
          </>
        }
        actions={
          <>
            <a href={mailto} data-track="Partners: email introduction" className="btn btn-primary min-h-14 px-8 text-base">
              Introduce a business
            </a>
            <a href={PHONE_HREF} data-track="Partners: phone" className="btn btn-glass min-h-14 px-8 text-base">
              {PHONE_PROMPT}
            </a>
          </>
        }
        photo="shopOwners"
      />
      <section aria-labelledby="rules-heading" className="py-16 lg:py-24 border-t border-line">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 id="rules-heading" className="font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em]">How it works</h2>
          <dl className="mt-10 border-t border-line">
            {rules.map((rule) => (
              <div key={rule.title} className="grid grid-cols-1 md:grid-cols-12 gap-2 border-b border-line py-6">
                <dt className="md:col-span-4 font-heading text-xl font-bold text-ink">{rule.title}</dt>
                <dd className="md:col-span-8 text-base leading-relaxed text-body">{rule.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
