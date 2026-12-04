"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DOMAIN_STATUS_LABELS } from "@/lib/checkout/intake";
import { ORDER_STATUSES, type OrderStatus, type WebsiteOrderRecord } from "@/lib/checkout/types";
import { describeLeadSource } from "@/lib/lead-source";
import { formatUsd } from "@/lib/package-builder/catalog";

const statusLabels: Record<OrderStatus, string> = {
  pending: "Pending payment",
  paid: "Paid",
  in_progress: "In progress",
  launched: "Launched",
  expired: "Expired",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

function billing(order: WebsiteOrderRecord) {
  const { plan } = order;
  if (plan.term) return `${formatUsd(plan.monthly)}/mo × ${plan.term.months}, then ${formatUsd(plan.monthly - plan.term.installment)}/mo`;
  return plan.careAtLaunch ? `Paid in full · ${plan.careAtLaunch.name} ${formatUsd(plan.careAtLaunch.price)}/mo from launch` : "Paid in full";
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-widest text-gray-500">{label}</dt>
      <dd className="text-white whitespace-pre-wrap break-words">{value}</dd>
    </div>
  );
}

export default function OrdersClient({ orders }: { orders: WebsiteOrderRecord[] }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<OrderStatus | "all">("paid");
  const [expandedId, setExpandedId] = useState("");
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: orders.length };
    for (const order of orders) result[order.status] = (result[order.status] ?? 0) + 1;
    return result;
  }, [orders]);

  const visible = activeTab === "all" ? orders : orders.filter((order) => order.status === activeTab);

  async function setStatus(id: string, status: OrderStatus) {
    setBusyId(id);
    setError("");
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error || "Unable to update order.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update order.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {(["all", ...ORDER_STATUSES] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 border text-[10px] uppercase tracking-widest ${
              activeTab === tab ? "border-white bg-white text-black" : "border-white/20 text-gray-300 hover:bg-white/5"
            }`}
          >
            {tab === "all" ? "All" : statusLabels[tab]} ({counts[tab] ?? 0})
          </button>
        ))}
      </div>

      {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

      {visible.length === 0 ? (
        <div className="border border-white/10 p-10 text-center text-sm text-gray-500">No orders here yet.</div>
      ) : (
        <div className="divide-y divide-white/10 border border-white/10">
          {visible.map((order) => {
            const expanded = expandedId === order.id;
            const { intake } = order;
            return (
              <div key={order.id} className="p-5">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? "" : order.id)}
                    className="flex-1 text-left"
                    aria-expanded={expanded}
                  >
                    <p className="text-white font-bold">
                      {order.business_name}
                      <span className="text-gray-400 font-normal"> · {order.contact_name}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(order.created_at)} · {order.plan.foundationName} · {billing(order)}
                    </p>
                  </button>
                  <div className="text-right">
                    <p className="text-white font-heading font-bold">
                      {order.amount_paid_cents !== null ? formatUsd(order.amount_paid_cents / 100) : formatUsd(order.due_today)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {order.amount_paid_cents !== null ? "paid" : "due at checkout"}
                      {order.promotion_code ? ` · ${order.promotion_code}` : ""}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    disabled={busyId === order.id}
                    onChange={(event) => setStatus(order.id, event.target.value as OrderStatus)}
                    className="bg-black border border-white/20 px-3 py-2 text-xs uppercase tracking-widest text-white"
                    aria-label={`Status for ${order.business_name}`}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {statusLabels[status]}
                      </option>
                    ))}
                  </select>
                </div>

                {expanded && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6 text-sm">
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-[10px] uppercase tracking-widest text-gray-500">Contact</dt>
                        <dd className="text-white">
                          {intake.contactName} ·{" "}
                          <a href={`mailto:${intake.email}`} className="underline">
                            {intake.email}
                          </a>{" "}
                          ·{" "}
                          <a href={`tel:${intake.phone}`} className="underline">
                            {intake.phone}
                          </a>
                        </dd>
                      </div>
                      <Detail label="Website name" value={intake.siteName} />
                      <Detail label="What they do" value={intake.businessDescription} />
                      <Detail label="Service areas" value={intake.serviceAreas} />
                      <Detail label="Business hours" value={intake.businessHours} />
                      <Detail label="Address" value={intake.businessAddress} />
                      <Detail label="Current website" value={intake.currentWebsite} />
                      <Detail
                        label="Domain"
                        value={`${DOMAIN_STATUS_LABELS[intake.domainStatus]}${intake.domain ? `: ${intake.domain}` : ""}`}
                      />
                      <Detail
                        label="Pages"
                        value={`${intake.pageCount} of ${order.plan.pageLimit}${intake.pageList ? `\n${intake.pageList}` : ""}`}
                      />
                    </dl>
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-[10px] uppercase tracking-widest text-gray-500">Logo</dt>
                        <dd className="text-white">
                          {order.logo_path ? (
                            <a href={`/api/admin/orders/${order.id}/logo`} className="underline" target="_blank" rel="noreferrer">
                              Download logo
                            </a>
                          ) : intake.noLogo ? (
                            <span className="text-amber-200">No logo yet: follow up about logo design</span>
                          ) : (
                            "Designed as part of the bundle"
                          )}
                        </dd>
                      </div>
                      <Detail label="Brand colors" value={intake.brandColors} />
                      <Detail label="Sites they like" value={intake.inspiration} />
                      <Detail label="Notes" value={intake.notes} />
                      <div>
                        <dt className="text-[10px] uppercase tracking-widest text-gray-500">Charged</dt>
                        <dd>
                          <ul className="space-y-1">
                            {order.plan.items.map((item) => (
                              <li key={`${item.product}-${item.role}`} className="flex justify-between gap-4 text-white">
                                <span>
                                  {item.label}
                                  {item.quantity > 1 ? ` × ${item.quantity}` : ""}
                                </span>
                                <span className="whitespace-nowrap">
                                  {formatUsd(item.unitAmount * item.quantity)}
                                  {item.recurring ? "/mo" : ""}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <Detail label="Stripe" value={[order.stripe_customer_id, order.stripe_subscription_id, order.stripe_schedule_id].filter(Boolean).join(" · ")} />
                      <Detail label="Source" value={describeLeadSource(order.source)} />
                      {order.status !== "pending" && !order.email_sent && (
                        <p className="text-xs text-amber-200">The confirmation emails for this order did not all send.</p>
                      )}
                      {order.plan.term && order.stripe_subscription_id && !order.stripe_schedule_id && (
                        <p className="text-xs text-amber-200">
                          No ownership schedule on this subscription: end the installment after {order.plan.term.months} payments in Stripe.
                        </p>
                      )}
                    </dl>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
