/**
 * Signed cookies for the admin panel and for registered members.
 *
 * A token is `payload.signature`, both base64url. Web Crypto is used so the
 * same code runs in route handlers, server components and src/proxy.ts.
 */

export const SESSION_COOKIE = "tpi_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

export const MEMBER_COOKIE = "tpi_member_session";
export const MEMBER_MAX_AGE = 60 * 60 * 24 * 365; // 1 year, in seconds

export type Session = { email: string; exp: number };
export type MemberSession = {
  id: number;
  name: string;
  roll: string;
  exp: number;
};

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "ADMIN_SESSION_SECRET is missing or too short. Add it to .env.local.",
    );
  }
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

async function signPayload(payload: object, maxAge: number): Promise<string> {
  const body = toBase64Url(
    new TextEncoder().encode(
      JSON.stringify({ ...payload, exp: Date.now() + maxAge * 1000 }),
    ),
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    await hmacKey(),
    new TextEncoder().encode(body),
  );
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}

async function verifyPayload<T extends { exp: number }>(
  token: string,
): Promise<T | null> {
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await hmacKey(),
      fromBase64Url(signature),
      new TextEncoder().encode(body),
    );
    if (!valid) return null;

    const payload = JSON.parse(
      new TextDecoder().decode(fromBase64Url(body)),
    ) as T;
    if (typeof payload?.exp !== "number" || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function createSessionToken(email: string): Promise<string> {
  return signPayload({ email }, SESSION_MAX_AGE);
}

export async function verifySessionToken(
  token: string,
): Promise<Session | null> {
  const payload = await verifyPayload<Session>(token);
  if (!payload || typeof payload.email !== "string") return null;
  return payload;
}

export function createMemberToken(member: {
  id: number;
  name: string;
  roll: string;
}): Promise<string> {
  return signPayload(member, MEMBER_MAX_AGE);
}

export async function verifyMemberToken(
  token: string,
): Promise<MemberSession | null> {
  const payload = await verifyPayload<MemberSession>(token);
  if (!payload || typeof payload.id !== "number") return null;
  if (typeof payload.name !== "string" || typeof payload.roll !== "string") {
    return null;
  }
  return payload;
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE,
} as const;

export const memberCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MEMBER_MAX_AGE,
} as const;
