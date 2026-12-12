/**
 * FAQ Page - Foundry Frame
 * ==========================
 * Flat, brutalist-minimal FAQ with native details/summary.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList, faqPage } from "@/lib/seo/schema";
import AuditCallout from "@/components/AuditCallout";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { RISK_FREE_TEXT, PROPOSAL_CTA_LABEL, PROPOSAL_HREF, WEBSITE_PAYMENT_TEXT } from "@/lib/site-facts";


export const metadata: Metadata = {
  title: "Web Design & Pricing FAQ",
  description:
    "Answers on website pricing, monthly plans, buying a website online in about 10 minutes, timelines, and how little of your time a Foundry Frame build takes.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | Foundry Frame",
    description:
      "Answers on website pricing, monthly plans, buying a website online in about 10 minutes, timelines, and how little of your time a Foundry Frame build takes.",
    url: "/faq",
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
    title: "FAQ | Foundry Frame",
    description:
      "Answers on website pricing, monthly plans, buying a website online in about 10 minutes, timelines, and how little of your time a Foundry Frame build takes.",
    images: ["/twitter-image"],
  },
};

/* ============================================================
   DATA
   ============================================================ */
const faqCategories = [
  {
    category: "General",
    questions: [
      {
        q: "What is Foundry Frame?",
        a: "Foundry Frame is a web design studio in Lorain, Ohio, founded in 2026 by James Latten. We design and hand-code custom websites for small businesses, from The Spark (5 pages, from $1,500) up to enterprise builds, and offer branding, print, maintenance, and marketing to go with them. You work directly with James on every project.",
      },
      {
        q: "Do you offer a free website audit?",
        a: "Yes. Our free website audit scores your site's SEO, speed, design, and accessibility in about a minute and gives you a prioritized list of what to fix first. There's no cost and no obligation — run it any time at foundryframe.com/audit.",
      },
      {
        q: "What industries do you work with?",
        a: "We build websites for a wide range of industries including fitness, fashion, real estate, hospitality, healthcare, technology, automotive, construction, food & beverage, and e-commerce.",
      },
      {
        q: "Do you work with clients outside of Ohio?",
        a: "Absolutely! While we're proudly based in Lorain, Ohio, we work with clients across the United States and internationally. Nearly all of our services can be delivered fully remotely.",
      },
    ],
  },
  {
    category: "Services & Process",
    questions: [
      {
        q: "What services do you offer?",
        a: "Custom websites are our main service, offered as four website packages. Alongside them we offer Branding & Identity, Graphic Design and Print Shop, Social Media Management, Advertising, and Digital Strategy, either on their own or combined with a website in a Launch Bundle.",
      },
      {
        q: "What does your creative process look like?",
        a: "Four steps, and no meetings required: Pick and check out (choose a package, send your logo and business details in one form, and pay in full or monthly online; custom projects get a written proposal instead), Kickoff in one business day (James reaches out in writing to confirm the details and reserve your build slot), Build with written updates (you follow every milestone in your Binx client portal, and design reviews come as short recorded walkthroughs you watch on your own time), and Approve and launch (you sign off in the portal and we take the site live). Prefer to talk? An optional 15-minute call is always available. You're involved at every stage and nothing moves forward without your sign-off.",
      },
      {
        q: "Do you build WordPress websites?",
        a: "Yes, when it's the right fit. Most of our sites are hand-coded with Next.js and React for speed and security, but we also build on WordPress when it makes more sense, for example if your team already knows it, you need a particular plugin, or you're keeping an existing WordPress site. We'll recommend a platform in your written proposal, and our Maintenance Plans keep either kind of site updated.",
      },
      {
        q: "How long does a typical project take?",
        a: "Timelines vary by project scope. A brand identity project typically takes 4-8 weeks, a custom website 4-12 weeks (The Spark usually 4-6), and a full brand + web package 6-16 weeks. The timeline for your package is listed on its page, and custom projects get one in a written proposal.",
      },
      {
        q: "How many revisions are included?",
        a: "It depends on the package. The Spark includes 2 structured revision rounds, The Blueprint includes 3, The Architect includes 4, and The Monument includes unlimited revisions within the agreed project scope. Additional revision rounds can be added to any package for a fee.",
      },
    ],
  },
  {
    category: "Pricing & Payments",
    questions: [
      {
        q: "How much do your services cost?",
        a: "Website packages start at $1,500 (The Spark, or $0 down and $149/mo with Spark Monthly), $2,500 (The Blueprint), and $3,500 (The Architect), with The Monument scoped as a custom enterprise engagement. E-commerce can be added to The Spark or The Blueprint for an extra $1,000. We also offer Launch Bundles starting at $2,500, monthly Maintenance Plans from $99/mo, and Marketing Packages from $125/mo. Print Shop (business cards, postcards, envelopes, and brochures) is included with every launch bundle and can be added to any other package for $150. The Spark, The Blueprint, The Architect, and the launch bundles can be bought online at the listed price, in full or monthly. Anything custom gets an exact number in a free, no-obligation written proposal. Visit our Packages page for details.",
      },
      {
        q: "Do you offer printing, like business cards and brochures?",
        a: "Yes. Our new Print Shop add-on can be added to any website package, maintenance plan, or marketing package for $150, and it's included free with every launch bundle. We design and print 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, all matching your brand and website. Larger runs are custom-priced from $150. It pairs especially well with The Spark, our custom 5-page website from $1,500, so you launch online and in print at the same time.",
      },
      {
        q: "Is hosting included?",
        a: "Every site we build is hosted on Vercel, a fast, secure platform built for Next.js. Hosting is included in every Maintenance Plan (from $99/mo) and in Spark Monthly. You own your site's code, so it can also move to your own hosting account.",
      },
      {
        q: "Can I buy a website online?",
        a: "Yes. The Spark, The Blueprint, The Architect, and the Ignite, Velocity, and Ascend launch bundles can be bought online in about 10 minutes: build your package, send your logo and business details in one form, and pay securely through Stripe, in full or monthly. If you change your mind before you approve your homepage design, we refund everything you've paid. The Monument and other custom work start with a written proposal.",
      },
      {
        q: "What if I don't like the design?",
        a: `${RISK_FREE_TEXT} Most changes are handled in those two revision rounds. Once you approve the homepage design, payments for work already done are no longer refundable.`,
      },
      {
        q: "Do you offer payment plans?",
        a: `Yes. The Spark ($1,500) can be paid in 3 payments of $500, or with nothing up front and 50% once you approve your homepage design, with the rest at launch. Spark Monthly is $0 down and $149/mo for 12 months (about $1,788 total) with hosting and Steady care included, then $99/mo. ${WEBSITE_PAYMENT_TEXT} Custom projects like The Monument are typically 50% upfront and 50% on completion, with milestone payments available on larger builds. We work with any budget: tell us what you can spend and we'll work with you to get your business a new website. We accept bank transfers, credit cards, and checks.`,
      },
      {
        q: "Do you offer retainer agreements?",
        a: "Yes, we offer monthly retainer agreements for ongoing services like social media management, content creation, and marketing support. Retainers are customized based on your needs and typically offer better rates than project-based pricing.",
      },
    ],
  },
  {
    category: "Working Together",
    questions: [
      {
        q: "How do I get started?",
        a: "The fastest way is online: build your package, fill in one form with your logo, domain, hours, and service areas, and check out. It takes about 10 minutes, and James reaches out within one business day. Need something custom? Request a written proposal through our Contact page or email jlatten@foundryframe.com. No call is needed, but you can book an optional 15-minute call if you'd rather talk it through.",
      },
      {
        q: "I'm busy running my business. How much of my time will this take?",
        a: "Very little. Checkout takes about 10 minutes and collects everything we need up front, so there are no sales calls or discovery meetings. After that, updates come in writing in your Binx client portal and design reviews are short recorded walkthroughs you watch when it suits you. Your part is mostly reviewing designs and approving launch.",
      },
      {
        q: "What do you need from me to start?",
        a: "Your business and website name, contact details, domain (or the one you'd like us to register), logo, business hours, service areas, and the pages you want. The online checkout collects all of it in one form, so you only send it once. No logo yet? Tick the box and we'll talk about adding one.",
      },
      {
        q: "Will I own the final deliverables?",
        a: "Yes! Upon full payment, you receive complete ownership of all final deliverables including logos, designs, and code. We retain the right to showcase the work in our portfolio unless otherwise agreed.",
      },
      {
        q: "Do you provide ongoing support after project completion?",
        a: "Yes. Every website package includes a post-launch support window — 30 days on The Spark, scaling up to a 6-month priority retainer on The Monument. After that, our Maintenance Plans (from $99/mo) host your site on Vercel and keep it updated, monitored, and backed up, or you can engage us on an as-needed basis.",
      },
    ],
  },
] as const;

