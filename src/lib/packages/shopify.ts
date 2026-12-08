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
  },
];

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
