import { getSql } from "./index";

export type Donation = {
  id: number;
  donor: string;
  amount: number;
  method: string;
  donatedOn: string;
  note: string;
};

export type Expense = {
  id: number;
  title: string;
  amount: number;
  spentOn: string;
  description: string;
  proofs: string[];
};

export type FinanceSummary = {
  donationTotal: number;
  expenseTotal: number;
  balance: number;
};

export type DonationInput = Omit<Donation, "id">;
export type ExpenseInput = Omit<Expense, "id">;

function toDate(value: unknown): string {
  const raw = String(value ?? "");
  // Postgres DATE values can arrive with a timezone offset; use the local
  // calendar date so a stored 2026-12-01 is never shown as 2026-11-30.
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function mapDonation(row: Record<string, unknown>): Donation {
  return {
    id: Number(row.id),
    donor: String(row.donor ?? ""),
    amount: Number(row.amount ?? 0),
    method: String(row.method ?? ""),
    donatedOn: toDate(row.donated_on),
    note: String(row.note ?? ""),
  };
}

/** Balance is always calculated from real rows, never stored. */
export async function getFinanceSummary(): Promise<FinanceSummary> {
  if (!process.env.DATABASE_URL) {
    return { donationTotal: 0, expenseTotal: 0, balance: 0 };
  }
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT
        (SELECT COALESCE(sum(amount), 0) FROM donations) AS donations,
        (SELECT COALESCE(sum(amount), 0) FROM expenses) AS expenses
    `;
    const donationTotal = Number(rows[0]?.donations ?? 0);
    const expenseTotal = Number(rows[0]?.expenses ?? 0);
    return { donationTotal, expenseTotal, balance: donationTotal - expenseTotal };
  } catch (error) {
    console.error("getFinanceSummary failed", error);
    return { donationTotal: 0, expenseTotal: 0, balance: 0 };
  }
}

export async function listDonations(limit = 50): Promise<Donation[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, donor, amount, method, donated_on, note
      FROM donations
      ORDER BY donated_on DESC, id DESC
      LIMIT ${limit}
    `;
    return rows.map(mapDonation);
  } catch (error) {
    console.error("listDonations failed", error);
    return [];
  }
}

export async function listExpenses(limit = 50): Promise<Expense[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, title, amount, spent_on, description
      FROM expenses
      ORDER BY spent_on DESC, id DESC
      LIMIT ${limit}
    `;
    const ids = rows.map((row) => Number(row.id));
    const proofs = new Map<number, string[]>();
    if (ids.length > 0) {
      const proofRows = await sql`
        SELECT expense_id, image_url FROM expense_proofs
        WHERE expense_id = ANY(${ids})
        ORDER BY id ASC
      `;
      for (const proof of proofRows) {
        const key = Number(proof.expense_id);
        proofs.set(key, [...(proofs.get(key) ?? []), String(proof.image_url)]);
      }
    }
    return rows.map((row) => ({
      id: Number(row.id),
      title: String(row.title),
      amount: Number(row.amount ?? 0),
      spentOn: toDate(row.spent_on),
      description: String(row.description ?? ""),
      proofs: proofs.get(Number(row.id)) ?? [],
    }));
  } catch (error) {
    console.error("listExpenses failed", error);
    return [];
  }
}

export async function createDonation(input: DonationInput): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO donations (donor, amount, method, donated_on, note)
    VALUES (${input.donor}, ${input.amount}, ${input.method}, ${input.donatedOn}, ${input.note})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

export async function updateDonation(id: number, input: DonationInput): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE donations
    SET donor = ${input.donor}, amount = ${input.amount}, method = ${input.method},
        donated_on = ${input.donatedOn}, note = ${input.note}
    WHERE id = ${id}
  `;
}

export async function deleteDonation(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM donations WHERE id = ${id}`;
}

async function saveProofs(expenseId: number, proofs: string[]) {
  const sql = getSql();
  await sql`DELETE FROM expense_proofs WHERE expense_id = ${expenseId}`;
  for (const url of proofs) {
    await sql`
      INSERT INTO expense_proofs (expense_id, image_url) VALUES (${expenseId}, ${url})
    `;
  }
}

export async function createExpense(input: ExpenseInput): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO expenses (title, amount, spent_on, description)
    VALUES (${input.title}, ${input.amount}, ${input.spentOn}, ${input.description})
    RETURNING id
  `;
  const id = Number(rows[0]?.id ?? 0);
  await saveProofs(id, input.proofs);
  return id;
}

export async function updateExpense(id: number, input: ExpenseInput): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE expenses
    SET title = ${input.title}, amount = ${input.amount},
        spent_on = ${input.spentOn}, description = ${input.description}
    WHERE id = ${id}
  `;
  await saveProofs(id, input.proofs);
}

export async function deleteExpense(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM expenses WHERE id = ${id}`;
}

/** Latest proof images across all expenses, for the public transparency panel. */
export async function listRecentProofs(limit = 6): Promise<string[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT image_url FROM expense_proofs ORDER BY id DESC LIMIT ${limit}
    `;
    return rows.map((row) => String(row.image_url));
  } catch (error) {
    console.error("listRecentProofs failed", error);
    return [];
  }
}
