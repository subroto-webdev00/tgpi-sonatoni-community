import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Database client for the site (Neon serverless Postgres).
 *
 * Set DATABASE_URL in .env.local. Without it the site still runs, but every
 * database call fails with a clear error instead of a crash at build time.
 */

let cached: NeonQueryFunction<false, false> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add your Neon connection string to .env.local.",
    );
  }
  if (!cached) cached = neon(url);
  return cached;
}
