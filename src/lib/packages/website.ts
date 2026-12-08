/**
 * Website Packages - Foundry Frame
 * ==================================
 * The four website tiers (The Spark, The Blueprint, The Architect,
 * The Monument). Feeds the /packages/website overview and each tier's
 * /packages/website/[slug] details page.
 *
 * Tier names and prices also appear in the chat knowledge, FAQ, launch
 * bundles, and package builder; update those together.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import {
  HOSTING_PROVIDER,
  HOSTING_TEXT,
  WORDPRESS_HOSTING_PROVIDER,
  SPARK_MONTHLY,
  SPARK_MONTHLY_TEXT,
  SPARK_PRICE,
  STEADY_CARE_MONTHLY,
  ARCHITECT_PRICE,
  BLUEPRINT_PRICE,
  sparkSplitText,
  websiteMonthlyOptionsText,
  websiteMonthlyRate,
  websiteMonthlyText,
} from "@/lib/site-facts";

const formatUsd = (value: number) => `$${value.toLocaleString("en-US")}`;

type Feature = {
  /** Shown as a bullet on the /packages/website overview card. */
  label: string;
  /** Short heading on the details page. */
  title: string;
  /** Plain-English explanation on the details page. */
  detail: string;
};

type Faq = { q: string; a: string };

export type WebsitePackage = {
  slug: string;
  tier: string;
  name: string;
  pricePrefix: string | null;
  price: string;
  tagline: string;
  exampleCTA?: string;
  exampleUrl?: string;
  description: string;
  bestFor: string[];
  badge: string | null;
  features: Feature[];
  cta: string;
  variant: "dark" | "light" | "dark-accent";
  /** Search-friendly line shown under the name in the page's h1. */
  headline: string;
  /** Descriptive anchor text for links to this page from elsewhere on the site. */
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  glance: { label: string; value: string }[];
  /** Kickoff to launch. Shown in the at-a-glance strip and How It Works. */
  timeline: string;
  process: { step: string; description: string }[];
  fromYou: string[];
  goodToKnow: { title: string; description: string }[];
  /** The launch bundle built on this tier. WordPress packages have none. */
  bundle?: { name: string; price: string; pitch: string };
  /** The next tier up, and why someone would move to it. */
  upgrade: { slug: string; reason: string } | null;
  faqs: Faq[];
};

/** Where the site lives after launch. The Spark has its own version below. */
const hosting = {
  title: `Hosted on ${HOSTING_PROVIDER}`,
  description: `${HOSTING_TEXT} You own the code, so the site can move to your own hosting account at any time.`,
};

const ownership = {
  title: "You own everything",
  description:
    "After final payment, the code, design files, and content are yours. No vendor lock-in and no proprietary platform holding your site hostage.",
};

