import { NextResponse } from "next/server";
import { readAdminJson } from "@/lib/auth/admin-body";
import { revalidatePath } from "next/cache";
import {
  amount,
  badRequest,
  dateOnly,
  requireAdmin,
  serverError,
  text,
  toId,
} from "@/lib/auth/require-admin";
import { deleteDonation, updateDonation } from "@/lib/db/finance";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");

  let body: Record<string, unknown>;
  try {
    body = await readAdminJson(request);
  } catch {
    return badRequest("invalid_json");
  }

  const value = amount(body.amount);
  const donatedOn = dateOnly(body.donatedOn);
  if (value === null) return badRequest("invalid_amount");
  if (!donatedOn) return badRequest("invalid_date");

  try {
    await updateDonation(id, {
      donor: text(body.donor, 120),
      amount: value,
      method: text(body.method, 40),
      donatedOn,
      note: text(body.note, 500),
    });
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/donations/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deleteDonation(id);
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/donations/[id]", error);
  }
}
