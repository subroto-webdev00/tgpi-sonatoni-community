import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isDbConfigured } from "@/lib/db";
import { insertComment } from "@/lib/db/comments";
import { MEMBER_COOKIE, verifyMemberToken } from "@/lib/auth/session";

export async function POST(request: Request) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "db_not_configured" },
      { status: 503 },
    );
  }

  const store = await cookies();
  const token = store.get(MEMBER_COOKIE)?.value;
  const member = token ? await verifyMemberToken(token) : null;
  if (!member) {
    return NextResponse.json({ ok: false, error: "not_a_member" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const message = (body as { message?: unknown })?.message;
  if (typeof message !== "string" || message.trim().length < 3) {
    return NextResponse.json(
      { ok: false, error: "message_too_short" },
      { status: 400 },
    );
  }

  try {
    const id = await insertComment(member.id, member.name, message.trim().slice(0, 500));
    revalidatePath("/");
    revalidatePath("/member");
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    console.error("POST /api/comments failed", error);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}
