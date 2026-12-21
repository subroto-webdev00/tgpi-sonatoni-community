import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { getMemberRegistration } from "@/lib/auth/require-member";
import { getFinanceSummary, listDonations, listExpenses } from "@/lib/db/finance";

/**
 * Donation transparency data for registered members only.
 * Guests always get 401; no finance data is returned.
 */
export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "db_not_configured" },
      { status: 503 },
    );
  }

  const member = await getMemberRegistration();
  if (!member) {
    return NextResponse.json(
      { ok: false, error: "unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const [summary, donations, expenses] = await Promise.all([
      getFinanceSummary(),
      listDonations(8),
      listExpenses(8),
    ]);

    return NextResponse.json(
      { ok: true, summary, donations, expenses },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("GET /api/member/donation failed", error);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 },
    );
  }
}
