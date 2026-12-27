import { randomUUID } from "node:crypto";
import { clientAddress, obscureRateKey } from "@/lib/auth/input-validation";
import { getSql } from "@/lib/db";

const ACCOUNT_LIMIT = 7;
const ACCOUNT_WINDOW_SECONDS = 60 * 60;
const REGISTERED_IP_LIMIT = 60;
const ANONYMOUS_IP_LIMIT = 10;
const DUPLICATE_COOLDOWN_MINUTES = 10;

type Reservation = { allowed: boolean; retryAfter: number };

async function reserveWindow(key: string, limit: number): Promise<Reservation> {
  const sql = getSql();
  const requestId = randomUUID();
  const rows = await sql`
    INSERT INTO message_submission_quotas
      (key_hash, event_times, last_request_id, last_allowed, updated_at)
    VALUES (${key}, ARRAY[now()]::timestamptz[], ${requestId}::uuid, true, now())
    ON CONFLICT (key_hash) DO UPDATE SET
      event_times = (
        SELECT CASE WHEN COUNT(*) < ${limit}
          THEN COALESCE(array_agg(recent.event_time ORDER BY recent.event_time), ARRAY[]::timestamptz[]) || now()
          ELSE COALESCE(array_agg(recent.event_time ORDER BY recent.event_time), ARRAY[]::timestamptz[])
        END
        FROM unnest(message_submission_quotas.event_times) AS recent(event_time)
        WHERE recent.event_time > now() - interval '60 minutes'
      ),
      last_request_id = ${requestId}::uuid,
      last_allowed = (
        SELECT COUNT(*) < ${limit}
        FROM unnest(message_submission_quotas.event_times) AS recent(event_time)
        WHERE recent.event_time > now() - interval '60 minutes'
      ),
      updated_at = now()
    RETURNING
      last_request_id = ${requestId}::uuid AS is_this_request,
      last_allowed AS allowed,
      CASE WHEN last_allowed THEN 0 ELSE GREATEST(1, CEIL(EXTRACT(EPOCH FROM (
        (SELECT MIN(recent.event_time) + interval '60 minutes'
         FROM unnest(event_times) AS recent(event_time)) - now()
      )))::integer) END AS retry_after
  `;
  if (!rows[0]?.is_this_request) throw new Error("Message quota reservation lost request ownership");
  return {
    allowed: Boolean(rows[0].allowed),
    retryAfter: Math.max(1, Number(rows[0].retry_after) || ACCOUNT_WINDOW_SECONDS),
  };
}

function limitedResponse(error: string, message: string, retryAfter: number) {
  return Response.json(
    { ok: false, error, message },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" },
    },
  );
}

/** Apply one shared rolling quota and duplicate check to every message endpoint. */
export async function enforceMessageSubmissionPolicy(input: {
  request: Request;
  memberId?: number;
  message: string;
  duplicateIdentity?: string;
}): Promise<Response | null> {
  const ip = clientAddress(input.request);
  const memberId = input.memberId;
  const registered = Number.isSafeInteger(memberId) && Number(memberId) > 0;
  try {
    const ipReservation = await reserveWindow(
      obscureRateKey(`message-submissions:ip:${ip}`),
      registered ? REGISTERED_IP_LIMIT : ANONYMOUS_IP_LIMIT,
    );
    if (!ipReservation.allowed) {
      return limitedResponse(
        "message_ip_rate_limited",
        "এই নেটওয়ার্ক থেকে অল্প সময়ে অনেক বার্তা পাঠানো হয়েছে। পরে আবার চেষ্টা করুন।",
        ipReservation.retryAfter,
      );
    }

    if (registered) {
      const accountReservation = await reserveWindow(
        obscureRateKey(`message-submissions:member:${memberId}`),
        ACCOUNT_LIMIT,
      );
      if (!accountReservation.allowed) {
        return limitedResponse(
          "message_limit_reached",
          "আপনি ৬০ মিনিটের মধ্যে সর্বোচ্চ ৭টি বার্তা পাঠাতে পারবেন। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
          accountReservation.retryAfter,
        );
      }
    }

    const normalizedMessage = input.message.normalize("NFKC").trim().replace(/\s+/gu, " ").toLocaleLowerCase();
    const actor = registered
      ? `member:${memberId}`
      : `visitor:${ip}:${(input.duplicateIdentity ?? "").trim().toLocaleLowerCase()}`;
    const actorHash = obscureRateKey(`message-duplicate-actor:${actor}`);
    const fingerprintHash = obscureRateKey(`message-duplicate-text:${normalizedMessage}`);
    const sql = getSql();
    const inserted = await sql`
      INSERT INTO message_submission_fingerprints (actor_hash, fingerprint_hash, submitted_at)
      VALUES (${actorHash}, ${fingerprintHash}, now())
      ON CONFLICT (actor_hash, fingerprint_hash) DO UPDATE SET submitted_at = now()
      WHERE message_submission_fingerprints.submitted_at <= now() - (${DUPLICATE_COOLDOWN_MINUTES} * interval '1 minute')
      RETURNING actor_hash
    `;
    if (inserted.length === 0) {
      return Response.json(
        {
          ok: false,
          error: "duplicate_message",
          message: "একই বার্তা অল্প সময়ের মধ্যে আবার পাঠানো হয়েছে। প্রয়োজন হলে কিছুক্ষণ পরে চেষ্টা করুন।",
        },
        { status: 409, headers: { "Cache-Control": "no-store" } },
      );
    }

    if (Math.random() < 0.01) {
      await sql`DELETE FROM message_submission_quotas WHERE updated_at < now() - interval '2 days'`;
      await sql`DELETE FROM message_submission_fingerprints WHERE submitted_at < now() - interval '1 day'`;
    }
    return null;
  } catch (error) {
    console.error("Message submission security policy unavailable", error);
    return Response.json(
      { ok: false, error: "temporarily_unavailable", message: "বার্তা পাঠানো যাচ্ছে না। পরে আবার চেষ্টা করুন।" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
