import { NextResponse } from "next/server";
import { requireAdmin } from "@/app/api/admin/_utils";
import { getOrder, logoDownloadUrl } from "@/lib/checkout/repository";

/** Sends an admin to a short-lived download link for an order's logo. */
export async function GET(_request: Request, context: RouteContext<"/api/admin/orders/[id]/logo">) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await context.params;
  const order = await getOrder(id).catch(() => null);
  if (!order?.logo_path) {
    return NextResponse.json({ error: "This order has no logo." }, { status: 404 });
  }
  const url = await logoDownloadUrl(order.logo_path, 5 * 60);
  if (!url) {
    return NextResponse.json({ error: "Couldn't create a download link." }, { status: 502 });
  }
  return NextResponse.redirect(url);
}
