import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/auth/require-admin";
import { listAdminComments } from "@/lib/db/comments";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  try {
    const rows = await listAdminComments();
    return NextResponse.json(
      { ok: true, rows },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return serverError("GET /api/admin/messages", error);
  }
}
