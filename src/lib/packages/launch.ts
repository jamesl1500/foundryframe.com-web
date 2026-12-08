/**
 * Launch Bundles - Foundry Frame
 * ================================
 * The four launch bundles (Ignite, Velocity, Ascend, Apex): a brand built
 * from scratch (logo suite, colors, icons, cover photos, templates), a
 * website or Shopify store, hosting, printed pieces, and months of
 * maintenance in one engagement. Feeds the /packages/launch overview and
 * each bundle's /packages/launch/[slug] details page.
 *
 * Every bundle includes a print kit at no extra cost (Print Starter, Pro,
 * or Complete; see lib/packages/print-shop.ts), and every bundle can be
 * built as a Shopify store instead of a website (lib/packages/shopify.ts). Names, prices, and timelines also appear in the chat
 * knowledge, the package builder catalog, the Founding Client page, and
 * funnels; update those together.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { PRINT_SHOP, findPrintKit, printKitText, type PrintKitId } from "@/lib/packages/print-shop";

type Item = {
  /** Shown as a bullet on the /packages/launch overview card. */
  label: string;
  /** Short heading on the details page. */
  title: string;
  /** Plain-English explanation on the details page. */
  detail: string;
  /** What part of the launch this covers. */
  group: "Website" | "Brand" | "Growth" | "Support";
  /** A page with more detail on this item. */
  href?: string;
};

type Faq = { q: string; a: string };

export type LaunchBundle = {
  slug: string;
  number: string;
  name: string;
  /** Null when the bundle is custom-priced. */
  pricePrefix: string | null;
  price: string;
  /** Starting price in dollars, for the Founding Client discount; null when custom-priced. */
  priceValue: number | null;
  tagline: string;
  description: string;
  badge: string | null;
  cta: string;
  /** The website package this bundle is built on. */
  websiteSlug: string;
  /** Search-friendly line shown under the name in the page's h1. */
  headline: string;
  /** Descriptive anchor text for links to this page from elsewhere on the site. */
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  bestFor: string[];
  items: Item[];
  glance: { label: string; value: string }[];
  timeline: string;
  process: { step: string; description: string }[];
  fromYou: string[];
  goodToKnow: { title: string; description: string }[];
  /** The next bundle up, and why someone would move to it. */
  upgrade: { slug: string; reason: string } | null;
  faqs: Faq[];
};

/** Every launch bundle includes a print kit; on its own each kit is a paid add-on. */
function printKitIncluded(id: PrintKitId, extra = ""): Item {
  const kit = findPrintKit(id);
  const contents = printKitText(kit);
  return {
    label: `${kit.name} kit: ${contents}, designed and printed`,
    title: `${kit.name} kit, included`,
    detail: `We design and print ${contents} in your new brand, proof every piece with you, and ship them to your door, at no additional cost.${extra} You keep the print-ready files for reorders.`,
    group: "Brand",
    href: PRINT_SHOP.href,
  };
}

/** Every launch bundle can be built as a Shopify store instead of a website. */
const shopifyChoice = {
  title: "Website or Shopify store",
  description:
    "Selling products? Every bundle can be built as a Shopify store instead of a website, with the same brand, print kit, and launch support. Shopify's own monthly plan is paid to Shopify.",
};

const ownership = {
  title: "You own everything",
  description:
    "After final payment, the website code, design files, logo and brand files, and content are yours. No vendor lock-in.",
};

const oneTeam = {
  title: "One team, one timeline",
  description:
    "Brand, website, and launch work are planned together and handled by James from start to finish, so nothing gets lost between vendors.",
};

