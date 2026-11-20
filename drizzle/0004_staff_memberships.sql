CREATE TABLE IF NOT EXISTS staff_account_memberships(account_id TEXT NOT NULL,batch_id TEXT NOT NULL,member_id TEXT NOT NULL,linked_at TEXT NOT NULL,PRIMARY KEY(account_id,batch_id,member_id),UNIQUE(batch_id,member_id));
--> statement-breakpoint
ALTER TABLE member_sessions ADD COLUMN batch_id TEXT;
--> statement-breakpoint
ALTER TABLE member_sessions ADD COLUMN member_id TEXT;
