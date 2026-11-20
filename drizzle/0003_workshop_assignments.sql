CREATE TABLE IF NOT EXISTS assignment_settings(batch_id TEXT NOT NULL,assignment INTEGER NOT NULL,published INTEGER NOT NULL DEFAULT 0,opens_at INTEGER,closes_at INTEGER,after_session INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(batch_id,assignment));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS participant_links(token_hash TEXT PRIMARY KEY,batch_id TEXT NOT NULL,contact_id TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(batch_id,contact_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS assignment_submissions(batch_id TEXT NOT NULL,contact_id TEXT NOT NULL,assignment INTEGER NOT NULL,language TEXT NOT NULL,answers_json TEXT NOT NULL,files_json TEXT NOT NULL,submitted_at TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 1,PRIMARY KEY(batch_id,contact_id,assignment));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS workshop_files(id TEXT PRIMARY KEY,batch_id TEXT NOT NULL,contact_id TEXT,assignment INTEGER,kind TEXT NOT NULL,name TEXT NOT NULL,mime TEXT NOT NULL,object_key TEXT NOT NULL,size INTEGER NOT NULL,created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS workshop_files_batch ON workshop_files(batch_id,contact_id);
