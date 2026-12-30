import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { updateMemberProfile } from "@/lib/db/registrations";
import { getMemberRegistration } from "@/lib/auth/require-member";
import {
  hasSameOrigin,
  normalizeBangladeshPhone,
  normalizeEmail,
  readJsonBody,
} from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const member = await getMemberRegistration();
  if (!member) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const limited = await enforceRateLimit(request, "member-profile-update", {
    ipLimit: 20,
    identity: String(member.id),
    identityLimit: 10,
    windowSeconds: 900,
  });
  if (limited) return limited;
  const body = await readJsonBody(request, 8192);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  const source = body as Record<string, unknown>;
  const field = (key: string, max: number) => {
    const value = source[key];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed && trimmed.length <= max ? trimmed : null;
  };
  const name = field("name", 120);
  const department = field("department", 100);
  const semester = field("semester", 40);
  const shift = field("shift", 40);
  const group = field("group", 40);
  const whatsapp = normalizeBangladeshPhone(source.whatsapp);
  const email = normalizeEmail(source.email);
  if (!name || !department || !semester || !shift || !group || !whatsapp || !email) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const result = await updateMemberProfile(member.id, {
      name,
      department,
      semester,
      shift,
      group,
      whatsapp,
      email,
    });
    if (result === "duplicate") {
      return NextResponse.json({ ok: false, error: "duplicate" }, { status: 409, headers: { "Cache-Control": "no-store" } });
    }
    if (result === "missing") {
      return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("POST /api/member/profile failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
