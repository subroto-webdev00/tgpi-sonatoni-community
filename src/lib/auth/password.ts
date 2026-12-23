import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
const KEY_LENGTH = 64;
const CURRENT_N = 32_768;
const LEGACY_N = 16_384;
const DUMMY_SALT = Buffer.from("9d2f4a6b8c0e1f235579bdf013468ace", "hex");
const DUMMY_HASH = Buffer.alloc(KEY_LENGTH, 0x5a).toString("hex");
async function derive(password: string, salt: Buffer, N: number): Promise<Buffer> {
  return await new Promise<Buffer>((resolve, reject) => {
    scryptCallback(password, salt, KEY_LENGTH, { N, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, derived) => {
      if (error) reject(error); else resolve(derived);
    });
  });
}
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await derive(password, salt, CURRENT_N);
  return `scrypt$${CURRENT_N}$8$1$${salt.toString("hex")}$${derived.toString("hex")}`;
}
export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  let salt: Buffer = DUMMY_SALT;
  let expected = Buffer.from(DUMMY_HASH, "hex");
  let N = CURRENT_N;
  let validFormat = false;
  if (typeof stored === "string") {
    const parts = stored.split("$");
    if (parts.length === 6 && parts[0] === "scrypt" && parts[1] === String(CURRENT_N) && parts[2] === "8" && parts[3] === "1" && /^[a-f\d]{32}$/i.test(parts[4]) && /^[a-f\d]{128}$/i.test(parts[5])) {
      salt = Buffer.from(parts[4], "hex"); expected = Buffer.from(parts[5], "hex"); validFormat = true;
    } else if (parts.length === 3 && parts[0] === "scrypt" && /^[a-f\d]{32}$/i.test(parts[1]) && /^[a-f\d]{128}$/i.test(parts[2])) {
      salt = Buffer.from(parts[1], "hex"); expected = Buffer.from(parts[2], "hex"); N = LEGACY_N; validFormat = true;
    }
  }
  const derived = await derive(password, salt, N);
  await derive(password, DUMMY_SALT, N === CURRENT_N ? LEGACY_N : CURRENT_N);
  return validFormat && timingSafeEqual(derived, expected);
}
