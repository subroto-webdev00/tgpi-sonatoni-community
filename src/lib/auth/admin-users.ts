import { getSql } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
export { hashPassword, verifyPassword } from "@/lib/auth/password";
export type AdminRole = "super_admin" | "moderator" | "editor" | "accountant";
export const isAdminRole = (value: unknown): value is AdminRole => value === "super_admin" || value === "moderator" || value === "editor" || value === "accountant";
export async function verifyAdminLogin(email: string, password: string): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`SELECT password_hash FROM admins WHERE lower(email) = ${email.toLowerCase()} LIMIT 1`;
  const stored = typeof rows[0]?.password_hash === "string" ? String(rows[0].password_hash) : null;
  return verifyPassword(password, stored);
}
export async function getAdminAuthorization(email: string): Promise<{ role: AdminRole; sessionVersion: number } | null> {
  const sql = getSql();
  const rows = await sql`SELECT role, session_version FROM admins WHERE lower(email) = ${email.toLowerCase()} LIMIT 1`;
  const row = rows[0];
  if (!isAdminRole(row?.role)) return null;
  return { role: row.role, sessionVersion: Number(row.session_version ?? 0) };
}
