-- Add moderation flag to public comments.
ALTER TABLE member_comments
  ADD COLUMN IF NOT EXISTS approved boolean NOT NULL DEFAULT false;

-- Speed up public approved comment listing.
CREATE INDEX IF NOT EXISTS member_comments_approved_created_at_idx
  ON member_comments (approved, created_at DESC);