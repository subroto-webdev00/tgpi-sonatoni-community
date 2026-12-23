import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") {
    const headers = new Headers(request.headers);
    headers.set("x-admin-pathname", pathname);
    return NextResponse.next({ request: { headers } });
  }
  if (!session) return NextResponse.redirect(new URL("/admin/login", request.url));
  const headers = new Headers(request.headers);
  headers.set("x-admin-pathname", pathname);
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/admin/:path*"] };
