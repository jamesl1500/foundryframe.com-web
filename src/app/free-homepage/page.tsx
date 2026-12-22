/**
 * Free Homepage - Foundry Frame
 * ===============================
 * The studio's lead offer: home-service businesses see their homepage
 * design before paying anything. Copy comes from lib/funnels.ts (shared
 * with the /go/trades ad page) and lib/site-facts.ts. The form posts to
 * /api/ad-lead, so requests land in the admin Leads workbench.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import AdPageForm from "@/components/AdPageForm";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { AD_PLANS, getFunnel } from "@/lib/funnels";
import { breadcrumbList, faqPage, webPage } from "@/lib/seo/schema";
import { FREE_HOMEPAGE_HREF, FREE_HOMEPAGE_SPOTS, PHONE_HREF, PHONE_PROMPT } from "@/lib/site-facts";

const offer = getFunnel("free-homepage")!;
const title = "Free Homepage Design for Ohio Contractors";

export const metadata: Metadata = {
  title,
  description: offer.description,
  alternates: { canonical: FREE_HOMEPAGE_HREF },
  openGraph: {
    title,
    description: offer.description,
    url: FREE_HOMEPAGE_HREF,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Foundry Frame | Ohio Web Design & Branding Agency" }],
  },
  twitter: { card: "summary_large_image", title, description: offer.description, images: ["/twitter-image"] },
};

const WRAP = "max-w-[1400px] mx-auto px-6 lg:px-10";
const H2 = "font-heading font-bold text-ink text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.05]";

/* In-house builds in the same trades, labelled as ours, not client work. */
const examples = [
  { name: "Latten Lawncare", note: "Lawn care. An in-house project.", href: "/case-studies/latten-lawncare" },
  { name: "Clean Lab Detailing", note: "Mobile detailing. An in-house project.", href: "/case-studies/clean-lab-detailing" },
];

export default function FreeHomepagePage() {
  return (
    <>
      <JsonLd
        data={[
          webPage("WebPage", { path: FREE_HOMEPAGE_HREF, name: title, description: offer.description }),
          breadcrumbList([{ name: "Free Homepage", path: FREE_HOMEPAGE_HREF }]),
          faqPage(offer.faqs.map(({ question, answer }) => ({ q: question, a: answer })), FREE_HOMEPAGE_HREF),
        ]}
      />

      <PageHero
        kicker="Web Design for Home-Service Businesses"
        eyebrow={offer.eyebrow}
        title={
          <>
            See your new homepage{" "}
            <em className="serif-accent text-molten-deep">before you pay a dollar.</em>
          </>
        }
        intro={<p>{offer.subhead}</p>}
        actions={
          <>
            <a href="#request" data-track="Free homepage hero: request" className="btn btn-primary min-h-14 px-8 text-base">
              {offer.form.submitLabel}
            </a>
            <a href={PHONE_HREF} data-track="Free homepage hero: phone" className="btn btn-glass min-h-14 px-8 text-base">
              {PHONE_PROMPT}
            </a>
          </>
        }
        photo="contractor"
      >
        <p className="text-sm text-muted">{FREE_HOMEPAGE_SPOTS} businesses a month. No card needed.</p>
      </PageHero>

      <section aria-labelledby="steps-heading" className="py-16 lg:py-24 border-t border-line">
        <div className={WRAP}>
          <h2 id="steps-heading" className={H2}>How it works</h2>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {offer.steps.map((step, i) => (
              <li key={step.title} className="rounded-card border border-line bg-paper p-8">
                <span className="font-heading text-4xl font-bold text-molten-deep">{i + 1}</span>
                <h3 className="mt-4 font-heading text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="request" aria-labelledby="request-heading" className="py-16 lg:py-24 border-t border-line scroll-mt-20">
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-5">
            <h2 id="request-heading" className={H2}>{offer.form.heading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-body">{offer.form.body}</p>
            <ul className="mt-8 border-t border-line">
              {offer.includes.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line py-3 text-base text-ink">
                  <span className="text-accent-ink font-bold" aria-hidden="true">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 rounded-panel bg-paper p-6 sm:p-10">
            <AdPageForm funnel={offer} />
          </div>
        </div>
      </section>

      <section aria-labelledby="cost-heading" className="py-16 lg:py-24 border-t border-line">
        <div className={WRAP}>
          <h2 id="cost-heading" className={H2}>What it costs if you love it</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {AD_PLANS.map((plan) => (
              <div key={plan.name} className="rounded-card border border-line bg-paper p-8">
                <h3 className="font-heading text-xl font-bold text-ink">{plan.name}</h3>
                <p className="mt-2 font-heading text-3xl font-bold text-accent-ink">{plan.amount}</p>
                <p className="mt-4 text-base leading-relaxed text-body">{plan.detail}</p>
              </div>
            ))}
          </div>
          {offer.offer && <p className="mt-6 max-w-3xl text-base text-body">{offer.offer}</p>}
        </div>
      </section>

      <section aria-labelledby="examples-heading" className="py-16 lg:py-24 border-t border-line">
        <div className={WRAP}>
          <h2 id="examples-heading" className={H2}>Sites we&apos;ve built for this kind of work</h2>
          <p className="mt-4 max-w-2xl text-base text-body">
            Foundry Frame is new, so these are businesses of our own. They show how we build for service businesses.
          </p>
          <ul className="mt-8 border-t border-line">
            {examples.map((item) => (
              <li key={item.name} className="border-b border-line">
                <Link href={item.href} className="flex flex-wrap items-baseline justify-between gap-3 py-5 hover:text-molten-deep">
                  <span className="font-heading text-2xl font-bold text-ink">{item.name}</span>
                  <span className="text-base text-body">{item.note} &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="py-16 lg:py-24 border-t border-line">
        <div className={WRAP}>
          <h2 id="faq-heading" className={H2}>Questions</h2>
          <dl className="mt-10 border-t border-line">
            {offer.faqs.map((faq) => (
              <div key={faq.question} className="border-b border-line py-6">
                <dt className="font-heading text-lg font-bold text-ink">{faq.question}</dt>
                <dd className="mt-2 max-w-3xl text-base leading-relaxed text-body">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <a href="#request" className="btn btn-primary mt-10 min-h-14 px-8 text-base">{offer.form.submitLabel}</a>
        </div>
      </section>
    </>
  );
}
