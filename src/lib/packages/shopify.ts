/**
 * Shopify Services - Foundry Frame
 * ==================================
 * Shopify store builds (Launch, Growth, Custom Theme), the migration
 * add-on, and how Shopify stores fit the existing Maintenance Plans.
 * Every launch bundle can be built as a Shopify store instead of a
 * website (see lib/packages/launch.ts).
 *
 * Feeds the /packages/shopify page, the package builder (Shopify
 * foundations in lib/package-builder/catalog.ts), and the chat knowledge.
 * Update those together if prices change.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

export type ShopifyTier = {
  id: "shopify-launch" | "shopify-growth" | "shopify-custom";
  name: string;
  /** Starting price in USD. */
  price: number;
  priceLabel: string;
  pricePrefix: string | null;
  timeline: string;
  bestFor: string;
  summary: string;
  includes: string[];
  badge: string | null;
  /** URL slug for the tier's own page, /packages/shopify/<slug>. */
  slug: "launch" | "growth" | "custom-theme";
  /** One-line headline for the tier page and share image. */
  headline: string;
  metaTitle: string;
  metaDescription: string;
  /** Two short paragraphs for the top of the tier page. */
  intro: readonly string[];
  /** Questions answered on this tier's page (rendered with FAQPage schema). */
  faqs: ReadonlyArray<{ q: string; a: string }>;
};

export const SHOPIFY = {
  name: "Shopify Stores",
  href: "/packages/shopify",
  tagline: "Sell online, on the platform built for it.",
  metaTitle: "Shopify Store Design & Setup from $1,500",
  metaDescription:
    "Shopify stores designed and set up by Foundry Frame: Shopify Launch from $1,500, Shopify Growth from $3,500, custom themes, migrations, and monthly store care.",
  summary:
    "We design, set up, and launch Shopify stores for small businesses and product brands: Shopify Launch from $1,500, Shopify Growth from $3,500, and custom themes from $6,000, plus migrations and monthly care.",
} as const;

export const SHOPIFY_TIERS: ShopifyTier[] = [
  {
    id: "shopify-launch",
    name: "Shopify Launch",
    price: 1500,
    priceLabel: "$1,500",
    pricePrefix: "Starting at",
    timeline: "3–4 weeks",
    bestFor: "New product brands and makers opening their first store",
    summary: "A Shopify store styled to your brand, with up to 25 products loaded and ready to sell.",
    includes: [
      "A free or premium Shopify theme styled to your brand",
      "Up to 25 products and collections loaded",
      "Home, about, contact, FAQ, and policy pages",
      "Payments, shipping, taxes, and your domain set up",
      "Reviews and email sign-up apps installed",
      "Google Analytics 4 and Meta pixel",
      "A 1-hour training call and a recorded walkthrough",
    ],
    badge: null,
    slug: "launch",
    headline: "Your first Shopify store, styled to your brand and ready to sell",
    metaTitle: "Shopify Launch: Store Setup from $1,500",
    metaDescription:
      "Shopify Launch from $1,500: a Shopify store styled to your brand, up to 25 products loaded, payments, shipping, taxes and domain set up, live in 3–4 weeks.",
    intro: [
      "Shopify Launch is the fastest way to open your own online store. We style a Shopify theme to your brand, load up to 25 products, and set up payments, shipping, taxes and your domain, so you can take orders on day one.",
      "It's built for makers and new product brands moving off Etsy, Instagram DMs or market tables. The store lives in your own Shopify account, and you get a walkthrough so you can run it yourself.",
    ],
    faqs: [
      {
        q: "How much does Shopify Launch cost?",
        a: "Shopify Launch starts at $1,500. Shopify's own monthly plan and card fees are separate and paid directly to Shopify. You get a firm price in a written proposal before any work starts.",
      },
      {
        q: "How long does it take?",
        a: "Most Shopify Launch stores go live in 3–4 weeks, once we have your products, photos and logo.",
      },
      {
        q: "What if I have more than 25 products?",
        a: "Shopify Growth covers up to 100 products with filters, or we can quote extra product loading on Launch. If you're moving an existing store, the migration add-on moves up to 250 products for $750.",
      },
      {
        q: "Do I need a logo first?",
        a: "It helps. If you don't have one yet, the Ignite launch bundle builds your logo and brand from scratch and includes a Shopify Launch store.",
      },
    ],
  },
  {
    id: "shopify-growth",
    name: "Shopify Growth",
    price: 3500,
    priceLabel: "$3,500",
    pricePrefix: "Starting at",
    timeline: "5–7 weeks",
    bestFor: "Growing brands with a bigger catalog or a store that has outgrown its theme",
    summary: "Everything in Launch, with custom-designed sections, up to 100 products, and email flows.",
    includes: [
      "Everything in Shopify Launch",
      "Up to 100 products with collections and filters",
      "Custom-designed theme sections on Online Store 2.0",
      "Welcome and abandoned-cart email flows",
      "Subscriptions, bundles, or wholesale set up if you need them",
      "On-page SEO and a speed pass before launch",
    ],
    badge: "Most popular",
    slug: "growth",
    headline: "A bigger, faster Shopify store for brands that are growing",
    metaTitle: "Shopify Growth: Custom Store from $3,500",
    metaDescription:
      "Shopify Growth from $3,500: custom-designed theme sections, up to 100 products with filters, abandoned-cart emails, SEO and a speed pass. Live in 5–7 weeks.",
    intro: [
      "Shopify Growth is for brands with a bigger catalog, or a store that has outgrown its theme. It includes everything in Shopify Launch, plus custom-designed sections, up to 100 products with filters, and the email flows that bring shoppers back.",
      "We also set up subscriptions, bundles or wholesale if you need them, and finish with on-page SEO and a speed pass, so the store is ready to scale.",
    ],
    faqs: [
      {
        q: "How much does Shopify Growth cost?",
        a: "Shopify Growth starts at $3,500. Shopify's own monthly plan and app fees are separate and paid directly to Shopify. You get a firm price in writing before any work starts.",
      },
      {
        q: "How is Growth different from Launch?",
        a: "Launch styles a theme and loads up to 25 products. Growth adds custom-designed sections, up to 100 products with collections and filters, welcome and abandoned-cart emails, subscriptions or wholesale if needed, and an SEO and speed pass.",
      },
      {
        q: "Can you redesign my existing Shopify store?",
        a: "Yes. Growth works well for stores that have outgrown their theme. We keep your products, customers and orders, and rebuild the design around them.",
      },
      {
        q: "How long does it take?",
        a: "Most Shopify Growth stores launch in 5–7 weeks, depending on catalog size and any subscriptions or wholesale setup.",
      },
    ],
  },
  {
    id: "shopify-custom",
    name: "Shopify Custom Theme",
    price: 6000,
    priceLabel: "$6,000",
    pricePrefix: "Starting at",
    timeline: "8–12 weeks",
    bestFor: "Established brands that need a one-of-a-kind store or custom integrations",
    summary: "A Shopify theme designed and coded from scratch, scoped in a written proposal.",
    includes: [
      "A custom theme designed and coded for your brand",
      "Custom product pages, cart, and collection layouts",
      "Integrations with your POS, inventory, or fulfillment tools",
      "Large catalogs and B2B or wholesale pricing",
      "Accessibility and performance testing",
    ],
    badge: null,
    slug: "custom-theme",
    headline: "A one-of-a-kind Shopify theme, designed and coded from scratch",
    metaTitle: "Custom Shopify Theme Design from $6,000",
    metaDescription:
      "Custom Shopify theme design and development from $6,000: unique product and cart layouts, POS and inventory integrations, large catalogs and B2B pricing.",
    intro: [
      "A Custom Theme is a Shopify store designed and coded from scratch for your brand. Product pages, collections and the cart are laid out around how your customers shop, not around a template's limits.",
      "It's built for established brands that need integrations with POS, inventory or fulfillment tools, large catalogs, or B2B and wholesale pricing. Every custom theme is scoped in a written proposal.",
    ],
    faqs: [
      {
        q: "How much does a custom Shopify theme cost?",
        a: "Custom Shopify themes start at $6,000. The final price depends on the pages, integrations and catalog size, and you get it in a written proposal before any work starts.",
      },
      {
        q: "Why choose a custom theme over a premium one?",
        a: "A premium theme is a fast, solid start. A custom theme makes sense when your brand needs layouts, features or integrations a theme can't do cleanly, or when speed and accessibility matter at scale.",
      },
      {
        q: "Can you connect my POS, inventory or fulfillment tools?",
        a: "Yes. Integrations with your POS, inventory or fulfillment tools are part of the Custom Theme scope, and we test them end to end before launch.",
      },
      {
        q: "How long does it take?",
        a: "Most custom themes take 8–12 weeks from approved design to launch.",
      },
    ],
  },
];

