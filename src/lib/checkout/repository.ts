/**
 * Website Orders - Foundry Frame
 * ================================
 * Reads and writes public.website_orders (checkout purchases) and the
 * private checkout-logos bucket. Server-only: uses the service role key.
 * See supabase/migrations/20261204000000_website_orders.sql.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { LooseSupabaseClient } from "@/lib/supabase/loose-client";
import { insertWithSource } from "@/lib/server/lead-source";
import { LOGO_TYPES } from "@/lib/checkout/intake";
import type { WebsiteOrderRecord } from "@/lib/checkout/types";

export { ORDER_STATUSES, isOrderStatus } from "@/lib/checkout/types";
export type { OrderStatus, WebsiteOrderRecord } from "@/lib/checkout/types";

export const LOGO_BUCKET = "checkout-logos";

function db() {
  return getSupabaseAdminClient() as unknown as LooseSupabaseClient;
}

export async function insertOrder(
  row: Omit<
    WebsiteOrderRecord,
    | "id"
    | "created_at"
    | "updated_at"
    | "status"
    | "logo_path"
    | "amount_paid_cents"
    | "promotion_code"
    | "stripe_session_id"
    | "stripe_customer_id"
    | "stripe_subscription_id"
    | "stripe_schedule_id"
    | "paid_at"
    | "email_sent"
    | "admin_notes"
  >
): Promise<WebsiteOrderRecord> {
  const { data, error } = await insertWithSource(
    (values) => db().from("website_orders").insert(values).select("*").single(),
    row
  );
  if (error) throw new Error(error.message);
  return data as WebsiteOrderRecord;
}

export async function updateOrder(id: string, patch: Partial<WebsiteOrderRecord>): Promise<WebsiteOrderRecord> {
  const { data, error } = await db().from("website_orders").update(patch).eq("id", id).select("*").single();
  if (error) throw new Error(error.message);
  return data as WebsiteOrderRecord;
}

export async function getOrder(id: string): Promise<WebsiteOrderRecord | null> {
  const { data, error } = await db().from("website_orders").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as WebsiteOrderRecord | null) ?? null;
}

/**
 * Moves a pending order to `status` and returns it, or returns null when it
 * isn't pending any more. Stripe can deliver a webhook more than once, so
 * only the call that wins this update sends emails.
 */
export async function settlePendingOrder(
  id: string,
  status: "paid" | "expired",
  patch: Partial<WebsiteOrderRecord> = {}
): Promise<WebsiteOrderRecord | null> {
  const { data, error } = await db()
    .from("website_orders")
    .update({ ...patch, status })
    .eq("id", id)
    .eq("status", "pending")
    .select("*")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as WebsiteOrderRecord | null) ?? null;
}

export async function listOrders(): Promise<WebsiteOrderRecord[]> {
  const { data, error } = await db()
    .from("website_orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return (data as WebsiteOrderRecord[]) ?? [];
}

/** Stores a checkout logo under the order's id and returns its object path. */
export async function uploadLogo(orderId: string, file: File): Promise<string> {
  const path = `${orderId}/logo.${LOGO_TYPES[file.type] ?? "bin"}`;
  const { error } = await db()
    .storage.from(LOGO_BUCKET)
    .upload(path, new Uint8Array(await file.arrayBuffer()), {
      contentType: file.type,
      upsert: true,
      cacheControl: "3600",
    });
  if (error) throw new Error(error.message);
  return path;
}

/** A download link to a private logo, valid for `expiresIn` seconds. */
export async function logoDownloadUrl(path: string, expiresIn = 60 * 60): Promise<string | null> {
  const { data, error } = await db()
    .storage.from(LOGO_BUCKET)
    .createSignedUrl(path, expiresIn, { download: true });
  if (error) {
    console.error("Logo signed URL failed:", error.message);
    return null;
  }
  return data?.signedUrl ?? null;
}