const faqStructuredData = faqPage(
  faqCategories.flatMap((category): readonly { q: string; a: string }[] => category.questions),
  "/faq"
);

/* ============================================================
   COMPONENT
   ============================================================ */
export default function FAQPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "FAQ", path: "/faq" }])} />
      <JsonLd data={faqStructuredData} />

      {/* =============================================
          HERO
          ============================================= */}
      <PageHero
        kicker="Web Design & Pricing FAQ"
        eyebrow={<>FAQ</>}
        title={
          <>
            Questions &{" "}
            <em className="serif-accent text-molten-deep">answers</em>
          </>
        }
        intro={
          <>
            <p>
              Everything you need to know about working with us.
              Can&apos;t find what you&apos;re looking for?{" "}
              <Link
                href="/contact"
                className="text-ink border-b border-ink/15 pb-0.5 hover:border-ink transition-colors"
              >
                Get in touch
              </Link>
              .
            </p>
          </>
        }
        actions={
          <>
            <Link href="/packages/website/spark" className="btn btn-molten min-h-13 px-7">
              Websites from $1,500 &rarr;
            </Link>
          </>
        }
        photo="consultant"
        photoLabel="Straight answers"
      />

      {/* =============================================
          FAQ CONTENT
          ============================================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="space-y-16 lg:space-y-24">
            {faqCategories.map((cat) => (
              <div key={cat.category} className="lg:grid lg:grid-cols-12 lg:gap-x-10">
                <p className="eyebrow mb-6 lg:col-span-5 lg:self-start lg:sticky lg:top-28">
                  {cat.category}
                </p>

                <div className="border-t border-ink/10 lg:col-span-7">
                  {cat.questions.map((faq) => (
                    <details
                      key={faq.q}
                      className="group border-b border-ink/10"
                    >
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
              Get a written proposal
            </h2>
            <p className="text-body text-base leading-relaxed mb-10 max-w-lg">
              Tell us your goals and budget in a short form. We&apos;ll reply
              in writing with exactly what&apos;s possible and what it would
              take to get there. No meetings, no pitch, no pressure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={PROPOSAL_HREF}
                className="btn btn-primary text-center"
              >
                {PROPOSAL_CTA_LABEL}
              </Link>
              <a
                href="mailto:jlatten@foundryframe.com"
                className="btn btn-glass text-center"
              >
                Email Directly
              </a>
            </div>
          </div>
        </div>
      </section>
      <AuditCallout />
    </>
  );
}
