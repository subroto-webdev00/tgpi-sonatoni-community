// Create or update an admin account.
// Usage: node --env-file=.env.local scripts/create-admin.mjs <email> [super_admin|moderator|editor|accountant]
import { scrypt as scryptCallback, randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const [emailInput, roleInput] = process.argv.slice(2);
const url = process.env.DATABASE_URL;
const role = roleInput ?? null;
if (!url) throw new Error("DATABASE_URL is not set. Put it in .env.local.");
if (!emailInput || emailInput.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
  throw new Error("Usage: node --env-file=.env.local scripts/create-admin.mjs <email> [role]");
}
if (role && !["super_admin", "moderator", "editor", "accountant"].includes(role)) {
  throw new Error("Role must be super_admin, moderator, editor, or accountant.");
}

function readHidden(prompt) {
  if (!process.stdin.isTTY) throw new Error("Run this command in an interactive terminal so the password is not exposed in process arguments.");
  return new Promise((resolve, reject) => {
    let password = "";
    process.stdout.write(prompt);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    const finish = (error) => {
      process.stdin.off("data", onData);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write("\n");
      if (error) reject(error); else resolve(password);
    };
    const onData = (chunk) => {
      for (const key of chunk.toString("utf8")) {
        if (key === "\u0003") return finish(new Error("Cancelled."));
        if (key === "\r" || key === "\n") return finish();
        if (key === "\u007f" || key === "\b") password = [...password].slice(0, -1).join("");
        else if (key >= " " && key !== "\u007f") password += key;
      }
    };
    process.stdin.on("data", onData);
  });
}

const password = await readHidden("New admin password: ");
if (password.length < 12 || password.length > 128 || new Set(["password12345", "qwerty123456", "123456789012", "admin12345678"]).has(password.toLowerCase())) throw new Error("Use a non-common password with 12–128 characters.");
const salt = randomBytes(16);
const derived = await new Promise((resolve, reject) => {
  scryptCallback(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => {
    if (error) reject(error); else resolve(key);
  });
});
const passwordHash = `scrypt$32768$8$1$${salt.toString("hex")}$${derived.toString("hex")}`;
const email = emailInput.trim().toLowerCase();
const sql = neon(url);
await sql`
  INSERT INTO admins (email, password_hash, role, session_version)
  VALUES (${email}, ${passwordHash}, ${role ?? "super_admin"}, 0)
  ON CONFLICT (email) DO UPDATE SET
    password_hash = EXCLUDED.password_hash,
    role = COALESCE(${role}, admins.role),
    session_version = admins.session_version + 1
`;
console.log(`Admin account updated: ${email}; prior sessions were revoked.`);
