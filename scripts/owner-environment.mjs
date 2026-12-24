import { pbkdf2Sync, timingSafeEqual, createHash } from 'node:crypto';
import { createBatchPassword } from '../worker/member-auth.js';

// The hosting secret is never passed to the worker or browser.
export async function applyOwnerEnvironment(db, email, password) {
  if (!password) return false;
  if (password.length < 16 || password.length > 128) throw Error('PAW_OWNER_PASSWORD must contain 16–128 characters.');
  email = String(email).trim().toLowerCase();
  const current = db.prepare('SELECT password_hash,salt FROM owner_credentials WHERE email=?').get(email);
  if (!current) throw Error('PAW_OWNER_PASSWORD requires an existing owner account matching PAW_OWNER_EMAIL.');
  const calculated = pbkdf2Sync(password, current.salt, 100000, 32, 'sha256');
  const stored = Buffer.from(current.password_hash, 'hex');
  const matches = stored.length === calculated.length && timingSafeEqual(stored, calculated);
  const next = matches ? null : await createBatchPassword(password);
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('DELETE FROM owner_reset_grants WHERE email=?').run(email);
    if (next) {
      db.prepare('UPDATE owner_credentials SET password_hash=?,salt=? WHERE email=?').run(next.hash,next.salt,email);
      db.prepare('DELETE FROM owner_sessions WHERE email=?').run(email);
      db.prepare('DELETE FROM member_auth_limits WHERE key=?').run('user:owner:'+createHash('sha256').update(email).digest('hex')); 
    }
    db.exec('COMMIT');
  } catch (error) { db.exec('ROLLBACK'); throw error; }
  return !matches;
}
