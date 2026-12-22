/**
 * Ad Landing Pages - Foundry Frame
 * ==================================
 * Content for the no-distraction pages at /go/<slug>: one audience, one
 * offer, one short form, no site menu. Ads, social posts and outreach emails
 * link here (with UTM tags) instead of the homepage. They're kept out of
 * search results, since each one only makes sense next to its ad.
 *
 * Add a page by adding an entry. Keep every claim true: prices and offers
 * come from the same constants the rest of the site uses.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import {
  FOUNDING_OFFER_TEXT,
  FOUNDING_SPOTS_OPEN,
  FREE_HOMEPAGE_CTA,
  FREE_HOMEPAGE_HEADLINE,
  FREE_HOMEPAGE_RULES,
  FREE_HOMEPAGE_SPOTS,
  FREE_HOMEPAGE_STEPS,
  SPARK_MONTHLY,
  SPARK_PRICE,
  sparkSplitText,
} from "@/lib/site-facts";
import { getLaunchBundle } from "@/lib/packages/launch";
import { findPrintKit } from "@/lib/packages/print-shop";
import { SHOPIFY_MIGRATION, SHOPIFY_TIERS } from "@/lib/packages/shopify";

export { AD_PAGE_PREFIX } from "@/lib/ad-pages";

export type Funnel = {
  slug: string;
  /** Browser tab and link-preview title. */
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  /** Why this audience needs it, in their terms. */
  problems: ReadonlyArray<{ title: string; body: string }>;
  /** What they get, as short lines. */
  includes: readonly string[];
  /** Optional time-limited offer shown under the price options. */
  offer?: string;
  /** Price options for this page. Defaults to AD_PLANS (website packages). */
  plans?: readonly AdPlan[];
  /** Set on the free-homepage offer: adds the trade, town and timing questions,
      and swaps the "plan and price" wording for the homepage offer. */
  freeHomepage?: boolean;
  /** Package builder button text, where online checkout doesn't apply (Shopify is proposal-only). */
  builderLabel?: string;
  steps: ReadonlyArray<{ title: string; body: string }>;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  form: {
    heading: string;
    body: string;
    /** Label for the "where are you online now" field. */
    linkLabel: string;
    linkPlaceholder: string;
    submitLabel: string;
  };
};

const formatUsd = (value: number) => `$${value.toLocaleString("en-US")}`;

/* --- What ad visitors see for price ---
   Kept to three choices on purpose. Everything else (bigger builds,
   bundles, care and marketing plans) goes through the package builder. */
export type AdPlan = { name: string; amount: string; detail: string };

export const AD_PLANS: readonly AdPlan[] = [
  {
    name: SPARK_MONTHLY.name,
    amount: `$0 down, ${formatUsd(SPARK_MONTHLY.monthly)}/mo`,
    detail: `A custom site of up to 5 pages over ${SPARK_MONTHLY.months} months (about ${formatUsd(SPARK_MONTHLY.total)} total), with hosting and Steady care included. Then ${formatUsd(SPARK_MONTHLY.after)}/mo.`,
  },
  {
    name: "The Spark, owned outright",
    amount: formatUsd(SPARK_PRICE),
    detail: `The same site, paid off by launch. Hosting and care are separate, from ${formatUsd(SPARK_MONTHLY.after)}/mo. Pay in ${sparkSplitText()}.`,
  },
  {
    name: "The Blueprint",
    amount: "$2,500",
    detail: "Up to 10 custom pages, a CMS so you can edit your own site, and a blog.",
  },
];

const FOUNDING_OFFER = `Founding Client offer: ${FOUNDING_OFFER_TEXT}.`;

const COST_ANSWER = `The Spark is ${formatUsd(SPARK_PRICE)} up front, or ${SPARK_MONTHLY.name} is $0 down and ${formatUsd(SPARK_MONTHLY.monthly)}/mo for ${SPARK_MONTHLY.months} months with hosting and care included. The Blueprint starts at $2,500. Ready now? Build your package and check out online in about 10 minutes, in full or monthly.`;

const EDIT_ANSWER =
  "On The Blueprint, yes: it includes a CMS and a recorded walkthrough, so changing hours, prices or photos takes a few minutes. On The Spark, send us the change and we make it for you.";

/* --- City ad pages ---
   One per service-area city, for local Google Search and Meta ads. The
   audience, headline and problems are written for each city; the package,
   price and process are the same everywhere, so they're shared here. */
type CityFunnelInput = {
  slug: string;
  city: string;
  /** Who the page is for, e.g. "For Lakewood restaurants, bars and shops". */
  eyebrow: string;
  headline: string;
  subhead: string;
  problems: Funnel["problems"];
  /** How we meet with businesses in this city, answered in the FAQ. */
  meeting: string;
  linkPlaceholder?: string;
};

function cityFunnel(input: CityFunnelInput): Funnel {
  const { slug, city } = input;
  return {
    slug,
    title: `Web Design for ${city} Small Businesses`,
    description: `Custom websites for ${city}, Ohio small businesses from $1,500, designed and coded by Foundry Frame's founder. Send your link and get a plan and a price.`,
    eyebrow: input.eyebrow,
    headline: input.headline,
    subhead: input.subhead,
    problems: input.problems,
    includes: [
      "Up to 5 custom-designed pages, not a template",
      "Built for phones first, where most of your visitors are",
      `Local search setup so ${city} customers can find you on Google and Maps`,
      "Contact or quote form, click-to-call and links to your social pages",
      "Designed and coded by James, the founder, start to finish",
    ],
    steps: [
      { title: "Send your link", body: "Your current website, Facebook or Instagram page. It takes about 30 seconds." },
      { title: "Get a plan", body: "James looks at what you have now and emails you a short plan and a firm price." },
      { title: "Launch", body: "If it's a fit, we design, build and launch your site, usually in about 6 weeks." },
    ],
    faqs: [
      { question: `Do you work with ${city} businesses in person?`, answer: input.meeting },
      {
        question: "How much does it cost?",
        answer: COST_ANSWER,
      },
      {
        question: "I already have a website. Can you help?",
        answer: "Yes. Send the link and James will tell you whether it needs a rebuild or a few targeted fixes. If fixes are enough, he'll say so.",
      },
      {
        question: "Can I update the site myself?",
        answer: EDIT_ANSWER,
      },
    ],
    form: {
      heading: `Get your ${city} website plan`,
      body: "No call needed to start. Send your link and James will email you a plan and a price.",
      linkLabel: "Your current website or social page *",
      linkPlaceholder: input.linkPlaceholder ?? "yourbusiness.com or facebook.com/yourbusiness",
      submitLabel: "Send me a plan",
    },
  };
}

