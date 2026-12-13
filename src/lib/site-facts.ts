/**
 * Site Facts - Foundry Frame
 * ============================
 * Small facts that show up on several pages (and in the chat assistant's
 * knowledge), kept in one place so they can't drift apart.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

/* --- Name, address, phone ---
   Keep these identical everywhere (site, schema, Google Business Profile,
   directory listings): Google matches citations on exact NAP details. */
export const BUSINESS_PHONE = "+1-216-889-7822";
export const BUSINESS_EMAIL = "jlatten@foundryframe.com";
export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Lorain",
  addressRegion: "OH",
  postalCode: "44053",
  addressCountry: "US",
};
export const GEO_COORDINATES = {
  "@type": "GeoCoordinates",
  latitude: 41.468,
  longitude: -82.1884,
};
// Google Business Profile share link.
export const GOOGLE_MAPS_URL = "https://share.google/MfrKTPNLPCBWTl4O0";
/* Apple Maps place card from Apple Business Connect (businessconnect.apple.com).
   Paste the "Share" link here once the listing is claimed and verified; the
   site then links to it and adds it to the business schema's sameAs. */
export const APPLE_MAPS_URL: string | null = null;

/** Every public profile of the business, for schema.org sameAs. */
export const SAME_AS_PROFILES = [
  "https://www.linkedin.com/company/foundry-frame/",
  "https://www.instagram.com/foundry_frame/",
  "https://x.com/FoundryFrame",
  "https://www.facebook.com/foundry.frame",
  GOOGLE_MAPS_URL,
  ...(APPLE_MAPS_URL ? [APPLE_MAPS_URL] : []),
];

/* --- Availability ---
   Mon-Fri 9am to 5pm and Sat 10am to 4pm, Eastern. Every hours mention on
   the site (footer, contact, chat, schema, meeting slots) reads from here. */
export const BUSINESS_HOURS_PHRASE = "Monday to Friday, 9am to 5pm, and Saturdays, 10am to 4pm (Eastern)";
export const BUSINESS_HOURS_LINES = [
  "Mon – Fri: 9:00 AM – 5:00 PM ET",
  "Sat: 10:00 AM – 4:00 PM ET",
] as const;

/* schema.org openingHoursSpecification for the LocalBusiness JSON-LD. */
export const OPENING_HOURS_SPECIFICATION = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday"],
    opens: "10:00",
    closes: "16:00",
  },
];

/* --- Google reviews ---
   Copied word for word from the Google Business Profile. Shown as visible
   testimonials only: Google ignores review markup a business adds about
   itself, so these get no Review/AggregateRating schema. */
export const GOOGLE_REVIEWS = [
  {
    author: "Corina Gift",
    rating: 5,
    quote:
      "Working with James was such a pleasure. He is fast but efficient and gets the job done!!",
  },
] as const;

/* --- How we work: built for busy owners ---
   Fixed-price packages are bought online: pick a package, send everything
   in one form (logo, domain, hours, service areas), and check out, paying
   in full or monthly. James reaches out within one business day. From
   there the project runs in writing: progress in the client portal with
   short recorded walkthroughs instead of calls, then sign-off and launch.
   Custom work starts with a written proposal instead. A short call stays
   available for anyone who wants one, but it's never a required step. The
   homepage strip, package pages, builder, FAQ, and chat all read from here. */
export const EASY_START = {
  /** Short promise for headlines and meta descriptions. */
  promise: "Start your website in about 10 minutes. No meetings.",
  /** One sentence on how it works. */
  how: "Pick a package, send your logo and business details in one form, and check out online. Pay in full or monthly.",
  /** The longer pitch for busy owners. */
  pitch:
    "You're busy running a business, so starting a website shouldn't mean sales calls, back-and-forth emails, or a week waiting on a quote. Pick a package, fill in one form with your logo, domain, hours, and service areas, and check out online. James reaches out within one business day, and the rest happens in writing on your schedule.",
} as const;
export const START_ONLINE_LABEL = "Start your website online";

export const CLIENT_PORTAL = {
  name: "Binx",
  url: "https://www.binxportal.com",
} as const;
export const OPTIONAL_CALL_MINUTES = 15;
export const OPTIONAL_CALL_LABEL = `Book a ${OPTIONAL_CALL_MINUTES}-min call`;
/** Primary call to action: the written project form on /contact. */
export const PROPOSAL_CTA_LABEL = "Request a proposal";
export const PROPOSAL_HREF = "/contact#start";

/* --- Package builder ---
   The fastest way to start: build a package and check out online, or get
   an itemized quote sheet instantly (on screen and by email) and a written
   proposal within one business day. Header, homepage, and packages pages
   link here. */
export const BUILDER_HREF = "/packages/builder";
export const BUILDER_CTA_LABEL = "Build your package";
export const BUILDER_STEPS = [
  { title: "Build your package", detail: "Pick a website or bundle, add extras like Print Shop, and watch the price update as you go." },
  { title: "Send your details once", detail: "Your logo, domain, hours, and service areas in one short form. No calls, no back-and-forth emails." },
  { title: "Check out online", detail: "Pay in full or monthly. James reaches out within one business day. Need something custom? Get a quote sheet instead." },
] as const;

