import type { LeadSource } from "@/lib/lead-source";
import type { PackageSelection, PaymentPlanId } from "@/lib/package-builder/catalog";
import type { CheckoutIntake } from "@/lib/checkout/intake";
import type { CheckoutPlan } from "@/lib/checkout/plan";

/* pending: intake saved, not paid yet. paid: Stripe confirmed payment.
   in_progress / launched: James moves it along. expired: checkout link
   lapsed unpaid. cancelled / refunded: set by hand when a client backs out. */
export const ORDER_STATUSES = ["pending", "paid", "in_progress", "launched", "expired", "cancelled", "refunded"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (ORDER_STATUSES as readonly string[]).includes(value);
}

export type WebsiteOrderRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  status: OrderStatus;
  contact_name: string;
  email: string;
  phone: string | null;
  business_name: string;
  foundation_id: string;
  payment_plan: PaymentPlanId;
  term_months: number | null;
  selection: PackageSelection;
  plan: CheckoutPlan;
  intake: CheckoutIntake;
  logo_path: string | null;
  due_today: number;
  monthly_amount: number;
  amount_paid_cents: number | null;
  promotion_code: string | null;
  stripe_session_id: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  stripe_schedule_id: string | null;
  paid_at: string | null;
  email_sent: boolean;
  source?: LeadSource | null;
  admin_notes: string | null;
};
