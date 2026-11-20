CREATE TABLE batch_team_passwords (batch_id TEXT PRIMARY KEY,password_hash TEXT NOT NULL,salt TEXT NOT NULL,created_at TEXT NOT NULL);
ALTER TABLE team_join_sessions ADD COLUMN batch_id TEXT;
CREATE TABLE batch_join_requests (batch_id TEXT NOT NULL,email TEXT NOT NULL,name TEXT NOT NULL,phone TEXT NOT NULL,requested_role TEXT NOT NULL CHECK(requested_role IN ('member','leader')),status TEXT NOT NULL DEFAULT 'pending',created_at TEXT NOT NULL,PRIMARY KEY(batch_id,email));
