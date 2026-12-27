import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { enforceMessageSubmissionPolicy } from "@/lib/auth/message-submission";
import { getMemberRegistration } from "@/lib/auth/require-member";
import {
  hasSameOrigin,
  normalizeBangladeshPhone,
  readJsonBody,
} from "@/lib/auth/input-validation";
import { isDbConfigured } from "@/lib/db";
import { insertStudentSupportMessage } from "@/lib/db/student-support";

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "forbidden_origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const body = await readJsonBody(request, 4096);
  const values =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  const name = typeof values?.name === "string" ? values.name.trim() : "";
  const roll = typeof values?.roll === "string" ? values.roll.trim() : "";
  const rawMobile = typeof values?.mobile === "string" ? values.mobile.trim() : "";
  const mobile = rawMobile ? normalizeBangladeshPhone(rawMobile) : "";
  const message = values?.message;
  if (
    name.length < 2 ||
    name.length > 120 ||
    roll.length < 1 ||
    roll.length > 40 ||
    !mobile ||
    typeof message !== "string" ||
    message.trim().length < 3 ||
    message.trim().length > 1000
  ) {
    return NextResponse.json(
      { ok: false, error: "invalid_message" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "temporarily_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const member = await getMemberRegistration();
    const limited = await enforceMessageSubmissionPolicy({
      request,
      memberId: member?.id,
      message: message.trim(),
      duplicateIdentity: `support:${roll}:${mobile}`,
    });
    if (limited) return limited;
    const id = await insertStudentSupportMessage({
      name,
      roll,
      mobile,
      message: message.trim(),
    });
    revalidatePath("/admin/student-support");
    revalidatePath("/admin");
    return NextResponse.json(
      { ok: true, id },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("POST /api/student-support failed", error);
    return NextResponse.json(
      { ok: false, error: "temporarily_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