export const websitePackages: WebsitePackage[] = [
  /* ---------------------------------------------------------- */
  /* -------------- SPARK PACKAGE -------------- */
  {
    slug: "spark",
    tier: "01",
    name: "The Spark",
    pricePrefix: "Starting at",
    price: "$1,500",
    tagline: "Your business, online — done right the first time.",
    exampleCTA: "View Example of The Spark",
    exampleUrl: "https://the-spark.foundryframe.com",
    description:
      "You've built something worth showing the world. Now it's time to show it. The Spark is our entry-level website package — but there's nothing entry-level about what you get. This is a fully custom, professionally designed website built for performance and first impressions, not a template with your name dropped in.",
    bestFor: [
      "New business owners",
      "freelancers & consultants",
      "local service providers",
      "side hustles turning full-time",
    ],
    badge: "Start Here",
    features: [
      {
        label:
          "Up to 5 fully custom-designed pages (Home, About, Services, Contact + 1 more)",
        title: "Up to 5 custom-designed pages",
        detail:
          "Usually Home, About, Services, Contact, and one more page of your choosing, such as a gallery, pricing, FAQ, or a second service page. Each one is designed from scratch around your content, not poured into a theme.",
      },
      {
        label: "100% mobile-responsive across all devices and screen sizes",
        title: "Mobile-responsive on every screen",
        detail:
          "We design for phones first, then scale up to tablets and desktops, and test across all of them before launch. Most of your visitors will find you on a phone, so that's where the site has to work hardest.",
      },
      {
        label: "Contact form with email notifications",
        title: "Contact form with email notifications",
        detail:
          "Every inquiry goes straight to your inbox the moment it's sent, so leads never sit in a dashboard you forgot to check.",
      },
      {
        label: "Google Maps integration (for local businesses)",
        title: "Google Maps integration",
        detail:
          "For businesses with a storefront or service area, we embed a map and your location details so local customers can find you and get directions in one tap.",
      },
      {
        label:
          "On-page SEO foundations (meta titles, descriptions, schema markup)",
        title: "On-page SEO foundations",
        detail:
          "Every page gets a written meta title and description, a clean heading structure, and schema markup that tells Google what your business is, where it is, and what you offer. It's the groundwork you need to rank, built in from day one.",
      },
      {
        label: "Basic Google Analytics setup",
        title: "Google Analytics setup",
        detail:
          "We connect Google Analytics so you can see how many people visit, where they come from, and which pages they read. You'll know whether the site is working instead of guessing.",
      },
      {
        label: "2 structured revision rounds",
        title: "2 structured revision rounds",
        detail:
          "You review the design at set checkpoints and send consolidated feedback, and we revise. Two full rounds keeps the project moving and makes sure you're happy with what ships. Extra rounds can be added for a fee.",
      },
      {
        label: "30-day post-launch support window",
        title: "30 days of post-launch support",
        detail:
          "For the first 30 days after launch, we fix bugs, answer questions, and make small adjustments at no extra cost.",
      },
    ],
    cta: "Get Started with The Spark",
    variant: "dark",
    headline: "Custom 5-page websites for small businesses",
    linkLabel: "5-page small business website from $1,500",
    metaTitle: "The Spark: 5-Page Website from $1,500",
    metaDescription: `A custom, hand-coded 5-page website from $1,500 or $${SPARK_MONTHLY.monthly}/mo with $0 down. Buy online in about 10 minutes, no meetings. Mobile-first and SEO-ready.`,
    intro:
      "Every Spark site is hand-coded with Next.js and React, the same stack we use on our largest builds. You get the speed, security, and clean code of a custom build at a price that makes sense for a business that's just getting started.",
    glance: [
      { label: "Pages", value: "Up to 5" },
      { label: "Revisions", value: "2 rounds" },
      { label: "Support", value: "30 days" },
    ],
    timeline: "4–6 weeks",
    process: [
      {
        step: "Check out online",
        description: `Send your business details, logo, and domain in one form and check out in about 10 minutes, paying up front or with ${SPARK_MONTHLY.name}. Want split payments or an honest second opinion first? Request a written proposal instead. No call needed.`,
      },
      {
        step: "Kickoff & questionnaire",
        description:
          "Within one business day you get your Binx client portal and a short questionnaire about your brand, services, and goals. We map your five pages and outline what goes on each one.",
      },
      {
        step: "Design",
        description:
          "We design the homepage first and send a short screen recording walking you through it, then the remaining pages. You leave feedback in the portal and use your two revision rounds.",
      },
      {
        step: "Build & test",
        description:
          "We hand-code the approved design, set up your contact form, map, SEO, and analytics, and test every page on phones, tablets, and desktops.",
      },
      {
        step: "Approve & launch",
        description:
          "You approve the finished site in the portal, we connect your domain and go live, and you get a recorded tour of your new site. Your 30-day support window starts on launch day.",
      },
    ],
    fromYou: [
      "Your logo and any brand colors or fonts you already use",
      "Text for each page. Rough notes are a fine place to start.",
      "Photos of your work, team, or location",
      "Access to your domain, or a domain name you'd like to register",
      "One decision-maker who can give consolidated feedback at each review",
    ],
    goodToKnow: [
      {
        title: "Content edits go through us",
        description:
          "The Spark doesn't include a CMS. It's built for businesses whose pages don't change every week. If you want to edit pages and publish blog posts yourself, The Blueprint includes a CMS.",
      },
      {
        title: "Split the payment",
        description: `Pay ${formatUsd(SPARK_PRICE)} in ${sparkSplitText()}. We accept bank transfer, credit card, and check.`,
      },
      {
        title: SPARK_MONTHLY.name,
        description: `Rather not pay up front? ${SPARK_MONTHLY_TEXT} Paying ${formatUsd(SPARK_PRICE)} up front is the lower total.`,
      },
      ownership,
      {
        title: `Hosting on ${HOSTING_PROVIDER}`,
        description: `Your Spark site is hosted on ${HOSTING_PROVIDER}, a fast, secure platform built for Next.js. Hosting comes with every Maintenance Plan (Steady is $99/mo, which also keeps your site updated, monitored, and backed up), and Spark Monthly includes it for the first year. You own the code, so the site can also move to your own hosting account.`,
      },
      {
        title: "New: add Print Shop for $150",
        description:
          "Get 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, designed and printed to match your new site, for $150 more.",
      },
    ],
    bundle: {
      name: "Ignite",
      price: "From $2,500",
      pitch:
        "Need a logo too? The Ignite launch bundle pairs The Spark with logo design, social profile setup, domain and hosting setup, a month of maintenance, and Print Shop at no extra cost.",
    },
    upgrade: {
      slug: "blueprint",
      reason: "Want to edit content yourself, run a blog, or go past 5 pages?",
    },
    faqs: [
      {
        q: "Is The Spark a template?",
        a: "No. Every page is designed from a blank canvas and hand-coded with Next.js and React. The price is lower because the scope is smaller (up to 5 pages and the essentials), not because we cut corners on design or code.",
      },
      {
        q: "How long does a Spark site take?",
        a: "Most Spark projects launch in about 4–6 weeks from kickoff. The biggest variable is content: the sooner we have your text and photos, the sooner you go live. Your written proposal includes a specific timeline.",
      },
      {
        q: "Can I update the site myself?",
        a: "The Spark doesn't include a CMS, so content changes go through us, either as quick as-needed work or through a Maintenance Plan. If you expect to update content often, The Blueprint includes a CMS and a recorded training session.",
      },
      {
        q: "What if I need more than 5 pages?",
        a: "Additional pages are $500 each and are designed to match the rest of your site. If you need several more, The Blueprint (up to 10 pages) is usually the better value.",
      },
      {
        q: "Is $1,500 the final price?",
        a: "$1,500 is the starting price for the scope on this page. You'll get an exact number in a free, no-obligation written proposal.",
      },
      {
        q: "Can I pay monthly?",
        a: `Yes, with ${SPARK_MONTHLY.name}: ${SPARK_MONTHLY_TEXT} Prefer to pay outright? Split ${formatUsd(SPARK_PRICE)} into ${sparkSplitText()}.`,
      },
      {
        q: "Where is my Spark site hosted?",
        a: `On ${HOSTING_PROVIDER}. Hosting is included in every Maintenance Plan, from $99/mo for Steady, and in ${SPARK_MONTHLY.name} for the first year. You own the code, so you can also move it to your own hosting account.`,
      },
      {
        q: "What happens after the 30-day support window?",
        a: "You can keep the site as is, bring us in for work as needed, or move to a Maintenance Plan (from $99/mo) for hosting, updates, security monitoring, uptime monitoring, and backups.",
      },
      {
        q: "Can you design business cards and brochures to match my Spark site?",
        a: "Yes. Add our new Print Shop add-on to The Spark for $150 and we'll design and print 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, that match your website, so you launch online and in print at the same time.",
      },
    ],
      },

  /* ---------------------------------------------------------- */
  {
    slug: "blueprint",
    tier: "02",
    name: "The Blueprint",
    pricePrefix: "Starting at",
    price: "$2,500",
    tagline: "A real business deserves a real website.",
    exampleCTA: "View Example of The Blueprint",
    exampleUrl: "https://the-blueprint.foundryframe.com",
    description:
      "Your business has outgrown a basic website. The Blueprint hits the sweet spot: custom design, advanced features, and a strategy-first approach that sets you apart from competitors relying on the same off-the-shelf template. We build it to be your most effective sales tool.",
    bestFor: [
      "Established small businesses",
      "growing brands building credibility",
      "service companies with multiple offerings",
      "businesses investing in SEO",
    ],
    badge: "Recommended",
    features: [
      {
        label: "Up to 10 fully custom-designed pages",
        title: "Up to 10 custom-designed pages",
        detail:
          "Room for your full service lineup, an About page with real depth, a portfolio or case studies, FAQs, and more. Every page is designed for its own job, not stamped from one layout.",
      },
      {
        label:
          "Custom design system (your own colors, typography, and component library)",
        title: "Your own design system",
        detail:
          "We define your colors, typography, spacing, and a library of reusable components such as buttons, cards, sections, and forms. It keeps every page consistent, and pages you add later look like they've always been there.",
      },
      {
        label: "CMS integration — edit your own content, no developer required",
        title: "CMS integration",
        detail:
          "Edit text, swap images, and add new content from a simple dashboard, with no code and no developer. We set it up around the content you actually change, so it stays simple to use.",
      },
      {
        label: "Blog or resources section with categories and search",
        title: "Blog or resources section",
        detail:
          "A publishing section with categories and search for articles, guides, or news. Regular, useful content is one of the most reliable ways to grow search traffic over time.",
      },
      {
        label: "Advanced on-page SEO + page speed optimization",
        title: "Advanced SEO + speed optimization",
        detail:
          "Everything in The Spark's SEO foundations, plus keyword-informed page structure, internal linking, image optimization, and performance tuning so pages load fast on any connection. Speed affects both rankings and conversions.",
      },
      {
        label: "Google Analytics 4 setup with conversion event tracking",
        title: "GA4 with conversion tracking",
        detail:
          "We set up Google Analytics 4 and track the actions that matter, like form submissions, calls, and key button clicks. You'll see not just how many people visit, but how many turn into leads.",
      },
      {
        label: "CMS training session (30 min recorded walkthrough)",
        title: "Recorded CMS training",
        detail:
          "A 30-minute walkthrough of your CMS, recorded so you and your team can rewatch it anytime. Nobody gets locked out of their own website.",
      },
      {
        label: "3 revision rounds + optional stakeholder review presentation",
        title: "3 revision rounds + stakeholder review",
        detail:
          "Three full rounds of design feedback, plus an optional presentation for partners, managers, or a board, so everyone with a say sees the work and the reasoning behind it.",
      },
    ],
    cta: "Start Your Blueprint",
    variant: "light",
    headline: "Custom 10-page business websites with a CMS",
    linkLabel: "10-page business website with CMS from $2,500",
    metaTitle: "The Blueprint: Website with CMS from $2,500",
    metaDescription: `Up to 10 custom pages with a CMS, blog, and GA4 tracking from $2,500, or $${websiteMonthlyRate(BLUEPRINT_PRICE, 24)}/mo with hosting included. Buy online, no meetings.`,
    intro:
      "The Blueprint is where a website starts doing real business work. You get a design system built for your brand, a CMS so your team can update pages and publish articles without calling a developer, and the SEO and tracking work that turns the site into a measurable source of leads.",
    glance: [
      { label: "Pages", value: "Up to 10" },
      { label: "Revisions", value: "3 rounds" },
      { label: "Content editing", value: "CMS included" },
    ],
    timeline: "6–8 weeks",
    process: [
      {
        step: "Check out online",
        description:
          "Send your business details, logo, and domain in one form, then pay in full or monthly. Prefer a written proposal first? Request one instead. No call needed either way.",
      },
      {
        step: "Strategy & sitemap",
        description:
          "We look at your customers, competitors, and goals, then map every page and how they connect. This is where we decide what the site needs to say, and to whom.",
      },
      {
        step: "Design system & page design",
        description:
          "We build your design system first, then design the homepage and key pages on top of it. Each review arrives as a short screen recording, with feedback collected in your client portal. Three revision rounds, plus an optional stakeholder presentation.",
      },
      {
        step: "Build, CMS & content",
        description:
          "We hand-code the site, connect the CMS, and load your content. The blog, SEO, speed work, and conversion tracking are configured and tested.",
      },
      {
        step: "QA, training & launch",
        description:
          "Testing across devices and browsers, your recorded CMS training, and launch day. From then on, you're editing your own site.",
      },
    ],
    fromYou: [
      "Your logo, brand colors, and fonts, or brand guidelines if you have them",
      "Content or notes for each page",
      "Photos of your work, team, products, or location",
      "The actions that count as a lead for you (calls, forms, bookings)",
      "Access to your domain and any existing analytics",
      "Stakeholders who can watch the recorded design reviews and leave feedback in the portal",
    ],
    goodToKnow: [
      {
        title: "Built to grow",
        description:
          "Because the site runs on its own design system, new pages slot in cleanly. Additional pages are $500 each, and blog posts are yours to publish in the CMS.",
      },
      {
        title: "Pay in full or monthly",
        description: `Buy online and pay in full, or spread it out: ${websiteMonthlyText(BLUEPRINT_PRICE, 24)}.`,
      },
      ownership,
      hosting,
      {
        title: "Starting price",
        description:
          "$2,500 is the starting point for this scope. You'll get an exact number in a free written proposal.",
      },
    ],
    bundle: {
      name: "Velocity",
      price: "From $3,500",
      pitch:
        "Need a brand to match? The Velocity launch bundle pairs The Blueprint with a full brand identity kit, an SEO audit and 90-day keyword strategy, competitor analysis, 3 months of maintenance, and Print Shop at no extra cost.",
    },
    upgrade: {
      slug: "architect",
      reason: "Selling online, connecting a CRM, or need more than 10 pages?",
    },
    faqs: [
      {
        q: "Why do you recommend The Blueprint?",
        a: "For most established small businesses, it's the point where a website starts doing real business work: enough pages for every service, a CMS so you're not waiting on a developer, a blog for search growth, and tracking that shows which pages produce leads.",
      },
      {
        q: "What CMS do you use?",
        a: "We use a headless CMS chosen around how your team works and what content you'll edit. It's set up so you only see the fields you need, and it doesn't slow the site down the way plugin-heavy platforms do.",
      },
      {
        q: "How long does a Blueprint site take?",
        a: "Most Blueprint projects launch in 6–8 weeks from kickoff, depending on how many pages you need and how quickly content and feedback come in. Your written proposal includes a specific timeline.",
      },
      {
        q: "Do you write the blog posts?",
        a: "The Blueprint includes the blog section itself, not ongoing articles. If you'd like us to write for you, our Marketing Packages include SEO blog posts every month.",
      },
      {
        q: "Can I add more pages later?",
        a: "Yes. New pages are built on your existing design system, so they match the rest of the site. Additional pages are $500 each.",
      },
      {
        q: "Can I pay monthly?",
        a: `Yes. Pay ${websiteMonthlyOptionsText(BLUEPRINT_PRICE)}, with hosting and Steady care included. After the last payment the site is yours outright and billing drops to $${STEADY_CARE_MONTHLY}/mo for Steady care. Or pay ${formatUsd(BLUEPRINT_PRICE)} in full at checkout.`,
      },
    ],
  },

  /* ---------------------------------------------------------- */
  /* -------- The Architect Website Package ------------------- */
  {
    slug: "architect",
    tier: "03",
    name: "The Architect",
    pricePrefix: "Starting at",
    price: "$3,500",
    tagline:
      "Scale-ready. Strategy-first. Built to lead your market in search.",
    description:
      "Some websites are brochures. The Architect is a growth machine. Built for scaling companies with complex needs — multiple service lines, e-commerce, integrations, and serious traffic goals — it doesn't just look the part. It performs. Every engagement starts with a deep strategic session.",
    bestFor: [
      "Growth-stage companies",
      "e-commerce brands",
      "businesses with dedicated marketing teams",
      "organizations where the website drives revenue",
    ],
    badge: null,
    features: [
      {
        label: "Up to 20 pages + a custom section library your team can reuse",
        title: "Up to 20 pages + reusable page sections",
        detail:
          "Enough room for every product line, service, location, and campaign. We also design a library of custom page sections, built for your brand, that your team can assemble into new pages, so marketing can launch a page without starting a new project.",
      },
      {
        label:
          "E-commerce: our custom storefront, a Shopify store, or WordPress",
        title: "E-commerce on the platform you choose",
        detail:
          "You pick the platform. We recommend our custom e-commerce solution: your store is built into the same site as everything else, so design, performance, and integrations stay together and one team supports all of it. If you'd rather run your store on Shopify, we'll connect a Shopify store that you can manage yourself (see our Shopify packages), or build on WordPress if you prefer. Either way, product pages, cart, and checkout match the rest of your site and are built for buying, not just listing.",
      },
      {
        label: "CRM integration (HubSpot, Salesforce, or equivalent)",
        title: "CRM integration",
        detail:
          "Form submissions land in HubSpot, Salesforce, or your CRM of choice, so your sales team sees new leads without copying anything over.",
      },
      {
        label: "Email marketing platform connection (Mailchimp, Klaviyo, etc.)",
        title: "Email marketing connection",
        detail:
          "Sign-up forms and customer data flow into Mailchimp, Klaviyo, or your platform, so you can grow your list and trigger campaigns from site activity.",
      },
      {
        label: "Custom micro-animations and scroll-triggered effects",
        title: "Custom micro-animations",
        detail:
          "Considered motion, such as scroll-triggered reveals, hover states, and transitions, that makes the site feel polished and guides attention without slowing it down.",
      },
      {
        label: "Core Web Vitals optimization targeting 90+ Lighthouse score",
        title: "90+ Lighthouse performance target",
        detail:
          "We optimize Core Web Vitals (load speed, responsiveness, and visual stability) and target a 90+ Lighthouse score. Fast sites rank better and convert better, especially on mobile.",
      },
      {
        label: "Full technical SEO audit + content strategy brief",
        title: "Technical SEO audit + content strategy",
        detail:
          "A full audit of your site's search health and a content strategy brief covering which topics and keywords to target, which pages to build, and in what order.",
      },
      {
        label: "4 revision rounds, managed directly by James",
        title: "4 revision rounds, one point of contact",
        detail:
          "Four rounds of feedback. James runs the schedule, collects feedback in your client portal, and keeps you updated himself, so nothing gets lost in a hand-off.",
      },
      {
        label: "3-month post-launch performance check-in",
        title: "3-month performance check-in",
        detail:
          "Three months after launch, we review traffic, rankings, speed, and conversions with you and recommend what to improve next.",
      },
    ],
    cta: "Build Your Architect Site",
    variant: "dark",
    headline: "Growth websites with e-commerce and integrations",
    linkLabel: "E-commerce & growth website from $3,500",
    metaTitle: "The Architect: Growth Website from $3,500",
    metaDescription: `A 20-page growth website with e-commerce and CRM integrations from $3,500, or $${websiteMonthlyRate(ARCHITECT_PRICE, 24)}/mo with hosting included. Buy online, no meetings.`,
    intro:
      "At this level the website is tied into how you sell: your store, your CRM, your email list, and the search traffic you're trying to win. We plan all of it before we design any of it.",
    glance: [
      { label: "Pages", value: "Up to 20 + section library" },
      { label: "Revisions", value: "4 rounds" },
      { label: "After launch", value: "3-month check-in" },
    ],
    timeline: "8–12 weeks",
    process: [
      {
        step: "Check out online",
        description:
          "Send your business details, logo, and domain in one form, then pay in full or monthly. Need integrations scoped first? Request a written proposal instead. No call needed either way.",
      },
      {
        step: "Strategy brief",
        description:
          "A detailed questionnaire on your goals, customers, and competitors. We review your current site, analytics, and search data, then send a written strategy brief and a recorded walkthrough so we agree on what success looks like.",
      },
      {
        step: "Architecture & integration plan",
        description:
          "Sitemap, technical SEO audit findings, content strategy brief, and a map of every integration (store, CRM, email) and how data moves between them.",
      },
      {
        step: "Design",
        description:
          "Design system, key page designs, a library of reusable page sections, and motion. Four revision rounds, tracked in your client portal.",
      },
      {
        step: "Build & integrate",
        description:
          "Hand-coded build, store setup, CRM and email connections, analytics, and performance tuning toward a 90+ Lighthouse score.",
      },
      {
        step: "QA, launch & check-in",
        description:
          "End-to-end testing of every form, purchase flow, and integration before launch. Three months later, a performance review and next-step recommendations.",
      },
    ],
    fromYou: [
      "Brand assets and guidelines",
      "Product data (images, descriptions, pricing, inventory) if you're selling online",
      "Admin access to your CRM, email platform, and any existing store",
      "Access to your current analytics and Google Search Console",
      "A point person on your team who can make decisions",
    ],
    goodToKnow: [
      {
        title: "Strategy comes first",
        description:
          "The strategy brief and content brief shape everything that follows, so the pages we build are the ones that move revenue and rankings.",
      },
      {
        title: "Pay in full or monthly",
        description: `Buy online and pay in full, or spread it out: ${websiteMonthlyText(ARCHITECT_PRICE, 24)}. Custom scope beyond the package is quoted before it starts.`,
      },
      ownership,
      hosting,
      {
        title: "Starting price",
        description:
          "$3,500 is the starting point. Catalog size and how custom your integrations need to be shape the final number, which you'll get in your written proposal.",
      },
    ],
    bundle: {
      name: "Ascend",
      price: "From $4,750",
      pitch:
        "Ready to launch with demand behind it? The Ascend launch bundle adds full brand identity, a landing page and paid ad funnel, 3 months of social media management, 6 months of maintenance, and Print Shop at no extra cost.",
    },
    upgrade: {
      slug: "monument",
      reason:
        "Need multi-language support, custom system integrations, or accessibility compliance?",
    },
    faqs: [
      {
        q: "Is e-commerce included in the starting price?",
        a: "Yes. The Architect includes e-commerce on the platform you choose: our custom e-commerce solution, a Shopify store, or WordPress. We recommend the custom solution when your store and site need to work as one system, and Shopify when products are the main business and you want to run the store yourself. Your exact quote depends on things like catalog size and how custom the checkout needs to be, which we'll cover in the strategy brief.",
      },
      {
        q: "Which CRMs and email platforms do you work with?",
        a: "HubSpot, Salesforce, Mailchimp, and Klaviyo are the most common, and we can connect most platforms that offer an API. If you haven't chosen one yet, we'll recommend one in the strategy brief.",
      },
      {
        q: "What does a 90+ Lighthouse score mean for me?",
        a: "Lighthouse is Google's tool for measuring page speed and quality. A 90+ score means pages load fast and stay stable while they load, which helps rankings and keeps visitors from leaving, especially on phones.",
      },
      {
        q: "How long does an Architect site take?",
        a: "Most Architect projects launch in 8–12 weeks from kickoff. E-commerce catalogs and integrations are the biggest variables. Your written proposal includes a specific timeline.",
      },
      {
        q: "How is The Architect different from The Monument?",
        a: "The Architect has a defined scope: up to 20 pages and standard integrations. The Monument has no page or feature limits and covers custom API integrations, multi-language sites, WCAG 2.1 AA accessibility, and a 6-month support retainer.",
      },
      {
        q: "Can I pay monthly?",
        a: `Yes. Pay ${websiteMonthlyOptionsText(ARCHITECT_PRICE)}, with hosting and Steady care included. After the last payment the site is yours outright and billing drops to $${STEADY_CARE_MONTHLY}/mo for Steady care. Or pay ${formatUsd(ARCHITECT_PRICE)} in full at checkout.`,
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "monument",
    tier: "04",
    name: "The Monument",
    pricePrefix: null,
    price: "Custom",
    tagline: "For organizations where the website is a flagship asset.",
    description:
      "The Monument is our enterprise-grade engagement — fully custom, fully bespoke, built for organizations where the digital presence is a flagship asset, not a cost center. You work directly with James from discovery to launch, and scope and pricing are shaped around your goals in a discovery session. This isn't a project. It's a partnership.",
    bestFor: [
      "Enterprise organizations",
      "regional or national brands",
      "regulated industries (healthcare, finance, legal)",
      "businesses replacing a legacy digital platform",
    ],
    badge: "Enterprise",
    features: [
      {
        label: "Fully custom scope — no page limits, no feature restrictions",
        title: "Fully custom scope",
        detail:
          "No page limits and no feature restrictions. Portals, resource libraries, member areas, location finders: if the project needs it, it goes in the scope.",
      },
      {
        label: "Multi-language and multi-location support",
        title: "Multi-language & multi-location",
        detail:
          "Translated content with proper language targeting for search engines, and location pages that scale across every office, branch, or region you operate in.",
      },
      {
        label:
          "Custom API integrations (ERP, CRM, POS, booking, any third-party system)",
        title: "Custom API integrations",
        detail:
          "We connect the website to the systems you already run on, including ERP, CRM, POS, booking, or any third-party platform with an API, so data stays in sync without manual work.",
      },
      {
        label: "WCAG 2.1 AA accessibility compliance",
        title: "WCAG 2.1 AA accessibility",
        detail:
          "Built and tested to WCAG 2.1 AA, the accessibility standard most organizations are measured against. Essential for regulated industries, and for reaching every customer.",
      },
      {
        label: "One point of contact for the whole engagement",
        title: "One point of contact",
        detail:
          "James leads the engagement from discovery to launch, so you always know who's building your site and who to call. No account managers relaying messages.",
      },
      {
        label: "Unlimited revisions within the agreed project scope",
        title: "Unlimited revisions within scope",
        detail:
          "We revise until it's right. The only boundary is the agreed scope: new pages, features, or integrations are handled as change requests.",
      },
      {
        label: "Comprehensive QA across all major browsers and devices",
        title: "Comprehensive QA",
        detail:
          "Testing across all major browsers and devices, plus functional testing of every integration, form, and workflow before anything goes live.",
      },
      {
        label: "Priority 6-month post-launch support retainer",
        title: "6-month priority support retainer",
        detail:
          "Six months of priority support after launch, with fixes, adjustments, and help from the person who built the site.",
      },
      {
        label: "Full technical documentation and team training sessions",
        title: "Documentation & team training",
        detail:
          "Full technical documentation, plus training sessions for your content editors, marketers, and developers, so your organization can run the site with confidence.",
      },
    ],
    cta: "Request a Discovery Session",
    variant: "dark-accent",
    headline: "Enterprise website design and development",
    linkLabel: "Enterprise website design & development",
    metaTitle: "The Monument: Enterprise Website Design",
    metaDescription:
      "The Monument: enterprise website design with no page limits, custom API integrations, multi-language support, and WCAG 2.1 AA accessibility.",
    intro:
      "Monument engagements start with a discovery session, not a price sheet. We learn your organization, your systems, your compliance requirements, and your goals, then shape the scope, team, timeline, and price around them.",
    glance: [
      { label: "Scope", value: "No page limits" },
      { label: "Revisions", value: "Unlimited within scope" },
      { label: "Support", value: "6-month retainer" },
    ],
    timeline: "Set in discovery",
    process: [
      {
        step: "Discovery session",
        description:
          "Working sessions with your stakeholders to understand goals, systems, content, compliance needs, and constraints.",
      },
      {
        step: "Scope & proposal",
        description:
          "A detailed scope, team, timeline, and price, shaped around what we learned in discovery.",
      },
      {
        step: "Architecture & strategy",
        description:
          "Information architecture, integration and data-flow plans, content and SEO strategy, and accessibility requirements, documented and approved before design begins.",
      },
      {
        step: "Design",
        description:
          "A full design system and page designs, reviewed with each stakeholder group and revised until they're right.",
      },
      {
        step: "Build, integrate & QA",
        description:
          "A hand-coded build delivered in planned phases, with custom API integrations and accessibility and cross-browser testing at each stage.",
      },
      {
        step: "Launch, training & retainer",
        description:
          "A coordinated launch, full documentation, team training sessions, and six months of priority support.",
      },
    ],
    fromYou: [
      "An executive sponsor and a day-to-day point of contact",
      "Brand guidelines and an inventory of your existing content",
      "Documentation and access for the systems we'll integrate, plus vendor contacts",
      "Any compliance, legal, or accessibility requirements",
      "Stakeholders available for scheduled reviews",
    ],
    goodToKnow: [
      {
        title: "Priced after discovery",
        description:
          "No two Monument engagements are alike, so pricing follows the discovery session. Milestone payments are available.",
      },
      {
        title: "Built for regulated industries",
        description:
          "Healthcare, finance, and legal organizations get accessibility compliance, documentation, and comprehensive QA as part of the engagement, not as add-ons.",
      },
      ownership,
      hosting,
      {
        title: "Replacing a legacy platform",
        description:
          "We plan content migration, redirects, and integrations up front so your search visibility and your data make the move with you.",
      },
    ],
    bundle: {
      name: "Apex",
      price: "Custom",
      pitch:
        "Want everything in one engagement? The Apex launch bundle adds a custom web application feature or client portal, a brand strategy workshop, SEO and paid ads management, 12 months of maintenance, quarterly strategy reviews, and Print Shop at no extra cost.",
    },
    upgrade: null,
    faqs: [
      {
        q: "How is The Monument priced?",
        a: "After a discovery session. We scope the engagement around your pages, integrations, compliance needs, and timeline, then send a detailed proposal. Our Apex launch bundle, which adds brand, marketing, and maintenance to a Monument website, is scoped and priced the same way.",
      },
      {
        q: "Can you replace our legacy website platform?",
        a: "Yes. It's one of the most common reasons organizations choose The Monument. We plan content migration, redirects, and integrations in advance so you protect your search rankings and keep your data.",
      },
      {
        q: "What does unlimited revisions mean?",
        a: "We keep revising designs and builds until they're right, within the agreed scope. New pages, features, or integrations that weren't in the scope are handled as change requests.",
      },
      {
        q: "What happens after the 6-month retainer?",
        a: "You can continue with an Elite Maintenance Plan (from $499/mo), move to a custom monthly retainer, or take the site in-house using the documentation and training we provide.",
      },
    ],
  },
];

/* ============================================================
   WORDPRESS PACKAGES
   ------------------------------------------------------------
   WordPress builds for businesses that want to edit their own
   site. Same page layout as the tiers above, but scoped and
   quoted in a written proposal. A care plan (Steady, from
   $99/mo) is required with every WordPress build.
   ============================================================ */
const WP_CARE_TEXT =
  `Every WordPress build requires a Maintenance Plan, starting with Steady at $99/mo. It covers hosting on ${WORDPRESS_HOSTING_PROVIDER}, WordPress core, plugin and theme updates, security monitoring, uptime monitoring, and backups, which is what keeps a WordPress site fast and safe.`;

const wpHosting = {
  title: "A care plan is required",
  description: WP_CARE_TEXT,
};

const wpProcess = [
  {
    step: "Request a proposal",
    description:
      "Tell us about your business and what you want to be able to do on the site. James replies in writing with a recommendation, including whether WordPress is the right fit, and an exact quote. No call needed.",
  },
  {
    step: "Kickoff & questionnaire",
    description:
      "Within one business day you get your Binx client portal and a short questionnaire about your brand, services, and goals. We map your pages and the content you want to manage yourself.",
  },
  {
    step: "Design",
    description:
      "We design the homepage first and send a short screen recording walking you through it, then the remaining pages. You leave feedback in the portal.",
  },
  {
    step: "Build & test",
    description:
      "We build on a lightweight block theme with a short list of vetted plugins, on a private staging copy, and test speed, forms, and every page on phones, tablets, and desktops.",
  },
  {
    step: "Approve & launch",
    description:
      "You approve the finished site in the portal, we go live, and you get a recorded walkthrough of how to edit your own pages. Your care plan starts at launch.",
  },
];

const wpFromYou = [
  "Your logo and any brand colors or fonts you already use",
  "Text for each page. Rough notes are a fine place to start.",
  "Photos of your work, team, or location",
  "Access to your domain, or a domain name you'd like to register",
  "One decision-maker who can give consolidated feedback at each review",
];

export const wordpressPackages: WebsitePackage[] = [
  {
    slug: "wordpress-essentials",
    tier: "W1",
    name: "WordPress Essentials",
    pricePrefix: "Starting at",
    price: "$1,000",
    tagline: "A WordPress site you can actually edit, built the careful way.",
    description:
      "WordPress Essentials is our entry-level WordPress build: a clean, fast, custom-designed site on a lightweight block theme, set up so you can update your own pages without calling a developer. No bloated template, no pile of plugins.",
    bestFor: [
      "Small businesses that want to edit their own pages",
      "local service providers",
      "freelancers & consultants",
      "anyone replacing an old WordPress site",
    ],
    badge: "Most affordable WordPress",
    features: [
      {
        label: "Up to 5 custom-designed pages",
        title: "Up to 5 custom-designed pages",
        detail:
          "Usually Home, About, Services, Contact, and one more page of your choosing. Each one is laid out around your content on a lightweight block theme, not poured into a purchased template.",
      },
      {
        label: "Lightweight block theme with a short list of vetted plugins",
        title: "Lightweight theme, few plugins",
        detail:
          "Most slow and hacked WordPress sites have a heavy theme and a stack of plugins. We keep yours lean, so it loads fast and there's less to break.",
      },
      {
        label: "Edit your own pages, with a recorded walkthrough",
        title: "Edit it yourself",
        detail:
          "Change text, swap photos, and update hours from the WordPress editor. You get a recorded walkthrough made for your site, so you can do it without us.",
      },
      {
        label: "Mobile-first, with a contact form and Google Maps",
        title: "Mobile-first, contact form, map",
        detail:
          "Designed for phones first and tested on every screen size. Inquiries go straight to your inbox, and a map helps local customers find you.",
      },
      {
        label: "On-page SEO foundations and Google Analytics",
        title: "SEO foundations and analytics",
        detail:
          "Written titles and descriptions, clean headings, schema markup, and Google Analytics, so the site is ready to be found and you can see whether it's working.",
      },
      {
        label: "Security hardening and automatic backups",
        title: "Security hardening and backups",
        detail:
          "Login protection, spam filtering, and offsite backups are set up before launch, so a bad update or an attack can be undone.",
      },
      {
        label: "2 structured revision rounds and 30 days of support",
        title: "2 revision rounds, 30 days of support",
        detail:
          "You review at set checkpoints and send consolidated feedback. For 30 days after launch we fix bugs and answer questions at no extra cost.",
      },
    ],
    cta: "Request a WordPress proposal",
    variant: "dark",
    headline: "Custom WordPress websites for small businesses",
    linkLabel: "Custom WordPress website from $1,000",
    metaTitle: "WordPress Essentials: Custom Site from $1,000",
    metaDescription:
      "A custom 5-page WordPress website from $1,000: fast, secure, and easy to edit yourself. Care plan from $99/mo required. Written proposal, no call needed.",
    intro:
      "We build WordPress the careful way: a lightweight block theme, a short list of vetted plugins, and a care plan that keeps it updated, backed up, and monitored. You get a site you can edit yourself that doesn't slow down or break.",
    glance: [
      { label: "Pages", value: "Up to 5" },
      { label: "Revisions", value: "2 rounds" },
      { label: "Support", value: "30 days" },
    ],
    timeline: "3–4 weeks",
    process: wpProcess,
    fromYou: wpFromYou,
    goodToKnow: [
      {
        title: "Priced in a written proposal",
        description:
          "$1,000 is the starting price for the scope on this page. You get an exact number in a free, no-obligation written proposal.",
      },
      wpHosting,
      ownership,
      {
        title: "Is WordPress the right fit?",
        description:
          "If your pages rarely change, a custom-coded site like The Spark is usually faster and cheaper to maintain. We'll tell you which fits before you commit.",
      },
    ],
    upgrade: {
      slug: "wordpress-business",
      reason: "Need a blog, more pages, or booking and quote forms?",
    },
    faqs: [
      {
        q: "Why WordPress instead of a custom-coded site?",
        a: "A custom-coded site is faster and has less to maintain, and it's our default. WordPress is better when you want to edit pages yourself, run a blog, or rely on a specific plugin. We'll recommend whichever fits you.",
      },
      {
        q: "Will my WordPress site be slow?",
        a: "Not by default. Most slow WordPress sites have a heavy theme and too many plugins. We build on a lightweight block theme with a short plugin list and check speed before launch.",
      },
      {
        q: "Is a care plan really required?",
        a: "Yes. Updates, backups, and security monitoring are what keep a WordPress site safe, so every build comes with a Maintenance Plan. Steady starts at $99/mo and includes hosting on AWS.",
      },
      {
        q: "What if I need more than 5 pages?",
        a: "Additional pages are quoted in your proposal. If you need several more, or a blog, WordPress Business is usually the better value.",
      },
      {
        q: "Can I move my existing WordPress site instead?",
        a: "Yes. If you already have a WordPress site that needs fixing, our WordPress rescue and migration service starts at $500.",
      },
    ],
  },
  /* ---------------------------------------------------------- */
  {
    slug: "wordpress-business",
    tier: "W2",
    name: "WordPress Business",
    pricePrefix: "Starting at",
    price: "$2,000",
    tagline: "A WordPress site that works as hard as you do.",
    description:
      "WordPress Business is for companies that publish content and take leads online. It adds a blog, more pages, and booking and quote forms to the Essentials build, with a custom design system and speed work that keeps the site quick as it grows.",
    bestFor: [
      "Established small businesses",
      "service companies with several offerings",
      "businesses investing in content and SEO",
      "teams that will publish regularly",
    ],
    badge: "Recommended",
    features: [
      {
        label: "Up to 10 custom-designed pages",
        title: "Up to 10 custom-designed pages",
        detail:
          "Room for your full service lineup, an About page with real depth, a portfolio or case studies, and FAQs. Every page is designed for its own job.",
      },
      {
        label: "Custom block theme with your own design system",
        title: "Custom block theme and design system",
        detail:
          "Your colors, typography, and a library of reusable blocks and patterns. New pages you add later look like they've always been there.",
      },
      {
        label: "Blog with categories, search, and an author workflow",
        title: "Blog with categories and search",
        detail:
          "A publishing section for articles, guides, or news. Regular, useful content is one of the most reliable ways to grow search traffic over time.",
      },
      {
        label: "Quote, booking, and lead forms with email and CRM routing",
        title: "Quote, booking, and lead forms",
        detail:
          "Forms built around how you take work, with notifications to your inbox and, if you use one, a connection to your CRM or email list.",
      },
      {
        label: "Advanced SEO setup, schema, and Search Console",
        title: "Advanced SEO setup",
        detail:
          "SEO plugin configuration, structured data for your business and services, a sitemap, and Google Search Console connected and verified.",
      },
      {
        label: "Speed optimization with caching and image tuning",
        title: "Speed optimization",
        detail:
          "Caching, image compression, and script trimming tested against Core Web Vitals, so the site stays fast as you add content.",
      },
      {
        label: "3 revision rounds and 60 days of support",
        title: "3 revision rounds, 60 days of support",
        detail:
          "Three structured rounds at set checkpoints, then 60 days of post-launch fixes and questions at no extra cost.",
      },
    ],
    cta: "Request a WordPress proposal",
    variant: "dark-accent",
    headline: "WordPress with a blog, forms, and room to grow",
    linkLabel: "WordPress website with blog and forms from $2,000",
    metaTitle: "WordPress Business: Custom Site from $2,000",
    metaDescription:
      "A custom 10-page WordPress website from $2,000 with a blog, quote and booking forms, and advanced SEO. Care plan from $99/mo required. Written proposal.",
    intro:
      "Business takes everything in Essentials and adds the pieces a growing company needs: more pages, a blog, forms that route leads where they belong, and speed and SEO work that makes the site earn its keep.",
    glance: [
      { label: "Pages", value: "Up to 10" },
      { label: "Revisions", value: "3 rounds" },
      { label: "Support", value: "60 days" },
    ],
    timeline: "4–6 weeks",
    process: wpProcess,
    fromYou: wpFromYou,
    goodToKnow: [
      {
        title: "Priced in a written proposal",
        description:
          "$2,000 is the starting price for the scope on this page. Extra pages and integrations are quoted in your proposal.",
      },
      wpHosting,
      ownership,
      {
        title: "Selling products?",
        description:
          "If you need a shopping cart and online payments, WordPress Commerce adds a full WooCommerce store.",
      },
    ],
    upgrade: {
      slug: "wordpress-commerce",
      reason: "Want to sell products online with a WooCommerce store?",
    },
    faqs: [
      {
        q: "How is Business different from Essentials?",
        a: "Business adds up to 10 pages instead of 5, a blog, quote and booking forms with lead routing, advanced SEO setup, speed optimization, three revision rounds, and 60 days of support.",
      },
      {
        q: "Can you migrate my existing blog and pages?",
        a: "Yes. We inventory your current content, move it across, and redirect every old URL so your search rankings carry over.",
      },
      {
        q: "Can my team publish without breaking the design?",
        a: "Yes. We build your design as reusable blocks and patterns, and give you a recorded walkthrough, so editors can add pages and posts that stay on-brand.",
      },
      {
        q: "Is a care plan really required?",
        a: "Yes. Every WordPress build includes a Maintenance Plan, starting with Steady at $99/mo, covering hosting on AWS, updates, backups, and security monitoring. Active is a good fit if you publish often.",
      },
    ],
  },
  /* ---------------------------------------------------------- */
  {
    slug: "wordpress-commerce",
    tier: "W3",
    name: "WordPress Commerce",
    pricePrefix: "Starting at",
    price: "$3,500",
    tagline: "Sell online on a platform you own.",
    description:
      "WordPress Commerce is a full WooCommerce store on top of a custom WordPress site: product pages, a cart and checkout, payments, shipping, and tax, set up and tested before launch. It's for businesses that want to sell online without paying a platform a cut of every order.",
    bestFor: [
      "Retailers and makers selling products",
      "businesses moving off a marketplace",
      "shops adding online ordering",
      "stores replacing an old WooCommerce site",
    ],
    badge: null,
    features: [
      {
        label: "WooCommerce store with up to 25 products set up",
        title: "WooCommerce store, up to 25 products",
        detail:
          "Product pages, categories, variations, and photos, entered and organized for you. Need more? Bulk import for larger catalogs is quoted in your proposal.",
      },
      {
        label: "Cart, checkout, and payments through Stripe or PayPal",
        title: "Cart, checkout, and payments",
        detail:
          "A fast checkout with the payment methods your customers expect, connected to your own Stripe or PayPal account, so the money goes straight to you.",
      },
      {
        label: "Shipping, tax, and order email setup",
        title: "Shipping, tax, and order emails",
        detail:
          "Shipping zones and rates, sales tax settings, and branded order confirmation emails, all configured and tested with real test orders.",
      },
      {
        label: "Up to 10 custom-designed pages plus a blog",
        title: "Up to 10 pages plus a blog",
        detail:
          "The marketing pages around your store: Home, About, shipping and returns, FAQs, and a blog, all designed to match your store.",
      },
      {
        label: "Custom block theme with your own design system",
        title: "Custom block theme and design system",
        detail:
          "Your colors, typography, and reusable blocks, so every product and page looks consistent and new ones are easy to add.",
      },
      {
        label: "Speed, security, and checkout testing",
        title: "Speed, security, and checkout testing",
        detail:
          "Caching and image tuning, payment-page security, and full test orders on phones and desktops before anything goes live.",
      },
      {
        label: "3 revision rounds and 90 days of support",
        title: "3 revision rounds, 90 days of support",
        detail:
          "Three structured rounds, then 90 days of post-launch fixes and questions at no extra cost, including help with your first real orders.",
      },
    ],
    cta: "Request a WordPress proposal",
    variant: "dark",
    headline: "WooCommerce stores for small businesses",
    linkLabel: "WooCommerce online store from $3,500",
    metaTitle: "WordPress Commerce: WooCommerce Store from $3,500",
    metaDescription:
      "A custom WooCommerce online store from $3,500 with up to 25 products, secure checkout, shipping and tax setup. Care plan from $99/mo required. Written proposal.",
    intro:
      "Commerce gives you a store you own. No monthly platform cut on every order, no lock-in, and a site that's designed around your products and brand rather than a shared storefront template.",
    glance: [
      { label: "Products", value: "Up to 25" },
      { label: "Revisions", value: "3 rounds" },
      { label: "Support", value: "90 days" },
    ],
    timeline: "6–8 weeks",
    process: wpProcess,
    fromYou: [
      ...wpFromYou,
      "Product names, descriptions, prices, and photos, ideally in a spreadsheet",
      "Your Stripe or PayPal account, and your shipping and tax details",
    ],
    goodToKnow: [
      {
        title: "Priced in a written proposal",
        description:
          "$3,500 is the starting price for the scope on this page. Larger catalogs, subscriptions, and custom integrations are quoted in your proposal.",
      },
      wpHosting,
      {
        title: "Payment processor fees",
        description:
          "Stripe and PayPal charge their own per-order processing fees, which are separate from our price. There's no extra platform fee on top of them.",
      },
      ownership,
    ],
    upgrade: null,
    faqs: [
      {
        q: "Why WooCommerce?",
        a: "It's the most widely used open-source store platform, you own it outright, and there are no per-order platform fees. It's a strong choice for small and mid-size catalogs.",
      },
      {
        q: "Can you move my store from another platform?",
        a: "Yes. We migrate your products and customers where the platform allows it, and redirect old URLs so search rankings carry over. The scope is confirmed in your proposal.",
      },
      {
        q: "What about security for payments?",
        a: "Card details are handled by Stripe or PayPal, not stored on your site. We also harden the site, require HTTPS, and keep it patched through your care plan.",
      },
      {
        q: "Is a care plan really required?",
        a: "Yes, and for a store it matters most. A Maintenance Plan covers hosting, updates, backups, and monitoring. We recommend Active or higher for stores taking regular orders.",
      },
    ],
  },
];

/** Every package that has a details page: the four tiers, then WordPress. */
export const allWebsitePackages: WebsitePackage[] = [...websitePackages, ...wordpressPackages];

export function getWebsitePackage(slug: string) {
  return allWebsitePackages.find((pkg) => pkg.slug === slug);
}
