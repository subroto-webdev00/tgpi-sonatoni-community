import { NextResponse } from "next/server";
import { readAdminJson } from "@/lib/auth/admin-body";
import { revalidatePath } from "next/cache";
import { badRequest, requireAdmin, serverError, toId } from "@/lib/auth/require-admin";
import { deleteVolunteer, updateVolunteerStatus } from "@/lib/db/volunteers";

type Ctx = { params: Promise<{ id: string }> };

const STATUSES = ["pending", "approved", "rejected"] as const;
type Status = (typeof STATUSES)[number];

export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");

  let body: { status?: unknown };
  try {
    body = await readAdminJson(request);
  } catch {
    return badRequest("invalid_json");
  }

  if (!STATUSES.includes(body.status as Status)) return badRequest("invalid_status");
  try {
    await updateVolunteerStatus(id, body.status as Status);
    revalidatePath("/admin/volunteers");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/volunteers/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deleteVolunteer(id);
    revalidatePath("/admin/volunteers");
    revalidatePath("/admin");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/volunteers/[id]", error);
  }
}
