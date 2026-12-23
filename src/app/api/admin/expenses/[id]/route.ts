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
import { readProofs } from "@/lib/admin-validation";
import { deleteExpense, updateExpense } from "@/lib/db/finance";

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

  const title = text(body.title, 200);
  const value = amount(body.amount);
  const spentOn = dateOnly(body.spentOn);
  if (!title) return badRequest("title_required");
  if (value === null) return badRequest("invalid_amount");
  if (!spentOn) return badRequest("invalid_date");

  try {
    await updateExpense(id, {
      title,
      amount: value,
      spentOn,
      description: text(body.description, 1000),
      proofs: readProofs(body.proofs),
    });
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/admin/expenses/[id]", error);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return badRequest("invalid_id");
  try {
    await deleteExpense(id);
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/admin/expenses/[id]", error);
  }
}
