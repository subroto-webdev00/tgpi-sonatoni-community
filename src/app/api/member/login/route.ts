import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { findMemberForLogin } from "@/lib/db/registrations";
import { verifyPassword } from "@/lib/auth/admin-users";
import {
  MEMBER_COOKIE,
  createMemberToken,
  memberCookieOptions,
} from "@/lib/auth/session";

/** Logs a registered member in with Gmail and password. */
export async function POST(request: Request) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "db_not_configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const source = (body ?? {}) as Record<string, unknown>;
  const email = typeof source.email === "string" ? source.email.trim() : "";
  const password = typeof source.password === "string" ? source.password : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  }

  try {
    const member = await findMemberForLogin(email);
    if (!member || !member.passwordHash) {
      return NextResponse.json(
        { ok: false, error: "invalid_credentials" },
        { status: 401 },
      );
    }

    const valid = await verifyPassword(password, member.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "invalid_credentials" },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ ok: true });
    const token = await createMemberToken({
      id: member.id,
      name: member.name,
      roll: member.roll,
    });
    response.cookies.set(MEMBER_COOKIE, token, memberCookieOptions);
    return response;
  } catch (error) {
    console.error("POST /api/member/login failed", error);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}