export const HOW_WE_WORK_STEPS = [
  {
    step: "Pick and check out",
    description:
      "Choose a package online, send your logo and business details in one form, and pay in full or monthly. Custom project? Request a written proposal instead.",
  },
  {
    step: "Kickoff in one business day",
    description: `James reaches out within one business day with your ${CLIENT_PORTAL.name} client portal and a short questionnaire. No kickoff meeting needed.`,
  },
  {
    step: "Build with written updates",
    description: `Follow every milestone in your ${CLIENT_PORTAL.name} client portal. Design reviews arrive as short screen recordings you watch when it suits you.`,
  },
  {
    step: "Approve and launch",
    description:
      "Sign off on the finished site in the portal and we take it live. You own everything.",
  },
] as const;

/* --- Hosting ---
   Every site is hosted on Vercel. Hosting is part of every Maintenance
   Plan (and of Spark Monthly), so the website packages, maintenance page,
   FAQ, and chat assistant all describe it from here. */
export const HOSTING_PROVIDER = "Vercel";
export const HOSTING_TEXT = `Every site we build is hosted on ${HOSTING_PROVIDER}, a fast, secure platform built for Next.js. Hosting is included in every Maintenance Plan, from $99/mo.`;

/* WordPress sites can't run on Vercel, so they're hosted on AWS. Like
   Vercel hosting, it comes with the Maintenance Plan every WordPress build
   requires. */
export const WORDPRESS_HOSTING_PROVIDER = "AWS";
export const WORDPRESS_HOSTING_TEXT = `WordPress sites are hosted on ${WORDPRESS_HOSTING_PROVIDER}, and hosting is included in the Maintenance Plan every WordPress build requires, from $99/mo.`;

/* --- Any budget ---
   Listed prices are starting points, not a gate. Shown on the ad pages,
   packages hub, Spark spotlight, bundle pages, Founding page, FAQ, and chat. */
export const ANY_BUDGET_HEADLINE = "We work with any budget";
export const ANY_BUDGET_TEXT =
  "We work with any budget. Tell us what you can spend, and we'll work with you to get your business a new website that fits it.";

/* --- The Spark: ways to pay ---
   Paying up front is the lowest total. Spark Monthly spreads the cost over
   a year with nothing down and bundles hosting and Steady care, then
   continues at the Steady rate. The package page, spotlight, ad pages,
   Founding page, FAQ, and chat assistant all read from here. */
const usd = (value: number) => `$${value.toLocaleString("en-US")}`;

export const SPARK_PRICE = 1500;
export const SPARK_INSTALLMENTS = 3;
export const SPARK_MONTHLY = {
  name: "Spark Monthly",
  monthly: 149,
  months: 12,
  total: 149 * 12,
  /** Hosting and Steady care after the first 12 months. */
  after: 99,
} as const;

/** e.g. "$0 down, $149/mo for 12 months (about $1,788 total)". */
export const SPARK_MONTHLY_PRICE_TEXT = `$0 down, ${usd(SPARK_MONTHLY.monthly)}/mo for ${SPARK_MONTHLY.months} months (about ${usd(SPARK_MONTHLY.total)} total)`;
export const SPARK_MONTHLY_TEXT = `${SPARK_MONTHLY_PRICE_TEXT}, with hosting and Steady care included. After ${SPARK_MONTHLY.months} months it drops to ${usd(SPARK_MONTHLY.after)}/mo, and the site is yours once the ${SPARK_MONTHLY.months}th payment is made.`;

/* --- Website Monthly: The Blueprint and The Architect ---
   The build price spread evenly over 12 or 24 months (rounded up to the
   dollar), with Steady care and hosting bundled at its usual rate. After the
   last payment the site is theirs outright and billing drops to Steady.
   MONTHLY_PREMIUM_PERCENT adds a financing margin to the installment if
   it's ever needed; at 0 the monthly route costs the same as paying up front. */
export const STEADY_CARE_MONTHLY = 99;
export const WEBSITE_MONTHLY_TERMS = [12, 24] as const;
export type WebsiteMonthlyTerm = (typeof WEBSITE_MONTHLY_TERMS)[number];
export const MONTHLY_PREMIUM_PERCENT = 0;

/** The build part of a monthly payment, e.g. $2,500 over 24 months = $105. */
export function websiteInstallment(buildPrice: number, months: number) {
  return Math.ceil((buildPrice * (1 + MONTHLY_PREMIUM_PERCENT / 100)) / months);
}

/** The full monthly payment during the term: installment plus Steady care. */
export function websiteMonthlyRate(buildPrice: number, months: number) {
  return websiteInstallment(buildPrice, months) + STEADY_CARE_MONTHLY;
}

/** e.g. "$204/mo for 24 months, Steady care included, then $99/mo". */
export function websiteMonthlyText(buildPrice: number, months: number) {
  return `${usd(websiteMonthlyRate(buildPrice, months))}/mo for ${months} months with hosting and Steady care included, then ${usd(STEADY_CARE_MONTHLY)}/mo. The site is yours once the ${months}th payment is made`;
}

