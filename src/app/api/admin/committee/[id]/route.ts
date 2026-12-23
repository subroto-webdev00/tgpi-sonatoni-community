import { NextResponse } from "next/server";
import { readAdminJson } from "@/lib/auth/admin-body";
import { revalidatePath } from "next/cache";
import {
  badRequest,
  isHttpUrl,
  requireAdmin,
  serverError,
  text,
  toId,
} from "@/lib/auth/require-admin";
import { deleteCommitteeMember, updateCommitteeMember } from "@/lib/db/committee";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");

  let body: Record<string, unknown>;
  try {
    body = await readAdminJson(request);
  } catch {
    return badRequest("invalid_json");
  }

  const name = text(body.name, 120);
  const designation = text(body.designation, 120);
  const mobile = text(body.mobile, 40);
  const imageUrl = text(body.imageUrl, 1000);
  if (!name || !designation) return badRequest("name_and_designation_required");
  if (imageUrl && !isHttpUrl(imageUrl)) return badRequest("invalid_image_url");

  try {
    await updateCommitteeMember(id, {
      name,
      designation,
      mobile,
      imageUrl,
      displayOrder: Number(body.displayOrder) || 0,
      published: body.published !== false,
    });
    revalidatePath("/");
    revalidatePath("/admin/committee");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/committee/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deleteCommitteeMember(id);
    revalidatePath("/");
    revalidatePath("/admin/committee");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/committee/[id]", error);
  }
}
