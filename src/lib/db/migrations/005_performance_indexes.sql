-- Indexes for the queries the admin panel and public site run most often.

CREATE INDEX IF NOT EXISTS expense_proofs_expense_id_idx
  ON expense_proofs (expense_id);

CREATE INDEX IF NOT EXISTS member_comments_registration_created_idx
  ON member_comments (registration_id, created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS registrations_status_created_idx
  ON registrations (status, created_at DESC);

CREATE INDEX IF NOT EXISTS committee_members_published_order_idx
  ON committee_members (display_order ASC, id ASC)
  WHERE published = true;

CREATE INDEX IF NOT EXISTS puja_organizers_published_year_order_idx
  ON puja_organizers (year ASC, display_order ASC, id ASC)
  WHERE published = true;
