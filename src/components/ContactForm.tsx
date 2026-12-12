"use client";

import { useState, type SubmitEvent } from "react";
import TurnstileWidget, { turnstileEnabled } from "@/components/TurnstileWidget";
import { BOOKING_URL, newConversionId, trackConversion, trackEvent } from "@/lib/analytics";
import { OPTIONAL_CALL_MINUTES } from "@/lib/site-facts";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const conversionId = newConversionId();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, conversionId, turnstileToken }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error || "Something went wrong.");
      }

      trackConversion("contact", { eventId: conversionId });
      setStatus("success");
      setTurnstileToken(null);
      form.reset();
    } catch (err) {
      trackEvent("form_error", { form: "contact" });
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
      setTurnstileReset((n) => n + 1);
    }
  }

  if (status === "success") {
    return (
      <div className="py-16 text-center">
        <p className="text-ink text-lg font-medium mb-2">Message sent.</p>
        <p className="text-muted text-sm">
          James will reply in writing within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs uppercase tracking-wider text-body border-b border-ink/25 pb-0.5 hover:text-ink hover:border-ink transition-colors"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form data-form="contact" className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="firstName"
            className="block text-xs uppercase tracking-wider text-muted mb-2"
          >
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            className="w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
            placeholder="John"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="block text-xs uppercase tracking-wider text-muted mb-2"
          >
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            className="w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-wider text-muted mb-2"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs uppercase tracking-wider text-muted mb-2"
        >
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors resize-none rounded-2xl"
          placeholder="Tell us about your project, goals, and timeline..."
        />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileReset} />

      {status === "error" && (
        <p className="text-red-400 text-sm">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending" || (turnstileEnabled && !turnstileToken)}
        className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      <div className="space-y-2 pt-1">
        <p className="text-muted text-xs text-center">
          James responds personally to every inquiry within 24 hours.
        </p>
        <p className="text-muted text-xs text-center">
          No meetings required: you get a written reply and, if it&apos;s a fit, a written proposal.
        </p>
        <p className="text-muted text-xs text-center">
          Rather talk it through?{" "}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline underline-offset-4"
          >
            Book an optional {OPTIONAL_CALL_MINUTES}-minute call
          </a>
          .
        </p>
      </div>
    </form>
  );
}
