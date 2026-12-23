import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { findMemberForLogin } from "@/lib/db/registrations";
import { verifyPassword } from "@/lib/auth/admin-users";
import { hasSameOrigin, normalizeEmail, readJsonBody, validLoginPassword } from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { MEMBER_COOKIE, createMemberToken, memberCookieOptions } from "@/lib/auth/session";
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const limited = await enforceRateLimit(request, "member-login", { ipLimit: 20, identityLimit: 8, windowSeconds: 900 });
  if (limited) return limited;
  const body = await readJsonBody(request, 4096);
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  const source = body as Record<string, unknown>;
  const email = normalizeEmail(source.email);
  const password = source.password;
  if (!email || !validLoginPassword(password)) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const identityLimit = await enforceRateLimit(request, "member-login-account", { ipLimit: 20, identity: email, identityLimit: 8, windowSeconds: 900 });
  if (identityLimit) return identityLimit;
  try {
    const member = await findMemberForLogin(email);
    const valid = await verifyPassword(password, member?.passwordHash ?? null);
    if (!member || !valid) return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401, headers: { "Cache-Control": "no-store" } });
    const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(MEMBER_COOKIE, await createMemberToken({ id: member.id, version: member.sessionVersion }), memberCookieOptions);
    return response;
  } catch (error) {
    console.error("POST /api/member/login failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  }
}
