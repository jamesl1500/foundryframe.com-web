import { afterEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstile, verifyTurnstileSession } from "@/lib/server/turnstile";

const request = new Request("https://www.foundryframe.com/api/contact", {
  method: "POST",
  headers: { "x-forwarded-for": "203.0.113.9" },
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("verifyTurnstile", () => {
  it("skips the check when no secret is configured", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    expect(await verifyTurnstile(undefined, request)).toBe(true);
  });

  it("rejects a missing token when a secret is configured", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await verifyTurnstile(undefined, request)).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("accepts a token Cloudflare approves and sends the secret and IP", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ success: true }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await verifyTurnstile("tok", request)).toBe(true);
    const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
    expect(body.get("secret")).toBe("secret");
    expect(body.get("response")).toBe("tok");
    expect(body.get("remoteip")).toBe("203.0.113.9");
  });

  it("rejects a token Cloudflare refuses, and fails closed on errors", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ success: false })));
    expect(await verifyTurnstile("tok", request)).toBe(false);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect(await verifyTurnstile("tok", request)).toBe(false);
  });
});

describe("verifyTurnstileSession", () => {
  const chat = (headers: Record<string, string> = {}) =>
    new Request("https://www.foundryframe.com/api/chat", { method: "POST", headers: { "x-forwarded-for": "203.0.113.9", ...headers } });

  it("skips the check without a secret", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    expect(await verifyTurnstileSession(undefined, chat())).toEqual({ ok: true });
  });

  it("issues a cookie after a good token, then accepts the cookie alone", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ success: true })));
    const first = await verifyTurnstileSession("tok", chat());
    expect(first.ok).toBe(true);
    expect(first.setCookie).toMatch(/^ff_ts=\d+\.[a-f0-9]{64}; Path=\/api\/chat; .*HttpOnly/);

    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const cookie = first.setCookie!.split(";")[0];
    expect(await verifyTurnstileSession(undefined, chat({ cookie }))).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a forged or expired cookie and a missing token", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn());
    const forged = `ff_ts=${Math.floor(Date.now() / 1000) + 3600}.${"0".repeat(64)}`;
    expect((await verifyTurnstileSession(undefined, chat({ cookie: forged }))).ok).toBe(false);
    const expired = `ff_ts=1.${"0".repeat(64)}`;
    expect((await verifyTurnstileSession(undefined, chat({ cookie: expired }))).ok).toBe(false);
  });
});
