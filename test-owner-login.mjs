import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker,{initial,rosterImportKey} from './worker/index.js';
import {testD1} from './test-db.mjs';

const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_state.sql','utf8'));
const env={DB:testD1(db),PAW_OWNER_EMAILS:'first@example.test,second@example.test',SHARED_LOGIN_PUBLIC:'true'};
const root=initial('primary','primary@example.test');
root.rosterImports={[rosterImportKey]:{at:'test'}};
db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main',JSON.stringify(root));
const origin='https://paw.test';
const first='first@example.test',second='second@example.test';
const password='Owner-fixture-password-71',newPassword='Replacement-fixture-password-42';
const identity={'oai-authenticated-user-id':'primary','oai-authenticated-user-email':'primary@example.test'};
async function request(path,body,{headers={},cookie}={}){
 const response=await worker.fetch(new Request(origin+path,{method:body===undefined?'GET':'POST',
  headers:{...(body===undefined?{}:{Origin:origin,'Content-Type':'application/json'}),...headers,...(cookie?{Cookie:cookie}:{})},
  ...(body===undefined?{}:{body:JSON.stringify(body)})}),env);
 return {status:response.status,body:await response.json(),cookie:response.headers.get('Set-Cookie')?.split(';')[0]};
}
const setup='/api/owner-auth/setup',login='/api/owner-auth/login',logout='/api/owner-auth/logout';
assert.equal((await request(setup,{email:first,password})).status,401);
assert.equal((await request(setup,{email:'other@example.test',password},{headers:identity})).status,403);
assert.equal((await request(setup,{email:first,password},{headers:{...identity,Origin:'https://other.test'}})).status,403);
for(const email of [first,second,'primary@example.test']){
 assert.equal((await request(setup,{email,password},{headers:identity})).status,200);
 const signedIn=await request(login,{email,password});
 assert.equal(signedIn.status,200);
 assert.match(signedIn.cookie,/^__Host-paw_owner=/);
 const state=await request('/api/state',undefined,{cookie:signedIn.cookie});
 assert.equal(state.body.me.role,'owner');
 assert.equal(state.body.auth.kind,'owner-password');
 assert.equal(state.body.canManageOwners,email==='primary@example.test');
}
assert.equal((await request(login,{email:'other@example.test',password})).status,401);
assert.equal((await request('/api/member-auth/login',{username:first,password})).status,401);
const firstSession=await request(login,{email:first,password});
assert.equal((await request(setup,{email:second,password:newPassword},{cookie:firstSession.cookie})).status,403);
assert.equal((await request(setup,{email:first,password:newPassword},{cookie:firstSession.cookie})).status,200);
assert.equal((await request('/api/state',undefined,{cookie:firstSession.cookie})).status,401);
assert.equal((await request(login,{email:first,password})).status,401);
const replacement=await request(login,{email:first,password:newPassword});
assert.equal(replacement.status,200);
assert.equal((await request(logout,{}, {cookie:replacement.cookie})).status,200);
assert.equal((await request('/api/state',undefined,{cookie:replacement.cookie})).status,401);
const secondSession=await request(login,{email:second,password});
assert.equal(secondSession.status,200);
env.PAW_OWNER_EMAILS=first;
assert.equal((await request('/api/state',undefined,{cookie:secondSession.cookie})).status,403);
assert.equal((await request(login,{email:second,password})).status,401);
assert(!JSON.stringify(db.prepare('SELECT * FROM owner_credentials').all()).includes(password));
