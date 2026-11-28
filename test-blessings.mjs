import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { testD1 } from './test-db.mjs';
import worker, { initial, rosterImportKey } from './worker/index.js';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync('./drizzle/0000_state.sql', 'utf8'));
const state = initial('owner', 'owner@test.in');
state.rosterImports = { [rosterImportKey]: { at: 'test' } };
state.batches = { paw30: { ...initial('owner', 'owner@test.in'), batchName: 'PAW 30' } };
db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main', JSON.stringify(state));
const env = { DB: testD1(db) };

function ownerRequest(path, action, fields = {}, batch = 'paw30') {
  const revision = db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;
  return worker.fetch(new Request('https://paw.test' + path, {
    method: action ? 'POST' : 'GET',
    headers: {
      Origin: 'https://paw.test', 'Content-Type': 'application/json',
      'oai-authenticated-user-id': 'owner', 'oai-authenticated-user-email': 'owner@test.in',
      'X-Paw-Batch': batch,
    },
    body: action ? JSON.stringify({ action, revision, ...fields }) : undefined,
  }), env);
}

const url = 'https://example.com/register/paw30';
let response = await ownerRequest('/api/action', 'blessingsSetup', { url });
assert.equal(response.status, 200, await response.text());
response = await ownerRequest('/api/action', 'blessingsProfile', { name: 'Test Participant' });
assert.equal(response.status, 200, await response.text());
const saved = await (await ownerRequest('/api/blessings')).json();
assert.equal(saved.url, url);
const [profile] = saved.profiles;
assert.equal(profile.points, 0);

const credit = { ref: profile.id, registrationId: 'registration-1' };
response = await ownerRequest('/api/action', 'blessingsCredit', credit);
assert.equal(response.status, 200, await response.text());
assert.equal((await ownerRequest('/api/action', 'blessingsCredit', credit)).status, 409);
assert.equal((await (await ownerRequest('/api/blessings')).json()).profiles[0].points, 10);
assert.equal((await (await ownerRequest('/api/blessings', null, {}, 'main')).json()).url, '');
