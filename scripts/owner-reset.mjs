import { createHash, randomBytes } from 'node:crypto';
import { createBatchPassword } from '../worker/member-auth.js';

const digest = value => createHash('sha256').update(value).digest('hex');
const normalizeEmail = value => String(value || '').trim().toLowerCase();
const invalid = () => Object.assign(new Error('The reset code is invalid, expired, or already used.'), {status: 400});

export function installOwnerReset(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS owner_reset_grants (
    token_hash TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    used_at INTEGER
  )`);
}

// Admin-only: call through the hosting shell, never through a public endpoint.
export function issueOwnerReset(db, email, now = Date.now()) {
  installOwnerReset(db);
  email = normalizeEmail(email);
  if (!email || !db.prepare('SELECT email FROM owner_credentials WHERE email=?').get(email)) {
    throw Error('No existing owner credential matches the configured owner email.');
  }
  const token = randomBytes(32).toString('base64url');
  const expiresAt = now + 15 * 60 * 1000;
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('DELETE FROM owner_reset_grants WHERE email=? OR expires_at<=?').run(email, now);
    db.prepare('INSERT INTO owner_reset_grants(token_hash,email,expires_at) VALUES(?,?,?)').run(digest(token), email, expiresAt);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return {email, token, expiresAt};
}

export async function resetOwnerPassword(db, request, now = Date.now(), environmentOwner = null) {
  if (request.method !== 'POST') return Response.json({error:'Method not allowed'}, {status:405});
  if (request.headers.get('origin') !== new URL(request.url).origin) return Response.json({error:'Invalid origin'}, {status:403});
  let size = 0;
  const chunks = [];
  if (request.body) for await (const chunk of request.body) {
    size += chunk.length;
    if (size > 4096) return Response.json({error:'Request too large'}, {status:413});
    chunks.push(chunk);
  }
  let input;
  try {input = JSON.parse(Buffer.concat(chunks).toString());} catch {return Response.json({error:'Invalid request'}, {status:400});}
  const email = normalizeEmail(input?.email);
  if (environmentOwner && email === normalizeEmail(environmentOwner)) return Response.json({error:'Update PAW_OWNER_PASSWORD in Hostinger environment and redeploy.'}, {status:409});
  const token = typeof input?.token === 'string' ? input.token.trim() : '';
  const password = typeof input?.password === 'string' ? input.password : '';
  if (password.length < 16 || password.length > 128) return Response.json({error:'Use a password of 16–128 characters.'}, {status:400});
  if (password !== input.confirmPassword) return Response.json({error:'The passwords do not match.'}, {status:400});
  try {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token) || email.length > 254) throw invalid();
    const tokenHash = digest(token);
    const grant = db.prepare('SELECT email FROM owner_reset_grants WHERE token_hash=? AND email=? AND expires_at>? AND used_at IS NULL').get(tokenHash,email,now);
    if (!grant) throw invalid();
    const credential = await createBatchPassword(password);
    // Recheck and consume the grant with the password/session changes in one transaction.
    db.exec('BEGIN IMMEDIATE');
    try {
      const consumed = db.prepare('UPDATE owner_reset_grants SET used_at=? WHERE token_hash=? AND email=? AND expires_at>? AND used_at IS NULL').run(now,tokenHash,email,now);
      if (consumed.changes !== 1) throw invalid();
      const updated = db.prepare('UPDATE owner_credentials SET password_hash=?,salt=? WHERE email=?').run(credential.hash,credential.salt,email);
      if (updated.changes !== 1) throw invalid();
      db.prepare('DELETE FROM owner_sessions WHERE email=?').run(email);
      db.prepare('DELETE FROM member_auth_limits WHERE key=?').run('user:owner:'+digest(email));
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return Response.json({ok:true});
  } catch (error) {
    return Response.json({error:error.status ? error.message : 'The password could not be reset. Ask the hosting administrator for a new code.'}, {status:error.status || 500});
  }
}
