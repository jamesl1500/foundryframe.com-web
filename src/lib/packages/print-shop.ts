/**
 * Print Shop Add-On - Foundry Frame
 * ===================================
 * The Print Shop add-on: for a flat $150 on top of a website, maintenance,
 * or marketing package, we design and print business cards, postcards,
 * custom envelopes (#10 and A6), and tri-fold brochures that match the
 * brand on your new website. Every launch bundle includes it at no extra
 * cost (see lib/packages/launch.ts). Paired
 * with The Spark, it's the simplest way to launch online and in print at
 * the same time.
 *
 * Feeds the /packages/print-shop page, the PrintShopAddOn panel on every
 * package page, the package builder add-on, and the chat knowledge.
 * Update the price and included quantities there too
 * (lib/package-builder/catalog.ts, lib/chat/knowledge.ts) if they change.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

export const PRINT_SHOP = {
  name: "Print Shop",
  slug: "print-shop",
  href: "/packages/print-shop",
  /** Flat add-on price in USD, on top of any package except a launch bundle (included there). */
  price: 150,
  priceLabel: "$150",
  badge: "New",
  tagline: "Your brand, in their hands.",
  /** Larger runs are custom-priced, starting at this amount (USD). */
  largerRunsFrom: 150,
  largerRunsLabel: "$150",
  summary:
    "Add Print Shop to any package for $150, or get it free with any launch bundle. We design and print 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, to match your new brand.",
  metaTitle: "Print Shop: Business Cards & Brochures, $150",
  metaDescription:
    "Add Print Shop to any Foundry Frame package for $150: 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, designed and printed.",
} as const;

/**
 * Print kits. Starter is the $150 Print Shop add-on (and what Ignite includes);
 * Pro and Complete come with Velocity and Ascend/Apex, or can be added to any
 * package. Printing is done by a trade printer and shipped blind to the client.
 */
export type PrintKitId = "starter" | "pro" | "complete";

export type PrintKit = {
  id: PrintKitId;
  name: string;
  /** Add-on price in USD when it isn't part of a bundle. */
  price: number;
  priceLabel: string;
  /** Launch bundles that include this kit. */
  includedIn: string[];
  contents: { quantity: number; item: string }[];
};

export const PRINT_KITS: PrintKit[] = [
  {
    id: "starter",
    name: "Print Starter",
    price: 150,
    priceLabel: "$150",
    includedIn: ["Ignite"],
    contents: [
      { quantity: 100, item: "business cards" },
      { quantity: 50, item: "custom #10 envelopes" },
      { quantity: 50, item: "tri-fold brochures" },
    ],
  },
  {
    id: "pro",
    name: "Print Pro",
    price: 350,
    priceLabel: "$350",
    includedIn: ["Velocity"],
    contents: [
      { quantity: 250, item: "business cards" },
      { quantity: 100, item: "custom #10 envelopes" },
      { quantity: 100, item: "sheets of letterhead" },
      { quantity: 100, item: "tri-fold brochures" },
      { quantity: 100, item: "postcards or flyers" },
      { quantity: 50, item: "stickers or labels" },
    ],
  },
  {
    id: "complete",
    name: "Print Complete",
    price: 595,
    priceLabel: "$595",
    includedIn: ["Ascend", "Apex"],
    contents: [
      { quantity: 500, item: "business cards" },
      { quantity: 250, item: "custom #10 envelopes" },
      { quantity: 250, item: "sheets of letterhead" },
      { quantity: 250, item: "tri-fold brochures" },
      { quantity: 250, item: "postcards or flyers" },
      { quantity: 100, item: "stickers or labels" },
      { quantity: 50, item: "A6 thank-you cards with envelopes" },
      { quantity: 25, item: "presentation folders" },
      { quantity: 1, item: "vinyl banner" },
    ],
  },
];

export function findPrintKit(id: PrintKitId) {
  return PRINT_KITS.find((kit) => kit.id === id)!;
}

/** "250 business cards, 100 custom #10 envelopes, and 1 vinyl banner" */
export function printKitText(kit: PrintKit) {
  return kit.contents
    .map(({ quantity, item }, i) => `${i === kit.contents.length - 1 ? "and " : ""}${quantity} ${item}`)
    .join(", ");
}

/** More pieces we design and print on request, quoted before anything is printed. */
export const PRINT_EXTRAS = [
  "door hangers",
  "menus",
  "rack cards",
  "yard signs",
  "A-frame sign inserts",
  "vinyl banners",
  "vehicle magnets",
  "window decals",
  "product labels and stickers",
  "presentation folders",
  "notepads",
  "gift cards",
] as const;

/** Minimum quantities every $150 Print Shop order includes. */
export const PRINT_SHOP_INCLUDED = [
  { quantity: 100, item: "business cards" },
  { quantity: 50, item: "custom #10 envelopes" },
  { quantity: 50, item: "tri-fold brochures" },
] as const;

/** "100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures" */
export const PRINT_SHOP_INCLUDED_TEXT = PRINT_SHOP_INCLUDED.map(
  ({ quantity, item }, i) =>
    `${i === PRINT_SHOP_INCLUDED.length - 1 ? "and " : ""}${quantity} ${item}`,
).join(", ");

