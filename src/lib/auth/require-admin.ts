import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminAuthorization, type AdminRole } from "@/lib/auth/admin-users";
import { hasSameOrigin } from "@/lib/auth/input-validation";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
export async function getAdminSession(): Promise<({ email: string; version: number; exp: number; role: AdminRole }) | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await verifySessionToken(token);
  if (!session) return null;
  const authorization = await getAdminAuthorization(session.email);
  return authorization && authorization.sessionVersion === session.version ? { ...session, role: authorization.role } : null;
}
export async function requireAdmin(request: Request, allowedRoles: readonly AdminRole[] = ["super_admin"]): Promise<NextResponse | null> {
  let session: Awaited<ReturnType<typeof getAdminSession>>;
  try { session = await getAdminSession(); }
  catch (error) {
    console.error("Admin authorization lookup failed", error);
    return NextResponse.json({ ok: false, error: "temporarily_unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  if (!session) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  if (!allowedRoles.includes(session.role)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!/^(GET|HEAD|OPTIONS)$/i.test(request.method) && !hasSameOrigin(request)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  return null;
}
export function badRequest(message: string): NextResponse { return NextResponse.json({ ok: false, error: message }, { status: 400 }); }
export function serverError(scope: string, error: unknown): NextResponse { console.error(`${scope} failed`, error); return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 }); }
export function text(value: unknown, max = 300): string { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
export function amount(value: unknown): number | null { const n = typeof value === "number" ? value : Number(value); if (!Number.isFinite(n) || n < 0) return null; return Math.round(n * 100) / 100; }
export function dateOnly(value: unknown): string | null { if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null; return value; }
export function isHttpUrl(value: string): boolean { return /^https?:\/\/\S+$/i.test(value) || value.startsWith("/"); }
export function toId(value: string): number | null { const id = Number(value); return Number.isInteger(id) && id > 0 ? id : null; }