/* --- Offer ad pages: Shopify stores and full-brand launch bundles ---
   Prices come from lib/packages (shopify.ts, launch.ts, print-shop.ts), so
   these pages change when the packages do. */
const shopifyTier = (id: (typeof SHOPIFY_TIERS)[number]["id"]) => SHOPIFY_TIERS.find((tier) => tier.id === id)!;
const SHOPIFY_LAUNCH = shopifyTier("shopify-launch");
const SHOPIFY_GROWTH = shopifyTier("shopify-growth");
const SHOPIFY_CUSTOM = shopifyTier("shopify-custom");

const bundle = (slug: string) => getLaunchBundle(slug)!;
const IGNITE = bundle("ignite");
const VELOCITY = bundle("velocity");
const ASCEND = bundle("ascend");

const SHOPIFY_PLANS: readonly AdPlan[] = [
  {
    name: SHOPIFY_LAUNCH.name,
    amount: `From ${SHOPIFY_LAUNCH.priceLabel}`,
    detail: `Your brand on a Shopify theme, up to 25 products loaded, payments, shipping and taxes set up. About ${SHOPIFY_LAUNCH.timeline}.`,
  },
  {
    name: SHOPIFY_GROWTH.name,
    amount: `From ${SHOPIFY_GROWTH.priceLabel}`,
    detail: `Custom-designed sections, up to 100 products with filters, and welcome and abandoned-cart emails. About ${SHOPIFY_GROWTH.timeline}.`,
  },
  {
    name: "Moving your store",
    amount: `+${SHOPIFY_MIGRATION.priceLabel}`,
    detail:
      "Up to 250 products, your customers and order history moved from Etsy, WooCommerce, Wix or Squarespace, with redirects.",
  },
];


/* --- One ad page per Shopify tier: /go/shopify-launch, -growth, -custom-theme ---
   Same layout as /go/shopify, focused on one tier. Prices, timelines and
   what's included come from lib/packages/shopify.ts. */
type ShopifyTierFunnelInput = {
  tier: (typeof SHOPIFY_TIERS)[number];
  eyebrow: string;
  headline: string;
  subhead: string;
  problems: Funnel["problems"];
  /** The neighbouring tier shown as the second price option. */
  alternative: (typeof SHOPIFY_TIERS)[number];
  alternativeDetail: string;
  extraFaq: { question: string; answer: string };
};

function shopifyTierFunnel(input: ShopifyTierFunnelInput): Funnel {
  const { tier, alternative } = input;
  const isCustom = tier.slug === "custom-theme";
  return {
    slug: `shopify-${tier.slug}`,
    title: tier.metaTitle,
    description: tier.metaDescription,
    eyebrow: input.eyebrow,
    headline: input.headline,
    subhead: input.subhead,
    problems: input.problems,
    includes: tier.includes,
    plans: [
      { name: tier.name, amount: `From ${tier.priceLabel}`, detail: `${tier.summary} About ${tier.timeline}.` },
      { name: alternative.name, amount: `From ${alternative.priceLabel}`, detail: input.alternativeDetail },
      SHOPIFY_PLANS[SHOPIFY_PLANS.length - 1],
    ],
    builderLabel: "Pick your store package online",
    steps: [
      { title: "Send your link", body: "Your current store, Etsy shop, Instagram or website. It takes about 30 seconds." },
      {
        title: isCustom ? "Get a scoped proposal" : "Get a plan",
        body: isCustom
          ? "James reviews your catalog, integrations and goals, and sends a written proposal with scope, price and timeline."
          : "James looks at what you sell and emails you a short plan and a firm price. No call needed.",
      },
      { title: "Open the store", body: `We build it, load your products, test real orders, and launch, usually in ${tier.timeline}.` },
    ],
    faqs: [
      { question: "How much does it cost?", answer: tier.faqs[0].a },
      { question: "Do I pay Shopify separately?", answer: SHOPIFY_FEE_ANSWER },
      input.extraFaq,
      { question: "How long does it take?", answer: tier.faqs.find((f) => f.q === "How long does it take?")?.a ?? `Usually ${tier.timeline}.` },
    ],
    form: {
      heading: isCustom ? "Get your custom theme proposal" : `Get your ${tier.name} plan`,
      body: "No call needed to start. Send your link and James will email you a plan and a firm price.",
      linkLabel: "Your store, shop or Instagram *",
      linkPlaceholder: "yourbrand.com or etsy.com/shop/yourbrand",
      submitLabel: isCustom ? "Send me a proposal" : "Send me a plan",
    },
  };
}

/** Ignite, Velocity and Ascend, with what makes each one different. */
const bundlePlan = (b: typeof IGNITE, detail: string): AdPlan => ({
  name: b.name,
  amount: `From ${b.price}`,
  detail,
});

const BRAND_PLANS: readonly AdPlan[] = [
  bundlePlan(
    IGNITE,
    `Logo suite, colors, fonts and icons, a 5-page website or Shopify store, hosting, and ${findPrintKit("starter").name} cards, envelopes and brochures.`,
  ),
  bundlePlan(
    VELOCITY,
    `A full identity and brand voice, a 10-page site with a CMS or Shopify Growth store, social templates, SEO plan, and ${findPrintKit("pro").name}.`,
  ),
  bundlePlan(
    ASCEND,
    `A complete brand system with packaging or labels, a 20-page site or Shopify store, an ad campaign, 3 months of social, and ${findPrintKit("complete").name}.`,
  ),
];

const PRODUCT_BRAND_PLANS: readonly AdPlan[] = [
  {
    name: SHOPIFY_LAUNCH.name,
    amount: `From ${SHOPIFY_LAUNCH.priceLabel}`,
    detail: "Already have a logo? A Shopify store styled to your brand, with up to 25 products loaded and ready to sell.",
  },
  bundlePlan(
    IGNITE,
    "Brand from scratch plus a Shopify Launch store: logo suite, colors, icons, social covers, and business cards, envelopes and brochures.",
  ),
  bundlePlan(
    VELOCITY,
    "A full identity and brand voice, a Shopify Growth store with up to 100 products, social templates, and a bigger print kit.",
  ),
];

const BUNDLE_COST_ANSWER = `Ignite starts at ${IGNITE.price}, Velocity at ${VELOCITY.price} and Ascend at ${ASCEND.price}. Each one includes the brand, the website or Shopify store, hosting, a print kit and launch support, so there's nothing extra to buy to open your doors. You get a firm price in a written proposal before any work starts.`;

