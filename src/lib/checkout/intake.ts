/**
 * Checkout Intake - Foundry Frame
 * =================================
 * The project details a client must give before paying online: who they
 * are, their business, where and when they work, the domain, how many
 * pages, and their logo. James reaches out with all of it in hand.
 * parseIntake() is the server-side check; the checkout form uses the same
 * limits so both agree.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

export const DOMAIN_STATUSES = ["own", "register", "undecided"] as const;
export type DomainStatus = (typeof DOMAIN_STATUSES)[number];

export const DOMAIN_STATUS_LABELS: Record<DomainStatus, string> = {
  own: "I already own a domain",
  register: "Please register a new domain for me",
  undecided: "I'm not sure yet",
};

export type CheckoutIntake = {
  contactName: string;
  email: string;
  phone: string;
  businessName: string;
  /** The name shown on the site; often the business name. */
  siteName: string;
  businessDescription: string;
  serviceAreas: string;
  businessHours: string;
  businessAddress: string;
  currentWebsite: string;
  domainStatus: DomainStatus;
  /** The owned domain, the one to register, or ideas when undecided. */
  domain: string;
  pageCount: number;
  pageList: string;
  brandColors: string;
  inspiration: string;
  /** True when the client has no logo yet (or the bundle designs one). */
  noLogo: boolean;
  notes: string;
  acceptTerms: boolean;
};

export const LOGO_MAX_BYTES = 4 * 1024 * 1024;
export const LOGO_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
};
export const LOGO_ACCEPT = Object.keys(LOGO_TYPES).join(",");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOMAIN_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/** A bare domain like "doebakery.com" or "shop.doe-bakery.co.uk". */
export function isDomain(value: string): boolean {
  const labels = value.split(".");
  const tld = labels.at(-1) ?? "";
  return labels.length >= 2 && /^[a-z]{2,24}$/.test(tld) && labels.every((label) => DOMAIN_LABEL.test(label));
}

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** "https://www.DoeBakery.com/" -> "doebakery.com". */
export function normalizeDomain(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[/?#].*$/, "");
}

export type IntakeResult = { intake: CheckoutIntake; errors: Record<string, string> };

/** Validates untrusted form fields. `errors` is keyed by field name; empty means valid. */
export function parseIntake(input: unknown, options: { pageLimit: number }): IntakeResult {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const errors: Record<string, string> = {};

  const domainStatus: DomainStatus = (DOMAIN_STATUSES as readonly string[]).includes(raw.domainStatus as string)
    ? (raw.domainStatus as DomainStatus)
    : "undecided";
  const rawDomain = text(raw.domain, 200);
  const pageCount = Math.floor(Number(raw.pageCount));

  const intake: CheckoutIntake = {
    contactName: text(raw.contactName, 120),
    email: text(raw.email, 200),
    phone: text(raw.phone, 40),
    businessName: text(raw.businessName, 160),
    siteName: text(raw.siteName, 160),
    businessDescription: text(raw.businessDescription, 1500),
    serviceAreas: text(raw.serviceAreas, 1000),
    businessHours: text(raw.businessHours, 500),
    businessAddress: text(raw.businessAddress, 300),
    currentWebsite: text(raw.currentWebsite, 300),
    domainStatus,
    domain: domainStatus === "undecided" ? rawDomain : normalizeDomain(rawDomain),
    pageCount: Number.isFinite(pageCount) ? pageCount : 0,
    pageList: text(raw.pageList, 2000),
    brandColors: text(raw.brandColors, 300),
    inspiration: text(raw.inspiration, 1500),
    noLogo: raw.noLogo === true || raw.noLogo === "true" || raw.noLogo === "on",
    notes: text(raw.notes, 3000),
    acceptTerms: raw.acceptTerms === true || raw.acceptTerms === "true" || raw.acceptTerms === "on",
  };

  const required: [keyof CheckoutIntake, string][] = [
    ["contactName", "Enter your name."],
    ["email", "Enter your email."],
    ["phone", "Enter a phone number we can reach you on."],
    ["businessName", "Enter your business name."],
    ["siteName", "Enter the name your website should show."],
    ["businessDescription", "Tell us briefly what your business does."],
    ["serviceAreas", "List the areas you serve."],
    ["businessHours", "Enter your business hours."],
  ];
  for (const [field, message] of required) {
    if (!intake[field]) errors[field] = message;
  }
  if (intake.email && !EMAIL_REGEX.test(intake.email)) errors.email = "Enter a valid email.";
  if (intake.phone && intake.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a full phone number.";

  /* Domain ideas are optional when they're not sure yet. */
  if (domainStatus !== "undecided") {
    if (!intake.domain) {
      errors.domain = domainStatus === "own" ? "Enter the domain you own." : "Enter the domain you'd like.";
    } else if (!isDomain(intake.domain)) {
      errors.domain = "Enter a domain like yourbusiness.com.";
    }
  }

  if (intake.pageCount < 1 || intake.pageCount > options.pageLimit) {
    errors.pageCount = `Pick between 1 and ${options.pageLimit} pages. Need more? Add extra pages in the package builder.`;
  }
  if (!intake.acceptTerms) errors.acceptTerms = "Please accept the checkout terms.";

  return { intake, errors };
}

/** Checks an uploaded logo. Returns an error message, or null when it's fine. */
export function logoError(file: { size: number; type: string } | null, required: boolean): string | null {
  if (!file || file.size === 0) return required ? "Upload your logo, or tick \"I don't have a logo yet\"." : null;
  if (!(file.type in LOGO_TYPES)) return "Upload your logo as a PNG, JPG, WebP, SVG, or PDF.";
  if (file.size > LOGO_MAX_BYTES) return "Logo files must be 4 MB or smaller.";
  return null;
}
