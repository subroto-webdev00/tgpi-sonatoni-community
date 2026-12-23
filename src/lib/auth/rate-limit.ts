import { NextResponse } from "next/server";
import { clientAddress, obscureRateKey } from "@/lib/auth/input-validation";
import { getSql } from "@/lib/db";

export async function enforceRateLimit(
  request: Request,
  scope: string,
  options: { ipLimit: number; identity?: string; identityLimit?: number; windowSeconds: number },
): Promise<NextResponse | null> {
  try {
    const sql = getSql();
    const window = options.windowSeconds;
    const keys = [`${scope}:ip:${clientAddress(request)}`];
    const limits = [options.ipLimit];
    if (options.identity) {
      keys.push(`${scope}:identity:${options.identity.toLowerCase()}`);
      limits.push(options.identityLimit ?? options.ipLimit);
    }
    for (let i = 0; i < keys.length; i += 1) {
      const key = obscureRateKey(keys[i]);
      const rows = await sql`
        INSERT INTO auth_rate_limits (key_hash, hits, window_started_at)
        VALUES (${key}, 1, now())
        ON CONFLICT (key_hash) DO UPDATE SET
          hits = CASE WHEN auth_rate_limits.window_started_at <= now() - (${window} * interval '1 second')
            THEN 1 ELSE LEAST(auth_rate_limits.hits + 1, ${limits[i]} + 1) END,
          window_started_at = CASE WHEN auth_rate_limits.window_started_at <= now() - (${window} * interval '1 second')
            THEN now() ELSE auth_rate_limits.window_started_at END
        RETURNING hits
      `;
      if (Number(rows[0]?.hits ?? limits[i] + 1) > limits[i]) {
        return NextResponse.json(
          { ok: false, error: "rate_limited" },
          { status: 429, headers: { "Retry-After": String(window), "Cache-Control": "no-store" } },
        );
      }
    }
    if (Math.random() < 0.01) { try { await sql`DELETE FROM auth_rate_limits WHERE window_started_at < now() - interval '2 days'`; } catch { /* Cleanup does not affect authentication. */ } }
    return null;
  } catch (error) {
    console.error(`Rate limit unavailable for ${scope}`, error);
    return NextResponse.json(
      { ok: false, error: "temporarily_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
