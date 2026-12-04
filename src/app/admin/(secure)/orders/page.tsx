import OrdersClient from "@/components/admin/OrdersClient";
import { listOrders } from "@/lib/checkout/repository";

async function loadOrders() {
  try {
    return { orders: await listOrders(), loadError: "" };
  } catch (error) {
    return {
      orders: [],
      loadError: error instanceof Error ? error.message : "Unable to load website orders",
    };
  }
}

export default async function WebsiteOrdersPage() {
  const { orders, loadError } = await loadOrders();

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3">Online checkout</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-2">Website Orders</h1>
          <p className="text-sm text-gray-400 max-w-3xl">
            Packages bought on /checkout, with everything the client filled in. Pending orders never finished paying:
            they&apos;re worth a follow-up. Refunds and subscription changes happen in the Stripe Dashboard; set the
            status here to match.
          </p>
        </div>

        {loadError ? (
          <div className="border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200">
            {loadError}. If the orders table doesn&apos;t exist yet, run
            <code className="mx-1">supabase/migrations/20261204000000_website_orders.sql</code>
            against the Supabase project.
          </div>
        ) : (
          <OrdersClient orders={orders} />
        )}
      </div>
    </section>
  );
}
