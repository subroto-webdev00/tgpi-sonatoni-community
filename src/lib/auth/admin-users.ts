import { scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { getSql } from "@/lib/db";

/**
 * Admin accounts live in the `admins` table.
 * A password is stored as `scrypt$<saltHex>$<hashHex>`.
 */

const scrypt = promisify(scryptCallback);
const KEY_LENGTH = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const derived = (await scrypt(password, salt, KEY_LENGTH)) as Buffer;
  return `scrypt$${Buffer.from(salt).toString("hex")}$${derived.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const derived = (await scrypt(
    password,
    Buffer.from(saltHex, "hex"),
    expected.length,
  )) as Buffer;
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

export async function verifyAdminLogin(
  email: string,
  password: string,
): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    SELECT password_hash FROM admins WHERE lower(email) = ${email.toLowerCase()}
  `;
  const stored = rows[0]?.password_hash;
  if (typeof stored !== "string") return false;
  return verifyPassword(password, stored);
}