const SHOPIFY_COST_ANSWER = `${SHOPIFY_LAUNCH.name} starts at ${SHOPIFY_LAUNCH.priceLabel}, ${SHOPIFY_GROWTH.name} at ${SHOPIFY_GROWTH.priceLabel}, and a fully custom theme at ${SHOPIFY_CUSTOM.priceLabel}. Moving an existing store is ${SHOPIFY_MIGRATION.priceLabel} for up to 250 products. Shopify's own monthly plan is separate and paid to Shopify. You get a firm price in writing before any work starts.`;

const SHOPIFY_FEE_ANSWER =
  "Yes. The store runs on your own Shopify account, so you pay Shopify's monthly plan and card fees directly, and you own the store outright from launch day.";

const BRAND_STEPS: Funnel["steps"] = [
  { title: "Tell us about the business", body: "Your name, what you sell, and a link if you have one. It takes about a minute." },
  { title: "Get a proposal", body: "James emails you a written proposal with the bundle, scope, price and timeline. No call needed." },
  { title: "Launch as one brand", body: "Logo first, then the website or store, social profiles and print, all launched together." },
];

/* --- Home services: the lead offer ---
   Used by /go/trades (ads and outreach) and the public /free-homepage page. */
const HOME_SERVICES: Funnel = {
  slug: "trades",
  freeHomepage: true,
  title: "Free Homepage Design for Home-Service Businesses",
  description: `See your new homepage before you pay. Custom websites for Northeast Ohio contractors, landscapers, cleaners and trades: ${formatUsd(SPARK_MONTHLY.monthly)}/mo or ${formatUsd(SPARK_PRICE)} if you love it, nothing if you don't.`,
  eyebrow: "For home-service businesses in Northeast Ohio",
  headline: FREE_HOMEPAGE_HEADLINE,
  subhead: `Custom websites for contractors, landscapers, cleaners and trades. James designs your homepage first. Love it, and it's ${formatUsd(SPARK_MONTHLY.monthly)}/mo or ${formatUsd(SPARK_PRICE)}. Don't, and you owe nothing.`,
  problems: [
    {
      title: "Lead sites sell your leads to everyone",
      body: "Lead services often charge you per lead and send the same homeowner to your competitors. Requests from your own site come only to you.",
    },
    {
      title: "No easy way to ask for a quote",
      body: "If a homeowner can't see what you do and request a quote in a minute, they move on to the next result.",
    },
    {
      title: "Your best work is hidden",
      body: "Photos of finished jobs sell better than any description. Yours should be the first thing people see.",
    },
  ],
  includes: [
    "Your homepage designed first, before you pay anything",
    "Up to 5 custom pages, built for phones first",
    "Your services and the towns you cover, spelled out for Google",
    "Finished jobs and your reviews shown up front",
    "Quote form and click-to-call on every screen",
    "Designed and coded by James, start to finish",
  ],
  offer: FOUNDING_SPOTS_OPEN > 0 ? FOUNDING_OFFER : undefined,
  builderLabel: "Already sure? Check out online",
  steps: FREE_HOMEPAGE_STEPS,
  faqs: [
    {
      question: "What's the catch?",
      answer: `There isn't one. We'd rather show you good work than ask you to trust a sales pitch. It's limited to ${FREE_HOMEPAGE_SPOTS} businesses a month because James designs every one himself.`,
    },
    { question: "What exactly do I get for free?", answer: FREE_HOMEPAGE_RULES },
    {
      question: "What does it cost if I say yes?",
      answer: `${SPARK_MONTHLY.name} is ${formatUsd(SPARK_MONTHLY.monthly)}/mo for ${SPARK_MONTHLY.months} months with hosting and care included, then ${formatUsd(SPARK_MONTHLY.after)}/mo. Or own it for ${formatUsd(SPARK_PRICE)}: 50% when you approve the homepage and 50% at launch, with hosting and care from ${formatUsd(SPARK_MONTHLY.after)}/mo.`,
    },
    {
      question: "Can I cancel the monthly plan?",
      answer: `Yes, any time. To keep the site you'd pay off what's left of the build, which is ${formatUsd(SPARK_MONTHLY.monthly - SPARK_MONTHLY.after)} for each month remaining.`,
    },
    {
      question: "I don't have good photos of my work. Is that a problem?",
      answer: "No. Phone photos are fine and we'll help you pick the best ones.",
    },
    {
      question: "I'm not a home-service business. Can I still apply?",
      answer: "Yes. Home services come first, but if there's an open spot that month we're happy to take a look.",
    },
  ],
  form: {
    heading: FREE_HOMEPAGE_CTA,
    body: "It takes about two minutes. James replies within one business day to say whether there's a spot this month.",
    linkLabel: "Your website, Facebook page or Google listing *",
    linkPlaceholder: "yourbusiness.com or facebook.com/yourbusiness",
    submitLabel: "Request my free homepage",
  },
};

/* --- Industry ad pages ---
   Same website packages as the city pages, written for one kind of business.
   Not tied to a city, so they work for any targeting radius. */

