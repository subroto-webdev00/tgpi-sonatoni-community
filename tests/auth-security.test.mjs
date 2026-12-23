import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import test from "node:test";
import { normalizeEmail, normalizeBangladeshPhone, validNewPassword, validLoginPassword, parseRegistrationInput, hasSameOrigin, readJsonBody } from "../src/lib/auth/input-validation.ts";
import { hashPassword, verifyPassword } from "../src/lib/auth/password.ts";
import { createMemberToken, verifyMemberToken, createSessionToken, verifySessionToken, memberCookieOptions, sessionCookieOptions } from "../src/lib/auth/session.ts";
process.env.ADMIN_SESSION_SECRET = "6f14b4ac55a772b24c5deacfe5b12b75d136cc7b486c814d85a27a002e07d910";

test("email and Bangladesh mobile validation normalize input", () => {
  assert.equal(normalizeEmail("  Student@Example.COM "), "student@example.com");
  assert.equal(normalizeEmail("bad@"), null);
  assert.equal(normalizeBangladeshPhone("+880 1712-345678"), "01712345678");
  assert.equal(normalizeBangladeshPhone("01112345678"), null);
});

test("new account input needs a strong password and cannot select a role", () => {
  assert.equal(validNewPassword("long-passphrase-42"), true);
  assert.equal(validNewPassword("short"), false);
  assert.equal(validLoginPassword("old"), true);
  const parsed = parseRegistrationInput({ name: "A", roll: "11", department: "CSE", semester: "1", shift: "1st", group: "A", whatsapp: "01712345678", email: "a@example.com", password: "long-passphrase-42", role: "super_admin", status: "approved" });
  assert.ok(parsed);
  assert.equal("role" in parsed.data, false);
  assert.equal("status" in parsed, false);
  assert.equal(parseRegistrationInput({ name: "A", roll: "11", department: "CSE", semester: "1", shift: "1st", group: "A", whatsapp: "01712345678", email: "a@example.com", password: "short" }), null);
  const volunteer = parseRegistrationInput({ name: "V", roll: "", department: "CSE", semester: "1", shift: "1st", group: "A", whatsapp: "01712345678", email: "", password: "", volunteer: true, status: "approved" });
  assert.equal(volunteer?.volunteer, true);
});

test("scrypt hashes verify, legacy hashes remain compatible, and malformed hashes fail", async () => {
  const current = await hashPassword("long-passphrase-42");
  assert.equal(current.startsWith("scrypt$32768$8$1$"), true);
  assert.equal(await verifyPassword("long-passphrase-42", current), true);
  assert.equal(await verifyPassword("wrong-password", current), false);
  const salt = Buffer.from("9d2f4a6b8c0e1f235579bdf013468ace", "hex");
  const legacy = `scrypt$${salt.toString("hex")}$${scryptSync("legacy-passphrase", salt, 64).toString("hex")}`;
  assert.equal(await verifyPassword("legacy-passphrase", legacy), true);
  assert.equal(await verifyPassword("x", "scrypt$999999999$aa$bb"), false);
  assert.equal(await verifyPassword("x", null), false);
});

test("signed sessions reject tampering and keep member PII out of claims", async () => {
  const memberToken = await createMemberToken({ id: 42, version: 3 });
  const member = await verifyMemberToken(memberToken);
  assert.equal(member?.id, 42);
  assert.equal(member?.version, 3);
  const claims = JSON.parse(Buffer.from(memberToken.split(".")[0], "base64url").toString("utf8"));
  assert.deepEqual(Object.keys(claims).sort(), ["exp", "id", "version"]);
  assert.equal(await verifyMemberToken(`${memberToken}x`), null);
  const expiredPayload = Buffer.from(JSON.stringify({ id: 42, version: 3, exp: Date.now() - 1000 })).toString("base64url");
  const hmacKey = await globalThis.crypto.subtle.importKey("raw", new TextEncoder().encode(process.env.ADMIN_SESSION_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const expiredSignature = Buffer.from(await globalThis.crypto.subtle.sign("HMAC", hmacKey, new TextEncoder().encode(expiredPayload))).toString("base64url");
  assert.equal(await verifyMemberToken(`${expiredPayload}.${expiredSignature}`), null);
  const adminToken = await createSessionToken("admin@example.com", 7);
  assert.equal((await verifySessionToken(adminToken))?.version, 7);
  assert.equal(sessionCookieOptions.httpOnly, true);
  assert.equal(sessionCookieOptions.sameSite, "lax");
  assert.equal(memberCookieOptions.httpOnly, true);
  assert.equal(memberCookieOptions.sameSite, "lax");
});

test("mutating browser requests require same origin and JSON bodies are bounded", async () => {
  assert.equal(hasSameOrigin(new Request("https://example.com/api", { method: "POST", headers: { origin: "https://example.com" } })), true);
  assert.equal(hasSameOrigin(new Request("https://example.com/api", { method: "POST", headers: { origin: "https://attacker.example" } })), false);
  assert.equal(hasSameOrigin(new Request("https://example.com/api", { method: "POST" })), false);
  const body = new Request("https://example.com/api", { method: "POST", headers: { "content-length": "5000" }, body: "{}" });
  assert.equal(await readJsonBody(body, 100), null);
});
