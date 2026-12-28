-- Public assignment participants are independent of the workshop calling roster.
CREATE TABLE IF NOT EXISTS public_assignment_participants (
  batch_id TEXT NOT NULL,
  contact_id TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  reviews_json TEXT NOT NULL DEFAULT '{}',
  write_token TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL,
  PRIMARY KEY(batch_id, contact_id)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS public_assignment_participants_time
  ON public_assignment_participants(batch_id, updated_at);
