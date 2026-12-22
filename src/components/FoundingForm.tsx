/**
 * FoundingForm - Foundry Frame
 * ==============================
 * Short Founding Client application: name, email, business, current URL,
 * timeline, and budget range. Posts to /api/founding.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useState, type SubmitEvent } from "react";
import TurnstileWidget, { turnstileEnabled } from "@/components/TurnstileWidget";
import { BOOKING_URL, newConversionId, trackConversion, trackEvent } from "@/lib/analytics";
import { OPTIONAL_CALL_LABEL } from "@/lib/site-facts";
import { FOUNDING_BUDGETS, FOUNDING_TIMELINES } from "@/lib/founding/options";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl";
const labelClass = "block text-xs uppercase tracking-wider text-muted mb-2";

export default function FoundingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const conversionId = newConversionId();

    try {
      const res = await fetch("/api/founding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, conversionId, turnstileToken }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || "Something went wrong.");

      trackConversion("founding", { value: 1, eventId: conversionId });
      setStatus("success");
      setTurnstileToken(null);
      form.reset();
    } catch (err) {
      trackEvent("form_error", { form: "founding" });
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
      setTurnstileReset((n) => n + 1);
    }
  }

  if (status === "success") {
    return (
      <div className="py-12">
        <p className="eyebrow mb-4">Application sent</p>
        <p className="text-ink text-2xl font-heading font-bold mb-3">James has your application.</p>
        <p className="text-body text-sm mb-8 max-w-md">
          You&apos;ll hear back by email, and if it&apos;s a fit, James sends a written proposal with your
          founding price. No call needed, but if you&apos;d like to talk first, grab a short slot on the calendar.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-glass"
        >
          {OPTIONAL_CALL_LABEL}
        </a>
      </div>
    );
  }

  return (
    <form data-form="founding" className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fd-name" className={labelClass}>
            Your name *
          </label>
          <input id="fd-name" name="name" required className={inputClass} placeholder="Jane Doe" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="fd-email" className={labelClass}>
            Email *
          </label>
          <input
            id="fd-email"
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="jane@doebakery.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="fd-business" className={labelClass}>
            Business *
          </label>
          <input
            id="fd-business"
            name="business"
            required
            className={inputClass}
            placeholder="Doe Bakery"
            autoComplete="organization"
          />
        </div>
        <div>
          <label htmlFor="fd-website" className={labelClass}>
            Current website
          </label>
          <input id="fd-website" name="websiteUrl" className={inputClass} placeholder="doebakery.com (or none yet)" autoComplete="url" />
        </div>
        <div>
          <label htmlFor="fd-timeline" className={labelClass}>
            Timeline *
          </label>
          <select id="fd-timeline" name="timeline" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Pick one
            </option>
            {FOUNDING_TIMELINES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fd-budget" className={labelClass}>
            How would you like to pay? *
          </label>
          <select id="fd-budget" name="budget" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Pick one
            </option>
            {FOUNDING_BUDGETS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="fd-fax">Fax</label>
        <input id="fd-fax" name="fax" tabIndex={-1} autoComplete="off" />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileReset} />

      {status === "error" && <p className="text-red-400 text-sm">{errorMsg}</p>}

      <button
        type="submit"
        disabled={status === "sending" || (turnstileEnabled && !turnstileToken)}
        className="btn btn-primary w-full sm:w-auto disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Apply for a founding spot"}
      </button>
    </form>
  );
}
