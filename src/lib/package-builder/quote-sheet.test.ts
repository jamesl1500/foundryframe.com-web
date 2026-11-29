import { afterEach, describe, expect, it, vi } from "vitest";
import { priceQuote } from "@/lib/package-builder/catalog";
import {
  buildQuoteSheet,
  fallbackSheetCopy,
  quoteNumberFor,
  writeQuoteSheetCopy,
} from "@/lib/package-builder/quote-sheet";

const contact = { name: "Jane Doe", company: "Doe Bakery", websiteUrl: "", notes: "" };
const quote = priceQuote({ foundationId: "spark", maintenanceId: null, marketingId: null, addons: {} });

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("quote sheet", () => {
  it("builds a usable sheet without Claude", () => {
    const sheet = buildQuoteSheet(contact, quote, "1a2b3c4d-0000-0000-0000-000000000000", null);
    expect(sheet.aiWritten).toBe(false);
    expect(sheet.quoteNumber).toBe("FF-1A2B3C4D");
    expect(sheet.headline).toContain("Doe Bakery");
    expect(sheet.overview).toContain("Jane");
    expect(sheet.highlights.length).toBeGreaterThan(0);
    expect(sheet.nextSteps.join(" ")).toMatch(/written proposal within one business day/);
  });

  it("falls back to the first name when there's no business name", () => {
    expect(fallbackSheetCopy({ ...contact, company: "" }, quote).headline).toContain("Jane's business");
  });

  it("makes a reference number even when the quote wasn't saved", () => {
    expect(quoteNumberFor(null, new Date("2026-11-29T12:00:00Z"))).toMatch(/^FF-261129-[A-Z0-9]{4}$/);
  });

  it("skips Claude when no API key is set", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    await expect(writeQuoteSheetCopy(contact, quote)).resolves.toBeNull();
  });
});
