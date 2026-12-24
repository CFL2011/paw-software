-- Keep cache/auth invalidation correct even for an administrative value-only edit.
-- Normal compare-and-swap writers already advance revision and do not fire this.
DROP TRIGGER IF EXISTS app_state_main_revision_guard;
CREATE TRIGGER app_state_main_revision_guard
AFTER UPDATE OF value ON app_state
WHEN NEW.id='main' AND NEW.revision<=OLD.revision AND NEW.value IS NOT OLD.value
BEGIN
 UPDATE app_state SET revision=OLD.revision+1 WHERE id=NEW.id;
END;
