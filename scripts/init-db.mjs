// Create the database tables. Run: pnpm db:init
// Needs DATABASE_URL in .env.local (node --env-file loads it).
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Put your Neon connection string in .env.local.");
  process.exit(1);
}

const schemaPath = new URL("../src/lib/db/schema.sql", import.meta.url);
const schema = await readFile(schemaPath, "utf8");

const cleaned = schema
  .split("\n")
  .filter((line) => !line.trim().startsWith("--"))
  .join("\n");

const statements = cleaned
  .split(";")
  .map((part) => part.trim())
  .filter((part) => part.length > 0);

const sql = neon(url);
for (const statement of statements) {
  await sql.query(statement);
}
console.log(`Database ready. Ran ${statements.length} statement(s).`);
