import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildCheckoutPlan } from "@/lib/checkout/plan";

const mocks = vi.hoisted(() => ({
  constructEvent: vi.fn(),
  retrieveSession: vi.fn(),
  scheduleOwnershipHandoff: vi.fn(),
  getOrder: vi.fn(),
  settlePendingOrder: vi.fn(),
  updateOrder: vi.fn(),
  logoDownloadUrl: vi.fn(),
  sendEmail: vi.fn(),
  sendMetaPurchase: vi.fn(),
}));

vi.mock("@/lib/server/meta-capi", () => ({ sendMetaPurchase: mocks.sendMetaPurchase }));

vi.mock("@/lib/server/stripe", () => ({
  getStripe: () => ({
    webhooks: { constructEvent: mocks.constructEvent },
    checkout: { sessions: { retrieve: mocks.retrieveSession } },
  }),
  scheduleOwnershipHandoff: mocks.scheduleOwnershipHandoff,
}));
vi.mock("@/lib/checkout/repository", () => ({
  getOrder: mocks.getOrder,
  settlePendingOrder: mocks.settlePendingOrder,
  updateOrder: mocks.updateOrder,
  logoDownloadUrl: mocks.logoDownloadUrl,
}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mocks.sendEmail };
  },
}));

vi.stubEnv("RESEND_API_KEY", "re_test");
vi.stubEnv("STRIPE_WEBHOOK_SECRET", "whsec_test");
const { POST } = await import("@/app/api/stripe/webhook/route");

const plan = buildCheckoutPlan({ foundationId: "blueprint", maintenanceId: null, marketingId: null, addons: {}, paymentPlan: "monthly_24" })!;
const order = {
  id: "11111111-2222-3333-4444-555555555555",
  status: "pending",
  email: "jane@doebakery.com",
  contact_name: "Jane Doe",
  business_name: "Doe Bakery LLC",
  plan,
  due_today: plan.dueToday,
  amount_paid_cents: null,
  logo_path: "order/logo.png",
  intake: {
    contactName: "Jane Doe",
    email: "jane@doebakery.com",
    phone: "2165550100",
    businessName: "Doe Bakery LLC",
    siteName: "Doe <Bakery>",
    businessDescription: "",
    serviceAreas: "Lorain",
    businessHours: "9-5",
    businessAddress: "",
    currentWebsite: "",
    domainStatus: "own",
    domain: "doebakery.com",
    pageCount: 5,
    pageList: "",
    brandColors: "",
    inspiration: "",
    noLogo: false,
    notes: "",
    acceptTerms: true,
  },
};

function webhook(type: string, object: Record<string, unknown>) {
  mocks.constructEvent.mockReturnValue({ type, data: { object } });
  return POST(new Request("https://www.foundryframe.com/api/stripe/webhook", { method: "POST", body: "{}", headers: { "stripe-signature": "t=1,v1=x" } }));
}

const session = {
  id: "cs_test_1",
  payment_status: "paid",
  metadata: { order_id: order.id },
  client_reference_id: order.id,
  subscription: "sub_1",
  customer: "cus_1",
  amount_total: 20400,
  discounts: [],
};

beforeEach(() => {
  vi.clearAllMocks();
  // Env stubs are undone after every test; the route reads the secret per request.
  vi.stubEnv("STRIPE_WEBHOOK_SECRET", "whsec_test");
  mocks.retrieveSession.mockResolvedValue(session);
  mocks.getOrder.mockResolvedValue(order);
  mocks.settlePendingOrder.mockImplementation(async (_id: string, status: string, patch: object) => ({ ...order, ...patch, status }));
  mocks.scheduleOwnershipHandoff.mockResolvedValue("sub_sched_1");
  mocks.logoDownloadUrl.mockResolvedValue("https://example.supabase.co/signed/logo.png");
  mocks.sendEmail.mockResolvedValue({ error: null });
  mocks.updateOrder.mockResolvedValue({});
});

describe("POST /api/stripe/webhook", () => {
  it("rejects requests without a valid signature", async () => {
    mocks.constructEvent.mockImplementation(() => {
      throw new Error("bad signature");
    });
    const res = await POST(new Request("https://x/api/stripe/webhook", { method: "POST", body: "{}", headers: { "stripe-signature": "bad" } }));
    expect(res.status).toBe(400);
    expect(mocks.settlePendingOrder).not.toHaveBeenCalled();
  });

  it("schedules the ownership handoff, marks the order paid, and emails both sides", async () => {
    const res = await webhook("checkout.session.completed", { id: "cs_test_1" });
    expect(res.status).toBe(200);
    expect(mocks.scheduleOwnershipHandoff).toHaveBeenCalledWith({ subscriptionId: "sub_1", installmentProductId: "ff_blueprint", months: 24 });
    expect(mocks.settlePendingOrder).toHaveBeenCalledWith(order.id, "paid", expect.objectContaining({ stripe_schedule_id: "sub_sched_1", amount_paid_cents: 20400 }));
    expect(mocks.sendEmail).toHaveBeenCalledTimes(2);
    const team = mocks.sendEmail.mock.calls.map((call) => call[0]).find((email) => Array.isArray(email.to));
    expect(team.html).toContain("Doe &lt;Bakery&gt;");
    expect(team.html).not.toContain("Doe <Bakery>");
    expect(mocks.updateOrder).toHaveBeenCalledWith(order.id, { email_sent: true });
    expect(mocks.sendMetaPurchase).toHaveBeenCalledWith(expect.objectContaining({ sessionId: "cs_test_1", value: 204, email: order.email }));
  });

  it("does nothing for an order that's already been handled", async () => {
    mocks.getOrder.mockResolvedValue({ ...order, status: "paid" });
    await webhook("checkout.session.completed", { id: "cs_test_1" });
    expect(mocks.settlePendingOrder).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
    expect(mocks.sendMetaPurchase).not.toHaveBeenCalled();
  });

  it("waits for bank payments to clear", async () => {
    mocks.retrieveSession.mockResolvedValue({ ...session, payment_status: "unpaid" });
    await webhook("checkout.session.completed", { id: "cs_test_1" });
    expect(mocks.settlePendingOrder).not.toHaveBeenCalled();
  });

  it("asks Stripe to retry when Stripe itself is unreachable", async () => {
    mocks.scheduleOwnershipHandoff.mockRejectedValue(Object.assign(new Error("connection"), { type: "StripeConnectionError" }));
    const res = await webhook("checkout.session.completed", { id: "cs_test_1" });
    expect(res.status).toBe(500);
    expect(mocks.settlePendingOrder).not.toHaveBeenCalled();
  });

  it("still confirms the order, and flags it, when the schedule can't be set", async () => {
    mocks.scheduleOwnershipHandoff.mockRejectedValue(new Error("no installment item"));
    const res = await webhook("checkout.session.completed", { id: "cs_test_1" });
    expect(res.status).toBe(200);
    const team = mocks.sendEmail.mock.calls.map((call) => call[0]).find((email) => Array.isArray(email.to));
    expect(team.html).toContain("Action needed");
  });

  it("expires abandoned checkouts", async () => {
    await webhook("checkout.session.expired", { id: "cs_test_1", metadata: { order_id: order.id } });
    expect(mocks.settlePendingOrder).toHaveBeenCalledWith(order.id, "expired");
  });
});
