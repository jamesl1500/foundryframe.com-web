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
  SPARK_MONTHLY,
  SPARK_PRICE,
  sparkSplitText,
} from "@/lib/site-facts";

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
    name: "The Spark",
    amount: formatUsd(SPARK_PRICE),
    detail: `Up to 5 custom pages, paid up front: the lowest total. Pay in ${sparkSplitText()}.`,
  },
  {
    name: SPARK_MONTHLY.name,
    amount: `$0 down, ${formatUsd(SPARK_MONTHLY.monthly)}/mo`,
    detail: `The Spark over ${SPARK_MONTHLY.months} months (about ${formatUsd(SPARK_MONTHLY.total)} total), with hosting and Steady care included. Then ${formatUsd(SPARK_MONTHLY.after)}/mo.`,
  },
  {
    name: "The Blueprint",
    amount: "$2,500",
    detail: "Up to 10 custom pages, a CMS so you can edit your own site, and a blog.",
  },
];

const FOUNDING_OFFER = `Founding Client offer: ${FOUNDING_OFFER_TEXT}.`;

const COST_ANSWER = `The Spark is ${formatUsd(SPARK_PRICE)} up front, or ${SPARK_MONTHLY.name} is $0 down and ${formatUsd(SPARK_MONTHLY.monthly)}/mo for ${SPARK_MONTHLY.months} months with hosting and care included. The Blueprint starts at $2,500. Ready now? Build your package and check out online in about 10 minutes, in full or monthly. And we work with any budget: tell us what you can spend and we'll work with you to get your business a new website. You get a firm price before any work starts.`;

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
    offer: FOUNDING_OFFER,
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
    offer: FOUNDING_OFFER,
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
