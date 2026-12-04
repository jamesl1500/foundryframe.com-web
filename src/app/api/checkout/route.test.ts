import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  throttleHit: vi.fn(),
  insertOrder: vi.fn(),
  updateOrder: vi.fn(),
  uploadLogo: vi.fn(),
  createCheckoutSession: vi.fn(),
  stripeConfigured: vi.fn(),
}));

vi.mock("@/lib/server/request-guard", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/server/request-guard")>()),
  throttleHit: mocks.throttleHit,
}));
vi.mock("@/lib/checkout/repository", () => ({
  insertOrder: mocks.insertOrder,
  updateOrder: mocks.updateOrder,
  uploadLogo: mocks.uploadLogo,
}));
vi.mock("@/lib/server/stripe", () => ({
  createCheckoutSession: mocks.createCheckoutSession,
  stripeConfigured: mocks.stripeConfigured,
}));

const { POST } = await import("@/app/api/checkout/route");

const intake = {
  contactName: "Jane Doe",
  email: "jane@doebakery.com",
  phone: "(216) 555-0100",
  businessName: "Doe Bakery LLC",
  siteName: "Doe Bakery",
  businessDescription: "Custom cakes.",
  serviceAreas: "Lorain County",
  businessHours: "Mon-Fri 8-6",
  domainStatus: "own",
  domain: "doebakery.com",
  pageCount: 5,
  acceptTerms: true,
};

function request(payload: Record<string, unknown>, logo?: File, origin = "https://www.foundryframe.com") {
  const form = new FormData();
  form.set("payload", JSON.stringify(payload));
  if (logo) form.set("logo", logo);
  return new Request("https://www.foundryframe.com/api/checkout", { method: "POST", body: form, headers: { origin } });
}

const logo = () => new File([new Uint8Array([137, 80, 78, 71])], "logo.png", { type: "image/png" });

beforeEach(() => {
  vi.clearAllMocks();
  mocks.stripeConfigured.mockReturnValue(true);
  mocks.throttleHit.mockResolvedValue(true);
  mocks.insertOrder.mockResolvedValue({ id: "order-1" });
  mocks.updateOrder.mockResolvedValue({});
  mocks.uploadLogo.mockResolvedValue("order-1/logo.png");
  mocks.createCheckoutSession.mockResolvedValue({ id: "cs_test_1", url: "https://checkout.stripe.com/c/pay/cs_test_1" });
});

describe("POST /api/checkout", () => {
  it("saves the order, stores the logo, and returns the Stripe URL", async () => {
    const selection = { foundationId: "blueprint", maintenanceId: null, marketingId: null, addons: { print_shop: 1 }, paymentPlan: "monthly_24" };
    const res = await POST(request({ selection, intake }, logo()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ url: "https://checkout.stripe.com/c/pay/cs_test_1", orderId: "order-1" });

    const row = mocks.insertOrder.mock.calls[0][0];
    expect(row).toMatchObject({ business_name: "Doe Bakery LLC", payment_plan: "monthly_24", term_months: 24, due_today: 204 + 150, monthly_amount: 204 });
    expect(mocks.uploadLogo).toHaveBeenCalledWith("order-1", expect.any(File));
    expect(mocks.updateOrder).toHaveBeenCalledWith("order-1", { logo_path: "order-1/logo.png" });
    expect(mocks.createCheckoutSession.mock.calls[0][0]).toMatchObject({ orderId: "order-1", plan: { mode: "subscription" } });
    expect(mocks.updateOrder).toHaveBeenCalledWith("order-1", { stripe_session_id: "cs_test_1" });
  });

  it("never trusts prices from the browser", async () => {
    const selection = { foundationId: "spark", maintenanceId: null, marketingId: null, addons: {}, paymentPlan: "standard", price: 1 };
    await POST(request({ selection, intake, dueToday: 1 }, logo()));
    expect(mocks.insertOrder.mock.calls[0][0].due_today).toBe(1500);
  });

  it("requires a logo unless they don't have one or the bundle designs one", async () => {
    const spark = { foundationId: "spark", maintenanceId: null, marketingId: null, addons: {} };
    const missing = await POST(request({ selection: spark, intake }));
    expect(missing.status).toBe(400);
    expect((await missing.json()).fields.logo).toBeTruthy();

    expect((await POST(request({ selection: spark, intake: { ...intake, noLogo: true } }))).status).toBe(200);
    expect((await POST(request({ selection: { ...spark, foundationId: "ignite" }, intake }))).status).toBe(200);
  });

  it("returns field errors for a bad intake without saving anything", async () => {
    const res = await POST(request({ selection: { foundationId: "spark", addons: {} }, intake: { ...intake, pageCount: 9 } }, logo()));
    expect(res.status).toBe(400);
    expect((await res.json()).fields.pageCount).toMatch(/between 1 and 5/);
    expect(mocks.insertOrder).not.toHaveBeenCalled();
  });

  it("refuses packages that need a proposal", async () => {
    const res = await POST(request({ selection: { foundationId: "monument", addons: {} }, intake }, logo()));
    expect(res.status).toBe(400);
    expect(mocks.insertOrder).not.toHaveBeenCalled();
  });

  it("rejects other sites, and fails gracefully without Stripe or the rate limiter", async () => {
    const selection = { foundationId: "spark", addons: {} };
    expect((await POST(request({ selection, intake }, logo(), "https://evil.example"))).status).toBe(403);

    mocks.throttleHit.mockResolvedValueOnce(null);
    expect((await POST(request({ selection, intake }, logo()))).status).toBe(503);

    mocks.throttleHit.mockResolvedValueOnce(false);
    expect((await POST(request({ selection, intake }, logo()))).status).toBe(429);

    mocks.stripeConfigured.mockReturnValue(false);
    expect((await POST(request({ selection, intake }, logo()))).status).toBe(503);
  });

  it("reports a Stripe failure after saving the order for follow-up", async () => {
    mocks.createCheckoutSession.mockRejectedValueOnce(new Error("No such product: ff_spark"));
    const res = await POST(request({ selection: { foundationId: "spark", addons: {} }, intake }, logo()));
    expect(res.status).toBe(502);
    expect(mocks.insertOrder).toHaveBeenCalled();
  });
});
