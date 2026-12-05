"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { isAdminPath } from "@/lib/analytics";

/* Leaves the admin area out, and keeps Stripe session IDs out of reports.
   UTM tags stay, so campaigns still show. */
function beforeSend(event: BeforeSendEvent) {
  const url = new URL(event.url);
  if (isAdminPath(url.pathname)) return null;
  url.searchParams.delete("session_id");
  url.searchParams.delete("p");
  return { ...event, url: url.toString() };
}

export default function VercelAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
