CREATE TABLE IF NOT EXISTS assignment_entry_sessions (
 token_hash TEXT PRIMARY KEY,
 batch_id TEXT NOT NULL,
 contact_id TEXT NOT NULL,
 assignment INTEGER NOT NULL CHECK(assignment BETWEEN 1 AND 4),
 registration_hash TEXT NOT NULL,
 expires_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS assignment_entry_sessions_expiry ON assignment_entry_sessions(expires_at);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS assignment_entry_sessions_contact ON assignment_entry_sessions(batch_id,contact_id);