export const BLUEPRINT_PRICE = 2500;
export const ARCHITECT_PRICE = 3500;

/** e.g. "$308/mo for 12 months or $204/mo for 24 months". */
export function websiteMonthlyOptionsText(buildPrice: number) {
  return WEBSITE_MONTHLY_TERMS.map((months) => `${usd(websiteMonthlyRate(buildPrice, months))}/mo for ${months} months`).join(" or ");
}

/** How The Blueprint and The Architect can be paid for; FAQ, chat, and package pages. */
export const WEBSITE_PAYMENT_TEXT = `The Blueprint and The Architect can be paid in full at checkout, or monthly with hosting and Steady care included: The Blueprint is ${websiteMonthlyOptionsText(BLUEPRINT_PRICE)}, and The Architect is ${websiteMonthlyOptionsText(ARCHITECT_PRICE)}. After the last payment the site is yours outright and billing drops to ${usd(STEADY_CARE_MONTHLY)}/mo for Steady care.`;

/* --- Online checkout ---
   Fixed-price packages (The Spark, The Blueprint, The Architect, and the
   priced launch bundles) can be bought online. Checkout, the terms page,
   and the confirmation emails all read the refund promise from here. */
export const CHECKOUT_HREF = "/checkout";
export const CHECKOUT_CTA_LABEL = "Continue to checkout";
export const CHECKOUT_REFUND_TEXT =
  "Change your mind before you approve your homepage design and we refund everything you've paid.";
export const CHECKOUT_FOLLOW_UP = "one business day";

/* --- Risk-free start ---
   The design-approval money-back promise, said up front so a deposit
   doesn't feel like a gamble. Matches CHECKOUT_REFUND_TEXT and the
   deposit clause in generated agreements (lib/leads/documents.ts). */
export const RISK_FREE_TITLE = "Love the design, or get your money back";
export const RISK_FREE_TEXT =
  "Pay your deposit, see your homepage design and ask for two rounds of changes. If you don't love it, tell us before you approve it and we refund everything you've paid. Just reply to say so.";
export const CHECKOUT_TEXT = `The Spark, The Blueprint, The Architect, and the Ignite, Velocity, and Ascend launch bundles can be bought online: build the package, fill in your business details, logo, and domain, and pay securely. James reaches out within ${CHECKOUT_FOLLOW_UP}. ${CHECKOUT_REFUND_TEXT}`;

/** Split-payment options when paying for a Spark site outright. */
export function sparkSplitText(price: number = SPARK_PRICE) {
  return `${SPARK_INSTALLMENTS} payments of ${usd(Math.round(price / SPARK_INSTALLMENTS))}, or nothing up front and 50% once you approve your homepage design, with the rest at launch`;
}

/* --- Founding Client offer ---
   20% off The Spark and every launch bundle for a small number of first
   clients, in exchange for a case study. Reviews are never part of the
   deal (Google forbids incentives for reviews). */
export const FOUNDING_SPOTS_OPEN = 3;
export const FOUNDING_DISCOUNT_PERCENT = 20;
export const foundingPrice = (price: number) => Math.round(price * (1 - FOUNDING_DISCOUNT_PERCENT / 100));
export const FOUNDING_SPARK_PRICE = foundingPrice(SPARK_PRICE);
/* Ignite's starting price, kept here rather than imported from
   lib/packages/launch.ts to avoid an import cycle. Update both together. */
const IGNITE_PRICE = 2500;
export const FOUNDING_OFFER_TEXT = `The Spark for ${usd(FOUNDING_SPARK_PRICE)} instead of ${usd(SPARK_PRICE)}, or ${FOUNDING_DISCOUNT_PERCENT}% off any launch bundle (Ignite from ${usd(foundingPrice(IGNITE_PRICE))}), for our first ${FOUNDING_SPOTS_OPEN} clients this quarter, in exchange for a case study`;

/* --- In-house products ---
   Case studies for products Foundry Frame built and runs itself (not client
   work). Matched against a case study's slug, title, or client name. */
const IN_HOUSE_PRODUCTS = ["wexley", "syllaplan", "prereqpilot", "scriverly", "binxportal", "swathbook", "lattenlawncare", "cleanlabdetailing"];

export function isInHouseProduct(study: {
  slug?: string | null;
  title?: string | null;
  client_name?: string | null;
}) {
  const haystack = [study.slug, study.title, study.client_name]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return IN_HOUSE_PRODUCTS.some((name) => haystack.includes(name));
}

/* --- Client projects ---
   Case studies for real client work, labelled so visitors can tell them
   apart from in-house projects. Matched the same way as above. */
const CLIENT_PROJECTS = ["cocoscouturecandyco"];

export function isClientProject(study: {
  slug?: string | null;
  title?: string | null;
  client_name?: string | null;
}) {
  const haystack = [study.slug, study.title, study.client_name]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return CLIENT_PROJECTS.some((name) => haystack.includes(name));
}
