import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { findMemberForPasswordReset, updateMemberPassword } from "@/lib/db/registrations";
import { hashPassword } from "@/lib/auth/admin-users";
import {
  hasSameOrigin,
  normalizeBangladeshPhone,
  normalizeEmail,
  readJsonBody,
  validNewPassword,
} from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const limited = await enforceRateLimit(request, "member-password-reset", { ipLimit: 10, identityLimit: 5, windowSeconds: 900 });
  if (limited) return limited;
  const body = await readJsonBody(request, 4096);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  const source = body as Record<string, unknown>;
  const email = normalizeEmail(source.email);
  const roll = typeof source.roll === "string" ? source.roll.trim() : "";
  const whatsapp = normalizeBangladeshPhone(source.whatsapp);
  const password = source.password;
  if (!email || !roll || roll.length > 40 || !whatsapp) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  if (!validNewPassword(password)) {
    return NextResponse.json({ ok: false, error: "weak_password" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  const identityLimit = await enforceRateLimit(request, "member-password-reset-account", {
    ipLimit: 10,
    identity: email,
    identityLimit: 5,
    windowSeconds: 900,
  });
  if (identityLimit) return identityLimit;
  try {
    const member = await findMemberForPasswordReset(email, roll, whatsapp);
    if (!member) {
      return NextResponse.json({ ok: false, error: "verification_failed" }, { status: 401, headers: { "Cache-Control": "no-store" } });
    }
    const passwordHash = await hashPassword(password);
    const updated = await updateMemberPassword(member.id, passwordHash);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "verification_failed" }, { status: 401, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("POST /api/member/password-reset failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  }
}
