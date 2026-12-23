import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isDbConfigured } from "@/lib/db";
import { insertComment } from "@/lib/db/comments";
import { getMemberRegistration } from "@/lib/auth/require-member";
import { hasSameOrigin, readJsonBody } from "@/lib/auth/input-validation";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  const member = await getMemberRegistration();
  if (!member) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const limited = await enforceRateLimit(request, `member-comment:${member.id}`, { ipLimit: 8, windowSeconds: 3600 });
  if (limited) return limited;
  const body = await readJsonBody(request, 4096);
  const message = body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>).message : null;
  if (typeof message !== "string" || message.trim().length < 3 || message.trim().length > 500) return NextResponse.json({ ok: false, error: "invalid_message" }, { status: 400 });
  try {
    const id = await insertComment(member.id, member.name, message.trim());
    revalidatePath("/");
    revalidatePath("/member");
    return NextResponse.json({ ok: true, id }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("POST /api/comments failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503 });
  }
}
