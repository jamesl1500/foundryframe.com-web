/**
 * Analytics helpers - Foundry Frame
 * ===================================
 * Thin wrapper around the GA4 / Google Ads gtag snippet and the Meta Pixel
 * loaded in the root layout, so components can report conversions without
 * touching window.gtag or window.fbq directly.
 *
 * Every event goes to GA4 and, as a custom event, to Vercel Analytics.
 * Nothing is recorded on /admin.
 *
 * GA4 events (mark the conversion ones as key events in GA4 > Admin > Events):
 *   - begin_checkout     intake form sent, heading to Stripe's payment page
 *   - purchase           paid order, from /checkout/success
 *   - lead_form_start    first field touched in a form (param: form)
 *   - form_error         a submission failed (param: form)
 *   - audit_*            free audit steps: url_submitted, completed, failed,
 *                        report_viewed
 *   - checkout_canceled  came back from Stripe without paying
 *   - outbound_click     link to another site
 *   - chat_open, chat_message
 *   - generate_lead      audit, contact form, package builder, founding
 *                        application, or ad landing page form sent
 *                        (param: method; ad pages also send funnel)
 *   - book_call_click    click on the Google Calendar booking link
 *   - contact_click      click on a tel: or mailto: link (param: method)
 *   - cta_click          click on a link to /audit, /contact, /founding,
 *                        /packages or /checkout, or anything with data-track
 *
 * On the production deployment, every conversion is also sent to Google Ads
 * (when that conversion has a label; the contact form and package builder
 * report to the "Request quote" conversion action, the founding application
 * to "Founding Client Form") and to
 * Meta as a Pixel event plus a matching Conversions API event. Form leads are
 * sent to the Conversions API by the form's own API route after a successful
 * submission; click conversions (booking, call) go through /api/track. Both
 * Meta copies share one event ID so Meta counts them once.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { track as vercelTrack } from "@vercel/analytics";

export const BOOKING_URL = "https://calendar.app.google/BugYDt3yg1oWBfpH7";

/* --- Tracking IDs (all public; set in the deployment's env vars) ---
   AD_TRACKING_ENABLED is set in next.config.ts: on for the Vercel production
   deployment (or with AD_TRACKING_ENABLED=true), off for local and preview
   builds, so test traffic never reaches the live Google Ads and Meta accounts. */
export const AD_TRACKING_ENABLED = process.env.AD_TRACKING_ENABLED === "true";
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-N0Z450Q7XB";
export const GOOGLE_ADS_ID = AD_TRACKING_ENABLED
  ? process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18488043490"
  : "";
/* Gated like the ad tags because a GTM container can fire them too. */
export const GTM_CONTAINER_ID = AD_TRACKING_ENABLED
  ? process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || "GTM-5Z5DCCZ3"
  : "";
export const META_PIXEL_ID = AD_TRACKING_ENABLED
  ? process.env.NEXT_PUBLIC_META_PIXEL_ID || "28899294216427049"
  : "";

/* Each env var is read by its literal name so Next can inline it. */
const GOOGLE_ADS_LABELS = {
  audit: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_AUDIT || "",
  contact: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_CONTACT || "",
  booking: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_BOOKING || "",
  call: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_CALL || "",
  // "Request quote" conversion action.
  quote: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_QUOTE || "iXrQCJC7rqcdEOLP5O9E",
  // "Founding Client Form" conversion action.
  founding: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_FOUNDING || "5mL6CNH2rqcdEOLP5O9E",
  // Needs its own "Purchase" conversion action in Google Ads.
  purchase: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_PURCHASE || "",
};

export type ConversionKind =
  | "audit"
  | "contact"
  | "package_builder"
  | "founding"
  | "ad_page"
  | "booking"
  | "call";

/* Meta standard event names this site sends. Lead comes only from form API
   routes and the server's Purchase from the Stripe webhook; /api/track only
   forwards the click events. */
export type MetaEventName = "Lead" | "Schedule" | "Contact" | "InitiateCheckout" | "Purchase";
export const META_CLICK_EVENT_NAMES = ["Schedule", "Contact"] as const;

/* Form kinds whose Meta Conversions API event is sent by the server. */
const SERVER_SIDE_KINDS: ReadonlySet<ConversionKind> = new Set([
  "audit",
  "contact",
  "package_builder",
  "founding",
  "ad_page",
]);

const CONVERSIONS: Record<
  ConversionKind,
  { ga: string; gaParams: EventParams; adsLabel: string; meta: MetaEventName }