export const launchBundles: LaunchBundle[] = [
  /* ---------------------------------------------------------- */
  {
    slug: "ignite",
    number: "01",
    name: "Ignite",
    pricePrefix: "Starting at",
    price: "$2,500",
    priceValue: 2500,
    tagline: "Start a brand from scratch, in one move.",
    description:
      "Starting a business is hard enough. Building a brand shouldn't take five vendors and six months. Ignite creates your brand from nothing: a logo suite, colors, fonts, icons, and social cover photos, then a custom website or Shopify store, hosting, and business cards, envelopes, and brochures in hand, all delivered in one engagement.",
    badge: null,
    cta: "Light the fuse — get started",
    websiteSlug: "spark",
    headline: "A brand from scratch, a website or Shopify store, and print for new businesses",
    linkLabel: "Brand + website bundle from $2,500",
    metaTitle: "Ignite: Brand + Website Bundle from $2,500",
    metaDescription:
      "Ignite builds a brand from scratch: logo suite, colors, icons, social covers, a 5-page website or Shopify store, hosting, and business cards. From $2,500.",
    intro:
      "We design your logo and brand basics first, then build your website, social profiles, and print pieces around them, so everything a customer sees on day one looks like it came from the same business.",
    bestFor: [
      "New businesses launching",
      "Side hustles going official",
      "Local service providers",
      "Businesses without a logo yet",
    ],
    items: [
      {
        label: "The Spark 5-page custom website, or a Shopify Launch store",
        title: "The Spark website (or a Shopify store)",
        detail:
          "Up to 5 custom-designed pages, built mobile-first with a contact form, Google Maps, on-page SEO, and Google Analytics. Selling products? We build a Shopify Launch store instead, with up to 25 products loaded.",
        group: "Website",
        href: "/packages/website/spark",
      },
      {
        label: "Logo suite (3 concept directions, 2 revision rounds): primary, secondary, icon mark, and favicon",
        title: "Logo suite",
        detail:
          "Three distinct logo directions to choose from, two rounds of refinement on the one you pick, and a full suite: primary and secondary logos, an icon mark, a favicon, and one-color versions, in every file format you'll need.",
        group: "Brand",
        href: "/services/branding",
      },
      {
        label: "Brand starter kit: color palette, 2 brand fonts, 6 custom icons, and a one-page brand sheet",
        title: "Brand starter kit",
        detail:
          "Your color palette (with hex, RGB, and CMYK values), two brand fonts, six custom icons for your services, a tagline, an email signature, and a one-page brand sheet that keeps it all consistent.",
        group: "Brand",
      },
      printKitIncluded("starter"),
      {
        label: "Social profiles set up with custom cover photos on up to 3 platforms",
        title: "Social profiles + cover photos",
        detail:
          "Up to 3 platforms set up or cleaned up with your new logo, custom-designed cover photos, bio, contact details, and a link back to your website, so every profile matches.",
        group: "Growth",
      },
      {
        label: "Domain registration and hosting configuration",
        title: "Domain & hosting setup",
        detail:
          "We register or connect your domain and set up hosting on Vercel with SSL, so your site is live at your own address with the padlock in the browser bar.",
        group: "Support",
      },
      {
        label: "1 month of Steady maintenance and hosting included",
        title: "1 month of Steady maintenance",
        detail:
          "For your first month after launch, we host your site on Vercel and handle updates, security monitoring, uptime checks, and backups. After that, you can continue on any plan.",
        group: "Support",
        href: "/packages/maintenance",
      },
    ],
    glance: [
      { label: "Brand", value: "Logo suite + starter kit" },
      { label: "Website", value: "The Spark or Shopify" },
      { label: "Print", value: "Print Starter" },
      { label: "Maintenance", value: "1 month" },
    ],
    timeline: "6–8 weeks",
    process: [
      {
        step: "Written proposal",
        description:
          "Tell us about your business in a short form and you get a written proposal with the scope, price, and timeline. No call needed, though a 15-minute call is there if you want one.",
      },
      {
        step: "Brand kickoff",
        description:
          "A short questionnaire about your business, your style, and brands you like. We use it to design three distinct logo directions.",
      },
      {
        step: "Logo refinement",
        description:
          "You pick a direction and we refine it over two rounds, then build out your logo suite, colors, fonts, icons, and brand sheet.",
      },
      {
        step: "Website design & build",
        description:
          "We design and hand-code your 5-page Spark website around your new logo, with your contact form, map, SEO, and analytics set up.",
      },
      {
        step: "Print, profiles & launch",
        description:
          "Your print pieces are proofed and printed, your social profiles get their cover photos, and we connect your domain and hosting and take the site live.",
      },
      {
        step: "Your first month of care",
        description:
          "Steady maintenance covers your first month after launch while you settle in.",
      },
    ],
    fromYou: [
      "Your business name and any tagline ideas",
      "A few logos or brands you like (and ones you don't)",
      "Text for each page. Rough notes are a fine place to start.",
      "Photos of your work, team, or location",
      "Access to your social accounts and domain, if you already have them",
      "One decision-maker for logo and design reviews",
    ],
    goodToKnow: [
      {
        title: "Brand first, then everything else",
        description:
          "The website, social profiles, and print pieces are all designed from your finished brand, so they match from day one instead of being stitched together later.",
      },
      shopifyChoice,
      oneTeam,
      ownership,
      {
        title: "After your first month",
        description:
          "Continue on Steady from $99/mo, or any other Maintenance Plan, to keep your site updated, monitored, and backed up.",
      },
    ],
    upgrade: {
      slug: "velocity",
      reason: "Need a full brand identity, a CMS, and an SEO plan?",
    },
    faqs: [
      {
        q: "What's the difference between Ignite and The Spark?",
        a: "The Spark is the 5-page website on its own, from $1,500. Ignite builds a whole brand around it: a logo suite, colors, fonts, icons, social cover photos, domain and hosting setup, a month of maintenance, and the Print Starter kit, so a new business can launch everything at once.",
      },
      {
        q: "Can Ignite be a Shopify store instead of a website?",
        a: "Yes. If you sell products, we build a Shopify Launch store with up to 25 products instead of The Spark, with the same brand kit and print pieces. Shopify's monthly plan is paid directly to Shopify.",
      },
      {
        q: "I already have a logo. Do I need Ignite?",
        a: "Probably not. If you're happy with your logo, The Spark website package may be all you need. If your logo needs a refresh, Ignite is the simpler way to do both together.",
      },
      {
        q: "How long does Ignite take?",
        a: "Most Ignite projects launch in 6–8 weeks: the logo comes first, then the website. Your written proposal includes a specific timeline.",
      },
      {
        q: "Which social platforms do you set up?",
        a: "Up to 3 platforms of your choice, such as Facebook, Instagram, and LinkedIn. We'll recommend the ones your customers actually use.",
      },
      {
        q: "What happens after the included month of maintenance?",
        a: "You can continue on Steady from $99/mo, upgrade to Active or Elite, or bring us in as needed.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "velocity",
    number: "02",
    name: "Velocity",
    pricePrefix: "Starting at",
    price: "$3,500",
    priceValue: 3500,
    tagline: "Everything a real business needs to compete online.",
    description:
      "Velocity is a complete brand launch for businesses that are serious from day one. In a single engagement, you get a full brand identity (logo suite, positioning, voice, icons, templates, and guidelines), a 10-page website or Shopify store, the Print Pro kit, a roadmap for search visibility, and three months of Active Maintenance — all handled by one team, on one timeline.",
    badge: "Recommended",
    cta: "Start with Velocity",
    websiteSlug: "blueprint",
    headline: "A full brand identity, a 10-page website or Shopify store, print, and SEO strategy",
    linkLabel: "Full brand identity + website bundle from $3,500",
    metaTitle: "Velocity: Full Brand Identity + Website from $3,500",
    metaDescription:
      "Velocity builds a full brand identity, a 10-page website with CMS or a Shopify store, the Print Pro kit, an SEO audit and plan, and 3 months of maintenance.",
    intro:
      "We start with research, looking at your competitors and your search landscape, then build a brand and a website designed to win in that market, and give you a 90-day plan for what to publish next.",
    bestFor: [
      "Established small businesses",
      "Growing brands building credibility",
      "Service companies with multiple offerings",
      "Businesses investing in SEO",
    ],
    items: [
      {
        label: "The Blueprint 10-page custom website with CMS, or a Shopify Growth store",
        title: "The Blueprint website (or a Shopify store)",
        detail:
          "Up to 10 custom pages on your own design system, with a CMS so you can edit content, a blog, advanced SEO, and GA4 conversion tracking. Selling products? We build a Shopify Growth store instead, with up to 100 products and email flows.",
        group: "Website",
        href: "/packages/website/blueprint",
      },
      {
        label: "Full brand identity: logo suite (4 concepts, 3 rounds), palette, typography, 12 custom icons, brand guidelines PDF",
        title: "Full brand identity",
        detail:
          "A logo suite chosen from four directions, your color palette and typography system, 12 custom icons, and a brand guidelines PDF so your team and any future vendors use the brand consistently.",
        group: "Brand",
        href: "/services/branding",
      },
      {
        label: "Positioning, tagline, and brand voice",
        title: "Positioning & brand voice",
        detail:
          "Who you serve, how you're different, a tagline, and a short guide to how your brand sounds, so your website, posts, and print all speak the same way.",
        group: "Brand",
      },
      {
        label: "Cover photos for 5 social platforms, 10 editable social post templates, and business document templates",
        title: "Social covers & templates",
        detail:
          "Custom cover photos and profile images for up to 5 platforms, 10 editable social post templates, an email signature, branded letter and invoice templates, and one signage design (storefront sign, yard sign, banner, or vehicle decal).",
        group: "Brand",
      },
      printKitIncluded("pro"),
      {
        label: "SEO audit + 90-day keyword strategy and content roadmap",
        title: "SEO audit + 90-day strategy",
        detail:
          "An audit of where you stand in search today, the keywords worth targeting, and a 90-day content roadmap that says what to publish and when.",
        group: "Growth",
      },
      {
        label: "Google Analytics 4 and Google Search Console setup and verification",
        title: "GA4 + Search Console",
        detail:
          "Analytics and Search Console set up and verified, so you can see who visits, how they found you, and which searches you show up for.",
        group: "Growth",
      },
      {
        label: "Competitor analysis report (top 5 competitors in your market)",
        title: "Competitor analysis",
        detail:
          "A report on your top 5 competitors: how they position themselves, what their sites do well, and the gaps your brand and website can fill.",
        group: "Growth",
      },
      {
        label: "3 months of Active Maintenance",
        title: "3 months of Active maintenance",
        detail:
          "Bi-weekly updates, weekly backups, security monitoring, a developer hour each month, and up to 2 content updates a month for your first 3 months.",
        group: "Support",
        href: "/packages/maintenance",
      },
    ],
    glance: [
      { label: "Brand", value: "Full identity + voice" },
      { label: "Website", value: "The Blueprint or Shopify" },
      { label: "Print", value: "Print Pro" },
      { label: "Maintenance", value: "3 months" },
    ],
    timeline: "8–12 weeks",
    process: [
      {
        step: "Written proposal",
        description:
          "Tell us about your business in a short form and you get a written proposal with the scope, price, and timeline. No call needed, though a 15-minute call is there if you want one.",
      },
      {
        step: "Research",
        description:
          "Competitor analysis and an SEO audit, so the brand and site are designed around your real market, not guesses.",
      },
      {
        step: "Brand identity",
        description:
          "Logo, color palette, and typography system, refined with your feedback, then documented in your brand guidelines.",
      },
      {
        step: "Website design",
        description:
          "Sitemap and a design system built on your new brand, then the homepage and key pages, with three revision rounds.",
      },
      {
        step: "Build, CMS & tracking",
        description:
          "We hand-code the site, connect the CMS, load your content, and set up GA4 and Search Console.",
      },
      {
        step: "Launch & the first 90 days",
        description:
          "Launch, a recorded CMS walkthrough, your 90-day keyword and content roadmap, and three months of Active maintenance.",
      },
    ],
    fromYou: [
      "Any existing logo or brand materials, even if they're being replaced",
      "The competitors you watch most closely",
      "Content or notes for each page",
      "Photos of your work, team, products, or location",
      "Access to your domain and any existing analytics",
      "Stakeholders available for brand and design reviews",
    ],
    goodToKnow: [
      {
        title: "Research first",
        description:
          "The competitor analysis and SEO audit come before design, so your positioning, brand, and pages are shaped by what will actually win in your market.",
      },
      shopifyChoice,
      oneTeam,
      ownership,
      {
        title: "After three months",
        description:
          "Continue on Active from $249/mo, or switch to Steady or Elite, to keep the site updated and moving forward.",
      },
    ],
    upgrade: {
      slug: "ascend",
      reason: "Want paid ads and social media running from launch day?",
    },
    faqs: [
      {
        q: "Why do you recommend Velocity?",
        a: "It covers what most established small businesses need in one go: a brand that looks the part, a website you can edit yourself, and a clear plan for showing up in search.",
      },
      {
        q: "What's the difference between Velocity and The Blueprint?",
        a: "The Blueprint is the 10-page website on its own, from $2,500. Velocity adds a full brand identity with positioning, icons, templates, and guidelines, an SEO audit and 90-day strategy, competitor analysis, GA4 and Search Console setup, 3 months of Active maintenance, and the Print Pro kit at no extra cost.",
      },
      {
        q: "Can Velocity be a Shopify store instead of a website?",
        a: "Yes. We build a Shopify Growth store with up to 100 products, custom sections, and email flows instead of The Blueprint, with the same brand identity and print kit.",
      },
      {
        q: "How long does Velocity take?",
        a: "Most Velocity projects launch in 8–12 weeks, with research and branding first and the website after. Your written proposal includes a specific timeline.",
      },
      {
        q: "Do you write the content in the 90-day roadmap?",
        a: "The roadmap says what to publish and when. If you'd like us to write it, our Marketing Packages include SEO blog posts every month.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "ascend",
    number: "03",
    name: "Ascend",
    pricePrefix: "Starting at",
    price: "$4,750",
    priceValue: 4750,
    tagline: "Build the machine. Turn it on. Watch it grow.",
    description:
      "Ascend is for brands that want to launch big. A complete brand system (identity, packaging and labels, signage, a pitch deck, and photo direction), a 20-page website or Shopify store, the Print Complete kit, ads, social media, and maintenance, all aligned and all pulling in the same direction while your competitors juggle five different vendors.",
    badge: null,
    cta: "Build with Ascend",
    websiteSlug: "architect",
    headline: "A complete brand system, a growth website or Shopify store, ads, and social media",
    linkLabel: "Brand system, website & ads bundle from $4,750",
    metaTitle: "Ascend: Brand System, Website & Ads from $4,750",
    metaDescription:
      "Ascend launches a complete brand system with packaging and print, a 20-page website or Shopify store, paid ads, 3 months of social, and 6 months of care.",
    intro:
      "Your website, landing page, ads, and social media launch together and report into one place, so you can see which channel brings in customers from the first month.",
    bestFor: [
      "Growth-stage companies",
      "E-commerce brands",
      "Businesses launching with paid ads",
      "Teams tired of juggling several vendors",
    ],
    items: [
      {
        label: "The Architect 20-page growth website, or a Shopify Growth store with custom sections",
        title: "The Architect website (or a Shopify store)",
        detail:
          "Up to 20 pages with a reusable section library, e-commerce, CRM and email integrations, and a 90+ Lighthouse performance target. Product brands can choose a Shopify Growth store with custom-designed sections instead.",
        group: "Website",
        href: "/packages/website/architect",
      },
      {
        label: "Complete brand system: logo suite (5 concepts), positioning and voice, 20 custom icons, style guide with photo direction",
        title: "Complete brand system",
        detail:
          "A logo suite chosen from five directions, colors, typography, positioning and voice, 20 custom icons, and a visual style guide covering photography and layout, so your ads, social posts, packaging, and site all look like one brand.",
        group: "Brand",
        href: "/services/branding",
      },
      {
        label: "Packaging or product label design (up to 3 products), 3 signage designs, and a pitch deck template",
        title: "Packaging, signage & pitch deck",
        detail:
          "Packaging or label designs for up to 3 products, three signage designs (storefront, banner, yard sign, or vehicle), a branded pitch or presentation deck template, cover photos for 5 platforms, and 20 social post templates.",
        group: "Brand",
      },
      printKitIncluded("complete"),
      {
        label: "Landing page + paid advertising funnel (Google Ads or Meta Ads)",
        title: "Landing page + ad funnel",
        detail:
          "A dedicated landing page and the ad funnel that feeds it, on Google Ads or Meta Ads, built around one clear offer.",
        group: "Growth",
        href: "/services/advertising",
      },
      {
        label: "Paid ad campaign setup, targeting, and first-month optimization",
        title: "Ad campaign setup & optimization",
        detail:
          "Campaign structure, audiences, conversion tracking, and a first month of adjustments based on real results.",
        group: "Growth",
      },
      {
        label: "Social media management — 3 months (3 platforms, 12 posts/month)",
        title: "3 months of social media",
        detail:
          "We create and schedule 12 posts a month across 3 platforms for your first 3 months, in your new brand.",
        group: "Growth",
        href: "/services/social-media",
      },
      {
        label: "Monthly performance reporting across all channels",
        title: "Monthly reporting",
        detail:
          "One plain-English report each month covering your website, ads, and social, with what's working and what we'll change.",
        group: "Growth",
      },
      {
        label: "6 months of Active Maintenance",
        title: "6 months of Active maintenance",
        detail:
          "Bi-weekly updates, weekly backups, security monitoring, a developer hour each month, and up to 2 content updates a month for 6 months.",
        group: "Support",
        href: "/packages/maintenance",
      },
    ],
    glance: [
      { label: "Brand", value: "Complete brand system" },
      { label: "Website", value: "The Architect or Shopify" },
      { label: "Print", value: "Print Complete" },
      { label: "Growth", value: "Ads + social" },
    ],
    timeline: "10–14 weeks",
    process: [
      {
        step: "Written proposal",
        description:
          "Tell us about your business in a short form and you get a written proposal with the scope, price, and timeline. No call needed, though a 15-minute call is there if you want one.",
      },
      {
        step: "Strategy brief",
        description:
          "A questionnaire on your customers, competitors, offer, and budget, answered in a written strategy brief with a recorded walkthrough, so the brand, site, and campaigns share one plan.",
      },
      {
        step: "Brand & style guide",
        description:
          "Your brand identity and visual style guide, ready before design starts on the site and ads.",
      },
      {
        step: "Website & landing page",
        description:
          "We design and build The Architect site and your campaign landing page, with integrations and tracking in place.",
      },
      {
        step: "Campaign & social setup",
        description:
          "Ad accounts, audiences, and creative, plus your first month of social content, prepared and approved before launch.",
      },
      {
        step: "Launch & grow",
        description:
          "Site, ads, and social go live together. Then monthly reporting, ad optimization, and maintenance keep it improving.",
      },
    ],
    fromYou: [
      "Brand materials, if any, and examples of brands you admire",
      "Your offer, pricing, and the customers you want more of",
      "Product data if you're selling online",
      "Admin access to ad, social, CRM, and email accounts",
      "A monthly ad budget",
      "A point person who can approve ads and posts quickly",
    ],
    goodToKnow: [
      {
        title: "Ad spend is separate",
        description:
          "The bundle covers setting up and managing your campaigns. The ad budget itself is paid directly to Google or Meta.",
      },
      shopifyChoice,
      oneTeam,
      ownership,
      {
        title: "After the included months",
        description:
          "Continue social media or ads management through our Marketing Packages, and maintenance on any plan.",
      },
    ],
    upgrade: {
      slug: "apex",
      reason: "Need a client portal, ongoing SEO, and quarterly strategy reviews?",
    },
    faqs: [
      {
        q: "Is the ad budget included?",
        a: "No. Ascend covers strategy, setup, creative, and the first month of optimization. Your ad spend is paid directly to Google or Meta, and we'll recommend a budget in your strategy brief.",
      },
      {
        q: "Can Ascend be a Shopify store?",
        a: "Yes. Product brands can choose a Shopify Growth store with custom-designed sections instead of The Architect, with packaging and label design, the Print Complete kit, and ads pointed straight at your products.",
      },
      {
        q: "Google Ads or Meta Ads?",
        a: "The funnel is built on one of them, whichever fits your customers best. Search-driven businesses usually start with Google; visual products and local audiences often do better on Meta.",
      },
      {
        q: "How long does Ascend take?",
        a: "Most Ascend projects launch in 10–14 weeks. Social media and ads start with the launch, and your included months run from there.",
      },
      {
        q: "What happens after the 3 months of social media?",
        a: "You can keep going with one of our Marketing Packages, which cover social media, SEO, and ads management, or take it in-house with the content and brand guide we've built.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "apex",
    number: "04",
    name: "Apex",
    pricePrefix: null,
    price: "Custom",
    priceValue: null,
    tagline: "Total digital command. Nothing left undone.",
    description:
      "Apex is our most comprehensive engagement — for companies that want complete command of their digital presence. An enterprise-grade website, custom application feature, full brand strategy workshop, SEO, paid ads, and a full year of Elite Maintenance. Apex clients don't shop for services. They invest in outcomes.",
    badge: "Full Service",
    cta: "Reserve a strategy session",
    websiteSlug: "monument",
    headline: "An enterprise website, custom portal, and a year of growth",
    linkLabel: "Full-service launch bundle, custom-priced",
    metaTitle: "Apex: Full-Service Digital Launch Bundle",
    metaDescription:
      "Apex: an enterprise website, a custom web app or client portal, brand strategy, 6 months of SEO, 3 months of ads, and 12 months of Elite maintenance.",
    intro:
      "Apex is a year-long partnership: a brand strategy and enterprise website to start, then SEO, paid ads, and quarterly strategy reviews with James to keep it growing.",
    bestFor: [
      "Enterprise and multi-location organizations",
      "Regional or national brands",
      "Regulated industries",
      "Businesses replacing a legacy platform",
    ],
    items: [
      {
        label: "The Monument — enterprise custom website",
        title: "The Monument website",
        detail:
          "No page limits, custom API integrations, multi-language and multi-location support, and WCAG 2.1 AA accessibility.",
        group: "Website",
        href: "/packages/website/monument",
      },
      {
        label: "Custom web application feature or client portal",
        title: "Custom app feature or client portal",
        detail:
          "A logged-in portal, booking system, or custom tool built into your site, scoped around how your customers or team actually work.",
        group: "Website",
      },
      {
        label: "Full brand strategy workshop, competitive positioning, and a complete brand system",
        title: "Brand strategy workshop",
        detail:
          "Working sessions with your leadership on positioning, messaging, and how you stand apart from competitors, before any design begins.",
        group: "Brand",
        href: "/services/strategy",
      },
      printKitIncluded("complete", " Need more pieces or locations? Larger and multi-location runs are quoted in your proposal."),
      {
        label: "6 months of ongoing SEO (technical, content, and link building)",
        title: "6 months of SEO",
        detail:
          "Technical fixes, content, and link building every month for 6 months, so the new site keeps climbing after launch.",
        group: "Growth",
      },
      {
        label: "3 months of paid ads management (Google + Meta)",
        title: "3 months of ads management",
        detail:
          "Google and Meta campaigns set up, managed, and optimized for 3 months, with conversion tracking tied to your site.",
        group: "Growth",
        href: "/services/advertising",
      },
      {
        label: "12 months of Elite Maintenance",
        title: "12 months of Elite maintenance",
        detail:
          "Weekly updates, daily backups, 3 developer hours and up to 6 content updates a month, emergency recovery, and priority support for a full year.",
        group: "Support",
        href: "/packages/maintenance",
      },
      {
        label: "Quarterly strategy review sessions",
        title: "Quarterly strategy reviews",
        detail:
          "Every quarter we review results across the site, SEO, and ads with you and agree on the next quarter's priorities.",
        group: "Support",
      },
    ],
    glance: [
      { label: "Brand", value: "Strategy + full system" },
      { label: "Website", value: "The Monument" },
      { label: "Print", value: "Print Complete" },
      { label: "Growth", value: "SEO + ads + 12 months care" },
    ],
    timeline: "12–16 weeks",
    process: [
      {
        step: "Discovery & strategy workshop",
        description:
          "Working sessions with your stakeholders on goals, systems, positioning, and compliance needs.",
      },
      {
        step: "Scope & proposal",
        description:
          "A detailed scope, team, timeline, and price, including the portal or app feature, shaped around what we learned.",
      },
      {
        step: "Brand positioning & architecture",
        description:
          "Positioning and messaging, information architecture, integration plans, and the portal's requirements, approved before design.",
      },
      {
        step: "Design & build in phases",
        description:
          "The website and app feature designed and built in planned phases, with accessibility and cross-browser testing at each stage.",
      },
      {
        step: "Launch",
        description:
          "A coordinated launch with documentation and training for your team. SEO and ads start from launch.",
      },
      {
        step: "The growth year",
        description:
          "SEO, ads, Elite maintenance, and quarterly strategy reviews, all led by James.",
      },
    ],
    fromYou: [
      "An executive sponsor and a day-to-day point of contact",
      "Brand guidelines and an inventory of existing content",
      "Documentation and access for systems we'll integrate",
      "Any compliance, legal, or accessibility requirements",
      "Admin access to ad and analytics accounts, and a monthly ad budget",
      "Stakeholders available for workshops and reviews",
    ],
    goodToKnow: [
      {
        title: "Scoped after discovery",
        description:
          "Apex is custom-priced. The portal or app feature and your integrations shape the number, which you'll get after the discovery workshop. Milestone payments are available.",
      },
      {
        title: "Ad spend is separate",
        description:
          "Ads management is included; the ad budget itself is paid directly to Google and Meta.",
      },
      ownership,
      oneTeam,
    ],
    upgrade: null,
    faqs: [
      {
        q: "How is Apex priced?",
        a: "Apex is custom-priced. The price depends on the scope of the custom app feature or portal and your integrations, and comes in a detailed proposal after the discovery workshop.",
      },
      {
        q: "What kind of app feature or portal can you build?",
        a: "Common examples are client portals with logins and documents, booking and scheduling tools, quote calculators, and dashboards. We scope it around how your customers or team work.",
      },
      {
        q: "How long does Apex take?",
        a: "The launch typically takes 12–16 weeks. SEO is included for 6 months, ads management for 3 months, and Elite maintenance with quarterly reviews continues through the year.",
      },
      {
        q: "What happens after the first year?",
        a: "You can continue with Elite maintenance and a Marketing Package, move to a custom monthly retainer, or take the site in-house using the documentation and training we provide.",
      },
    ],
  },
];

export function getLaunchBundle(slug: string) {
  return launchBundles.find((bundle) => bundle.slug === slug);
}
