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

-- Comments that registered members write about the website.
CREATE TABLE IF NOT EXISTS member_comments (
  id BIGSERIAL PRIMARY KEY,
  registration_id BIGINT NOT NULL REFERENCES registrations (id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS member_comments_created_at_idx
  ON member_comments (created_at DESC);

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
