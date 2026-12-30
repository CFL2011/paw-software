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
  state.batches.paw30.users.push({ id: role, role, name: role, active: true, team: 'mission', ...(role==='member'&&{phone:'9000000002'}) });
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
  if(role==='member'){
    assert.equal(result.current.url,undefined);
    assert.equal(result.personal,null);
    assert.deepEqual(result.leaderboard,[{name:'—',count:1,points:10,rank:1}]);
    assert.equal((await ownerRequest('/api/action','blessingsSetup',{url},'paw30','member')).status,403);
  }else assert.equal(result.current.url,url);
  assert.equal(result.profiles, undefined);
  const fields = { batchId: 'paw30', name: 'Test ' + role, phone: '9000000001' };
  response = await ownerRequest('/api/blessings', 'create', fields, 'paw30', role);
  assert.equal(response.status, 200);
  const first = await response.json();
  assert.match(first.personal.link, new RegExp('/test-' + role + '/'));
  assert.match(first.personal.message, /PAW 30/);
  assert.match(first.personal.message, /अभी रजिस्टर करें/);
  assert.ok(first.personal.message.includes(first.personal.link));
  assert.ok(!first.personal.message.includes(url));
  const redirect = await worker.fetch(new Request(first.personal.link), env);
  assert.equal(redirect.status, 302);
  assert.equal(new URL(redirect.headers.get('Location')).pathname, '/register/paw30');
  response = await ownerRequest('/api/blessings', 'create', fields, 'paw30', role);
  assert.equal((await response.json()).personal.link, first.personal.link);
  assert.equal((await ownerRequest('/api/blessings', 'create', { ...fields, batchId: 'main' }, 'paw30', role)).status, 409);
}

const memberProfile=(await (await ownerRequest('/api/blessings')).json()).profiles.find(person=>person.name==='Test member');
assert(memberProfile);
const memberCredit={ref:memberProfile.id,registrationId:'registration-member',registrant:'Member referral'};
assert.equal((await ownerRequest('/api/action','blessingsCredit',memberCredit,'paw30','member')).status,403);
assert.equal((await ownerRequest('/api/action','blessingsCredit',memberCredit)).status,200);
assert.equal((await ownerRequest('/api/action','blessingsCredit',memberCredit)).status,409);
const memberView=await (await ownerRequest('/api/blessings',null,{},'paw30','member')).json();
assert.equal(memberView.personal.count,1);
assert.equal(memberView.leaderboard.length,2);
assert.ok(memberView.leaderboard.every(row=>row.rank===1 && !row.phone && !row.account));
assert.equal(memberView.leaderboard.filter(row=>row.name!=='—').length,1);
assert.equal(memberView.personal.points,10);
assert.doesNotMatch(JSON.stringify(memberView),/https:\/\/example\.com\/register/);
assert.equal(memberView.invitePreview,undefined);
assert.equal(memberView.profiles,undefined);

const withPhone = (await (await ownerRequest('/api/blessings')).json()).profiles.find(person=>person.name==='Test leader');
response = await ownerRequest('/api/action', 'blessingsCredit', {ref:withPhone.id,registrationId:'registration-2',registrant:'Sample Participant'});
assert.equal(response.status,200);
const notification=(await response.json()).blessingNotification;
assert.equal(notification.name,'Test leader');
const whatsapp=new URL(notification.whatsapp);
assert.equal(whatsapp.pathname,'/919000000001');
assert.match(whatsapp.searchParams.get('text'), /Sample Participant/);
assert.match(notification.message,/कुल Blessings: 10/);
assert.match(notification.message,/\/test-leader\//);

const inviteBatch = {batchName:'PAW 30',workshop:{
  dates:['2027-02-13','2027-02-15','2027-02-17','2027-02-19'],
  startsAt:'2027-02-13T20:25',sessionEnds:['2027-02-13T22:45']
}};
const {blessingInvite}=await import('./worker/blessings.js');
const invite=blessingInvite(inviteBatch,'https://example.com/my-link');
assert.match(invite,/13 फ़रवरी 2027|13 फरवरी 2027/);
assert.match(invite,/8:25 PM से 10:45 PM/);
assert.match(invite,/एक दिन छोड़कर/);
assert.match(invite,/अभी रजिस्टर करें: https:\/\/example.com\/my-link/);
assert.doesNotMatch(blessingInvite({batchName:'PAW 31'},'https://example.com/next'),/स्टार्ट डेट|Alternate Days|टाइम:/);

const inEnglish=blessingInvite(inviteBatch,'https://example.com/my-link','en');
assert.match(inEnglish,/February 2027/);
assert.match(inEnglish,/8:25 PM to 10:45 PM/);
assert.doesNotMatch(inEnglish,/\p{Script=Devanagari}/u);
const previewEnglish=await (await ownerRequest('/api/blessings?lang=en')).json();
const previewHindi=await (await ownerRequest('/api/blessings?lang=hi')).json();
assert.match(previewEnglish.invitePreview,/Personal referral link/);
assert.match(previewHindi.invitePreview,/व्यक्तिगत रेफ़रल लिंक/);
assert.doesNotMatch(previewEnglish.invitePreview,/\p{Script=Devanagari}/u);
const beforeSwitch=(await (await ownerRequest('/api/blessings')).json());
assert.equal(beforeSwitch.current.id,'paw30');
assert.equal((await ownerRequest('/api/action','blessingsSetup',{url:'https://example.com/register/paw29'},'main')).status,200);
assert.equal((await ownerRequest('/api/blessings','create',{batchId:'main',name:'Owner',phone:'9000000001'},'main')).status,200);
assert.equal((await ownerRequest('/api/blessings','create',{batchId:'paw30',name:'Owner',phone:'9000000001'})).status,200);
const mainView=await (await ownerRequest('/api/blessings',null,{},'main')).json();
const nextView=await (await ownerRequest('/api/blessings')).json();
assert.equal(mainView.active,false);
assert.equal(nextView.active,true);
assert.match(mainView.personal.link,/join\/main\//);
assert.match(nextView.personal.link,/join\/paw30\//);
assert.match(mainView.personal.message,/PAW 29/);
assert.match(nextView.personal.message,/PAW 30/);
assert.equal((await (await ownerRequest('/api/blessings',null,{},'paw30','head')).json()).current.id,'paw30');
