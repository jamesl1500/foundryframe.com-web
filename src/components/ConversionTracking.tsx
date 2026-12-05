/**
 * ConversionTracking - Foundry Frame
 * ====================================
 * One delegated click listener that reports lead-intent clicks (booking
 * link, phone, email, CTAs, outbound links), plus the first touch of each
 * form (data-form). Booking and phone clicks
 * are conversions, so they also go to Google Ads and Meta. Lives in the root
 * layout so server-rendered pages don't each need their own onClick handlers.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect } from "react";
import { BOOKING_URL, trackConversion, trackEvent } from "@/lib/analytics";

function linkLabel(element: HTMLElement) {
  return (element.dataset.track ?? element.textContent ?? "").trim().slice(0, 100);
}

export default function ConversionTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const element = target.closest("a[href], button[data-track]");
      if (!(element instanceof HTMLElement)) return;

      const href = element.getAttribute("href") ?? "";
      const label = linkLabel(element);

      if (href.startsWith(BOOKING_URL)) {
        trackConversion("booking", { params: { link_text: label } });
      } else if (href.startsWith("tel:")) {
        trackConversion("call", { params: { link_text: label } });
      } else if (href.startsWith("mailto:")) {
        trackEvent("contact_click", { method: "email", link_text: label });
      } else if (element.dataset.track || /^\/(audit|contact|founding|packages|checkout)(?:[/?#]|$)/.test(href)) {
        trackEvent("cta_click", { link_text: label, destination: href.split("?")[0] });
      } else if (/^https?:\/\//.test(href) && element instanceof HTMLAnchorElement && element.host !== window.location.host) {
        trackEvent("outbound_click", { destination: element.host, link_text: label });
      }
    }

    /* Forms counted once per page view, so drop-off shows against leads. */
    const started = new WeakSet<Element>();
    function onFocus(event: FocusEvent) {
      const form = event.target instanceof Element ? event.target.closest("form[data-form]") : null;
      if (!form || started.has(form)) return;
      started.add(form);
      trackEvent("lead_form_start", { form: form.getAttribute("data-form") ?? "unknown" });
    }

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
