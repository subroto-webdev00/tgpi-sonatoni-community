export const SESSION_COOKIE = "tpi_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8;
export const MEMBER_COOKIE = "tpi_member_session";
export const MEMBER_MAX_AGE = 60 * 60 * 24 * 7;
export type Session = { email: string; version: number; exp: number };
export type MemberSession = { id: number; version: number; exp: number };

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || new TextEncoder().encode(secret).length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 bytes. Generate a random secret and set it in .env.local.");
  }
  return secret;
}
function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error("invalid base64url");
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded + "=".repeat((4 - padded.length % 4) % 4));
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(getSecret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function signPayload(payload: object, maxAge: number): Promise<string> {
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify({ ...payload, exp: Date.now() + maxAge * 1000 })));
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(), new TextEncoder().encode(body));
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}
async function verifyPayload<T extends { exp: number }>(token: string): Promise<T | null> {
  if (token.length > 4096) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, signature] = parts;
  try {
    const valid = await crypto.subtle.verify("HMAC", await hmacKey(), fromBase64Url(signature), new TextEncoder().encode(body));
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as T;
    if (!payload || !Number.isFinite(payload.exp) || payload.exp <= Date.now()) return null;
    return payload;
  } catch { return null; }
}
export function createSessionToken(email: string, version = 0): Promise<string> { return signPayload({ email, version }, SESSION_MAX_AGE); }
export async function verifySessionToken(token: string): Promise<Session | null> {
  const payload = await verifyPayload<Session>(token);
  return payload && typeof payload.email === "string" && payload.email.length <= 254 && Number.isSafeInteger(payload.version) && payload.version >= 0 ? payload : null;
}
export function createMemberToken(member: { id: number; version?: number }): Promise<string> { return signPayload({ id: member.id, version: member.version ?? 0 }, MEMBER_MAX_AGE); }
export async function verifyMemberToken(token: string): Promise<MemberSession | null> {
  const payload = await verifyPayload<MemberSession>(token);
  return payload && Number.isSafeInteger(payload.id) && payload.id > 0 && Number.isSafeInteger(payload.version) && payload.version >= 0 ? payload : null;
}
export const sessionCookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: SESSION_MAX_AGE } as const;
export const memberCookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MEMBER_MAX_AGE } as const;
