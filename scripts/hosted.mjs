import {initializeBatchMemberAccess} from '../worker/member-auth.js';
import {createSqliteD1} from './sqlite-d1.mjs';
import {createRequestGate,configureCallingHttp} from './request-gate.mjs';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { timingSafeEqual, createHash } from 'node:crypto';
import { initial } from '../worker/index.js';
import { ownerPasswordAuth } from '../worker/member-auth.js';
import worker from '../dist/server/index.js';
import { syncCflRegistrations } from '../worker/cfl-sync.js';
import { installOwnerReset, resetOwnerPassword } from './owner-reset.mjs';
import { applyOwnerEnvironment } from './owner-environment.mjs';
import { ownerResetPage } from './owner-reset-page.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const [option, backupPath] = process.argv.slice(2);
if (option && option!=='--sync-once' && (option !== '--restore' || !backupPath)) {
  throw new Error('Usage: npm start [-- --restore /path/to/PAW-Full-Backup]');
}
const directory = process.env.PAW_DATA_DIR;
if (!directory || !directory.startsWith('/') || directory.startsWith(root)) throw Error('PAW_DATA_DIR must be an absolute persistent directory outside the deployment folder.');
const ownerEmail=String(process.env.PAW_OWNER_EMAIL || '').trim().toLowerCase();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ownerEmail)) throw Error('Configure PAW_OWNER_EMAIL.');
mkdirSync(directory, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(join(directory, 'paw.sqlite'));
const existing = db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'app_state'").get();
if (option==='--restore' && existing) {
  throw new Error('This copy already has data. Restore into a newly extracted copy.');
}

if (!existing) {
  if (backupPath) db.exec('PRAGMA foreign_keys=OFF');
  db.exec('BEGIN');
  try {
    if (backupPath) {
      const backup = resolve(backupPath);
      const files = JSON.parse(readFileSync(join(backup, 'files', 'manifest.json'), 'utf8'));
      if (!Array.isArray(files) || files.length) {
        throw new Error('This launcher supports the supplied PAW backup with zero stored files.');
      }
      const dump = readFileSync(join(backup, 'database', 'restore.sql'), 'utf8');
      const transaction = /^PRAGMA foreign_keys=OFF;\r?\nBEGIN TRANSACTION;\s*([\s\S]*?)\s*COMMIT;\s*$/i.exec(dump);
      if (!transaction) throw new Error('Unexpected PAW backup SQL format.');
      db.exec(transaction[1]);
      for (const table of ['member_sessions', 'team_join_sessions', 'participant_links']) {
        db.exec('DELETE FROM ' + table);
      }
    } else {
      const migrations = join(root, 'drizzle');
      for (const file of readdirSync(migrations).filter(name => name.endsWith('.sql')).sort()) {
        db.exec(readFileSync(join(migrations, file), 'utf8'));
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw error;
  }
}
db.exec('BEGIN IMMEDIATE');try{
 for(const migration of ['0012_state_revision_guard.sql','0013_calling_runtime.sql','0014_public_assignments.sql'])db.exec(readFileSync(join(root,'drizzle',migration),'utf8'));
 const accessRow=db.prepare("SELECT value FROM app_state WHERE id='main' AND json_type(value,'$.batchMemberAccess') IS NOT 'object'").get();
 if(accessRow){const accessRoot=JSON.parse(accessRow.value);initializeBatchMemberAccess(accessRoot);db.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main'").run(JSON.stringify(accessRoot));}
 db.exec('COMMIT');
}catch(error){if(db.isTransaction)db.exec('ROLLBACK');throw error;}

db.exec('CREATE TABLE IF NOT EXISTS local_files (key TEXT PRIMARY KEY, body BLOB NOT NULL, uploaded TEXT NOT NULL)');
db.exec('PRAGMA foreign_keys=ON');
const saved = db.prepare("SELECT value FROM app_state WHERE id = 'main'").get();
const owner = saved ? JSON.parse(saved.value).owner : 'hosted-owner';
if(!saved) db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(initial(owner,ownerEmail)));
db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=10000');
installOwnerReset(db);

const env = {
  SHARED_LOGIN_PUBLIC: 'true',
  CFL_BASE_URL: process.env.CFL_BASE_URL,
  CFL_PAW_API_KEY: process.env.CFL_PAW_API_KEY,
  DB: createSqliteD1(db),
  FILES: {
    async put(key, data) {
      db.prepare('INSERT OR REPLACE INTO local_files VALUES (?, ?, ?)').run(
        key, new Uint8Array(data), new Date().toISOString(),
      );
    },
    async get(key) {
      return db.prepare('SELECT body FROM local_files WHERE key = ?').get(key) ?? null;
    },
    async delete(key) {
      db.prepare('DELETE FROM local_files WHERE key = ?').run(key);
    },
    async list({ limit, cursor }) {
      const entries = db.prepare(
        'SELECT key, length(body) AS size, uploaded FROM local_files WHERE key > ? ORDER BY key LIMIT ?',
      ).all(cursor ?? '', limit + 1);
      const objects = entries.slice(0, limit);
      return { objects, truncated: entries.length > limit, cursor: objects.at(-1)?.key };
    },
  },
};

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PAW_LOCAL_PORT must be between 1 and 65535.');
}
const origin = process.env.PAW_PUBLIC_ORIGIN;
if(!origin || new URL(origin).protocol!=='https:' || new URL(origin).origin!==origin) throw Error('PAW_PUBLIC_ORIGIN must be the exact HTTPS origin.');
const configuredSync=()=>syncCflRegistrations(env).then(r=>console.log('CFL sync:',JSON.stringify(r.result)));
if(process.argv.includes('--sync-once')) {await configuredSync();db.close();process.exit(0)}
if (process.env.PAW_OWNER_PASSWORD) await applyOwnerEnvironment(db,ownerEmail,process.env.PAW_OWNER_PASSWORD);
const requestGate=createRequestGate();
const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    const headers = new Headers(incoming.headers);
    const originHeader = headers.get('origin');
    const mutates = !['GET', 'HEAD'].includes(incoming.method);
    if (url.origin !== origin || headers.get('host') !== url.host ||
        (originHeader && originHeader !== origin) ||
        (mutates && originHeader !== origin) ||
        (mutates && headers.has('sec-fetch-site') && headers.get('sec-fetch-site') !== 'same-origin')) {
      outgoing.writeHead(403).end();
      return;
    }
    headers.delete('oai-authenticated-user-id');
    headers.delete('oai-authenticated-user-email');
    headers.delete('cf-connecting-ip');
    headers.delete('x-real-ip');
    headers.delete('x-forwarded-for');
    if (url.pathname === '/signin-with-chatgpt') {
      outgoing.writeHead(303, { Location: '/owner-login' }).end();
      return;
    }
    const request = new Request(url, {
      method: incoming.method,
      headers,
      ...(mutates && { body: Readable.toWeb(incoming), duplex: 'half' }),
    });
    if (url.pathname === '/owner-reset' && incoming.method==='GET') {
      outgoing.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",'Referrer-Policy':'no-referrer'}).end(ownerResetPage);return;
    }
    if (url.pathname === '/api/hosted-owner-reset') {
      const response=await resetOwnerPassword(db,request,Date.now(),process.env.PAW_OWNER_PASSWORD ? ownerEmail : null);
      outgoing.writeHead(response.status,{...Object.fromEntries(response.headers),'Cache-Control':'no-store'}).end(await response.text());return;
    }
    if (url.pathname === '/setup' && incoming.method==='GET') {
      outgoing.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'"}).end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>PAW owner setup</title><style>body{font:18px system-ui;max-width:480px;margin:10vh auto;padding:24px}input,button{display:block;box-sizing:border-box;width:100%;padding:12px;margin:12px 0}</style><h1>Set up PAW Owner</h1><p>One-time setup. Use your configured owner email and setup token.</p><form><input name="email" type="email" placeholder="Owner email" required><input name="token" type="password" placeholder="Setup token" required autocomplete="off"><input name="password" type="password" placeholder="New password (16–128 characters)" minlength="16" maxlength="128" required autocomplete="new-password"><button>Create owner login</button></form><p role="status"></p><script>document.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const r=await fetch('/api/hosted-owner-setup',{method:'POST',headers:{'Content-Type':'application/json','X-PAW-Setup-Token':f.get('token')},body:JSON.stringify({email:f.get('email'),password:f.get('password')})});document.querySelector('[role=status]').textContent=r.ok?'Owner login created. Open /owner-login.':'Setup failed. Check your email and token, or owner setup is already complete.';if(r.ok)e.target.reset()};</script></html>`);return;
    }
    if (url.pathname === '/health') {outgoing.writeHead(200,{'Content-Type':'application/json'}).end('{"ok":true}');return;}
    if (url.pathname === '/api/hosted-owner-setup') {
      const hash=value=>createHash('sha256').update(value).digest();
      const token=process.env.PAW_SETUP_TOKEN||'';
      if(token.length<32 || !timingSafeEqual(hash(token),hash(headers.get('X-PAW-Setup-Token')||'')) || db.prepare('SELECT email FROM owner_credentials LIMIT 1').get()) {outgoing.writeHead(404).end();return;}
      const response=await ownerPasswordAuth(new Request(new URL('/api/owner-auth/setup',origin),request),env,email=>email===ownerEmail);
      outgoing.writeHead(response.status,Object.fromEntries(response.headers)).end(await response.text());return;
    }
    const response = await requestGate.run(()=>worker.fetch(request, env));
    const responseHeaders = Object.fromEntries(response.headers);
    const cookies = response.headers.getSetCookie();
    if (cookies.length) responseHeaders['set-cookie'] = cookies;
    outgoing.writeHead(response.status, responseHeaders);
    if (response.body && incoming.method !== 'HEAD') {
      Readable.fromWeb(response.body).on('error', () => outgoing.destroy()).pipe(outgoing);
    } else {
      outgoing.end();
    }
  } catch (error) {
    console.error(error.message);
    if (!outgoing.headersSent) outgoing.writeHead(error.status===503?503:500,error.status===503?{'Retry-After':'1','Content-Type':'application/json'}:{});
    outgoing.end(error.status===503?JSON.stringify({error:'PAW is busy. Please try again shortly.'}):undefined);
  }
});
configureCallingHttp(server);
server.listen({port,host:'0.0.0.0',backlog:2048}, () => console.log('PAW Team Hub: ' + origin));

