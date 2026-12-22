"use client";

import { useMemo, useState, type SubmitEvent, type ReactNode } from "react";
import TurnstileWidget, { turnstileEnabled } from "@/components/TurnstileWidget";
import { BOOKING_URL, newConversionId, trackConversion, trackEvent } from "@/lib/analytics";
import {
  ADDONS,
  FOUNDATIONS,
  MAINTENANCE_PLANS,
  MARKETING_PLANS,
  addonUnavailableReason,
  findFoundation,
  formatLineAmount,
  formatUsd,
  paymentPlanAvailable,
  paymentPlansFor,
  priceQuote,
  type MonthlyOption,
  type PackageSelection,
  type PricedQuote,
} from "@/lib/package-builder/catalog";
import type { QuoteSheet } from "@/lib/package-builder/quote-sheet";
import { checkoutEligibility, encodeSelection } from "@/lib/checkout/plan";
import { CHECKOUT_CTA_LABEL, CHECKOUT_HREF, CHECKOUT_REFUND_TEXT, FREE_HOMEPAGE_CTA, FREE_HOMEPAGE_HREF, OPTIONAL_CALL_LABEL } from "@/lib/site-facts";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full px-4 py-3 bg-paper border border-ink/10 text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors rounded-2xl";
const labelClass = "block text-xs uppercase tracking-wider text-muted mb-2";

