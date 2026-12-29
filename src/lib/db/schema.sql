-- TPI Sonatoni database schema (Neon Postgres).
-- Run with: pnpm db:init   (needs DATABASE_URL in .env.local)

CREATE TABLE IF NOT EXISTS registrations (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  roll TEXT NOT NULL,
  department TEXT NOT NULL,
  semester TEXT NOT NULL,
  shift TEXT NOT NULL,
  "group" TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Volunteer flag and review status (existing rows start as approved members).
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS volunteer BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'approved';
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT '';
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS password_hash TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS registrations_created_at_idx
  ON registrations (created_at DESC);

CREATE TABLE IF NOT EXISTS admins (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS admins_email_lower_unique_idx ON admins (lower(email));

-- Comments about the website. Registered members (registration_id) and
-- visitors (registration_id NULL, with roll and email) can both write them.
CREATE TABLE IF NOT EXISTS member_comments (
  id BIGSERIAL PRIMARY KEY,
  registration_id BIGINT REFERENCES registrations (id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  roll TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS member_comments_created_at_idx
  ON member_comments (created_at DESC);
ALTER TABLE member_comments ADD COLUMN IF NOT EXISTS mobile TEXT NOT NULL DEFAULT '';
ALTER TABLE member_comments ADD COLUMN IF NOT EXISTS approved BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS member_comments_approved_created_at_idx ON member_comments (approved, created_at DESC);

-- Private messages submitted from the student-support section.
CREATE TABLE IF NOT EXISTS student_support_messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  roll TEXT NOT NULL DEFAULT '',
  mobile TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL CHECK (char_length(btrim(message)) BETWEEN 3 AND 1000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS student_support_messages_created_at_idx
  ON student_support_messages (created_at DESC, id DESC);

-- Committee members shown right after the About section.
CREATE TABLE IF NOT EXISTS committee_members (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  mobile TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS committee_members_order_idx
  ON committee_members (display_order ASC, id ASC);

-- Money in.
CREATE TABLE IF NOT EXISTS donations (
  id BIGSERIAL PRIMARY KEY,
  donor TEXT NOT NULL DEFAULT '',
  amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
  method TEXT NOT NULL DEFAULT '',
  donated_on DATE NOT NULL DEFAULT CURRENT_DATE,
  note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS donations_date_idx ON donations (donated_on DESC);

-- Money out.
CREATE TABLE IF NOT EXISTS expenses (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
  spent_on DATE NOT NULL DEFAULT CURRENT_DATE,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS expenses_date_idx ON expenses (spent_on DESC);

-- Proof images for an expense (URLs only, never binary data).
CREATE TABLE IF NOT EXISTS expense_proofs (
  id BIGSERIAL PRIMARY KEY,
  expense_id BIGINT NOT NULL REFERENCES expenses (id) ON DELETE CASCADE,
  image_url TEXT NOT NULL
);

-- Gallery: images and videos, both stored as URLs.
CREATE TABLE IF NOT EXISTS gallery_media (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL DEFAULT 'image' CHECK (kind IN ('image', 'video')),
  url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '',
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS gallery_media_order_idx
  ON gallery_media (display_order ASC, id ASC);

-- Simple key/value store for website settings.
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Puja organizers shown in the Puja Organizing Committee section, grouped by year.
CREATE TABLE IF NOT EXISTS puja_organizers (
  id BIGSERIAL PRIMARY KEY,
  year INT NOT NULL CHECK (year IN (2025, 2026)),
  name TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  session TEXT NOT NULL DEFAULT '',
  mobile TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS puja_organizers_year_order_idx
  ON puja_organizers (year ASC, display_order ASC, id ASC);
-- Database-backed role checks and shared auth rate limits. Existing admins default to
-- super_admin to preserve their current access until an owner assigns narrower roles.
ALTER TABLE admins ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'super_admin';
DO $$ BEGIN
  ALTER TABLE admins ADD CONSTRAINT admins_role_check CHECK (role IN ('super_admin', 'moderator', 'editor', 'accountant'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS auth_rate_limits (
  key_hash TEXT PRIMARY KEY,
  hits INTEGER NOT NULL CHECK (hits > 0),
  window_started_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_rate_limits_window_idx ON auth_rate_limits (window_started_at);

-- Shared, atomic rolling windows for all public and member message endpoints.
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

-- These indexes close concurrent duplicate-registration races. Check existing
-- data for duplicates first; this migration intentionally never deletes rows.
CREATE UNIQUE INDEX IF NOT EXISTS registrations_roll_unique_idx
  ON registrations (lower(roll)) WHERE btrim(roll) <> '';
CREATE UNIQUE INDEX IF NOT EXISTS registrations_email_unique_idx
  ON registrations (lower(email)) WHERE btrim(email) <> '';
CREATE UNIQUE INDEX IF NOT EXISTS registrations_whatsapp_unique_idx
  ON registrations ((CASE WHEN regexp_replace(whatsapp, '\D', '', 'g') LIKE '8801%' THEN '0' || substr(regexp_replace(whatsapp, '\D', '', 'g'), 4) ELSE regexp_replace(whatsapp, '\D', '', 'g') END)) WHERE regexp_replace(whatsapp, '\D', '', 'g') <> '';
ALTER TABLE admins ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 0;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 0;

-- Query indexes used by the admin panel and public pages.
CREATE INDEX IF NOT EXISTS expense_proofs_expense_id_idx ON expense_proofs (expense_id);
CREATE INDEX IF NOT EXISTS member_comments_registration_created_idx ON member_comments (registration_id, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS registrations_status_created_idx ON registrations (status, created_at DESC);
CREATE INDEX IF NOT EXISTS committee_members_published_order_idx ON committee_members (display_order ASC, id ASC) WHERE published = true;
CREATE INDEX IF NOT EXISTS puja_organizers_published_year_order_idx ON puja_organizers (year ASC, display_order ASC, id ASC) WHERE published = true;
