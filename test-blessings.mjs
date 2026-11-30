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
for (const role of ['head', 'leader', 'member']) {
  state.batches.paw30.users.push({ id: role, role, name: role, active: true, team: 'mission' });
}
state.memberLiveBatch = 'paw30';
db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main', JSON.stringify(state));
const env = { DB: testD1(db) };

function ownerRequest(path, action, fields = {}, batch = 'paw30', user = 'owner') {
  const revision = db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;
  return worker.fetch(new Request('https://paw.test' + path, {
    method: action ? 'POST' : 'GET',
    headers: {
      Origin: 'https://paw.test', 'Content-Type': 'application/json',
      'oai-authenticated-user-id': user, 'oai-authenticated-user-email': user + '@test.in',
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

response = await ownerRequest('/api/action', 'blessingsSetup', { url, activate: true });
assert.equal(response.status, 200, await response.text());
for (const role of ['head', 'leader', 'member']) {
  const result = await (await ownerRequest('/api/blessings', null, {}, 'paw30', role)).json();
  assert.equal(result.current.url, url);
  assert.equal(result.profiles, undefined);
  const fields = { batchId: 'paw30', name: 'Test ' + role, phone: '9000000001' };
  response = await ownerRequest('/api/blessings', 'create', fields, 'paw30', role);
  assert.equal(response.status, 200);
  const first = await response.json();
  assert.match(first.personal.link, new RegExp('/test-' + role + '/'));
  assert.match(first.personal.message, /PAW 30/);
  assert.match(first.personal.message, /रजिस्ट्रेशन/);
  assert.ok(first.personal.message.includes(first.personal.link));
  assert.ok(!first.personal.message.includes(url));
  const redirect = await worker.fetch(new Request(first.personal.link), env);
  assert.equal(redirect.status, 302);
  assert.equal(new URL(redirect.headers.get('Location')).pathname, '/register/paw30');
  response = await ownerRequest('/api/blessings', 'create', fields, 'paw30', role);
  assert.equal((await response.json()).personal.link, first.personal.link);
  assert.equal((await ownerRequest('/api/blessings', 'create', { ...fields, batchId: 'main' }, 'paw30', role)).status, 409);
}

const withPhone = (await (await ownerRequest('/api/blessings')).json()).profiles.find(person=>person.name==='Test leader');
response = await ownerRequest('/api/action', 'blessingsCredit', {ref:withPhone.id,registrationId:'registration-2',registrant:'Sample Participant'});
assert.equal(response.status,200);
const notification=(await response.json()).blessingNotification;
assert.equal(notification.name,'Test leader');
const whatsapp=new URL(notification.whatsapp);
assert.equal(whatsapp.pathname,'/919000000001');
assert.match(whatsapp.searchParams.get('text'), /Sample Participant/);
assert.match(notification.message,/Total Blessings: 10/);
assert.match(notification.message,/\/test-leader\//);
