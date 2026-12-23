import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isDbConfigured } from "@/lib/db";
import { findDuplicateRegistration, insertRegistration } from "@/lib/db/registrations";
import { hasSameOrigin, parseRegistrationInput, readJsonBody } from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { hashPassword } from "@/lib/auth/admin-users";
const unavailable = () => NextResponse.json({ ok: false, error: "registration_unavailable" }, { status: 400, headers: { "Cache-Control": "no-store" } });
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const limited = await enforceRateLimit(request, "registration", { ipLimit: 5, windowSeconds: 3600 });
  if (limited) return limited;
  const body = await readJsonBody(request);
  if (!body) return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  const parsed = parseRegistrationInput(body);
  if (!parsed) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  try {
    if (await findDuplicateRegistration(parsed.data.roll, parsed.data.whatsapp, parsed.data.email)) return unavailable();
    const id = await insertRegistration({ ...parsed.data, passwordHash: parsed.volunteer ? "" : await hashPassword(parsed.password) }, { volunteer: parsed.volunteer, status: "pending" });
    if (!Number.isSafeInteger(id) || id < 1) throw new Error("Registration insert returned invalid id");
    revalidatePath("/");
    revalidatePath("/saraswati-puja");
    return NextResponse.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") return unavailable();
    console.error("POST /api/registrations failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  }
}
