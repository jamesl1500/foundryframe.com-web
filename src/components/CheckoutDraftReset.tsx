"use client";

import { useEffect } from "react";

/** Clears the saved checkout form once payment has gone through. Renders nothing. */
export default function CheckoutDraftReset() {
  useEffect(() => {
    try {
      sessionStorage.removeItem("ff-checkout-draft");
    } catch {
      // Storage blocked: nothing was saved.
    }
  }, []);
  return null;
}
