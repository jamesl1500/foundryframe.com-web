/**
 * Checkout Success Page - Foundry Frame
 * =======================================
 * Where Stripe sends clients after paying. Looks the session up in Stripe
 * (never trusting the URL alone) to confirm what was bought, and explains
 * what happens next. The webhook does the real work: this page only reads.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import CheckoutDraftReset from "@/components/CheckoutDraftReset";
import PurchaseTracking from "@/components/PurchaseTracking";
import { getStripe, stripeConfigured } from "@/lib/server/stripe";
import { BUSINESS_EMAIL, CHECKOUT_FOLLOW_UP, CHECKOUT_REFUND_TEXT, CLIENT_PORTAL } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "You're booked in",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function loadSession(sessionId: string) {
  if (!sessionId.startsWith("cs_") || !stripeConfigured()) return null;
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return {
      paid: session.payment_status !== "unpaid",
      id: session.id,
      value: (session.amount_total ?? 0) / 100,
      item: session.metadata?.foundation_id ?? "unknown",
      plan: session.metadata?.payment_plan ?? "unknown",
      email: session.customer_details?.email ?? session.customer_email ?? null,
      business: session.metadata?.business_name ?? null,
    };
  } catch {
    return null;
  }
}

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = (await searchParams).session_id;
  const session = await loadSession(typeof raw === "string" ? raw : "");
  const processing = session !== null && !session.paid;

  return (
    <section className="pt-32 pb-24 lg:pt-40">
      {session?.paid && <CheckoutDraftReset />}
      {session?.paid && (
        <PurchaseTracking id={session.id} value={session.value} item={session.item} plan={session.plan} />
      )}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 [&>*]:max-w-3xl">
        <p className="eyebrow mb-6">{processing ? "Payment processing" : "Order confirmed"}</p>
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-ink leading-[1.05] tracking-tight">
          {processing ? "Almost there." : "You're booked in."}
        </h1>
        <p className="text-body text-lg mt-6">
          {processing
            ? "Your bank payment is still clearing. That usually takes a few business days, and we'll email you the moment it does."
            : `Thank you${session?.business ? `, ${session.business}` : ""}. James has your details and will reach out within ${CHECKOUT_FOLLOW_UP}.`}
        </p>
        {session?.email && (
          <p className="text-body mt-4">
            A confirmation is on its way to <strong>{session.email}</strong>, and Stripe sends your receipt separately.
          </p>
        )}

        <ol className="mt-10 space-y-3">
          {[
            `James reviews your business details, logo, and domain, then emails you within ${CHECKOUT_FOLLOW_UP}.`,
            `You get your ${CLIENT_PORTAL.name} client portal and a short questionnaire about your brand and goals.`,
            "We design your homepage first and send a recorded walkthrough for your feedback.",
          ].map((step, index) => (
            <li key={step} className="rounded-card border border-line bg-paper p-5 flex gap-4">
              <span className="text-xs uppercase tracking-[0.3em] text-molten-deep font-bold pt-1">0{index + 1}</span>
              <span className="text-body">{step}</span>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-sm text-muted">
          {CHECKOUT_REFUND_TEXT} Questions in the meantime? Email{" "}
          <a href={`mailto:${BUSINESS_EMAIL}`} className="underline underline-offset-4">
            {BUSINESS_EMAIL}
          </a>
          .
        </p>
        <Link href="/" className="btn btn-glass mt-8 inline-flex">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