> = {
  audit: { ga: "generate_lead", gaParams: { method: "website_audit" }, adsLabel: GOOGLE_ADS_LABELS.audit, meta: "Lead" },
  contact: { ga: "generate_lead", gaParams: { method: "contact_form" }, adsLabel: GOOGLE_ADS_LABELS.quote, meta: "Lead" },
  package_builder: { ga: "generate_lead", gaParams: { method: "package_builder" }, adsLabel: GOOGLE_ADS_LABELS.quote, meta: "Lead" },
  founding: { ga: "generate_lead", gaParams: { method: "founding_application" }, adsLabel: GOOGLE_ADS_LABELS.founding, meta: "Lead" },
  ad_page: { ga: "generate_lead", gaParams: { method: "ad_landing_page" }, adsLabel: GOOGLE_ADS_LABELS.contact || GOOGLE_ADS_LABELS.quote, meta: "Lead" },
  booking: { ga: "book_call_click", gaParams: {}, adsLabel: GOOGLE_ADS_LABELS.booking, meta: "Schedule" },
  call: { ga: "contact_click", gaParams: { method: "phone" }, adsLabel: GOOGLE_ADS_LABELS.call, meta: "Contact" },
};

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/** Vercel keeps only two properties per event on the Pro plan, so callers
    list the most useful params first. */
function sendToVercel(eventName: string, params: EventParams) {
  const entries = Object.entries(params).filter((entry) => entry[1] !== undefined).slice(0, 2);
  try {
    vercelTrack(eventName, Object.fromEntries(entries) as Record<string, string | number | boolean>);
  } catch {
    // Tracking must never break the page.
  }
}

export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === "undefined" || isAdminPath(window.location.pathname)) return;
  sendToVercel(eventName, params);
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, {
    page_path: window.location.pathname,
    ...params,
  });
}

/** An event ID for one conversion, shared by the browser and server copies. */
export function newConversionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Report a conversion to GA4, Google Ads and the Meta Pixel. For forms, pass
 * the `eventId` that was sent with the submission (see newConversionId) so
 * the pixel event matches the Conversions API event the server sent.
 */
export function trackConversion(
  kind: ConversionKind,
  options: { params?: EventParams; value?: number; eventId?: string } = {}
) {
  if (typeof window === "undefined") return;
  const conversion = CONVERSIONS[kind];
  const eventId = options.eventId || newConversionId();
  const value = options.value;

  trackEvent(conversion.ga, {
    ...conversion.gaParams,
    ...options.params,
    ...(value !== undefined ? { value, currency: "USD" } : {}),
  });

  if (GOOGLE_ADS_ID && conversion.adsLabel && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${conversion.adsLabel}`,
      transaction_id: eventId,
      ...(value !== undefined ? { value, currency: "USD" } : {}),
    });
  }

  if (!META_PIXEL_ID) return;

  const customData: EventParams = {
    content_name: kind,
    ...(value !== undefined ? { value, currency: "USD" } : {}),
  };

  if (typeof window.fbq === "function") {
    window.fbq("track", conversion.meta, customData, { eventID: eventId });
  }

  if (SERVER_SIDE_KINDS.has(kind)) return;

  try {
    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        eventName: conversion.meta,
        eventId,
        sourceUrl: window.location.href,
        customData,
      }),
    }).catch(() => undefined);
  } catch {
    // Tracking must never break the page.
  }
}

/** The intake form was accepted and the visitor is leaving for Stripe. */
export function trackBeginCheckout(checkout: { item: string; plan: string; value: number }) {
  if (typeof window === "undefined") return;
  trackEvent("begin_checkout", { item: checkout.item, plan: checkout.plan, value: checkout.value, currency: "USD" });
  if (META_PIXEL_ID && typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout", { content_name: checkout.item, value: checkout.value, currency: "USD" });
  }
}

/**
 * A paid order, reported from the success page. The Stripe session ID is the
 * transaction ID everywhere, so GA4 and Google Ads ignore repeats and Meta
 * merges this with the Conversions API copy the webhook sends.
 */
export function trackPurchase(purchase: { id: string; value: number; item: string; plan: string }) {
  if (typeof window === "undefined") return;
  const money = { value: purchase.value, currency: "USD" };
  trackEvent("purchase", { item: purchase.item, plan: purchase.plan, transaction_id: purchase.id, ...money });

  if (GOOGLE_ADS_ID && GOOGLE_ADS_LABELS.purchase && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LABELS.purchase}`,
      transaction_id: purchase.id,
      ...money,
    });
  }
  if (META_PIXEL_ID && typeof window.fbq === "function") {
    window.fbq("track", "Purchase", { content_name: purchase.item, ...money }, { eventID: purchase.id });
  }
}
