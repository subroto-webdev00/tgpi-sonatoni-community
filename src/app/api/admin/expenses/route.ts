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
} from "@/lib/auth/require-admin";
import { readProofs } from "@/lib/admin-validation";
import { createExpense, listExpenses } from "@/lib/db/finance";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;
  try {
    const rows = await listExpenses(200);
    return NextResponse.json({ ok: true, rows }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/expenses", error);
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;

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
    const id = await createExpense({
      title,
      amount: value,
      spentOn,
      description: text(body.description, 1000),
      proofs: readProofs(body.proofs),
    });
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    return serverError("POST /api/admin/expenses", error);
  }
}
