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
import { readMediaKind } from "@/lib/admin-validation";
import { deleteGalleryMedia, updateGalleryMedia } from "@/lib/db/gallery";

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

  const title = text(body.title, 200);
  const url = text(body.url, 1000);
  const kind = readMediaKind(body.kind);
  if (!title) return badRequest("title_required");
  if (!isHttpUrl(url)) return badRequest("invalid_url");
  if (!kind) return badRequest("invalid_kind");

  try {
    await updateGalleryMedia(id, {
      title,
      description: text(body.description, 1000),
      kind,
      url,
      category: text(body.category, 60),
      displayOrder: Number(body.displayOrder) || 0,
      published: body.published !== false,
    });
    revalidatePath("/");
    revalidatePath("/saraswati-puja");
    revalidatePath("/admin/gallery");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/gallery/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deleteGalleryMedia(id);
    revalidatePath("/");
    revalidatePath("/saraswati-puja");
    revalidatePath("/admin/gallery");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/gallery/[id]", error);
  }
}
