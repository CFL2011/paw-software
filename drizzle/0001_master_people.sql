CREATE TABLE master_imports (id TEXT PRIMARY KEY NOT NULL, source_id TEXT NOT NULL, source_url TEXT NOT NULL, source_tab TEXT NOT NULL, expected_rows INTEGER NOT NULL, started_at TEXT NOT NULL, completed_at TEXT, status TEXT NOT NULL DEFAULT 'uploading');
--> statement-breakpoint
CREATE TABLE master_people (id TEXT PRIMARY KEY NOT NULL, import_id TEXT NOT NULL REFERENCES master_imports(id), source_id TEXT NOT NULL, source_row INTEGER NOT NULL, source_sr TEXT NOT NULL, original_name TEXT NOT NULL, name_en TEXT NOT NULL, phone_original TEXT NOT NULL, phone_display TEXT NOT NULL, phone_key TEXT UNIQUE, country TEXT NOT NULL DEFAULT 'India', region TEXT NOT NULL DEFAULT 'india', kind TEXT NOT NULL DEFAULT 'unknown', phone_review INTEGER NOT NULL DEFAULT 0, name_review INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, UNIQUE(source_id,source_row));
--> statement-breakpoint
CREATE INDEX master_people_source_row ON master_people(source_id,source_row);
--> statement-breakpoint
CREATE INDEX master_people_available ON master_people(phone_review,region,kind);
--> statement-breakpoint
CREATE TABLE master_import_chunks (import_id TEXT NOT NULL REFERENCES master_imports(id), chunk_index INTEGER NOT NULL, received INTEGER NOT NULL, inserted INTEGER NOT NULL, at TEXT NOT NULL, PRIMARY KEY(import_id,chunk_index));
--> statement-breakpoint
CREATE TABLE master_assignments (master_id TEXT PRIMARY KEY NOT NULL REFERENCES master_people(id), batch_id TEXT NOT NULL, batch_name TEXT NOT NULL, member_id TEXT NOT NULL, member_name TEXT NOT NULL, leader_name TEXT NOT NULL, assigned_at TEXT NOT NULL, assigned_by TEXT NOT NULL, allocation_id TEXT NOT NULL, record_json TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX master_assignments_member ON master_assignments(batch_id,member_id);
--> statement-breakpoint
CREATE TABLE master_allocation_log (id TEXT PRIMARY KEY NOT NULL, action TEXT NOT NULL, at TEXT NOT NULL, batch_id TEXT NOT NULL, batch_name TEXT NOT NULL, from_member TEXT, member_id TEXT NOT NULL, member_name TEXT NOT NULL, leader_name TEXT NOT NULL, count INTEGER NOT NULL, by_name TEXT NOT NULL);
