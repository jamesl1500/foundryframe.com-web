import { describe, expect, it } from "vitest";
import { isDomain, logoError, normalizeDomain, parseIntake } from "@/lib/checkout/intake";

const valid = {
  contactName: "Jane Doe",
  email: "jane@doebakery.com",
  phone: "(216) 555-0100",
  businessName: "Doe Bakery LLC",
  siteName: "Doe Bakery",
  businessDescription: "Custom cakes.",
  serviceAreas: "Lorain County",
  businessHours: "Mon-Fri 8-6",
  domainStatus: "own",
  domain: "https://www.DoeBakery.com/",
  pageCount: "5",
  acceptTerms: true,
};

describe("parseIntake", () => {
  it("accepts a complete form and normalizes the domain", () => {
    const { intake, errors } = parseIntake(valid, { pageLimit: 5 });
    expect(errors).toEqual({});
    expect(intake.domain).toBe("doebakery.com");
    expect(intake.pageCount).toBe(5);
  });

  it("requires the business details", () => {
    const { errors } = parseIntake({}, { pageLimit: 5 });
    for (const field of ["contactName", "email", "phone", "businessName", "siteName", "businessDescription", "serviceAreas", "businessHours", "pageCount", "acceptTerms"]) {
      expect(errors[field], field).toBeTruthy();
    }
  });

  it("caps pages at the package limit", () => {
    expect(parseIntake({ ...valid, pageCount: 6 }, { pageLimit: 5 }).errors.pageCount).toMatch(/between 1 and 5/);
    expect(parseIntake({ ...valid, pageCount: 0 }, { pageLimit: 5 }).errors.pageCount).toBeTruthy();
  });

  it("needs a real domain unless they're undecided", () => {
    expect(parseIntake({ ...valid, domain: "not a domain" }, { pageLimit: 5 }).errors.domain).toBeTruthy();
    expect(parseIntake({ ...valid, domainStatus: "register", domain: "" }, { pageLimit: 5 }).errors.domain).toBeTruthy();
    expect(parseIntake({ ...valid, domainStatus: "undecided", domain: "" }, { pageLimit: 5 }).errors.domain).toBeUndefined();
  });

  it("rejects bad email and short phone numbers", () => {
    const { errors } = parseIntake({ ...valid, email: "nope", phone: "555" }, { pageLimit: 5 });
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();
  });
});

describe("domains", () => {
  it("normalizes and validates", () => {
    expect(normalizeDomain("HTTP://www.Shop.Example.co.uk/path?x=1")).toBe("shop.example.co.uk");
    expect(isDomain("doe-bakery.com")).toBe(true);
    expect(isDomain("-bad.com")).toBe(false);
    expect(isDomain("nodot")).toBe(false);
    expect(isDomain("a..com")).toBe(false);
  });
});

describe("logoError", () => {
  it("requires a logo only when asked", () => {
    expect(logoError(null, true)).toBeTruthy();
    expect(logoError(null, false)).toBeNull();
  });

  it("checks type and size", () => {
    expect(logoError({ size: 1000, type: "image/png" }, true)).toBeNull();
    expect(logoError({ size: 1000, type: "application/zip" }, true)).toMatch(/PNG/);
    expect(logoError({ size: 5 * 1024 * 1024, type: "image/png" }, true)).toMatch(/4 MB/);
  });
});
