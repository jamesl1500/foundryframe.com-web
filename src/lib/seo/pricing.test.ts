import { describe, expect, it } from "vitest";
import { buildCheckoutPlan } from "@/lib/checkout/plan";
import { launchBundles } from "@/lib/packages/launch";
import { PRICE_SECTIONS, packageProductData, pricingStructuredData } from "@/lib/seo/pricing";

const items = PRICE_SECTIONS.flatMap((section) => section.items);
const graph = pricingStructuredData()["@graph"];
const products = graph.filter((node) => node["@type"] === "Product");

describe("bundle prices", () => {
  /* The bundles used to cost less than their own parts. */
  it("covers the website, care and print kit each bundle includes", () => {
    const price = (id: string) => items.find((item) => item.id === id)!.price!;
    const parts = {
      ignite: price("spark") + price("steady") + price("print-starter"),
      velocity: price("blueprint") + 3 * price("active") + price("print-pro"),
      ascend: price("architect") + 6 * price("active") + 3 * price("social_media") + price("print-complete"),
    };
    for (const [id, cost] of Object.entries(parts)) expect(price(id), id).toBeGreaterThan(cost);
  });

  it("agrees with the bundle pages", () => {
    for (const bundle of launchBundles) expect(items.find((item) => item.id === bundle.slug)?.price, bundle.slug).toBe(bundle.priceValue);
  });
});

describe("pricing page", () => {
  it("gives every item its own anchor", () => {
    const ids = items.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("marks up only what can be bought online as a Product", () => {
    expect(products.map((node) => ("sku" in node ? node.sku : null))).toEqual(
      ["spark", "blueprint", "architect", "ignite", "velocity"]
    );
  });

  it("lists each Product at the price checkout charges", () => {
    for (const item of items.filter((entry) => entry.buyHref)) {
      const plan = buildCheckoutPlan({ foundationId: item.id, maintenanceId: null, marketingId: null, addons: {} });
      expect(item.price, item.id).toBe(plan?.dueToday);
    }
  });

  it("puts the same Product on each package page that sells online", () => {
    for (const item of items) {
      const product = packageProductData(item.id);
      if (!item.buyHref) {
        expect(product, item.id).toBeNull();
        continue;
      }
      const url = `https://www.foundryframe.com${item.href}`;
      expect(product).toMatchObject({ "@id": `${url}#product`, sku: item.id, offers: { url, price: item.price } });
    }
  });

  it("has the fields Google requires on every Product", () => {
    for (const node of products) {
      expect(node).toMatchObject({
        name: expect.any(String),
        image: expect.stringMatching(/^https:\/\//),
        offers: { price: expect.any(Number), priceCurrency: "USD" },
      });
    }
  });
});
