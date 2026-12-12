/**
 * Audit Form - Foundry Frame
 * ============================
 * Multi-step, animated audit flow:
 *   1. Enter a website URL
 *   2. Provide contact info to unlock the scan
 *   3. Animated "scanning" state while the audit runs server-side
 *   4. Redirect to the shareable /audit/[id] results page once complete
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

"use client";

import { useEffect, useRef, useState } from "react";
import TurnstileWidget, { turnstileEnabled } from "@/components/TurnstileWidget";
import { useRouter } from "next/navigation";
import type { AuditRead } from "@/lib/audit/types";
import { newConversionId, trackConversion, trackEvent } from "@/lib/analytics";

type Step = "url" | "contact" | "scanning" | "error";

const SCAN_STAGES = [
  "Crawling your website…",
  "Analyzing SEO fundamentals…",
  "Checking performance & load speed…",
  "Reviewing design & user experience…",
  "Scanning for accessibility issues…",
  "Generating your recommendations…",
];

const POLL_INTERVAL_MS = 2500;
const POLL_TIMEOUT_MS = 150_000;

export default function AuditForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("url");
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  // The first step renders without an entrance animation so it's visible in
  // the server HTML; later step changes animate in.
  const [hasChangedStep, setHasChangedStep] = useState(false);

  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stageTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollDeadline = useRef<number>(0);
  // One poll at a time: a slow response must not overlap the next tick.
  const polling = useRef(false);

  useEffect(() => {
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
      if (stageTimer.current) clearInterval(stageTimer.current);
    };
  }, []);

  function handleUrlSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!url.trim()) return;
    setError("");
    setHasChangedStep(true);
    setStep("contact");
    trackEvent("audit_url_submitted");
  }

  function stopTimers() {
    if (pollTimer.current) clearInterval(pollTimer.current);
    if (stageTimer.current) clearInterval(stageTimer.current);
  }

  async function pollAudit(auditId: string) {
    if (polling.current) return;
    polling.current = true;
    try {
      const res = await fetch(`/api/audit/${auditId}`, { cache: "no-store" });
      const data: AuditRead = await res.json();

      if (!res.ok) {
        throw new Error("Audit not found.");
      }

      if (data.status === "completed") {
        stopTimers();
        trackEvent("audit_completed");
        router.push(`/audit/${auditId}`);
        return;
      }

      if (data.status === "failed") {
        stopTimers();
        trackEvent("audit_failed", { reason: "scan" });
        setError(data.error_message ?? "The audit failed. Please try again.");
        setStep("error");
        return;
      }

      if (Date.now() > pollDeadline.current) {
        stopTimers();
        setError(
          "Your audit is taking longer than expected. We'll email your results as soon as they're ready."
        );
        setStep("error");
      }
    } catch {
      if (Date.now() > pollDeadline.current) {
        stopTimers();
        setError("We lost connection while scanning your site. Please try again.");
        setStep("error");
      }
    } finally {
      polling.current = false;
    }
  }

  async function handleContactSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setTurnstileToken(null); // single-use: the form remounts its widget for a retry
    setStep("scanning");
    setStageIndex(0);

    stageTimer.current = setInterval(() => {
      setStageIndex((i) => Math.min(i + 1, SCAN_STAGES.length - 1));
    }, 4000);

    const conversionId = newConversionId();

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, email, name: name || undefined, company: company || undefined, conversionId, turnstileToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "We couldn't start your audit.");
      }

      trackConversion("audit", { eventId: conversionId });

      pollDeadline.current = Date.now() + POLL_TIMEOUT_MS;
      pollTimer.current = setInterval(() => pollAudit(data.id), POLL_INTERVAL_MS);
      void pollAudit(data.id);
    } catch (err) {
      stopTimers();
      trackEvent("form_error", { form: "audit" });
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStep("error");
      setTurnstileReset((n) => n + 1);
    }
  }

  function reset() {
    stopTimers();
    setError("");
    setStep("url");
  }

  return (
    <div className="relative">
        {step === "url" && (
          <form
            key="url"
            data-form="audit" onSubmit={handleUrlSubmit}
            className={hasChangedStep ? "animate-step-in" : undefined}
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                aria-label="Your website address"
                inputMode="url"
                autoComplete="url"
                placeholder="yourwebsite.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 bg-paper border border-ink/15 text-ink text-base sm:text-sm px-4 py-3 placeholder:text-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
              />
              <button
                type="submit"
                className="btn btn-primary whitespace-nowrap"
              >
                Start My Free Audit
              </button>
            </div>
            <p className="text-muted text-xs mt-3">
              Takes about a minute. No credit card, no obligation.
            </p>
          </form>
        )}

        {step === "contact" && (
          <form
            key="contact"
            onSubmit={handleContactSubmit}
            className="glass rounded-card animate-step-in p-6 sm:p-8"
          >
            <p className="text-xs uppercase tracking-widest text-muted mb-1">Auditing</p>
            <p className="text-ink font-heading font-bold text-xl mb-6 break-all">{url}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="email"
                required
                autoFocus
                aria-label="Email address"
                autoComplete="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-paper border border-ink/15 text-ink text-sm px-4 py-3 placeholder:text-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
              />
              <input
                type="text"
                aria-label="Your name (optional)"
                autoComplete="name"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-paper border border-ink/15 text-ink text-sm px-4 py-3 placeholder:text-muted focus:outline-none focus:border-accent transition-colors rounded-2xl"
              />
            </div>
            <input
              type="text"
              aria-label="Company (optional)"
              autoComplete="organization"
              placeholder="Company (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full bg-paper border border-ink/15 text-ink text-sm px-4 py-3 placeholder:text-muted focus:outline-none focus:border-accent transition-colors mb-4 rounded-2xl"
            />

            <div className="mb-4">
              <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileReset} />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={turnstileEnabled && !turnstileToken}
                className="btn btn-primary flex-1 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Me My Free Audit
              </button>
              <button
                type="button"
                onClick={() => setStep("url")}
                className="text-muted text-xs uppercase tracking-widest hover:text-ink transition-colors"
              >
                Back
              </button>
            </div>
            <p className="text-muted text-xs mt-3">
              We&apos;ll email your full report and never spam you.
            </p>
          </form>
        )}

        {step === "scanning" && (
          <div
            key="scanning"
            className="glass rounded-card animate-step-in p-8 sm:p-12 text-center"
          >
            <div className="mx-auto mb-6 h-16 w-16 relative">
              <div className="absolute inset-0 border-2 border-accent/30 rounded-full" />
              <div className="absolute inset-0 border-2 border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
            </div>
            <p className="text-ink font-heading font-bold text-xl mb-2">
              Scanning {url}
            </p>
            {/* The live region stays mounted; only the keyed line inside re-animates. */}
            <div role="status" aria-live="polite">
              <p key={stageIndex} className="animate-stage-in text-body text-sm">
                {SCAN_STAGES[stageIndex]}
              </p>
            </div>
            <div className="mt-6 h-1 w-full max-w-sm mx-auto bg-paper overflow-hidden">
              <div
                className="h-full bg-accent"
                style={{ animation: `scan-progress ${POLL_TIMEOUT_MS / 1000}s linear forwards` }}
              />
            </div>
          </div>
        )}

        {step === "error" && (
          <div
            key="error"
            className="glass rounded-card animate-step-in border-red-400/30 p-8 text-center"
          >
            <p className="text-ink font-heading font-bold text-xl mb-2">
              We hit a snag
            </p>
            <p role="alert" className="text-body text-sm mb-6">{error}</p>
            <button
              type="button"
              onClick={reset}
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        )}
    </div>
  );
}
