import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/auth/require-admin";
import { approveComment, deleteComment } from "@/lib/db/comments";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  const { id } = await params;
  const commentId = Number(id);
  if (!Number.isFinite(commentId) || commentId <= 0) {
    return NextResponse.json({ ok: false, error: "invalid_id" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const ok = await approveComment(commentId);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("PATCH /api/admin/messages/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  const { id } = await params;
  const commentId = Number(id);
  if (!Number.isFinite(commentId) || commentId <= 0) {
    return NextResponse.json({ ok: false, error: "invalid_id" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const ok = await deleteComment(commentId);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("DELETE /api/admin/messages/[id]", error);
  }
}