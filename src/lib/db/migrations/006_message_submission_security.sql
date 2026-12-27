-- Add private contact details to public comments and shared message safeguards.
ALTER TABLE member_comments ADD COLUMN IF NOT EXISTS mobile TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS message_submission_quotas (
  key_hash TEXT PRIMARY KEY,
  event_times TIMESTAMPTZ[] NOT NULL DEFAULT ARRAY[]::timestamptz[],
  last_request_id UUID NOT NULL,
  last_allowed BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS message_submission_quotas_updated_idx
  ON message_submission_quotas (updated_at);

CREATE TABLE IF NOT EXISTS message_submission_fingerprints (
  actor_hash TEXT NOT NULL,
  fingerprint_hash TEXT NOT NULL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (actor_hash, fingerprint_hash)
);
CREATE INDEX IF NOT EXISTS message_submission_fingerprints_submitted_idx
  ON message_submission_fingerprints (submitted_at);
