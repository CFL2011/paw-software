import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import {testD1} from './test-db.mjs';import worker,{initial,rosterImportKey} from './worker/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_state.sql','utf8'));const env={DB:testD1(db)},s=initial('owner','owner@test.in');s.rosterImports={[rosterImportKey]:{}};db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(s));
async function call(path,body,cookie='',origin='https://paw.test'){const r=await worker.fetch(new Request('https://paw.test'+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json',Cookie:cookie},...(body?{body:JSON.stringify(body)}:{})}),env);return {status:r.status,body:await r.json(),cookie:r.headers.get('Set-Cookie')?.split(';')[0]}}
assert.equal((await call('/api/member-auth/join-entry',{email:'new@test.in',password:'wrong'})).status,401);
assert.equal((await call('/api/member-auth/join-entry',{email:'bad',password:'PAW 30'})).status,401);
let r=await call('/api/member-auth/join-entry',{email:'new@test.in',password:'PAW 30'});assert.equal(r.status,200);const cookie=r.cookie;assert(cookie.startsWith('__Host-paw_join='));
assert.equal((await call('/api/state',null,cookie)).status,401);
assert.equal((await call('/api/member-auth/join-profile',{name:'New Person',phone:'7000000000',role:'owner'},cookie)).status,400);
assert.equal((await call('/api/member-auth/join-profile',{name:'New Person',phone:'7000000000',role:'leader'},cookie,'https://evil.test')).status,403);
assert.equal((await call('/api/member-auth/join-profile',{name:'New Person',phone:'7000000000',role:'leader'},cookie)).status,200);
assert.equal(db.prepare('SELECT requested_role FROM team_join_requests').get().requested_role,'leader');
assert.equal(db.prepare('SELECT COUNT(*) n FROM member_accounts').get().n,0);
assert.equal(JSON.parse(db.prepare('SELECT value FROM app_state').get().value).users.length,s.users.length);
assert.equal((await call('/api/member-auth/join-profile',{name:'Changed',phone:'7999999999',role:'member'},cookie)).status,200);
assert.equal(db.prepare('SELECT name FROM team_join_requests').get().name,'New Person');
const resumed=await call('/api/member-auth/join-status',null,cookie);assert.equal(resumed.status,200);assert.equal(resumed.body.pending,true);const repeatLogin=await call('/api/member-auth/login',{username:'new@test.in',password:'PAW 30'});assert.equal(repeatLogin.body.pending,true);
console.log('Passed: any-email entry with team password, durable pending profile, role validation, CSRF, no data access, no self-promotion or profile overwrite.');

// An old failed-login lock cannot block a new email from reaching onboarding.
const h=async x=>Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x))).toString('hex');for(const key of ['ip:'+await h('unknown'),'user:'+await h('locked@test.in')])db.prepare('INSERT INTO member_auth_limits(key,attempts,window_start) VALUES(?,?,?)').run(key,30,Date.now());
let lockedEntry=await call('/api/member-auth/login',{username:'locked@test.in',password:'PAW 30'});assert.equal(lockedEntry.status,200);assert.equal(lockedEntry.body.onboarding,true);assert(lockedEntry.cookie.startsWith('__Host-paw_join='));
assert.equal((await call('/api/state',null,lockedEntry.cookie)).status,401);
console.log('Passed: new-email onboarding uses separate rate limits and does not inherit failed member-login locks.');

// A newly created batch supplies the password for the next onboarding flow.
db.prepare('DELETE FROM member_auth_limits').run();
const revision=db.prepare('SELECT revision FROM app_state').get().revision;
const schedule={workshop:{start:'2027-02-13',end:'2027-02-19'},mission:{start:'2027-01-09',end:'2027-01-26'},during:{start:'2027-02-06',end:'2027-02-22'}};
const make=async password=>{const r=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':'owner'},body:JSON.stringify({action:'batchCreate',revision,name:'New Batch',schedule,teamPassword:password})}),env);return{status:r.status,...await r.json()}};
assert.equal((await make('')).status,400);const made=await make('New Batch Secret');assert.equal(made.status,200);
const savedPassword=db.prepare('SELECT * FROM batch_team_passwords WHERE batch_id=?').get(made.createdBatchId);assert(savedPassword);assert.notEqual(savedPassword.password_hash,'New Batch Secret');assert(!db.prepare('SELECT value FROM app_state').get().value.includes('New Batch Secret'));
const activate=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':'owner'},body:JSON.stringify({action:'setBatchMemberAccess',id:made.createdBatchId,active:true})}),env);assert.equal(activate.status,200);
const closeMain=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':'owner'},body:JSON.stringify({action:'setBatchMemberAccess',id:'main',active:false})}),env);assert.equal(closeMain.status,200);
assert.equal((await call('/api/member-auth/login',{username:'newbatch@test.in',password:'PAW 30'})).status,401);
const joined=await call('/api/member-auth/login',{username:'newbatch@test.in',password:'New Batch Secret'});assert.equal(joined.status,200);assert.equal(joined.body.onboarding,true);
assert.equal((await call('/api/member-auth/join-profile',{name:'New Batch Member',phone:'7000000000',role:'member'},joined.cookie)).status,200);
assert.equal(db.prepare('SELECT batch_id FROM batch_join_requests').get().batch_id,made.createdBatchId);
console.log('Passed: required batch password, salted storage, latest-batch entry and batch-scoped requests.');
