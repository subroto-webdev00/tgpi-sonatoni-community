import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/auth/require-admin";
import { listStudentSupportMessages } from "@/lib/db/student-support";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  try {
    const rows = await listStudentSupportMessages();
    return NextResponse.json(
      { ok: true, rows },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return serverError("GET /api/admin/student-support", error);
  }
}
