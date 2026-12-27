ALTER TABLE student_support_messages
  ADD COLUMN IF NOT EXISTS name TEXT NOT NULL DEFAULT '';

ALTER TABLE student_support_messages
  ADD COLUMN IF NOT EXISTS roll TEXT NOT NULL DEFAULT '';

ALTER TABLE student_support_messages
  ADD COLUMN IF NOT EXISTS mobile TEXT NOT NULL DEFAULT '';
