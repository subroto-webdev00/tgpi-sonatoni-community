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
import {
  deletePujaOrganizer,
  updatePujaOrganizer,
  type PujaOrganizerYear,
} from "@/lib/db/puja-organizers";

type Ctx = { params: Promise<{ id: string }> };

function readYear(value: unknown): PujaOrganizerYear | null {
  const year = Number(value);
  return year === 2025 || year === 2026 ? year : null;
}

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

  const year = readYear(body.year);
  const name = text(body.name, 120);
  const imageUrl = text(body.imageUrl, 1000);
  if (!year) return badRequest("invalid_year");
  if (!name) return badRequest("name_required");
  if (imageUrl && !isHttpUrl(imageUrl)) return badRequest("invalid_image_url");

  try {
    await updatePujaOrganizer(id, {
      year,
      name,
      department: text(body.department, 120),
      session: text(body.session, 80),
      mobile: text(body.mobile, 40),
      imageUrl,
      displayOrder: Number(body.displayOrder) || 0,
      published: body.published !== false,
    });
    revalidatePath("/");
    revalidatePath("/admin/puja-organizers");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/puja-organizers/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deletePujaOrganizer(id);
    revalidatePath("/");
    revalidatePath("/admin/puja-organizers");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/puja-organizers/[id]", error);
  }
}
