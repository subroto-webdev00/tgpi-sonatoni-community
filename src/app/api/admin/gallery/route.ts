import { NextResponse } from "next/server";
import { readAdminJson } from "@/lib/auth/admin-body";
import { revalidatePath } from "next/cache";
import {
  badRequest,
  isHttpUrl,
  requireAdmin,
  serverError,
  text,
} from "@/lib/auth/require-admin";
import { readMediaKind } from "@/lib/admin-validation";
import { createGalleryMedia, listAllGalleryMedia } from "@/lib/db/gallery";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  try {
    return NextResponse.json({ ok: true, rows: await listAllGalleryMedia() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/gallery", error);
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;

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
    const id = await createGalleryMedia({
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
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    return serverError("POST /api/admin/gallery", error);
  }
}
