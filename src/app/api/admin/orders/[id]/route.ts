import { NextResponse } from "next/server";
import { badRequest, requireAdmin } from "@/app/api/admin/_utils";
import { ORDER_STATUSES, isOrderStatus, updateOrder } from "@/lib/checkout/repository";

/** Moves a website order along (in progress, launched, refunded...). */
export async function PATCH(request: Request, context: RouteContext<"/api/admin/orders/[id]">) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Record<string, unknown>;
    if (!isOrderStatus(body.status)) {
      return badRequest(`Status must be one of: ${ORDER_STATUSES.join(", ")}.`);
    }
    return NextResponse.json({ data: await updateOrder(id, { status: body.status }) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update order.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
