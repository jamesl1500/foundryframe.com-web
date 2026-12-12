"use client";

/**
 * Checkout Form - Foundry Frame
 * ===============================
 * The intake form on /checkout: contact details, business, service areas
 * and hours, domain, page count, logo, and how to pay. Sends everything to
 * /api/checkout and forwards the client to Stripe's hosted payment page.
 * A draft is kept in sessionStorage (not the logo), so backing out of
 * Stripe returns to a filled-in form.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import Link from "next/link";
import { trackBeginCheckout, trackEvent } from "@/lib/analytics";
import { useEffect, useMemo, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import TurnstileWidget, { turnstileEnabled } from "@/components/TurnstileWidget";
import {
  DOMAIN_STATUSES,
  DOMAIN_STATUS_LABELS,
  LOGO_ACCEPT,
  type CheckoutIntake,
  type DomainStatus,
} from "@/lib/checkout/intake";
import { buildCheckoutPlan, isCheckoutPlan } from "@/lib/checkout/plan";
import {
  findFoundation,
  formatUsd,
  paymentPlansFor,
  type PackageSelection,
  type PaymentPlanId,
} from "@/lib/package-builder/catalog";
import { BUILDER_HREF, CHECKOUT_FOLLOW_UP, CHECKOUT_REFUND_TEXT } from "@/lib/site-facts";

const DRAFT_KEY = "ff-checkout-draft";

const inputClass =
  "w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl";
const labelClass = "block text-xs uppercase tracking-wider text-muted mb-2";

const DOMAIN_FIELD_LABELS: Record<DomainStatus, string> = {
  own: "Your domain *",
  register: "Domain you'd like *",
  undecided: "Any ideas? (optional)",
};

type Draft =Omit<CheckoutIntake, "acceptTerms" | "pageCount"> & { pageCount: string };

const EMPTY_DRAFT: Draft = {
  contactName: "",
  email: "",
  phone: "",
  businessName: "",
  siteName: "",
  businessDescription: "",
  serviceAreas: "",
  businessHours: "",
  businessAddress: "",
  currentWebsite: "",
  domainStatus: "own",
  domain: "",
  pageCount: "",
  pageList: "",
  brandColors: "",
  inspiration: "",
  noLogo: false,
  notes: "",
};

function Section({ number, title, hint, children }: { number: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="py-8 border-b border-ink/10 min-w-0">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4 mb-2">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">{number}</span>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-ink">{title}</h2>
      </div>
      {hint && <p className="text-sm text-muted mb-6 max-w-2xl">{hint}</p>}
      <div className={hint ? "" : "mt-6"}>{children}</div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutForm({ initialSelection }: { initialSelection: PackageSelection }) {
  const [selection, setSelection] = useState<PackageSelection>(initialSelection);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [logo, setLogo] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const restored = useRef(false);

  const plan = useMemo(() => buildCheckoutPlan(selection), [selection]);
  const payOptions = paymentPlansFor(selection.foundationId).filter((option) => isCheckoutPlan(option.id));

  /* Restore a draft after mount (sessionStorage isn't available on the server). */
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) setDraft({ ...EMPTY_DRAFT, ...(JSON.parse(saved) as Partial<Draft>) });
    } catch {
      // Storage blocked or draft unreadable: start fresh.
    }
  }, []);

  /* Back from Stripe without paying. */
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("canceled")) {
      trackEvent("checkout_canceled", { item: initialSelection.foundationId ?? "unknown" });
    }
  }, [initialSelection.foundationId]);

  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Storage blocked: the form still works, it just won't survive a reload.
    }
  }, [draft]);

  if (!plan) {
    return (
      <p className="mt-10 text-body">
        This package can&apos;t be bought online. <Link href={BUILDER_HREF} className="underline">Back to the package builder</Link>.
      </p>
    );
  }

  const logoOptional = plan.includesLogo;

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function input(key: keyof Draft, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, className = "") {
    const id = `co-${key}`;
    return (
      <Field id={id} label={label} error={errors[key]} className={className}>
        <input
          id={id}
          name={key}
          value={String(draft[key] ?? "")}
          onChange={(event) => set(key, event.target.value as never)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${id}-error` : undefined}
          className={inputClass}
          {...props}
        />
      </Field>
    );
  }

  function textarea(key: keyof Draft, label: string, placeholder: string, required = false, className = "sm:col-span-2") {
    const id = `co-${key}`;
    return (
      <Field id={id} label={label} error={errors[key]} className={className}>
        <textarea
          id={id}
          name={key}
          rows={3}
          required={required}
          value={String(draft[key] ?? "")}
          onChange={(event) => set(key, event.target.value as never)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${id}-error` : undefined}
          className={`${inputClass} resize-y`}
          placeholder={placeholder}
        />
      </Field>
    );
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setErrors({});
    setFormError("");

    const honeypot = new FormData(event.currentTarget).get("fax");
    const body = new FormData();
    body.set(
      "payload",
      JSON.stringify({
        selection,
        intake: { ...draft, pageCount: Number(draft.pageCount), acceptTerms },
        fax: typeof honeypot === "string" ? honeypot : "",
        turnstileToken,
      })
    );
    if (logo && !draft.noLogo) body.set("logo", logo);

    try {
      const res = await fetch("/api/checkout", { method: "POST", body });
      const json = (await res.json().catch(() => null)) as { url?: string; error?: string; fields?: Record<string, string> } | null;
      if (!res.ok || !json?.url) {
        trackEvent("form_error", { form: "checkout", status: res.status });
        setErrors(json?.fields ?? {});
        setFormError(json?.error || "Something went wrong. Please try again.");
        setSending(false);
        setTurnstileReset((n) => n + 1);
        const firstField = json?.fields ? Object.keys(json.fields)[0] : null;
        if (firstField) document.getElementById(`co-${firstField}`)?.focus();
        return;
      }
      if (plan) trackBeginCheckout({ item: plan.foundationId, plan: plan.paymentPlan, value: plan.dueToday });
      window.location.assign(json.url);
    } catch {
      trackEvent("form_error", { form: "checkout", status: "network" });
      setFormError("We couldn't reach the server. Check your connection and try again.");
      setSending(false);
      setTurnstileReset((n) => n + 1);
    }
  }

  const term = plan.term;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-10 items-start mt-6">
      <form data-form="checkout" onSubmit={handleSubmit} noValidate className="min-w-0">
        <Section number="01" title="Your details" hint="Who James should contact about your project.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {input("contactName", "Your name *", { required: true, autoComplete: "name", placeholder: "Jane Doe" })}
            {input("email", "Email *", { required: true, type: "email", autoComplete: "email", placeholder: "jane@business.com" })}
            {input("phone", "Phone *", { required: true, type: "tel", autoComplete: "tel", placeholder: "(555) 555-5555" })}
          </div>
        </Section>

        <Section number="02" title="Your business" hint="The basics your site is built around.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {input("businessName", "Business name *", { required: true, autoComplete: "organization", placeholder: "Doe Bakery LLC" })}
            {input("siteName", "Name shown on the website *", { required: true, placeholder: "Doe Bakery" })}
            {textarea("businessDescription", "What does your business do? *", "We bake custom cakes and pastries for weddings and events.", true)}
            {textarea("serviceAreas", "Service areas *", "Lorain, Elyria, Avon, and the rest of Lorain County", true, "")}
            {textarea("businessHours", "Business hours *", "Mon–Fri 8am–6pm, Sat 9am–2pm, closed Sunday", true, "")}
            {input("businessAddress", "Business address (if customers visit)", { autoComplete: "street-address", placeholder: "123 Main St, Lorain, OH" })}
            {input("currentWebsite", "Current website (if any)", { placeholder: "doebakery.com" })}
          </div>
        </Section>

        <Section number="03" title="Your domain" hint="The web address your new site will live at.">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6" role="radiogroup" aria-label="Domain">
            {DOMAIN_STATUSES.map((status: DomainStatus) => (
              <label
                key={status}
                className={`p-4 rounded-card border cursor-pointer text-sm ${
                  draft.domainStatus === status ? "border-accent bg-accent/15 text-ink" : "border-ink/10 bg-paper text-body"
                }`}
              >
                <input
                  type="radio"
                  name="domainStatus"
                  value={status}
                  checked={draft.domainStatus === status}
                  onChange={() => set("domainStatus", status)}
                  className="sr-only"
                />
                {DOMAIN_STATUS_LABELS[status]}
              </label>
            ))}
          </div>
          {input("domain", DOMAIN_FIELD_LABELS[draft.domainStatus], {
            placeholder: draft.domainStatus === "undecided" ? "doebakery.com or doebakes.com" : "doebakery.com",
          })}
          <p className="mt-3 text-xs text-muted">
            {draft.domainStatus === "own"
              ? "We'll ask for access through your client portal later. Never send passwords in this form."
              : "We'll check it's available and register it in your business's name."}
          </p>
        </Section>

        <Section
          number="04"
          title="Your pages"
          hint={`${plan.foundationName} includes up to ${plan.pageLimit} page${plan.pageLimit === 1 ? "" : "s"}. Need more? Add extra pages in the package builder.`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] gap-6">
            {input("pageCount", "How many pages? *", {
              required: true,
              type: "number",
              min: 1,
              max: plan.pageLimit,
              inputMode: "numeric",
              placeholder: String(plan.pageLimit),
            })}
            {textarea("pageList", "Which pages? (optional)", "Home, About, Services, Gallery, Contact", false, "")}
          </div>
        </Section>

        <Section
          number="05"
          title="Your brand"
          hint={logoOptional ? "Your bundle includes logo design, so a logo is optional. Upload one if you'd like us to build from it." : "Upload your logo in the best quality you have. SVG or PDF is ideal."}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field id="co-logo" label={logoOptional || draft.noLogo ? "Logo (optional)" : "Logo *"} error={errors.logo} className="sm:col-span-2">
              <input
                id="co-logo"
                name="logo"
                type="file"
                accept={LOGO_ACCEPT}
                disabled={draft.noLogo}
                onChange={(event) => setLogo(event.target.files?.[0] ?? null)}
                aria-invalid={Boolean(errors.logo)}
                aria-describedby={errors.logo ? "co-logo-error" : undefined}
                className={`${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-1 file:text-paper disabled:opacity-50`}
              />
              <p className="mt-2 text-xs text-muted">PNG, JPG, WebP, SVG, or PDF, up to 4 MB.</p>
              {!logoOptional && (
                <label className="mt-3 flex items-center gap-3 text-sm text-body">
                  <input type="checkbox" checked={draft.noLogo} onChange={(event) => set("noLogo", event.target.checked)} />
                  I don&apos;t have a logo yet
                </label>
              )}
            </Field>
            {input("brandColors", "Brand colors (optional)", { placeholder: "Navy and gold, #1B2A4A" })}
            {input("inspiration", "Websites you like (optional)", { placeholder: "Links to sites whose look you like" })}
            {textarea("notes", "Anything else? (optional)", "Deadlines, features, photos you have, anything we should know")}
          </div>
        </Section>

        {payOptions.length > 1 && (
          <Section number="06" title="How you'll pay">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Payment plan">
              {payOptions.map((option) => {
                const selected = plan.paymentPlan === option.id;
                return (
                  <label
                    key={option.id}
                    className={`p-5 rounded-card border cursor-pointer flex flex-col ${
                      selected ? "border-accent bg-accent/15" : "border-ink/10 bg-paper"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentPlan"
                      value={option.id}
                      checked={selected}
                      onChange={() => setSelection((current) => ({ ...current, paymentPlan: option.id as PaymentPlanId }))}
                      className="sr-only"
                    />
                    <span className="flex items-start justify-between gap-3 mb-2">
                      <span className="font-bold text-ink">{option.name}</span>
                      <span className="text-sm text-body whitespace-nowrap">
                        {option.id === "standard" ? formatUsd(findFoundation(selection.foundationId)?.price ?? 0) : option.price}
                      </span>
                    </span>
                    <span className="text-sm text-body">{option.summary}</span>
                  </label>
                );
              })}
            </div>
          </Section>
        )}

        <div className="pt-8 space-y-5">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="co-fax">Fax</label>
            <input id="co-fax" name="fax" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label className="flex items-start gap-3 text-sm text-body">
              <input
                id="co-acceptTerms"
                type="checkbox"
                checked={acceptTerms}
                onChange={(event) => setAcceptTerms(event.target.checked)}
                aria-invalid={Boolean(errors.acceptTerms)}
                className="mt-1"
              />
              <span>
                I agree to the{" "}
                <Link href="/terms#checkout" target="_blank" className="underline underline-offset-4">
                  checkout terms
                </Link>
                . {plan.mode === "payment" ? "The full price for the scope listed on the package page is paid today. Work beyond that scope is quoted separately before it starts." : `I'm committing to ${term?.months} monthly payments. The site and its code become mine after the last one. If I cancel early, the remaining build balance is due before the site is handed over.`}{" "}
                {CHECKOUT_REFUND_TEXT}
              </span>
            </label>
            {errors.acceptTerms && <p className="mt-2 text-sm text-red-600">{errors.acceptTerms}</p>}
          </div>

          <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileReset} />

          {formError && (
            <p role="alert" className="text-sm text-red-600">
              {formError}
            </p>
          )}

          <button type="submit" disabled={sending || (turnstileEnabled && !turnstileToken)} className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
            {sending ? "Saving your details..." : `Continue to secure payment · ${formatUsd(plan.dueToday)} today`}
          </button>
          <p className="text-xs text-muted text-center">
            Payment is handled by Stripe. Founding Client? Enter your code on the payment page.
          </p>
        </div>
      </form>

      <aside className="lg:sticky lg:top-28">
        <div className="glass rounded-card p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4">Your order</p>
          <ul className="space-y-3 mb-6">
            {plan.items.map((item) => (
              <li key={`${item.product}-${item.role}`} className="flex justify-between gap-4 text-sm">
                <span className="text-ink-soft">
                  {item.label}
                  {item.quantity > 1 ? ` × ${item.quantity}` : ""}
                </span>
                <span className="text-ink whitespace-nowrap">
                  {formatUsd(item.unitAmount * item.quantity)}
                  {item.recurring ? "/mo" : ""}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-ink/10 pt-4 space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-widest text-muted">Due today</span>
              <span className="text-2xl font-heading font-bold text-ink">{formatUsd(plan.dueToday)}</span>
            </div>
            {term && (
              <p className="text-xs text-muted">
                Then {formatUsd(plan.monthly)}/mo for {term.months - 1} more months, then {formatUsd(plan.monthly - term.installment)}/mo for
                care. The site is yours after payment {term.months}.
              </p>
            )}
            {plan.careAtLaunch && (
              <p className="text-xs text-muted">
                {plan.careAtLaunch.name} maintenance ({formatUsd(plan.careAtLaunch.price)}/mo) starts at launch, not today.
              </p>
            )}
          </div>
          <div className="mt-5 pt-4 border-t border-ink/10 text-sm text-muted space-y-1">
            <p>
              Estimated timeline: <span className="text-ink">{plan.timeline}</span>
            </p>
            <p>James reaches out within {CHECKOUT_FOLLOW_UP}.</p>
          </div>
          <Link href={BUILDER_HREF} className="mt-5 block text-sm text-ink underline underline-offset-4 decoration-molten decoration-2">
            Back to the package builder
          </Link>
        </div>
      </aside>
    </div>
  );
}
