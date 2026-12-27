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
import {
  createPujaOrganizer,
  listAllPujaOrganizers,
  type PujaOrganizerYear,
} from "@/lib/db/puja-organizers";

function readYear(value: unknown): PujaOrganizerYear | null {
  const year = Number(value);
  return year === 2025 || year === 2026 ? year : null;
}

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  try {
    return NextResponse.json({
      ok: true,
      rows: await listAllPujaOrganizers(),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/puja-organizers", error);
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

  const year = readYear(body.year);
  const name = text(body.name, 120);
  const imageUrl = text(body.imageUrl, 1000);
  if (!year) return badRequest("invalid_year");
  if (!name) return badRequest("name_required");
  if (imageUrl && !isHttpUrl(imageUrl)) return badRequest("invalid_image_url");

  try {
    const id = await createPujaOrganizer({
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
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    return serverError("POST /api/admin/puja-organizers", error);
  }
}
