/**
 * Cloudflare Turnstile - server-side verification
 * ================================================
 * Public form routes call verifyTurnstile() with the token the browser
 * widget produced. When TURNSTILE_SECRET_KEY isn't set (local dev, tests,
 * preview deploys without keys) the check is skipped, so the forms keep
 * working; set both keys in production to enforce it. If Cloudflare itself
 * can't be reached the check fails closed.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { createHmac, timingSafeEqual } from "node:crypto";
import { clientIp } from "@/lib/server/request-guard";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const TURNSTILE_FAILED = "Please complete the security check and try again.";

export async function verifyTurnstile(token: unknown, request: Request): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  try {
    const params = new URLSearchParams({ secret, response: token });
    const ip = clientIp(request);
    if (ip !== "unknown") params.set("remoteip", ip);

    const res = await fetch(VERIFY_URL, {
      method: "POST",
      body: params,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const result = (await res.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------
   Session pass for the chat. A chat is many requests, so asking for a
   fresh token on every message would be unusable. The first verified
   token earns a signed, HttpOnly cookie that later requests can show
   instead, until it expires.
   ------------------------------------------------------------------ */

const SESSION_COOKIE = "ff_ts";
const SESSION_SECONDS = 60 * 60;

function sign(expires: string, secret: string): string {
  return createHmac("sha256", secret).update(`turnstile:${expires}`).digest("hex");
}

function hasSession(request: Request, secret: string): boolean {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.split(/;\s*/).find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return false;
  const [expires, signature] = match.slice(SESSION_COOKIE.length + 1).split(".");
  if (!expires || !signature || Number(expires) < Date.now() / 1000) return false;
  const expected = Buffer.from(sign(expires, secret));
  const actual = Buffer.from(signature);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/**
 * Like verifyTurnstile, but a valid session cookie also passes. On a fresh
 * pass, `setCookie` holds the Set-Cookie header value to send back.
 */
export async function verifyTurnstileSession(
  token: unknown,
  request: Request
): Promise<{ ok: boolean; setCookie?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true };
  if (hasSession(request, secret)) return { ok: true };
  if (!(await verifyTurnstile(token, request))) return { ok: false };

  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return {
    ok: true,
    setCookie: `${SESSION_COOKIE}=${expires}.${sign(expires, secret)}; Path=/api/chat; Max-Age=${SESSION_SECONDS}; HttpOnly; SameSite=Lax${secure}`,
  };
}