function QuoteSheetView({ sheet, quote, email, emailed }: { sheet: QuoteSheet; quote: PricedQuote; email: string; emailed: boolean }) {
  const plus = quote.hasFloorPrices ? "+" : "";
  return (
    <article className="quote-sheet bg-white text-ink rounded-card border border-line p-6 sm:p-10">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/15 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Foundry Frame &middot; Quote sheet</p>
          <h3 className="mt-3 text-3xl sm:text-4xl font-heading font-bold leading-tight">{sheet.headline}</h3>
          <p className="mt-2 text-sm text-muted">
            Prepared for {sheet.preparedFor}
            {sheet.company ? `, ${sheet.company}` : ""} &middot; {sheet.issuedOn}
          </p>
        </div>
        <div className="text-right text-sm">
          <p className="text-xs uppercase tracking-widest text-muted">Quote no.</p>
          <p className="font-bold">{sheet.quoteNumber}</p>
        </div>
      </header>

      <div className="mt-6 rounded-2xl border-l-4 border-molten bg-molten-soft px-5 py-4 text-sm">
        <strong>Your written proposal is on its way.</strong> James reviews every package personally and will email
        your confirmed proposal within one business day.
      </div>

      <p className="mt-6 text-body leading-relaxed">{sheet.overview}</p>
      <ul className="mt-4 space-y-2 text-sm text-body list-disc pl-5">
        {sheet.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h4 className="mt-8 text-xs uppercase tracking-[0.3em] text-muted">Your package</h4>
      <table className="mt-3 w-full text-sm">
        <tbody>
          {quote.lines.map((line) => (
            <tr key={line.label} className="border-b border-ink/10 align-top">
              <td className="py-3 pr-4">
                <span className="font-bold">{line.label}</span>
                <span className="block text-muted text-xs mt-1">{line.detail}</span>
              </td>
              <td className="py-3 text-right whitespace-nowrap">{formatLineAmount(line)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="pt-4 font-bold">One-time total</td>
            <td className="pt-4 text-right font-heading text-xl font-bold whitespace-nowrap">
              {formatUsd(quote.oneTimeTotal)}
              {quote.oneTimeTotal > 0 ? plus : ""}
              {quote.hasCustomItems ? " + custom" : ""}
            </td>
          </tr>
          <tr>
            <td className="pt-1 font-bold">Monthly total</td>
            <td className="pt-1 text-right font-bold whitespace-nowrap">
              {formatUsd(quote.monthlyTotal)}
              {quote.monthlyTotal > 0 ? plus : ""}/mo
            </td>
          </tr>
          <tr>
            <td className="pt-1 text-muted">Estimated timeline</td>
            <td className="pt-1 text-right text-muted">{quote.timeline}</td>
          </tr>
        </tfoot>
      </table>
      {quote.notes.map((note) => (
        <p key={note} className="mt-3 text-xs text-muted">
          {note}
        </p>
      ))}
      {quote.hasFloorPrices && (
        <p className="mt-3 text-xs text-muted">Prices marked + are starting points; your proposal confirms the exact number.</p>
      )}

      <h4 className="mt-8 text-xs uppercase tracking-[0.3em] text-muted">What happens next</h4>
      <ol className="mt-3 space-y-2 text-sm text-body list-decimal pl-5">
        {sheet.nextSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <p className="mt-8 border-t border-ink/15 pt-4 text-xs text-muted">
        {emailed ? `A copy of this quote sheet was emailed to ${email}. ` : ""}
        This quote sheet is an estimate, not a contract; your written proposal sets the final scope and price.
        Questions? Email jlatten@foundryframe.com.
      </p>
    </article>
  );
}

function Step({ id, number, title, hint, children }: { id: string; number: string; title: string; hint: string; children: ReactNode }) {
  return (
    <section id={id} className="py-10 border-b border-ink/10 scroll-mt-28">
      <div className="flex items-baseline gap-4 mb-2">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">{number}</span>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-ink">{title}</h2>
      </div>
      <p className="text-sm text-muted mb-6 max-w-2xl">{hint}</p>
      {children}
    </section>
  );
}

function OptionCard({
  selected,
  onClick,
  title,
  price,
  summary,
  meta,
  disabledReason,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  price: string;
  summary: string;
  meta?: string;
  disabledReason?: string | null;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={Boolean(disabledReason)}
      aria-pressed={selected}
      className={`text-left p-5 rounded-card border transition-colors h-full flex flex-col ${
        selected ? "border-accent bg-accent/15 shadow-[0_8px_24px_rgba(196,130,26,0.15)]" : "border-white/80 bg-paper hover:bg-paper"
      } disabled:opacity-40 disabled:cursor-not-allowed`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <span className="text-ink font-bold">{title}</span>
        <span className={`text-sm whitespace-nowrap ${selected ? "text-accent-ink" : "text-body"}`}>{price}</span>
      </div>
      <span className="text-sm text-body leading-relaxed">{summary}</span>
      {(disabledReason || meta) && (
        <span className="mt-3 text-xs uppercase tracking-widest text-muted">{disabledReason || meta}</span>
      )}
    </button>
  );
}

function MonthlyPicker({
  options,
  value,
  onChange,
  noneLabel,
  required = false,
  recommendedId,
}: {
  options: MonthlyOption[];
  value: string | null;
  onChange: (id: string | null) => void;
  noneLabel: string;
  /** Hides the "none" choice; the first plan is the floor. */
  required?: boolean;
  /** Plan flagged as the suggested pick. */
  recommendedId?: string;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {!required && (
        <OptionCard selected={value === null} onClick={() => onChange(null)} title={noneLabel} price="$0" summary="You can add this any time later." />
      )}
      {options.map((option) => (
        <OptionCard
          key={option.id}
          selected={value === option.id}
          onClick={() => onChange(option.id)}
          title={option.name}
          price={`${formatUsd(option.price)}/mo`}
          summary={option.summary}
          meta={recommendedId === option.id ? "Recommended" : undefined}
        />
      ))}
    </div>
  );
}

/** The ways to start, grouped so each choice only shows what applies to it. */
const CATEGORIES = [
  {
    id: "website",
    label: "Custom website",
    blurb: "Hand-coded with Next.js and React. Our default: the fastest sites with the least to maintain.",
    defaultId: "spark",
  },
  {
    id: "wordpress",
    label: "WordPress",
    blurb:
      "A new WordPress build, or a repair for a site you already have. Builds need a care plan, with hosting on AWS.",
    defaultId: "wordpress-essentials",
  },
  {
    id: "shopify",
    label: "Shopify store",
    blurb: "A Shopify store designed to your brand, with products, payments, and shipping set up. Shopify's plan is paid to Shopify.",
    defaultId: "shopify-launch",
  },
  {
    id: "bundle",
    label: "Brand launch bundle",
    blurb: "A brand built from scratch, a website or Shopify store, a print kit, and maintenance in one engagement.",
    defaultId: "ignite",
  },
  {
    id: "none",
    label: "I have a site",
    blurb: "Skip the build and add care, marketing, or extras to the site you already have.",
    defaultId: "none",
  },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

function QuoteSummary({ quote, children }: { quote: PricedQuote; children?: ReactNode }) {
  const plus = quote.hasFloorPrices ? "+" : "";
  return (
    <div className="glass rounded-card p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4">Your package</p>
      {quote.lines.length === 0 ? (
        <p className="text-sm text-muted">Pick a starting point to see your price.</p>
      ) : (
        <ul className="space-y-3 mb-6">
          {quote.lines.map((line) => (
            <li key={line.label} className="flex justify-between gap-4 text-sm">
              <span className="text-ink-soft">{line.label}</span>
              <span className="text-ink whitespace-nowrap">{formatLineAmount(line)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="border-t border-ink/10 pt-4 space-y-2">
        <div className="flex justify-between items-baseline">
          <span className="text-xs uppercase tracking-widest text-muted">One-time</span>
          <span className="text-2xl font-heading font-bold text-ink">
            {formatUsd(quote.oneTimeTotal)}
            {quote.oneTimeTotal > 0 ? plus : ""}
          </span>
        </div>
        {quote.hasCustomItems && <p className="text-xs text-muted text-right">+ custom scope priced in your proposal</p>}
        <div className="flex justify-between items-baseline">
          <span className="text-xs uppercase tracking-widest text-muted">Monthly</span>
          <span className="text-xl font-heading font-bold text-ink">
            {formatUsd(quote.monthlyTotal)}
            {quote.monthlyTotal > 0 ? plus : ""}/mo
          </span>
        </div>
      </div>
      <div className="mt-5 pt-4 border-t border-ink/10 text-sm">
        <p className="text-muted">
          Estimated timeline: <span className="text-ink">{quote.timeline}</span>
        </p>
        <p className="text-muted mt-1">Kickoff within a week of your go-ahead.</p>
        {quote.notes.map((note) => (
          <p key={note} className="text-xs text-muted mt-3">
            {note}
          </p>
        ))}
        {quote.hasFloorPrices && (
          <p className="text-xs text-muted mt-3">
            Prices marked + are starting points. James confirms the exact number in your written proposal, with no
            obligation.
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

export default function PackageBuilder() {
  const [selection, setSelection] = useState<PackageSelection>({
    // Start people on The Spark, our entry-level website, with basic care.
    foundationId: "spark",
    maintenanceId: "steady",
    marketingId: null,
    addons: {},
    paymentPlan: "standard",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submittedQuote, setSubmittedQuote] = useState<PricedQuote | null>(null);
  const [sheet, setSheet] = useState<QuoteSheet | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [emailed, setEmailed] = useState(false);

  const quote = useMemo(() => priceQuote(selection), [selection]);
  const payOptions = paymentPlansFor(selection.foundationId);
  const eligibility = checkoutEligibility(selection);
  const checkoutHref = eligibility.ok ? `${CHECKOUT_HREF}?p=${encodeSelection(selection)}` : null;
  const foundation = findFoundation(selection.foundationId);
  const [category, setCategory] = useState<CategoryId>("website");
  const categoryInfo = CATEGORIES.find((item) => item.id === category)!;
  const choices = FOUNDATIONS.filter((option) => option.group === category);
  const wordpressBuilds = choices.filter((option) => option.requiresCare);
  const wordpressRepairs = choices.filter((option) => option.recommendsCare);
  const careRequired = Boolean(foundation?.requiresCare);
  const careRecommended = Boolean(foundation?.recommendsCare);
  const effectiveCare = selection.maintenanceId ?? (careRequired ? "steady" : null);

  function update(patch: Partial<PackageSelection>) {
    setSelection((current) => ({ ...current, ...patch }));
  }

  function setAddon(id: string, quantity: number) {
    setSelection((current) => ({ ...current, addons: { ...current.addons, [id]: Math.max(0, quantity) } }));
  }

  function chooseFoundation(id: string) {
    const option = findFoundation(id);
    setSelection((current) => ({
      ...current,
      foundationId: id,
      // Payment plans depend on the package; reset to Pay in full when one doesn't apply.
      ...(paymentPlanAvailable(current.paymentPlan ?? "standard", id) ? {} : { paymentPlan: "standard" as const }),
      // WordPress builds can't go without a care plan.
      ...(option?.requiresCare && !current.maintenanceId ? { maintenanceId: "steady" } : {}),
    }));
  }

  function chooseCategory(next: CategoryId) {
    setCategory(next);
    const current = FOUNDATIONS.find((option) => option.id === selection.foundationId);
    if (current?.group !== next) chooseFoundation(CATEGORIES.find((item) => item.id === next)!.defaultId);
  }

  function foundationCard(option: (typeof FOUNDATIONS)[number]) {
    return (
      <OptionCard
        key={option.id}
        selected={selection.foundationId === option.id}
        onClick={() => chooseFoundation(option.id)}
        title={option.name}
        price={option.price === null ? "Custom" : option.price === 0 ? "$0" : `${formatUsd(option.price)}+`}
        summary={option.summary}
        meta={option.timeline}
      />
    );
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = Object.fromEntries(new FormData(event.currentTarget));
    const conversionId = newConversionId();

    try {
      const res = await fetch("/api/package-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, selection, conversionId, turnstileToken }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || "Something went wrong.");

      trackConversion("package_builder", { value: quote.committedTotal, eventId: conversionId });
      setSubmittedQuote(json?.quote ?? quote);
      setSheet(json?.sheet ?? null);
      setEmailed(Boolean(json?.customerEmailSent));
      setSubmittedEmail(typeof form.email === "string" ? form.email : "");
      setStatus("success");
      setTurnstileToken(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      trackEvent("form_error", { form: "package_builder" });
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
      setTurnstileReset((n) => n + 1);
    }
  }

  if (status === "success" && submittedQuote) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 py-10 items-start">
        <div className="min-w-0">
          {sheet ? (
            <QuoteSheetView sheet={sheet} quote={submittedQuote} email={submittedEmail} emailed={emailed} />
          ) : (
            <QuoteSummary quote={submittedQuote} />
          )}
        </div>
        <aside className="lg:sticky lg:top-28">
          <p className="eyebrow mb-4">Package sent</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink leading-tight mb-5">
            Your proposal is on its way.
          </h2>
          <p className="text-body mb-4">
            James has your package and will email your written proposal, with the confirmed scope, price, and
            timeline, within one business day. No meeting needed.
          </p>
          <p className="text-body mb-8">
            {emailed
              ? `We've also emailed this quote sheet to ${submittedEmail}, so it's in your inbox whenever you need it.`
              : "Save this quote sheet as a PDF so you have it handy when your proposal arrives."}
          </p>
          <div className="flex flex-col gap-3">
            {sheet && (
              <button type="button" onClick={() => window.print()} className="btn btn-primary">
                Save or print my quote sheet
              </button>
            )}
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-glass">
              Build another package
            </button>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-center text-ink underline underline-offset-4 decoration-molten decoration-2 hover:text-molten-deep mt-2"
            >
              Rather talk it through? {OPTIONAL_CALL_LABEL} (optional)
            </a>
          </div>
        </aside>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">
      <div>
        <nav aria-label="Builder steps" className="flex flex-wrap gap-2 pt-10 text-xs uppercase tracking-widest">
          {[
            ["#pb-start", "01 Start"],
            ["#pb-extras", "02 Extras"],
            ["#pb-care", "03 Care"],
            ["#pb-marketing", "04 Marketing"],
            ["#pb-quote", "05 Quote"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-md border border-ink/15 px-3.5 py-2.5 text-muted hover:text-ink hover:border-ink transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <Step
          id="pb-start"
          number="01"
          title="Pick your starting point"
          hint="Choose the kind of project first, then the package that fits it."
        >
          <div role="tablist" aria-label="Kind of project" className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={category === item.id}
                onClick={() => chooseCategory(item.id)}
                className={`rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  category === item.id ? "border-ink bg-ink text-white" : "border-ink/20 text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted mb-6 max-w-2xl">{categoryInfo.blurb}</p>

          {category === "wordpress" ? (
            <>
              <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">New WordPress website</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">{wordpressBuilds.map(foundationCard)}</div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Fix an existing WordPress site</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">{wordpressRepairs.map(foundationCard)}</div>
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">{choices.map(foundationCard)}</div>
          )}

          {payOptions.length > 1 && (
            <div className="rounded-card border border-line bg-molten-soft p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-ink mb-1">
                How do you want to pay for {foundation?.name}?
              </p>
              <p className="text-sm text-body mb-4">Pick what suits your cash flow. The site is the same either way.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {payOptions.map((plan) => (
                  <OptionCard
                    key={plan.id}
                    selected={(selection.paymentPlan ?? "standard") === plan.id}
                    onClick={() => update({ paymentPlan: plan.id })}
                    title={plan.name}
                    price={plan.price}
                    summary={plan.summary}
                  />
                ))}
              </div>
            </div>
          )}
        </Step>

        <Step id="pb-extras" number="02" title="Add what you need" hint="Only pay for the extras that matter to you.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ADDONS.map((addon) => {
              const reason = addonUnavailableReason(addon.id, selection);
              const quantity = selection.addons[addon.id] ?? 0;
              const price = `${formatUsd(addon.price)}${addon.isFloor ? "+" : ""}${addon.billing === "monthly" ? "/mo" : ""}${addon.perUnit ? " each" : ""}`;

              if (addon.perUnit) {
                return (
                  <div
                    key={addon.id}
                    className={`p-5 rounded-card border ${quantity > 0 && !reason ? "border-accent bg-accent/15" : "border-white/80 bg-paper"} ${reason ? "opacity-40" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-ink font-bold">{addon.name}</span>
                      <span className="text-sm text-body whitespace-nowrap">{price}</span>
                    </div>
                    <p className="text-sm text-body mb-4">{addon.summary}</p>
                    {reason ? (
                      <span className="text-xs uppercase tracking-widest text-muted">{reason}</span>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label={`Remove one ${addon.name.toLowerCase()}`}
                          onClick={() => setAddon(addon.id, quantity - 1)}
                          className="w-11 h-11 rounded-full border border-ink/15 bg-paper text-ink hover:bg-white"
                        >
                          −
                        </button>
                        <span className="text-ink w-8 text-center" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one ${addon.name.toLowerCase()}`}
                          onClick={() => setAddon(addon.id, Math.min(quantity + 1, addon.maxQuantity ?? 1))}
                          className="w-11 h-11 rounded-full border border-ink/15 bg-paper text-ink hover:bg-white"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <OptionCard
                  key={addon.id}
                  selected={quantity > 0 && !reason}
                  onClick={() => setAddon(addon.id, quantity > 0 ? 0 : 1)}
                  title={addon.name}
                  price={price}
                  summary={addon.summary}
                  meta={
                    addon.id === "print_shop"
                      ? selection.foundationId === "spark"
                        ? `${addon.badge} · Pairs perfectly with The Spark`
                        : `${addon.badge} · Works with any package`
                      : addon.badge
                  }
                  disabledReason={reason}
                />
              );
            })}
          </div>
        </Step>

        <Step
          id="pb-care"
          number="03"
          title="Keep it running"
          hint={
            careRequired
              ? "A care plan is required with every WordPress build. It covers hosting on AWS, updates, backups, and security monitoring. Steady is the minimum."
              : careRecommended
                ? "We recommend a care plan after every repair, so the site stays updated, backed up, and monitored instead of drifting back into trouble."
                : "Maintenance keeps your site updated, secure, and backed up after launch."
          }
        >
          <MonthlyPicker
            options={MAINTENANCE_PLANS}
            value={effectiveCare}
            onChange={(maintenanceId) => update({ maintenanceId })}
            noneLabel="No maintenance"
            required={careRequired}
            recommendedId={careRecommended ? "steady" : undefined}
          />
        </Step>

        <Step id="pb-marketing" number="04" title="Bring in customers" hint="Ongoing marketing to get your new site found and turning visitors into leads.">
          <MonthlyPicker
            options={MARKETING_PLANS}
            value={selection.marketingId}
            onChange={(marketingId) => update({ marketingId })}
            noneLabel="No marketing"
          />
        </Step>

        <Step
          id="pb-quote"
          number="05"
          title="Get your quote sheet"
          hint="Tell us where to send it. Your itemized quote sheet appears the moment you send, a copy lands in your inbox, and James emails your written proposal within one business day."
        >
          <form data-form="package_builder" className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="pb-name" className={labelClass}>
                  Your name *
                </label>
                <input id="pb-name" name="name" required className={inputClass} placeholder="Jane Doe" autoComplete="name" />
              </div>
              <div>
                <label htmlFor="pb-email" className={labelClass}>
                  Email *
                </label>
                <input
                  id="pb-email"
                  name="email"
                  type="email"
                  required
                  className={inputClass}
                  placeholder="jane@business.com"
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="pb-company" className={labelClass}>
                  Business name
                </label>
                <input id="pb-company" name="company" className={inputClass} placeholder="Doe Bakery" autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="pb-phone" className={labelClass}>
                  Phone
                </label>
                <input id="pb-phone" name="phone" type="tel" className={inputClass} placeholder="(555) 555-5555" autoComplete="tel" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="pb-website" className={labelClass}>
                  Current website (if any)
                </label>
                <input id="pb-website" name="websiteUrl" className={inputClass} placeholder="doebakery.com" autoComplete="url" />
              </div>
            </div>
            <div>
              <label htmlFor="pb-notes" className={labelClass}>
                Anything else we should know?
              </label>
              <textarea
                id="pb-notes"
                name="notes"
                rows={4}
                className={`${inputClass} resize-none`}
                placeholder="Goals, deadlines, sites you like, features you need..."
              />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="pb-fax">Fax</label>
              <input id="pb-fax" name="fax" tabIndex={-1} autoComplete="off" />
            </div>

            <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileReset} />

            {status === "error" && <p className="text-red-400 text-sm">{errorMsg}</p>}

            <button
              type="submit"
              disabled={status === "sending" || quote.lines.length === 0 || (turnstileEnabled && !turnstileToken)}
              className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Preparing your quote sheet..." : "Get my quote sheet"}
            </button>
            <p className="text-muted text-xs text-center" aria-live="polite">
              {status === "sending"
                ? "This takes a few seconds while we write up your quote sheet."
                : "No payment and no obligation. Your written proposal follows within one business day."}
            </p>
          </form>
        </Step>
      </div>

      <aside className="lg:sticky lg:top-28 pt-10">
        <QuoteSummary quote={quote}>
          {checkoutHref ? (
            <>
              <a href={checkoutHref} className="btn btn-primary mt-6 flex text-center">
                {CHECKOUT_CTA_LABEL}
              </a>
              <p className="mt-3 text-xs text-muted text-center">
                Share your project details and pay securely. {CHECKOUT_REFUND_TEXT}
              </p>
              <a
                href="#pb-name"
                className="mt-4 block text-sm text-center text-ink underline underline-offset-4 decoration-molten decoration-2"
              >
                Not ready? Get a free quote sheet instead
              </a>
            </>
          ) : quote.paymentPlan === "after_design" ? (
            <>
              <a href={FREE_HOMEPAGE_HREF} data-track="Builder: free homepage" className="btn btn-primary mt-6 flex text-center">
                {FREE_HOMEPAGE_CTA}
              </a>
              {!eligibility.ok && <p className="mt-3 text-xs text-muted text-center">{eligibility.reason}</p>}
            </>
          ) : (
            <>
              <a href="#pb-name" className="btn btn-primary mt-6 flex text-center">
                Get my quote sheet
              </a>
              <p className="mt-3 text-xs text-muted text-center">
                Instant quote sheet &middot; Written proposal within one business day
              </p>
              {!eligibility.ok && quote.lines.length > 0 && (
                <p className="mt-3 text-xs text-muted text-center">{eligibility.reason}</p>
              )}
            </>
          )}
        </QuoteSummary>
      </aside>
    </div>
  );
}
