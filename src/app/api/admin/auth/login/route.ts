import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { verifyAdminLogin, getAdminAuthorization } from "@/lib/auth/admin-users";
import { hasSameOrigin, normalizeEmail, readJsonBody, validLoginPassword } from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/auth/session";
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const limited = await enforceRateLimit(request, "admin-login", { ipLimit: 20, windowSeconds: 900 });
  if (limited) return limited;
  const body = await readJsonBody(request, 4096);
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401 });
  const input = body as Record<string, unknown>;
  const email = normalizeEmail(input.username);
  const password = input.password;
  if (!email || !validLoginPassword(password)) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const identityLimit = await enforceRateLimit(request, "admin-login-account", { ipLimit: 20, identity: email, identityLimit: 8, windowSeconds: 900 });
  if (identityLimit) return identityLimit;
  try {
    if (!(await verifyAdminLogin(email, password))) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401, headers: { "Cache-Control": "no-store" } });
    const authorization = await getAdminAuthorization(email);
    if (!authorization) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401 });
    const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(SESSION_COOKIE, await createSessionToken(email, authorization.sessionVersion), sessionCookieOptions);
    return response;
  } catch (error) {
    console.error("POST /api/admin/auth/login failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  }
}
