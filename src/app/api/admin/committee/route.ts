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
  createCommitteeMember,
  listAllCommitteeMembers,
} from "@/lib/db/committee";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "moderator", "editor"] as const);
  if (denied) return denied;
  try {
    return NextResponse.json({ ok: true, rows: await listAllCommitteeMembers() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/committee", error);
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

  const name = text(body.name, 120);
  const designation = text(body.designation, 120);
  const mobile = text(body.mobile, 40);
  const imageUrl = text(body.imageUrl, 1000);
  if (!name || !designation) return badRequest("name_and_designation_required");
  if (imageUrl && !isHttpUrl(imageUrl)) return badRequest("invalid_image_url");

  try {
    const id = await createCommitteeMember({
      name,
      designation,
      mobile,
      imageUrl,
      displayOrder: Number(body.displayOrder) || 0,
      published: body.published !== false,
    });
    revalidatePath("/");
    revalidatePath("/admin/committee");
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    return serverError("POST /api/admin/committee", error);
  }
}
