-- Replace derived guard definitions atomically at startup; preserve all call data.
DROP TRIGGER IF EXISTS calling_records_root_cleanup;
DROP TRIGGER IF EXISTS calling_guards_insert;
DROP TRIGGER IF EXISTS calling_guards_update;
DROP TRIGGER IF EXISTS calling_guards_delete;
DROP VIEW IF EXISTS calling_guard_batches;
CREATE TABLE IF NOT EXISTS calling_records(batch_id TEXT NOT NULL,contact_id TEXT NOT NULL,version INTEGER NOT NULL,record_json TEXT NOT NULL,PRIMARY KEY(batch_id,contact_id));
CREATE TABLE IF NOT EXISTS calling_sessions(batch_id TEXT NOT NULL,member_id TEXT NOT NULL,session_json TEXT,PRIMARY KEY(batch_id,member_id));
CREATE TABLE IF NOT EXISTS calling_activity(seq INTEGER PRIMARY KEY,batch_id TEXT NOT NULL,contact_id TEXT NOT NULL,history_json TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS calling_activity_batch_seq ON calling_activity(batch_id,seq DESC);
CREATE TABLE IF NOT EXISTS calling_commits(token TEXT PRIMARY KEY);
-- Legacy sessions are retained. A NULL session is a completion tombstone and
-- prevents an old root document from resurrecting a finished call.
INSERT OR IGNORE INTO calling_sessions(batch_id,member_id,session_json)
 SELECT 'main',a.key,a.value FROM app_state,json_each(app_state.value,'$.activeCalls') a WHERE app_state.id='main';
INSERT OR IGNORE INTO calling_sessions(batch_id,member_id,session_json)
 SELECT b.key,a.key,a.value FROM app_state,json_each(app_state.value,'$.batches') b,json_each(b.value,'$.activeCalls') a WHERE app_state.id='main';
-- A root edit may remove a batch/import or transfer a participant. Orphaned
-- runtime rows must never remain readable after deletion. Calling updates only
-- change revision, so these scans do not run on the hot write path.
CREATE TRIGGER IF NOT EXISTS calling_records_root_cleanup AFTER UPDATE OF value ON app_state WHEN NEW.id='main' AND (json_extract(NEW.value,'$.contacts') IS NOT json_extract(OLD.value,'$.contacts') OR json_extract(NEW.value,'$.users') IS NOT json_extract(OLD.value,'$.users') OR json_extract(NEW.value,'$.batches') IS NOT json_extract(OLD.value,'$.batches')) BEGIN
 DELETE FROM calling_records WHERE (batch_id,contact_id) IN (
  WITH root AS MATERIALIZED (SELECT jsonb(NEW.value) AS doc)
  SELECT r.batch_id,r.contact_id FROM calling_records r,root WHERE NOT EXISTS(SELECT 1 FROM json_each(root.doc,CASE WHEN r.batch_id='main' THEN '$.contacts' ELSE '$.batches.'||json_quote(r.batch_id)||'.contacts' END) c WHERE json_extract(c.value,'$.id')=r.contact_id));
 UPDATE calling_sessions SET session_json=NULL WHERE (batch_id,member_id) IN (
  WITH root AS MATERIALIZED (SELECT jsonb(NEW.value) AS doc)
  SELECT s.batch_id,s.member_id FROM calling_sessions s,root WHERE s.session_json IS NOT NULL AND
  (NOT EXISTS(SELECT 1 FROM json_each(root.doc,CASE WHEN s.batch_id='main' THEN '$.users' ELSE '$.batches.'||json_quote(s.batch_id)||'.users' END) u WHERE json_extract(u.value,'$.id')=s.member_id AND json_extract(u.value,'$.active')=1)
  OR (NOT EXISTS(SELECT 1 FROM json_each(root.doc,CASE WHEN s.batch_id='main' THEN '$.contacts' ELSE '$.batches.'||json_quote(s.batch_id)||'.contacts' END) c WHERE json_extract(c.value,'$.id')=json_extract(s.session_json,'$.contactId') AND json_extract(c.value,'$.member')=s.member_id)
  AND NOT EXISTS(SELECT 1 FROM master_assignments WHERE batch_id=s.batch_id AND member_id=s.member_id AND json_extract(record_json,'$.id')=json_extract(s.session_json,'$.contactId')))));
 DELETE FROM calling_activity WHERE batch_id<>'main' AND batch_id NOT IN(SELECT key FROM json_each(NEW.value,'$.batches'));
 DELETE FROM calling_sessions WHERE batch_id<>'main' AND batch_id NOT IN(SELECT key FROM json_each(NEW.value,'$.batches'));
END;

-- Materialized authorization/profile guards change only with canonical root
-- metadata. They avoid scanning the full contact document on each call save.
CREATE TABLE IF NOT EXISTS calling_user_guards(batch_id TEXT NOT NULL,member_id TEXT NOT NULL,user_json TEXT NOT NULL,locked INTEGER NOT NULL,archived INTEGER NOT NULL,PRIMARY KEY(batch_id,member_id));
CREATE TABLE IF NOT EXISTS calling_contact_guards(batch_id TEXT NOT NULL,contact_id TEXT NOT NULL,profile_json TEXT NOT NULL,legacy_version INTEGER NOT NULL,PRIMARY KEY(batch_id,contact_id));
CREATE VIEW IF NOT EXISTS calling_guard_batches AS SELECT 'main' AS batch_id,jsonb(value) AS doc FROM app_state WHERE id='main' UNION ALL SELECT b.key,jsonb(b.value) FROM app_state,json_each(app_state.value,'$.batches') b WHERE app_state.id='main';
DELETE FROM calling_user_guards;
INSERT INTO calling_user_guards SELECT b.batch_id,json_extract(u.value,'$.id'),json(u.value),CASE WHEN json_extract(b.doc,'$.teamLocks.'||json_extract(u.value,'$.team'))=0 THEN 0 ELSE 1 END,CASE WHEN json_extract(b.doc,'$.archivedAt') IS NULL THEN 0 ELSE 1 END FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.users') u;
DELETE FROM calling_contact_guards;
INSERT INTO calling_contact_guards SELECT b.batch_id,json_extract(c.value,'$.id'),json_remove(c.value,'$.callVersion','$.status','$.notes','$.lastAttemptNote','$.next','$.calls','$.lastCallAt','$.afterCallRemark','$.registrationRemark','$.welcome','$.callLog','$.lastCompletedSessionId','$.lastCompletedMemberId','$._callRuntimeBatch'),COALESCE(json_extract(c.value,'$.callVersion'),0) FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.contacts') c;
INSERT OR IGNORE INTO calling_sessions SELECT b.batch_id,a.key,a.value FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.activeCalls') a;
CREATE TRIGGER IF NOT EXISTS calling_guards_insert AFTER INSERT ON app_state WHEN NEW.id='main' BEGIN
DELETE FROM calling_user_guards;
INSERT INTO calling_user_guards SELECT b.batch_id,json_extract(u.value,'$.id'),json(u.value),CASE WHEN json_extract(b.doc,'$.teamLocks.'||json_extract(u.value,'$.team'))=0 THEN 0 ELSE 1 END,CASE WHEN json_extract(b.doc,'$.archivedAt') IS NULL THEN 0 ELSE 1 END FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.users') u;
DELETE FROM calling_contact_guards;
INSERT INTO calling_contact_guards SELECT b.batch_id,json_extract(c.value,'$.id'),json_remove(c.value,'$.callVersion','$.status','$.notes','$.lastAttemptNote','$.next','$.calls','$.lastCallAt','$.afterCallRemark','$.registrationRemark','$.welcome','$.callLog','$.lastCompletedSessionId','$.lastCompletedMemberId','$._callRuntimeBatch'),COALESCE(json_extract(c.value,'$.callVersion'),0) FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.contacts') c;
INSERT OR IGNORE INTO calling_sessions SELECT b.batch_id,a.key,a.value FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.activeCalls') a;
END;
CREATE TRIGGER IF NOT EXISTS calling_guards_update AFTER UPDATE OF value ON app_state WHEN NEW.id='main' AND ((json_extract(NEW.value,'$.contacts') IS NOT json_extract(OLD.value,'$.contacts') OR json_extract(NEW.value,'$.users') IS NOT json_extract(OLD.value,'$.users') OR json_extract(NEW.value,'$.batches') IS NOT json_extract(OLD.value,'$.batches')) OR json_extract(NEW.value,'$.teamLocks') IS NOT json_extract(OLD.value,'$.teamLocks') OR json_extract(NEW.value,'$.archivedAt') IS NOT json_extract(OLD.value,'$.archivedAt')) BEGIN
DELETE FROM calling_user_guards;
INSERT INTO calling_user_guards SELECT b.batch_id,json_extract(u.value,'$.id'),json(u.value),CASE WHEN json_extract(b.doc,'$.teamLocks.'||json_extract(u.value,'$.team'))=0 THEN 0 ELSE 1 END,CASE WHEN json_extract(b.doc,'$.archivedAt') IS NULL THEN 0 ELSE 1 END FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.users') u;
DELETE FROM calling_contact_guards;
INSERT INTO calling_contact_guards SELECT b.batch_id,json_extract(c.value,'$.id'),json_remove(c.value,'$.callVersion','$.status','$.notes','$.lastAttemptNote','$.next','$.calls','$.lastCallAt','$.afterCallRemark','$.registrationRemark','$.welcome','$.callLog','$.lastCompletedSessionId','$.lastCompletedMemberId','$._callRuntimeBatch'),COALESCE(json_extract(c.value,'$.callVersion'),0) FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.contacts') c;
INSERT OR IGNORE INTO calling_sessions SELECT b.batch_id,a.key,a.value FROM (WITH batches AS MATERIALIZED(SELECT * FROM calling_guard_batches) SELECT * FROM batches) b,json_each(b.doc,'$.activeCalls') a;
END;
CREATE TRIGGER IF NOT EXISTS calling_guards_delete AFTER DELETE ON app_state WHEN OLD.id='main' BEGIN DELETE FROM calling_user_guards;DELETE FROM calling_contact_guards;END;
