import {initializeBatchMemberAccess} from '../worker/member-auth.js';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import worker from '../dist/server/index.js';
import { syncCflRegistrations } from '../worker/cfl-sync.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const [option, backupPath] = process.argv.slice(2);
if (option && (option !== '--restore' || !backupPath)) {
  throw new Error('Usage: npm start [-- --restore /path/to/PAW-Full-Backup]');
}
const directory = join(root, 'local-data');
mkdirSync(directory, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(join(directory, 'paw.sqlite'));
const existing = db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'app_state'").get();
if (option && existing) {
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
const owner = saved ? JSON.parse(saved.value).owner : 'local-owner';

function statement(sql, args = []) {
  const execute = () => {
    const query = db.prepare(sql);
    return query.columns().length
      ? { results: query.all(...args), meta: { changes: 0 } }
      : { meta: { changes: query.run(...args).changes } };
  };
  return {
    bind: (...values) => statement(sql, values),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => execute(),
    run: async () => execute(),
    execute,
  };
}

const env = {
  LOCAL_MODE: true,
  CFL_BASE_URL: process.env.CFL_BASE_URL,
  CFL_PAW_API_KEY: process.env.CFL_PAW_API_KEY,
  DB: {
    prepare: statement,
    async batch(statements) {
      db.exec('BEGIN');
      try {
        const results = statements.map(query => query.execute());
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  },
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

const port = Number(process.env.PAW_LOCAL_PORT ?? 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PAW_LOCAL_PORT must be between 1 and 65535.');
}
const origin = 'http://127.0.0.1:' + port;
const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    const headers = new Headers(incoming.headers);
    const originHeader = headers.get('origin');
    const mutates = !['GET', 'HEAD'].includes(incoming.method);
    if (url.origin !== origin || headers.get('host') !== url.host ||
        (originHeader && originHeader !== origin) ||
        (mutates && originHeader !== origin) ||
        (headers.has('sec-fetch-site') && !['none', 'same-origin'].includes(headers.get('sec-fetch-site')))) {
      outgoing.writeHead(403).end();
      return;
    }
    headers.delete('oai-authenticated-user-id');
    headers.delete('oai-authenticated-user-email');
    headers.set('oai-authenticated-user-id', owner);
    if (url.pathname === '/signin-with-chatgpt') {
      outgoing.writeHead(303, { Location: '/' }).end();
      return;
    }
    const request = new Request(url, {
      method: incoming.method,
      headers,
      ...(mutates && { body: Readable.toWeb(incoming), duplex: 'half' }),
    });
    const response = await worker.fetch(request, env);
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
    if (!outgoing.headersSent) outgoing.writeHead(500);
    outgoing.end();
  }
});
server.listen(port, '127.0.0.1', () => console.log('PAW Team Hub: ' + origin));

if (env.CFL_PAW_API_KEY) {
 const sync = () => syncCflRegistrations(env).then(r => console.log('CFL sync:', JSON.stringify(r.result))).catch(e => console.error('CFL sync:', e.message));
 await worker.fetch(new Request(origin+'/api/state',{headers:{'oai-authenticated-user-id':owner}}),env);
 void sync();setInterval(sync,60000).unref();
}
