import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isDbConfigured } from "@/lib/db";
import { insertPublicComment } from "@/lib/db/comments";
import { getMemberRegistration } from "@/lib/auth/require-member";
import { hasSameOrigin, normalizeBangladeshPhone, readJsonBody } from "@/lib/auth/input-validation";
import { enforceMessageSubmissionPolicy } from "@/lib/auth/message-submission";

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "forbidden_origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "temporarily_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const body = await readJsonBody(request, 4096);
  const values =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  const name = typeof values?.name === "string" ? values.name.trim() : "";
  const roll = typeof values?.roll === "string" ? values.roll.trim() : "";
  const email = typeof values?.email === "string" ? values.email.trim() : "";
  const mobile = normalizeBangladeshPhone(values?.mobile);
  const message = typeof values?.message === "string" ? values.message.trim() : "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    name.length < 2 ||
    name.length > 120 ||
    roll.length < 1 ||
    roll.length > 40 ||
    email.length > 160 ||
    !emailOk ||
    !mobile ||
    message.length < 3 ||
    message.length > 500
  ) {
    return NextResponse.json(
      { ok: false, error: "invalid_comment" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const member = await getMemberRegistration();
    const limited = await enforceMessageSubmissionPolicy({
      request,
      memberId: member?.id,
      message,
      duplicateIdentity: `comment:${email}`,
    });
    if (limited) return limited;
    const id = await insertPublicComment({ name, roll, email, mobile, message });
    revalidatePath("/");
    revalidatePath("/member");
    return NextResponse.json(
      { ok: true, id },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("POST /api/comments/public failed", error);
    return NextResponse.json(
      { ok: false, error: "temporarily_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