/** A Shopify tier by its page slug (launch, growth, custom-theme). */
export function getShopifyTier(slug: string) {
  return SHOPIFY_TIERS.find((tier) => tier.slug === slug);
}

export const shopifyTierHref = (tier: Pick<ShopifyTier, "slug">) => `${SHOPIFY.href}/${tier.slug}`;

export const SHOPIFY_MIGRATION = {
  name: "Store migration",
  price: 750,
  priceLabel: "$750",
  summary:
    "Move up to 250 products, your customers, and order history from WooCommerce, Squarespace, Wix, Etsy, or BigCommerce, with redirects so you keep your search rankings. Bigger catalogs are quoted.",
} as const;

export const SHOPIFY_FAQS = [
  {
    q: "How much does a Shopify store cost?",
    a: "Shopify Launch starts at $1,500, Shopify Growth at $3,500, and a custom Shopify theme at $6,000. Moving an existing store is $750 for up to 250 products. Shopify's own plan is separate and paid to Shopify; most small stores start on the Basic plan.",
  },
  {
    q: "Do I pay Shopify separately?",
    a: "Yes. Your store runs on your own Shopify account, and you pay Shopify's monthly plan and card fees directly. We build the store for you and hand over full ownership at launch.",
  },
  {
    q: "Can I get a Shopify store in a launch bundle?",
    a: "Yes. Every launch bundle (Ignite, Velocity, Ascend, and Apex) can be built as a Shopify store instead of a website, with the same logo, brand kit, print kit, and launch support.",
  },
  {
    q: "Can you move my store from Etsy, WooCommerce, Wix, or Squarespace?",
    a: "Yes. Our migration add-on moves your products, customers, and order history, and sets up redirects so links and search rankings carry over.",
  },
  {
    q: "Who looks after the store after launch?",
    a: "Any of our Maintenance Plans (Steady from $99/mo, Active, or Elite) can cover a Shopify store: app and theme updates, product uploads, fixes, and monthly checks. Shopify hosts the store, so there's no separate hosting fee from us.",
  },
  {
    q: "Should I choose Shopify or a custom website?",
    a: "If selling products is the main job, Shopify is usually the right choice: inventory, checkout, and shipping are built in and easy to run yourself. If you mostly sell services and want leads, a custom website like The Spark is faster and simpler.",
  },
];
