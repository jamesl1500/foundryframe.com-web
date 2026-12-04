/**
 * Checkout Page - Foundry Frame
 * ===============================
 * Buy a fixed-price website or launch bundle online. Reached from the
 * package builder (?p= carries the whole selection) or straight from a
 * package page (?package=blueprint&plan=monthly_24). The client fills in
 * their project details here, then pays on Stripe's hosted checkout.
 * Packages that need a written proposal are sent back to the builder.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import { buildCheckoutPlan, checkoutEligibility, decodeSelection } from "@/lib/checkout/plan";
import {
  FOUNDATIONS,
  PAYMENT_PLAN_IDS,
  formatUsd,
  parseSelection,
  type PackageSelection,
  type PaymentPlanId,
} from "@/lib/package-builder/catalog";
import { BUILDER_CTA_LABEL, BUILDER_HREF, CHECKOUT_REFUND_TEXT, PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Start your Foundry Frame website: share your project details and pay securely online.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

/** The selection from ?p=, or a bare package from ?package= (with optional ?plan=). */
function selectionFrom(params: { [key: string]: string | string[] | undefined }): PackageSelection | null {
  const packed = first(params.p);
  if (packed) return parseSelection(decodeSelection(packed));
  const foundationId = first(params.package);
  if (!foundationId) return null;
  const plan = first(params.plan);
  return parseSelection({
    foundationId,
    maintenanceId: null,
    marketingId: null,
    addons: {},
    paymentPlan: (PAYMENT_PLAN_IDS as readonly string[]).includes(plan) ? (plan as PaymentPlanId) : "standard",
  });
}

function Shell({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="pt-32 pb-24 lg:pt-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="text-5xl sm:text-6xl font-heading font-bold text-ink leading-[0.95] tracking-tight max-w-4xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}

function PackagePicker() {
  const options = FOUNDATIONS.filter((option) =>
    checkoutEligibility({ foundationId: option.id, maintenanceId: null, marketingId: null, addons: {} }).ok
  );
  return (
    <Shell eyebrow="Checkout" title="Pick the package you want to start.">
      <p className="text-body mt-6 max-w-2xl">
        Every fixed-price website and launch bundle can be bought online. Want extras or a care plan? Build it in the
        package builder first and it carries over here.
      </p>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl">
        {options.map((option) => (
          <Link
            key={option.id}
            href={`/checkout?package=${option.id}`}
            className="rounded-card border-[1.5px] border-ink bg-paper p-5 hover:bg-white transition-colors"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-bold text-ink">{option.name}</span>
              <span className="text-sm text-body whitespace-nowrap">{formatUsd(option.price ?? 0)}</span>
            </span>
            <span className="mt-2 block text-sm text-body">{option.summary}</span>
          </Link>
        ))}
      </div>
      <Link href={BUILDER_HREF} className="btn btn-glass mt-8 inline-flex">
        {BUILDER_CTA_LABEL}
      </Link>
    </Shell>
  );
}

export default async function CheckoutPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const selection = selectionFrom(params);
  if (!selection) return <PackagePicker />;

  const eligibility = checkoutEligibility(selection);
  if (!eligibility.ok || !buildCheckoutPlan(selection)) {
    return (
      <Shell eyebrow="Checkout" title="This package needs a written proposal.">
        <p className="text-body mt-6 max-w-2xl">
          {eligibility.ok ? "This package can't be bought online." : eligibility.reason} You can adjust it in the package
          builder, or send it as is and James will email a written proposal within one business day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={BUILDER_HREF} className="btn btn-primary">
            Back to the package builder
          </Link>
          <Link href={PROPOSAL_HREF} className="btn btn-glass">
            {PROPOSAL_CTA_LABEL}
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <section className="pt-32 pb-24 lg:pt-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <p className="eyebrow mb-6">Checkout</p>
        <h1 className="text-5xl sm:text-6xl font-heading font-bold text-ink leading-[0.95] tracking-tight max-w-4xl">
          Tell us about your business. Then you&apos;re booked in.
        </h1>
        <p className="text-body mt-6 max-w-2xl">
          Everything James needs to start your site, in one form. After this you pay securely on Stripe, and James
          reaches out within one business day with your client portal. {CHECKOUT_REFUND_TEXT}
        </p>
        {first(params.canceled) && (
          <p className="mt-6 max-w-2xl rounded-2xl border-l-4 border-molten bg-molten-soft px-5 py-4 text-sm text-ink">
            Payment wasn&apos;t completed, so nothing was charged. Your details are still here whenever you&apos;re ready.
          </p>
        )}
        <CheckoutForm initialSelection={selection} />
      </div>
    </section>
  );
}
