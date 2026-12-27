-- Website visitors can now write comments without a member account.
-- Member comments keep their registration_id; public comments leave it empty.
ALTER TABLE member_comments ALTER COLUMN registration_id DROP NOT NULL;

ALTER TABLE member_comments
  ADD COLUMN IF NOT EXISTS roll TEXT NOT NULL DEFAULT '';

ALTER TABLE member_comments
  ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT '';
