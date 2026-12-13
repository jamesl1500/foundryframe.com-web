import { describe, expect, it } from "vitest";
import { buildCheckoutPlan } from "@/lib/checkout/plan";
import { PRICE_SECTIONS, packageProductData, pricingStructuredData } from "@/lib/seo/pricing";

const items = PRICE_SECTIONS.flatMap((section) => section.items);
const graph = pricingStructuredData()["@graph"];
const products = graph.filter((node) => node["@type"] === "Product");

describe("pricing page", () => {
  it("gives every item its own anchor", () => {
    const ids = items.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("marks up only what can be bought online as a Product", () => {
    expect(products.map((node) => ("sku" in node ? node.sku : null))).toEqual(
      ["spark", "blueprint", "architect", "ignite", "velocity", "ascend"]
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