export const funnels: readonly Funnel[] = [
  {
    slug: "no-website",
    title: "Get a Real Website for Your Business",
    description:
      "Running your business off Instagram or Facebook? Foundry Frame builds custom small business websites from $1,500, designed and coded by the founder.",
    eyebrow: "For businesses running on Instagram or Facebook",
    headline: "Your customers are searching for you. Give them a website to find.",
    subhead:
      "A social page is a good start, but it isn't a home base. A website puts your hours, services, prices and a way to reach you in one place you own, where people searching Google can find it.",
    problems: [
      {
        title: "Searchers land somewhere else",
        body: "When someone searches your business name or what you sell, they find directories, look-alike names, or a competitor's site instead of you.",
      },
      {
        title: "Your info is buried in posts",
        body: "Hours, menus, prices and booking details scroll away under new posts, so customers message you the same questions over and over.",
      },
      {
        title: "You don't control the platform",
        body: "The algorithm decides who sees your posts, and an account lockout can cut you off from customers overnight.",
      },
    ],
    includes: [
      "Up to 5 custom-designed pages, not a template",
      "Built for phones first, where most of your visitors are",
      "Contact form, Google Maps and links to your social pages",
      "Search basics set up: titles, descriptions and Google Analytics",
      "Designed and coded by James, the founder, start to finish",
    ],
    steps: [
      { title: "Send your link", body: "Tell us where your business lives online now. It takes about 30 seconds." },
      { title: "Get a plan", body: "James looks at your page and emails you a short plan and a price for your site." },
      { title: "Launch", body: "If it's a fit, we design, build and launch your site, and link it everywhere customers find you." },
    ],
    faqs: [
      {
        question: "Do I have to give up my Instagram or Facebook?",
        answer: "No. Your website links to them and shows them off. Social keeps people engaged; the website is where they go to act.",
      },
      {
        question: "How much does it cost?",
        answer: COST_ANSWER,
      },
      {
        question: "How long does it take?",
        answer: "A 5-page website takes about 6 weeks from kickoff, depending on how quickly we get your photos and content.",
      },
    ],
    form: {
      heading: "Get your website plan",
      body: "No call needed to start. Send your link and James will email you a plan and a price.",
      linkLabel: "Where are you online now? *",
      linkPlaceholder: "instagram.com/yourbusiness",
      submitLabel: "Send me a plan",
    },
  },
  {
    slug: "wordpress-rescue",
    title: "WordPress Site Slow, Hacked or Broken? We Fix It",
    description:
      "Foundry Frame repairs, secures and speeds up WordPress sites from $500, or migrates them to a faster custom build. Send your link for a written plan and price.",
    eyebrow: "For businesses with a WordPress site that has stopped working for them",
    headline: "Your WordPress site is costing you customers. Let's fix it.",
    subhead:
      "Slow pages, security warnings, broken forms, a developer who disappeared: we've seen it. Send your link and James will tell you in writing whether to repair it, rebuild it, or leave it alone.",
    problems: [
      {
        title: "Slow and getting slower",
        body: "Heavy themes and stacked plugins make pages crawl, which hurts your Google ranking and sends visitors away before they see anything.",
      },
      {
        title: "Hacked, or one update from breaking",
        body: "Outdated plugins are the most common way WordPress sites get hacked. If you're afraid to click Update, that's a sign it needs attention.",
      },
      {
        title: "Nobody has the keys",
        body: "The person who built it is gone, nothing is documented, and you can't tell what is installed or who has access.",
      },
    ],
    includes: [
      "A written review of speed, security, SEO and what is installed",
      "A full backup before anything is touched",
      "Repair, malware cleanup and hardening from $500, or a migration to a faster custom build",
      "A recommended care plan (from $99/mo) so it stays fixed",
      "Redirects for every old URL so your search rankings carry over",
      "Designed, coded and handled by James, the founder, start to finish",
    ],
    steps: [
      { title: "Send your link", body: "Your current website address and what's wrong. It takes about 30 seconds." },
      { title: "Get a plan", body: "James reviews the site and emails you what he found, what he'd do, and a firm price. No call needed." },
      { title: "Fixed and handed back", body: "We work on a backup copy, send short written updates, and nothing goes live without your sign-off." },
    ],
    faqs: [
      {
        question: "Do you work on sites you didn't build?",
        answer: "Yes. Most rescue jobs are sites built by a past agency, freelancer or the owner. We start by reviewing what you have.",
      },
      {
        question: "Should I stay on WordPress?",
        answer: "It depends. If you edit pages yourself, run a blog or rely on specific plugins, WordPress can be the right choice. If the site is mostly static and slow, a custom build is usually faster and cheaper to maintain. You'll get an honest recommendation either way.",
      },
      {
        question: "Will I lose my Google rankings?",
        answer: "Not if it's done properly. If we migrate, every old URL is redirected to its new page and titles, descriptions and content carry over.",
      },
      {
        question: "Do I need a care plan after a repair?",
        answer: "We recommend one. A repair fixes today's problem; a Maintenance Plan (Steady, from $99/mo) keeps it fixed with regular updates, backups, and security and uptime monitoring. It isn't required for a repair, and you can add it any time.",
      },
      {
        question: "How much does it cost?",
        answer: "Repairs, updates and fixes to a WordPress site start at $500. The exact price depends on the size and condition of the site, and a migration to a custom build is quoted separately. You get a firm price in writing after a free review, with no obligation.",
      },
    ],
    form: {
      heading: "Get your WordPress review",
      body: "No call needed to start. Send your link and James will email you what he found and a firm price.",
      linkLabel: "Your WordPress site address *",
      linkPlaceholder: "yourbusiness.com",
      submitLabel: "Send me a review",
    },
  },
  {
    slug: "wordpress-development",
    title: "WordPress Website Development for Small Businesses",
    description:
      "Custom WordPress websites from $1,000: a clean block theme, few plugins, and a required care plan, so you can edit your own site without it breaking.",
    eyebrow: "For businesses that want a WordPress site they can edit themselves",
    headline: "A WordPress site you can edit, built to stay fast and secure.",
    subhead:
      "WordPress is the right tool when you want to update pages, run a blog or sell online yourself. We build it the careful way, with no bloated themes and no pile of plugins, then keep it healthy.",
    problems: [
      {
        title: "Page builders and bloated themes",
        body: "Off-the-shelf themes load dozens of scripts you don't use. The result is a slow site that is hard to change without breaking something.",
      },
      {
        title: "Plugins nobody maintains",
        body: "Every extra plugin is another thing that can break or get hacked. A short, vetted list keeps the site stable.",
      },
      {
        title: "No one looking after it",
        body: "WordPress needs regular updates, backups and monitoring. Without them, even a good site decays within a year.",
      },
    ],
    includes: [
      "A custom-designed WordPress site, not a purchased template",
      "A lightweight block theme and a short list of trusted plugins",
      "A recorded walkthrough so you can edit pages, posts and images yourself",
      "Mobile-first build with on-page SEO and analytics set up",
      "A required care plan (from $99/mo) for hosting, updates, backups and monitoring",
    ],
    steps: [
      { title: "Tell us what you need", body: "Send your current site or social page and a line about what you want to be able to do." },
      { title: "Get a plan", body: "James emails you a recommendation, including whether WordPress is the right fit, and a firm price. No call needed." },
      { title: "Build and launch", body: "We design and build it, send short written updates, and launch after your sign-off." },
    ],
    faqs: [
      {
        question: "Why WordPress instead of a custom-coded site?",
        answer: "A custom-coded site is faster and has less to maintain, and it's our default. WordPress is better when you want to edit lots of pages yourself, run a blog, or rely on a specific plugin. We'll tell you which fits.",
      },
      {
        question: "Will it be slow like other WordPress sites?",
        answer: "Not by default. Most slow WordPress sites are slow because of heavy themes and too many plugins. We build on a lightweight theme with a short plugin list and test speed before launch.",
      },
      {
        question: "Do I need a care plan?",
        answer: "Yes, a care plan is required with every WordPress build, because updates and backups are what keep the site secure. Steady starts at $99/mo and covers hosting on AWS, updates, backups, security and uptime monitoring.",
      },
      {
        question: "How much does it cost?",
        answer: "WordPress websites start at $1,000 for WordPress Essentials (up to 5 pages). WordPress Business starts at $2,000 (up to 10 pages, a blog and forms), and WordPress Commerce starts at $3,500 (a WooCommerce store). Every project is quoted in writing before any work starts, and a care plan from $99/mo is required. Tell us your budget and we'll work with you.",
      },
    ],
    form: {
      heading: "Get your WordPress plan",
      body: "No call needed to start. Send your link and James will email you a recommendation and a firm price.",
      linkLabel: "Your current website or social page *",
      linkPlaceholder: "yourbusiness.com or facebook.com/yourbusiness",
      submitLabel: "Send me a plan",
    },
  },
  {
    slug: "shopify",
    title: "Shopify Store Design & Setup for Small Brands",
    description: `Foundry Frame designs and sets up Shopify stores: ${SHOPIFY_LAUNCH.name} from ${SHOPIFY_LAUNCH.priceLabel}, ${SHOPIFY_GROWTH.name} from ${SHOPIFY_GROWTH.priceLabel}, and store moves from Etsy, Wix or WooCommerce.`,
    eyebrow: "For makers, product brands and shops ready to sell online",
    headline: "A Shopify store that looks like your brand and is ready to sell.",
    subhead:
      "We design, set up and launch your Shopify store: products loaded, payments, shipping and taxes working, and a look that's yours, not the default theme. Already selling on Etsy, Wix or WooCommerce? We move it over.",
    problems: [
      {
        title: "Stuck on someone else's marketplace",
        body: "Etsy and Amazon take a cut of every sale, put competitors next to your listings, and own the customer relationship. Your own store keeps all three.",
      },
      {
        title: "The store setup never ends",
        body: "Themes, apps, shipping rules, taxes, policies and payments. It's weeks of evenings, and a missed setting shows up as a lost order.",
      },
      {
        title: "It looks like every other store",
        body: "A default theme with stock photos doesn't give shoppers a reason to trust a brand they just found. Design is what turns a visit into a first order.",
      },
    ],
    includes: [
      "Your Shopify theme styled to your brand, with your products and collections loaded",
      "Payments, shipping, taxes, policies and your domain set up and tested",
      "Reviews and email sign-up installed, plus Google Analytics and the Meta pixel",
      `Moves from Etsy, WooCommerce, Wix or Squarespace (${SHOPIFY_MIGRATION.priceLabel} for up to 250 products)`,
      "A training call and recorded walkthrough so you can run it yourself",
    ],
    plans: SHOPIFY_PLANS,
    builderLabel: "Pick your store package online",
    steps: [
      { title: "Send your link", body: "Your Etsy shop, current store, Instagram or website. It takes about 30 seconds." },
      { title: "Get a plan", body: "James looks at what you sell and emails you a short plan and a firm price. No call needed." },
      { title: "Open the store", body: `We build it, load your products, test real orders, and launch, usually in ${SHOPIFY_LAUNCH.timeline}.` },
    ],
    faqs: [
      { question: "How much does it cost?", answer: SHOPIFY_COST_ANSWER },
      { question: "Do I pay Shopify separately?", answer: SHOPIFY_FEE_ANSWER },
      {
        question: "Can I keep selling on Etsy or Amazon?",
        answer: "Yes. Plenty of brands keep a marketplace shop for discovery and send repeat customers to their own store, where there's no marketplace cut.",
      },
      {
        question: "Who looks after the store after launch?",
        answer: "You can run it yourself after the walkthrough. If you'd rather not, any Maintenance Plan (Steady from $99/mo) covers app and theme updates, product uploads and fixes. Shopify hosts the store, so there's no hosting fee from us.",
      },
      {
        question: "I don't have a logo or brand yet. Can you do that too?",
        answer: `Yes. The Ignite bundle (from ${IGNITE.price}) builds your logo and brand from scratch and includes a ${SHOPIFY_LAUNCH.name} store, business cards and more.`,
      },
    ],
    form: {
      heading: "Get your Shopify store plan",
      body: "No call needed to start. Send your link and James will email you a plan and a firm price.",
      linkLabel: "Your shop, website or Instagram *",
      linkPlaceholder: "etsy.com/shop/yourbrand or instagram.com/yourbrand",
      submitLabel: "Send me a plan",
    },
  },
  shopifyTierFunnel({
    tier: SHOPIFY_LAUNCH,
    eyebrow: "For makers and new product brands opening their first store",
    headline: "Open your own Shopify store in about a month.",
    subhead: `${SHOPIFY_LAUNCH.name} styles a Shopify theme to your brand, loads up to 25 products, and sets up payments, shipping and taxes, from ${SHOPIFY_LAUNCH.priceLabel}. Move off Etsy or DMs and keep every sale.`,
    problems: [
      {
        title: "Marketplace fees on every sale",
        body: "Etsy and Amazon take a cut, list competitors next to you, and keep your customers' details. Your own store keeps all three.",
      },
      {
        title: "Setup eats your evenings",
        body: "Themes, apps, shipping rules, taxes and policies. A missed setting shows up later as a lost order.",
      },
      {
        title: "A default theme doesn't build trust",
        body: "Shoppers who just found you need a store that looks like a real brand before they buy for the first time.",
      },
    ],
    alternative: SHOPIFY_GROWTH,
    alternativeDetail: "More than 25 products, custom sections, and abandoned-cart emails.",
    extraFaq: {
      question: "Can I keep selling on Etsy?",
      answer: "Yes. Plenty of brands keep a marketplace shop for discovery and send repeat customers to their own store, where there's no marketplace cut.",
    },
  }),
  shopifyTierFunnel({
    tier: SHOPIFY_GROWTH,
    eyebrow: "For growing brands that have outgrown their store",
    headline: "A Shopify store built to grow with your catalog.",
    subhead: `${SHOPIFY_GROWTH.name} adds custom-designed sections, up to 100 products with filters, and abandoned-cart emails, from ${SHOPIFY_GROWTH.priceLabel}. Built to sell more to the shoppers you already have.`,
    problems: [
      {
        title: "Shoppers can't find the right product",
        body: "As the catalog grows, a basic theme turns into endless scrolling. Collections and filters get people to the right product fast.",
      },
      {
        title: "Carts left behind",
        body: "Most visitors leave without buying. Welcome and abandoned-cart emails bring a share of them back without more ad spend.",
      },
      {
        title: "The theme is holding you back",
        body: "Workarounds, slow pages and sections that don't fit your products. Custom sections fix the look and the speed.",
      },
    ],
    alternative: SHOPIFY_CUSTOM,
    alternativeDetail: "A theme designed from scratch, with POS, inventory or B2B integrations.",
    extraFaq: {
      question: "Can you redesign my existing Shopify store?",
      answer: "Yes. We keep your products, customers and orders, and rebuild the design and email flows around them.",
    },
  }),
  shopifyTierFunnel({
    tier: SHOPIFY_CUSTOM,
    eyebrow: "For established brands that need a one-of-a-kind store",
    headline: "A custom Shopify theme, designed around your brand.",
    subhead: `A Shopify theme designed and coded from scratch, with custom product and cart layouts and integrations with your POS or inventory tools, from ${SHOPIFY_CUSTOM.priceLabel}. Scoped in a written proposal.`,
    problems: [
      {
        title: "Every store looks the same",
        body: "Premium themes are everywhere. A custom theme gives your brand layouts and details shoppers won't see on a competitor's store.",
      },
      {
        title: "Your tools don't talk to each other",
        body: "POS, inventory and fulfillment in separate places means manual work and overselling. We connect them to the store.",
      },
      {
        title: "Wholesale and big catalogs need more",
        body: "B2B pricing, large catalogs and custom product options push a theme past its limits. A custom build handles them cleanly.",
      },
    ],
    alternative: SHOPIFY_GROWTH,
    alternativeDetail: "Custom sections on a premium theme, up to 100 products, and email flows.",
    extraFaq: {
      question: "Why not a premium theme?",
      answer: "A premium theme is a fast, solid start. A custom theme makes sense when you need layouts, features or integrations a theme can't do cleanly, or speed and accessibility at scale.",
    },
  }),
  {
    slug: "brand-launch",
    title: "Brand + Website Launch Bundles for New Businesses",
    description: `Logo, colors, website or Shopify store, hosting and printed business cards in one bundle from ${IGNITE.price}. Built from scratch by Foundry Frame's founder.`,
    eyebrow: "For new businesses starting from scratch",
    headline: "Your whole brand, built from scratch and launched together.",
    subhead:
      "Logo, colors and fonts, a website or Shopify store, hosting, social profiles, and business cards in hand. One person designs all of it, so everything a customer sees on day one looks like the same business.",
    problems: [
      {
        title: "Five vendors and six months",
        body: "A logo from one place, a website from another, cards from a print shop, and nobody making it match. It's slow, and it looks pieced together.",
      },
      {
        title: "A DIY logo you'll replace in a year",
        body: "A quick logo works until it has to go on a sign, a shirt or a box. Redoing your brand later means reprinting and rebuilding everything.",
      },
      {
        title: "Not sure what you need first",
        body: "Website, social, print, domain, email. A bundle covers what a new business needs to open its doors, in the right order, at one price.",
      },
    ],
    includes: [
      "A logo suite: 3 concept directions, refined into a full set of files",
      "Your color palette, brand fonts, custom icons and a one-page brand sheet",
      "A custom website or Shopify store, with your domain and hosting set up",
      "Business cards, envelopes and brochures designed and printed",
      "Social profiles set up with custom cover photos",
      "Designed by James, the founder, start to finish",
    ],
    plans: BRAND_PLANS,
    steps: BRAND_STEPS,
    faqs: [
      { question: "How much does it cost?", answer: BUNDLE_COST_ANSWER },
      {
        question: "How long does it take?",
        answer: `Ignite takes about ${IGNITE.timeline}, Velocity ${VELOCITY.timeline} and Ascend ${ASCEND.timeline}. Your logo comes first, so you can start using it while the website is built.`,
      },
      {
        question: "Do I own the logo and files?",
        answer: "Yes. After final payment, the logo, brand files, website code, design files and print-ready files are all yours.",
      },
      {
        question: "Can I get a Shopify store instead of a website?",
        answer: "Yes. Every bundle can be built as a Shopify store instead, with the same brand, print kit and launch support. Shopify's own monthly plan is paid to Shopify.",
      },
      {
        question: "I already have a logo. Do I still need a bundle?",
        answer: "Probably not. If your logo works, a website on its own (The Spark, from $1,500) or a Shopify store is the better fit. Send your link and James will tell you.",
      },
    ],
    form: {
      heading: "Get your brand launch proposal",
      body: "No call needed to start. Tell us about the business and James will email you a written proposal and a firm price.",
      linkLabel: "A link if you have one, or what you'll sell *",
      linkPlaceholder: "instagram.com/yourbusiness or \"dog grooming\"",
      submitLabel: "Send me a proposal",
    },
  },
  {
    slug: "product-brand",
    title: "Launch Your Product Brand: Logo, Labels and Shopify Store",
    description: `Brand-new product brands: logo, brand kit, a Shopify store and printed pieces in one bundle from ${IGNITE.price}, or a Shopify store alone from ${SHOPIFY_LAUNCH.priceLabel}.`,
    eyebrow: "For new ecommerce shops and product brands",
    headline: "Launch your product with a brand people trust and a store that sells.",
    subhead:
      "Candles, coffee, apparel, skincare, baked goods: shoppers buy from brands that look finished. We design your logo and brand, build your Shopify store, and print the cards and inserts that go in every box.",
    problems: [
      {
        title: "Great product, homemade look",
        body: "Shoppers judge a new brand in seconds. A mismatched logo, store and label make a good product look like a gamble.",
      },
      {
        title: "Launch day keeps slipping",
        body: "Logo, product photos, store setup, shipping rules, packaging. Doing it all yourself while making the product pushes launch back month after month.",
      },
      {
        title: "Paying for ads to a store that doesn't convert",
        body: "Ads only pay off when the store makes it easy to trust you, pick a product and check out on a phone.",
      },
    ],
    includes: [
      "A logo suite and brand kit for your product brand",
      "A Shopify store with your products, payments and shipping set up",
      "Product label or packaging design on the larger bundles",
      "Business cards, thank-you inserts and brochures printed in your brand",
      "Reviews, email sign-up, Google Analytics and the Meta pixel installed",
      "Designed by James, the founder, start to finish",
    ],
    plans: PRODUCT_BRAND_PLANS,
    builderLabel: "Build your package online",
    steps: BRAND_STEPS,
    faqs: [
      {
        question: "How much does it cost?",
        answer: `A ${SHOPIFY_LAUNCH.name} store on its own starts at ${SHOPIFY_LAUNCH.priceLabel}. With your brand built from scratch, Ignite starts at ${IGNITE.price} and Velocity at ${VELOCITY.price}. Ascend (from ${ASCEND.price}) adds packaging or label design for up to 3 products and a paid ad campaign. You get a firm price in writing before any work starts.`,
      },
      { question: "Do I pay Shopify separately?", answer: SHOPIFY_FEE_ANSWER },
      {
        question: "Can you design my packaging and labels?",
        answer: "Yes. Ascend includes packaging or product label design for up to 3 products. On the other bundles we can quote it as an add-on.",
      },
      {
        question: "I already sell on Etsy. Can you move my listings?",
        answer: `Yes. Moving up to 250 products, your customers and order history to Shopify is ${SHOPIFY_MIGRATION.priceLabel}, with redirects so links keep working.`,
      },
    ],
    form: {
      heading: "Get your brand and store plan",
      body: "No call needed to start. Tell us what you sell and James will email you a plan and a firm price.",
      linkLabel: "Your shop, Instagram, or what you'll sell *",
      linkPlaceholder: "instagram.com/yourbrand or etsy.com/shop/yourbrand",
      submitLabel: "Send me a plan",
    },
  },
  {
    slug: "restaurants",
    title: "Restaurant Website Design: Menus, Hours and Online Orders",
    description: `Fast restaurant websites from ${formatUsd(SPARK_PRICE)}: menus and hours you update from your phone, ordering and reservations linked in. Designed by Foundry Frame's founder.`,
    eyebrow: "For restaurants, cafés, bars and food trucks",
    headline: "Hungry people check your website first. Make it why they come in.",
    subhead:
      "We build fast, simple restaurant websites with your current menu, hours and photos up front, ordering and reservations one tap away, and a menu you can change from your phone.",
    problems: [
      {
        title: "A menu PDF nobody can read",
        body: "Pinch-and-zoom PDFs and old menu photos send people back to the search results. A readable menu on a phone is what gets you picked.",
      },
      {
        title: "Ordering apps take a cut",
        body: "Third-party apps rank above you for your own name and charge commission on orders that could have come to you directly.",
      },
      {
        title: "Hours that don't match Google",
        body: "When your site, Google and your posts disagree about whether you're open, people pick the place that's clear.",
      },
    ],
    includes: [
      "Up to 5 custom-designed pages, built for phones first",
      "A real menu page that reads well on a phone, not a PDF",
      "Links to your ordering, reservations or gift cards (Toast, Square, OpenTable, Resy)",
      "Local search setup so nearby diners find you on Google and Maps",
      "Designed and coded by James, the founder, start to finish",
    ],
    steps: [
      { title: "Send your link", body: "Your current website, Instagram or Facebook page. It takes about 30 seconds." },
      { title: "Get a plan", body: "James looks at what you have now and emails you a short plan and a firm price." },
      { title: "Launch", body: "If it's a fit, we design, build and launch your site, usually in about 6 weeks." },
    ],
    faqs: [
      { question: "How much does it cost?", answer: COST_ANSWER },
      {
        question: "Can I update the menu myself?",
        answer: "On The Blueprint, yes: it includes a CMS, so changing the menu, hours or specials takes a few minutes from your phone. On The Spark, send us the change and we make it for you.",
      },
      {
        question: "Do you set up online ordering?",
        answer: "We connect the ordering, reservation and gift card tools you already use, like Toast, Square, OpenTable or Resy, so customers order from you and not a third-party app.",
      },
      {
        question: "Opening a new restaurant?",
        answer: `Our Ignite bundle (from ${IGNITE.price}) designs your logo and brand from scratch, builds the website and prints business cards and more, so you open with one look everywhere.`,
      },
    ],
    form: {
      heading: "Get your restaurant website plan",
      body: "No call needed to start. Send your link and James will email you a plan and a price.",
      linkLabel: "Your current website or social page *",
      linkPlaceholder: "instagram.com/yourrestaurant",
      submitLabel: "Send me a plan",
    },
  },
  HOME_SERVICES,
  /* The same offer behind the public /free-homepage page, under its own slug so leads show where they came from. */
  { ...HOME_SERVICES, slug: "free-homepage" },
  cityFunnel({
    slug: "cleveland",
    city: "Cleveland",
    eyebrow: "For Cleveland small businesses and growing brands",
    headline: "An agency-quality website without the agency bill.",
    subhead:
      "Foundry Frame is a founder-led studio 30 minutes west in Lorain. You work directly with the person designing and coding your site, at small-business pricing.",
    problems: [
      {
        title: "Agency quotes that don't fit",
        body: "Big Cleveland agencies price for big clients. A small business ends up paying for account managers and an office lease, not the website.",
      },
      {
        title: "A template that looks like everyone else",
        body: "DIY builders get you online, but your site looks like the competitor's next door and is slow on the phones your customers use.",
      },
      {
        title: "A crowded search page",
        body: "Whatever you sell in Cleveland, customers see several options in one search. A dated or confusing site makes the choice for them.",
      },
    ],
    meeting:
      "Yes. We're based in Lorain, about 30 minutes from downtown Cleveland, and meet Cleveland-area clients in person or by video, whichever you prefer.",
  }),
  cityFunnel({
    slug: "westlake",
    city: "Westlake",
    eyebrow: "For Westlake practices, firms and shops",
    headline: "A website that looks as established as your practice.",
    subhead:
      "Westlake customers compare a few options on their phone before they call. We build custom sites that earn trust, explain your services and make booking the obvious next step.",
    problems: [
      {
        title: "Dated next to the competition",
        body: "Prospective patients and clients judge you by your website first, and they notice when yours looks older than the office down Detroit Road.",
      },
      {
        title: "Booking only by phone",
        body: "If the only way to reach you is calling during office hours, people who search in the evening book with someone else.",
      },
      {
        title: "Missing from nearby searches",
        body: "Your customers also search Rocky River, Bay Village and North Olmsted. If your site only mentions your street address, you miss them.",
      },
    ],
    meeting:
      "Yes. We're based in Lorain, about 20 minutes away, so in-person kickoffs and design reviews in Westlake are easy to set up.",
  }),
  cityFunnel({
    slug: "lakewood",
    city: "Lakewood",
    eyebrow: "For Lakewood restaurants, bars, salons and shops",
    headline: "Your menu changed. Did your website?",
    subhead:
      "We build fast, simple websites for Lakewood independents on Detroit and Madison: current menus and hours, bookings or reservations, and a site you can update from your phone.",
    problems: [
      {
        title: "Instagram isn't enough on Google",
        body: "When someone searches \"brunch in Lakewood\" or checks Maps, they're sent to a website. Without one, they land on a third-party page you don't control.",
      },
      {
        title: "Hours and menus out of date",
        body: "When your site, Google and your posts disagree about whether you're open, customers pick the place that's clear.",
      },
      {
        title: "Dozens of competitors within a few blocks",
        body: "On a busy strip, a distinct look and a fast mobile site are what get you picked from the search results.",
      },
    ],
    meeting:
      "Yes. We're based in Lorain, about half an hour from Lakewood, and can meet at your shop or by video.",
    linkPlaceholder: "instagram.com/yourbusiness",
  }),
  cityFunnel({
    slug: "north-ridgeville",
    city: "North Ridgeville",
    eyebrow: "For North Ridgeville contractors and home services",
    headline: "New neighbors are searching for help. Be the one they call.",
    subhead:
      "North Ridgeville keeps growing, and new residents don't have neighbors to ask yet, so they search. We build sites with clear services, the areas you cover, reviews, and a call button on every screen.",
    problems: [
      {
        title: "Word of mouth doesn't reach new subdivisions",
        body: "Referrals carry you with people who already know you. Families who just moved in find contractors and services on Google.",
      },
      {
        title: "No way to request a quote",
        body: "If a homeowner can't see what you do and ask for a quote in a minute, they move on to the next result.",
      },
      {
        title: "Your work isn't shown off",
        body: "Photos of finished jobs sell better than any description. Most trades websites hide them or don't have them at all.",
      },
    ],
    meeting:
      "Yes. We're about 20 minutes away in Lorain, so we can meet on site and photograph your work for the website.",
  }),
  cityFunnel({
    slug: "sheffield",
    city: "Sheffield",
    eyebrow: "For Sheffield Village and Sheffield Lake businesses",
    headline: "Your customers search in Avon and Lorain too. Show up there.",
    subhead:
      "Sheffield businesses serve the whole area, not just the village or city line. We build straightforward, affordable websites that put your services, hours, reviews and phone number in front of nearby searchers.",
    problems: [
      {
        title: "Losing searches to the next town",
        body: "A new customer searches, and the competitor in Avon Lake or Elyria shows up first because their website says where they work.",
      },
      {
        title: "Running on a Facebook page",
        body: "Facebook is fine for regulars, but it doesn't rank well on Google and buries your hours and services under old posts.",
      },
      {
        title: "No time to deal with it",
        body: "You're running the shop or the job site. You need someone local to handle the website and tell you plainly what it costs.",
      },
    ],
    meeting:
      "Yes. We're in Lorain, about 10 minutes away, so meeting at your shop, job site or kitchen table is easy.",
  }),
  cityFunnel({
    slug: "oberlin",
    city: "Oberlin",
    eyebrow: "For Oberlin shops, restaurants, nonprofits and arts groups",
    headline: "One website for students, residents and supporters.",
    subhead:
      "Oberlin's audience is wide: students and visiting families, longtime residents, and members or donors who live far away. We build accessible, fast websites that make it clear how to visit, buy, donate or get involved.",
    problems: [
      {
        title: "Visitors can't tell what to do next",
        body: "Hours, directions, tickets, donations and events scattered across pages and posts make people give up before they act.",
      },
      {
        title: "Hard for some visitors to use",
        body: "Small text, low contrast and missing labels shut out part of the audience you're trying to reach.",
      },
      {
        title: "Only one person can update it",
        body: "When the volunteer or staffer who built the site moves on, it freezes. Your site should be easy for anyone on the team to edit.",
      },
    ],
    meeting:
      "Yes. We're about 25 minutes away in Lorain and can meet downtown for kickoffs and design reviews.",
  }),
  cityFunnel({
    slug: "vermilion",
    city: "Vermilion",
    eyebrow: "For Vermilion shops, restaurants, marinas and seasonal businesses",
    headline: "Ready for the visitors searching from the harbor.",
    subhead:
      "Summer visitors decide where to eat, shop and dock from their phones. We build quick, mobile-first websites with seasonal hours, events, menus and booking you can update as the season changes.",
    problems: [
      {
        title: "Day-trippers don't know you yet",
        body: "Visitors haven't heard of you. They search \"Vermilion restaurants\" or \"things to do in Vermilion\" and go where the search sends them.",
      },
      {
        title: "Seasonal hours cause confusion",
        body: "When winter hours are still posted in July, or summer hours in January, customers show up to a locked door or don't come at all.",
      },
      {
        title: "Slow on a phone signal at the lake",
        body: "Heavy sites crawl on a weak signal. A fast, light site loads where your visitors actually are.",
      },
    ],
    meeting:
      "Yes. We're based in Lorain, about 15 minutes east of downtown Vermilion, so in-person meetings are easy.",
  }),
  cityFunnel({
    slug: "akron",
    city: "Akron",
    eyebrow: "For Akron manufacturers, B2B suppliers and local businesses",
    headline: "Your capabilities have grown. Has your website?",
    subhead:
      "Many Akron shops and suppliers run on websites built a decade ago that undersell what they can do. We build custom sites that explain technical capabilities clearly for buyers, or bring in local customers for neighborhood businesses.",
    problems: [
      {
        title: "Buyers can't find your capabilities",
        body: "Engineers and purchasing managers want equipment lists, tolerances, materials and certifications fast. If they can't find them, they request a quote elsewhere.",
      },
      {
        title: "A site that looks older than your shop",
        body: "An outdated website makes a modern operation look behind the times to a new buyer who has never seen your floor.",
      },
      {
        title: "Quote requests go nowhere",
        body: "A generic contact form with no way to attach drawings or specs slows down the exact leads you want most.",
      },
    ],
    meeting:
      "Yes. We're a little under an hour away in Lorain. We can meet in person for a kickoff or work remotely, whichever is easier for you.",
  }),
  cityFunnel({
    slug: "columbus",
    city: "Columbus",
    eyebrow: "For Columbus startups, brands and small businesses",
    headline: "Stand out in Ohio's most crowded market.",
    subhead:
      "Whatever you sell in Columbus, customers see several competitors in one search. We're a founder-led Ohio studio: you work directly with the person designing and coding your site, at small-business pricing.",
    problems: [
      {
        title: "Lost in a crowded search",
        body: "Columbus keeps growing, and so does the competition. A site that looks like everyone else's gives customers no reason to pick you.",
      },
      {
        title: "Agency pricing for a small team",
        body: "Columbus agencies are built for big budgets. You need a strong site and a clear price, not a retainer.",
      },
      {
        title: "A brand that's outgrown its site",
        body: "Your product and audience moved on, but the launch-day template didn't. Visitors notice the gap.",
      },
    ],
    meeting:
      "We work with Columbus clients remotely, with video calls and clickable previews at every stage. Our studio is in Lorain, about two hours north. An in-person kickoff can be arranged for larger projects.",
  }),
];

export function getFunnel(slug: string) {
  return funnels.find((funnel) => funnel.slug === slug);
}
