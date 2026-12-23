import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { hasSameOrigin } from "@/lib/auth/input-validation";
import { SESSION_COOKIE, sessionCookieOptions, verifySessionToken } from "@/lib/auth/session";
export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  const token = request.headers.get("cookie")?.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`))?.slice(SESSION_COOKIE.length + 1);
  const session = token ? await verifySessionToken(token) : null;
  let failed = false;
  if (session) {
    try { const sql = getSql(); await sql`UPDATE admins SET session_version = session_version + 1 WHERE lower(email) = ${session.email.toLowerCase()} AND session_version = ${session.version}`; }
    catch (error) { failed = true; console.error("Admin logout revocation failed", error); }
  }
  const response = NextResponse.json({ ok: !failed, error: failed ? "temporarily_unavailable" : undefined }, { status: failed ? 503 : 200, headers: { "Cache-Control": "no-store" } });
  response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  return response;
}
