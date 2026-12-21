import { NextResponse } from "next/server";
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

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    return NextResponse.json({ ok: true, rows: await listAllGalleryMedia() });
  } catch (error) {
    return serverError("GET /api/admin/gallery", error);
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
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
