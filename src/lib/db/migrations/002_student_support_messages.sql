CREATE TABLE IF NOT EXISTS student_support_messages (
  id BIGSERIAL PRIMARY KEY,
  message TEXT NOT NULL CHECK (char_length(btrim(message)) BETWEEN 3 AND 1000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS student_support_messages_created_at_idx
  ON student_support_messages (created_at DESC, id DESC);