/** One line on going past the included quantities. */
export const PRINT_SHOP_LARGER_RUNS = `Need more? Larger runs are custom-priced, starting at ${PRINT_SHOP.largerRunsLabel}.`;

export type PrintItem = {
  name: string;
  /** Short spec shown on a chip. */
  spec: string;
  /** Quantity included in the $150, when there is a set minimum. */
  included?: string;
  description: string;
};

export const PRINT_ITEMS: PrintItem[] = [
  {
    name: "Business cards",
    spec: "Standard 3.5 × 2 in",
    included: "100 included",
    description:
      "Two-sided cards with your logo, contact details, and a QR code to your new site, so every handshake ends on your homepage.",
  },
  {
    name: "Postcards",
    spec: "Mailers & leave-behinds",
    description:
      "Direct-mail postcards and counter leave-behinds for announcing your launch, a grand opening, a seasonal offer, or a new service.",
  },
  {
    name: "Custom envelopes",
    spec: "#10 and A6",
    included: "50 #10 envelopes included",
    description:
      "Branded #10 business envelopes for invoices and letters, and A6 envelopes for thank-you notes, invitations, and cards.",
  },
  {
    name: "Tri-fold brochures",
    spec: "Letter-size, six panels",
    included: "50 included",
    description:
      "A six-panel brochure that walks customers through your services, pricing, and story, written and laid out to match your site.",
  },
  {
    name: "Letterhead",
    spec: "Letter-size, on your brand",
    description:
      "Branded letterhead for quotes, letters, and invoices, matched to your envelopes and business cards. Included in Print Pro and Print Complete.",
  },
  {
    name: "Stickers & labels",
    spec: "Packaging, products, mailers",
    description:
      "Logo stickers and product labels for packaging, bags, and mailers, so even a shipped order looks like your brand. Included in Print Pro and Print Complete.",
  },
  {
    name: "Signs & banners",
    spec: "Banners, yard signs, decals",
    description:
      "A vinyl banner, yard signs, window decals, or vehicle magnets for events, job sites, and storefronts. A banner is included in Print Complete.",
  },
];

/** The four pieces in every $150 order (the rest come in bigger kits or on request). */
export const PRINT_CORE_ITEMS = PRINT_ITEMS.slice(0, 4);

/** Plain-language names for lists and schema ("business cards, postcards, ..."). */
export const PRINT_ITEM_NAMES = [
  "business cards",
  "postcards",
  "custom #10 and A6 envelopes",
  "tri-fold brochures",
  "letterhead",
  "stickers and labels",
  "banners and signs",
] as const;

export const PRINT_SHOP_FAQS = [
  {
    q: "What does the $150 Print Shop add-on include?",
    a: "Design and printing of at least 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures, plus postcards and A6 envelopes, all matched to the brand on your new website. It's a flat $150 on top of a website package, maintenance plan, or marketing package, and it's included at no extra cost with every launch bundle.",
  },
  {
    q: "Can I add Print Shop to any package?",
    a: "Yes. Print Shop can be added to every website package, Shopify store, maintenance plan, and marketing package for $150, and every launch bundle already includes a print kit at no extra cost: Print Starter with Ignite, Print Pro with Velocity, and Print Complete with Ascend and Apex. It pairs best with The Spark: you launch a custom 5-page website and matching print pieces at the same time.",
  },
  {
    q: "What are Print Pro and Print Complete?",
    a: "Bigger print kits for a full brand launch. Print Pro ($350) adds letterhead, postcards, and stickers at higher quantities. Print Complete ($595) adds A6 thank-you cards, presentation folders, and a vinyl banner. Velocity includes Print Pro, and Ascend and Apex include Print Complete.",
  },
  {
    q: "What else can you print?",
    a: "Door hangers, menus, rack cards, yard signs, banners, vehicle magnets, window decals, product labels, folders, notepads, and gift cards. We quote each one before anything is printed, and you get the print-ready files to keep.",
  },
  {
    q: "Why pair Print Shop with The Spark?",
    a: "The Spark gives a new business a custom website from $1,500. Adding Print Shop for $150 puts the same logo, colors, and message on your business cards, postcards, envelopes, and brochures, so customers see one consistent brand online and in person from day one.",
  },
  {
    q: "Do you design the pieces, or just print them?",
    a: "Both. We design every piece around your brand and your website, send proofs for your approval, then handle printing. You also get the print-ready files to keep.",
  },
  {
    q: "How many pieces are printed, and on what paper?",
    a: "Every Print Shop order includes at least 100 business cards, 50 custom #10 envelopes, and 50 tri-fold brochures. Need more than that? Larger runs are custom-priced starting at $150, and we quote them before anything is printed. Postcard and A6 envelope quantities, paper stock, and finishes are confirmed with you at kickoff.",
  },
  {
    q: "Can I order Print Shop without a website?",
    a: "Print Shop is an add-on, so it's offered alongside a Foundry Frame package, including maintenance and marketing plans for businesses that already have a site. For a standalone print project, see our graphic design services.",
  },
];
