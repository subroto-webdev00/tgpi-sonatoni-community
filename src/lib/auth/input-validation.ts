import { createHmac } from "node:crypto";
import type { NewRegistration } from "@/lib/db/registrations";

const COMMON_PASSWORDS = new Set(["password12345", "qwerty123456", "123456789012", "admin12345678"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return null;
  return email;
}

export function normalizeBangladeshPhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const digits = value.replace(/\D/g, "");
  if (/^01[3-9]\d{8}$/.test(digits)) return digits;
  if (/^8801[3-9]\d{8}$/.test(digits)) return `0${digits.slice(3)}`;
  return null;
}

export function validNewPassword(value: unknown): value is string {
  return typeof value === "string" && value.length >= 12 && value.length <= 128 &&
    !COMMON_PASSWORDS.has(value.toLowerCase());
}

export function validLoginPassword(value: unknown): value is string {
  return typeof value === "string" && value.length >= 1 && value.length <= 128;
}

export type ParsedRegistration = {
  data: Omit<NewRegistration, "passwordHash">;
  password: string;
  volunteer: boolean;
};

export function parseRegistrationInput(input: unknown): ParsedRegistration | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const source = input as Record<string, unknown>;
  const volunteer = source.volunteer === true;
  const field = (key: string, max: number) => {
    const value = source[key];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed && trimmed.length <= max ? trimmed : null;
  };
  const name = field("name", 120);
  const department = field("department", 100);
  const semester = field("semester", 40);
  const shift = field("shift", 40);
  const group = field("group", 40);
  const whatsapp = normalizeBangladeshPhone(source.whatsapp);
  const roll = typeof source.roll === "string" ? source.roll.trim() : "";
  const email = source.email === "" || source.email == null ? "" : normalizeEmail(source.email);
  const password = typeof source.password === "string" ? source.password : "";
  if (!name || !department || !semester || !shift || !group || !whatsapp ||
      roll.length > 40 || (!volunteer && !roll) || email === null ||
      (!volunteer && !email) || (!volunteer && !validNewPassword(password)) ||
      (volunteer && (password !== "" || email !== ""))) return null;
  return {
    data: { name, roll, department, semester, shift, group, whatsapp, email },
    password,
    volunteer,
  };
}

export async function readJsonBody(request: Request, maxBytes = 16_384): Promise<unknown | null> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > maxBytes) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { merged.set(chunk, offset); offset += chunk.byteLength; }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(merged));
  } catch {
    return null;
  }
}

export function hasSameOrigin(request: Request): boolean {
  const expected = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  if (origin) {
    try { return new URL(origin).origin === expected; } catch { return false; }
  }
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try { return new URL(referer).origin === expected; } catch { return false; }
}

export function clientAddress(request: Request): string {
  const direct = request.headers.get("x-real-ip") || request.headers.get("cf-connecting-ip");
  if (direct) return direct.trim().slice(0, 80);
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",").at(-1)?.trim().slice(0, 80) || "unknown";
  return "unknown";
}

export function obscureRateKey(value: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || new TextEncoder().encode(secret).length < 32) throw new Error("Strong ADMIN_SESSION_SECRET is required");
  return createHmac("sha256", secret).update(value).digest("hex");
}
