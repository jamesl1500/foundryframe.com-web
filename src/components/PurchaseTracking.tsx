"use client";

import { useEffect } from "react";
import { trackPurchase } from "@/lib/analytics";

/** Reports a paid order once per browser. Renders nothing. */
export default function PurchaseTracking({ id, value, item, plan }: { id: string; value: number; item: string; plan: string }) {
  useEffect(() => {
    const key = `ff-purchase-${id}`;
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      // Storage blocked: the session ID still lets the platforms drop repeats.
    }
    /* The pixel and gtag stubs load just after hydration; wait a moment. */
    const timer = setTimeout(() => {
      trackPurchase({ id, value, item, plan });
      try {
        localStorage.setItem(key, "1");
      } catch {
        // Nothing to remember it in.
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [id, value, item, plan]);
  return null;
}
