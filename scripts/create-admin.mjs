// Create or update an admin account.
// Usage: node --env-file=.env.local scripts/create-admin.mjs <email> <password>
import { scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
import { neon } from "@neondatabase/serverless";

const scrypt = promisify(scryptCallback);

const [email, password] = process.argv.slice(2);
const url = process.env.DATABASE_URL;

if (!url) {
  console.error("DATABASE_URL is not set. Put it in .env.local.");
  process.exit(1);
}
if (!email || !password) {
  console.error("Usage: node --env-file=.env.local scripts/create-admin.mjs <email> <password>");
  process.exit(1);
}
if (password.length < 8) {
  console.error("Password must be at least 8 characters.");
  process.exit(1);
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const derived = await scrypt(password, salt, 64);
const passwordHash = `scrypt$${Buffer.from(salt).toString("hex")}$${derived.toString("hex")}`;

const sql = neon(url);
await sql`
  INSERT INTO admins (email, password_hash)
  VALUES (${email.trim().toLowerCase()}, ${passwordHash})
  ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
`;
console.log(`Admin ready: ${email.trim().toLowerCase()}`);
