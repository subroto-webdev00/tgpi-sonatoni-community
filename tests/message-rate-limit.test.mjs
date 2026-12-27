import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import test, { after } from "node:test";
import { enforceMessageSubmissionPolicy } from "../src/lib/auth/message-submission.ts";
import { obscureRateKey } from "../src/lib/auth/input-validation.ts";
import { getSql } from "../src/lib/db/index.ts";

process.env.ADMIN_SESSION_SECRET ||= "6f14b4ac55a772b24c5deacfe5b12b75d136cc7b486c814d85a27a002e07d910";

const suffix = `${Date.now()}-${randomInt(1_000_000_000)}`;
const users = [0, 1, 2, 3, 4].map(() => 8_000_000_000_000_000 + randomInt(100_000_000_000_000));
const ips = ["198.51.100.11", "198.51.100.12", "198.51.100.13", "198.51.100.14", "198.51.100.15", "198.51.100.16"];
const memberActorHashes = users.map((id) => obscureRateKey(`message-duplicate-actor:member:${id}`));
const quotaKeyHashes = [
  ...users.map((id) => obscureRateKey(`message-submissions:member:${id}`)),
  ...ips.map((ip) => obscureRateKey(`message-submissions:ip:${ip}`)),
];

function request(ip) {
  return new Request("http://localhost/api/message-test", {
    method: "POST",
    headers: { "x-real-ip": ip },
  });
}

function submit(ip, memberId, message, duplicateIdentity = "test-user") {
  return enforceMessageSubmissionPolicy({ request: request(ip), memberId, message, duplicateIdentity });
}

after(async () => {
  if (!process.env.DATABASE_URL) return;
  const sql = getSql();
  if (quotaKeyHashes.length) await sql`DELETE FROM message_submission_quotas WHERE key_hash = ANY(${quotaKeyHashes}::text[])`;
  if (memberActorHashes.length) await sql`DELETE FROM message_submission_fingerprints WHERE actor_hash = ANY(${memberActorHashes}::text[])`;
  const anonymousActors = ips.map((ip) => obscureRateKey(`message-duplicate-actor:visitor:${ip}:test-user`));
  await sql`DELETE FROM message_submission_fingerprints WHERE actor_hash = ANY(${anonymousActors}::text[])`;
});

test("7 member messages pass, the 8th is blocked, and a rolling hour later submissions resume", { skip: !process.env.DATABASE_URL }, async () => {
  const ip = ips[0];
  for (let index = 1; index <= 7; index += 1) {
    assert.equal(await submit(ip, users[0], `account-${suffix}-message-${index}`), null);
  }
  const eighth = await submit(ip, users[0], `account-${suffix}-message-8`);
  assert.equal(eighth?.status, 429);
  assert.equal(eighth?.headers.get("retry-after") !== null, true);

  const sql = getSql();
  const key = obscureRateKey(`message-submissions:member:${users[0]}`);
  await sql`UPDATE message_submission_quotas SET event_times = ARRAY(SELECT event_time - interval '61 minutes' FROM unnest(event_times) AS old(event_time)) WHERE key_hash = ${key}`;
  assert.equal(await submit(ip, users[0], `account-${suffix}-after-window`), null);
});

test("different message endpoints share the same member quota", { skip: !process.env.DATABASE_URL }, async () => {
  assert.equal(await submit(ips[1], users[1], `cross-endpoint-${suffix}-1`, "comment:one@example.test"), null);
  for (let index = 2; index <= 7; index += 1) {
    assert.equal(await submit(ips[1], users[1], `cross-endpoint-${suffix}-${index}`, `endpoint-${index}`), null);
  }
  const response = await submit(ips[1], users[1], `cross-endpoint-${suffix}-8`, "student-support:01700000000");
  assert.equal(response?.status, 429);
});

test("concurrent requests cannot pass the member limit", { skip: !process.env.DATABASE_URL }, async () => {
  const results = await Promise.all(
    Array.from({ length: 8 }, (_, index) => submit(ips[2], users[2], `concurrent-${suffix}-${index}`)),
  );
  assert.equal(results.filter((response) => response === null).length, 7);
  assert.equal(results.filter((response) => response?.status === 429).length, 1);
});

test("member quotas are independent while shared IP protection leaves room for legitimate users", { skip: !process.env.DATABASE_URL }, async () => {
  const sharedIp = ips[3];
  const results = await Promise.all([
    ...Array.from({ length: 7 }, (_, index) => submit(sharedIp, users[3], `independent-a-${suffix}-${index}`)),
    ...Array.from({ length: 7 }, (_, index) => submit(sharedIp, users[4], `independent-b-${suffix}-${index}`)),
  ]);
  assert.equal(results.filter((response) => response === null).length, 14);
  assert.ok(results.every((response) => response === null));
});

test("anonymous IP protection and repeated identical submission detection work", { skip: !process.env.DATABASE_URL }, async () => {
  for (let index = 1; index <= 10; index += 1) {
    assert.equal(await submit(ips[4], undefined, `anonymous-${suffix}-${index}`), null);
  }
  assert.equal((await submit(ips[4], undefined, `anonymous-${suffix}-11`))?.status, 429);

  const duplicateIp = ips[5];
  const first = await submit(duplicateIp, undefined, `repeat-${suffix}`);
  const repeated = await submit(duplicateIp, undefined, `  REPEAT-${suffix}  `);
  assert.equal(first, null);
  assert.equal(repeated?.status, 409);
});
