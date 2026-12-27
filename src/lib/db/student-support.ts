import { getSql } from "./index";

export type StudentSupportMessage = {
  id: number;
  name: string;
  roll: string;
  mobile: string;
  message: string;
  createdAt: string;
};

export async function insertStudentSupportMessage(input: {
  name: string;
  roll: string;
  mobile: string;
  message: string;
}): Promise<number> {
  const sql = getSql();
  const rows = await sql.query(
    "INSERT INTO student_support_messages (name, roll, mobile, message) VALUES ($1, $2, $3, $4) RETURNING id",
    [input.name, input.roll, input.mobile, input.message],
  );
  return Number(rows[0]?.id ?? 0);
}

export async function listStudentSupportMessages(
  limit = 200,
): Promise<StudentSupportMessage[]> {
  if (!process.env.DATABASE_URL) return [];
  const sql = getSql();
  const rows = await sql.query(
    "SELECT id, name, roll, mobile, message, created_at FROM student_support_messages ORDER BY created_at DESC, id DESC LIMIT $1",
    [limit],
  );
  return rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    roll: String(row.roll),
    mobile: String(row.mobile),
    message: String(row.message),
    createdAt: new Date(row.created_at as string).toISOString(),
  }));
}

export async function countStudentSupportMessages(): Promise<number> {
  if (!process.env.DATABASE_URL) return 0;
  const sql = getSql();
  const rows = await sql`SELECT count(*)::int AS total FROM student_support_messages`;
  return Number(rows[0]?.total ?? 0);
}
