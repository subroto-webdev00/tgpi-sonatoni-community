-- Apply only after reviewing the duplicate checks below. This script never removes users.
-- Resolve any reported duplicate identifiers with the account owner before creating unique indexes.
SELECT lower(email) AS duplicate_admin_email, count(*) FROM admins GROUP BY lower(email) HAVING count(*) > 1;
SELECT lower(roll) AS duplicate_roll, count(*) FROM registrations WHERE btrim(roll) <> '' GROUP BY lower(roll) HAVING count(*) > 1;
SELECT lower(email) AS duplicate_email, count(*) FROM registrations WHERE btrim(email) <> '' GROUP BY lower(email) HAVING count(*) > 1;
SELECT CASE WHEN regexp_replace(whatsapp, '\D', '', 'g') LIKE '8801%' THEN '0' || substr(regexp_replace(whatsapp, '\D', '', 'g'), 4) ELSE regexp_replace(whatsapp, '\D', '', 'g') END AS duplicate_phone, count(*) FROM registrations WHERE regexp_replace(whatsapp, '\D', '', 'g') <> '' GROUP BY 1 HAVING count(*) > 1;

ALTER TABLE admins ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'super_admin';
ALTER TABLE admins ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 0;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 0;
DO $$ BEGIN
  ALTER TABLE admins ADD CONSTRAINT admins_role_check CHECK (role IN ('super_admin', 'moderator', 'editor', 'accountant'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE UNIQUE INDEX IF NOT EXISTS admins_email_lower_unique_idx ON admins (lower(email));
CREATE TABLE IF NOT EXISTS auth_rate_limits (key_hash TEXT PRIMARY KEY, hits INTEGER NOT NULL CHECK (hits > 0), window_started_at TIMESTAMPTZ NOT NULL);
CREATE INDEX IF NOT EXISTS auth_rate_limits_window_idx ON auth_rate_limits (window_started_at);
CREATE UNIQUE INDEX IF NOT EXISTS registrations_roll_unique_idx ON registrations (lower(roll)) WHERE btrim(roll) <> '';
CREATE UNIQUE INDEX IF NOT EXISTS registrations_email_unique_idx ON registrations (lower(email)) WHERE btrim(email) <> '';
CREATE UNIQUE INDEX IF NOT EXISTS registrations_whatsapp_unique_idx
  ON registrations ((CASE WHEN regexp_replace(whatsapp, '\D', '', 'g') LIKE '8801%' THEN '0' || substr(regexp_replace(whatsapp, '\D', '', 'g'), 4) ELSE regexp_replace(whatsapp, '\D', '', 'g') END))
  WHERE regexp_replace(whatsapp, '\D', '', 'g') <> '';
