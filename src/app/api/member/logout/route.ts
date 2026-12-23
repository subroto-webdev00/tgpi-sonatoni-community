import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { hasSameOrigin } from "@/lib/auth/input-validation";
import { MEMBER_COOKIE, memberCookieOptions, verifyMemberToken } from "@/lib/auth/session";
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  const token = request.headers.get("cookie")?.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${MEMBER_COOKIE}=`))?.slice(MEMBER_COOKIE.length + 1);
  const session = token ? await verifyMemberToken(token) : null;
  let failed = false;
  if (session) {
    try { const sql = getSql(); await sql`UPDATE registrations SET session_version = session_version + 1 WHERE id = ${session.id} AND session_version = ${session.version}`; }
    catch (error) { failed = true; console.error("Member logout revocation failed", error); }
  }
  const response = NextResponse.json({ ok: !failed, error: failed ? "temporarily_unavailable" : undefined }, { status: failed ? 503 : 200, headers: { "Cache-Control": "no-store" } });
  response.cookies.set(MEMBER_COOKIE, "", { ...memberCookieOptions, maxAge: 0 });
  return response;
}
