import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/auth/require-admin";
import { listVolunteers } from "@/lib/db/volunteers";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  const url = new URL(request.url);
  try {
    const rows = await listVolunteers({
      query: url.searchParams.get("q") ?? "",
      department: url.searchParams.get("department") ?? "",
      semester: url.searchParams.get("semester") ?? "",
      group: url.searchParams.get("group") ?? "",
    });
    return NextResponse.json({ ok: true, rows }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/volunteers", error);
  }
}
