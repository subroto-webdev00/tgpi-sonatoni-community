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
import { createDonation, listDonations } from "@/lib/db/finance";

export async function GET(request: Request) {
  const denied = await requireAdmin(request, ["super_admin", "accountant"] as const);
  if (denied) return denied;
  try {
    const rows = await listDonations(200);
    return NextResponse.json({ ok: true, rows }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("GET /api/admin/donations", error);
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

  const value = amount(body.amount);
  const donatedOn = dateOnly(body.donatedOn);
  if (value === null) return badRequest("invalid_amount");
  if (!donatedOn) return badRequest("invalid_date");

  try {
    const id = await createDonation({
      donor: text(body.donor, 120),
      amount: value,
      method: text(body.method, 40),
      donatedOn,
      note: text(body.note, 500),
    });
    revalidatePath("/");
    revalidatePath("/admin/donations");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    return serverError("POST /api/admin/donations", error);
  }
}
