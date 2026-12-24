import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {issueOwnerReset,installOwnerReset,resetOwnerPassword} from './scripts/owner-reset.mjs';
const email='owner@example.test',password='Synthetic new owner password 123';
function fixture(){const db=new DatabaseSync(':memory:');db.exec(`CREATE TABLE owner_credentials(email TEXT PRIMARY KEY,password_hash TEXT,salt TEXT);CREATE TABLE owner_sessions(token_hash TEXT,email TEXT,credential_salt TEXT,expires_at INTEGER);CREATE TABLE member_auth_limits(key TEXT PRIMARY KEY,attempts INTEGER,window_start INTEGER);CREATE TABLE participants(id TEXT PRIMARY KEY);INSERT INTO participants VALUES('keep');`);db.prepare('INSERT INTO owner_credentials VALUES(?,?,?)').run(email,'original-hash','original-salt');db.prepare('INSERT INTO owner_sessions VALUES(?,?,?,?)').run('old-session',email,'original-salt',9999999999);installOwnerReset(db);return db}
const req=(token,overrides={},origin='https://paw.example.test')=>new Request('https://paw.example.test/api/hosted-owner-reset',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({email,token,password,confirmPassword:password,...overrides})});
test('admin grant expires, is hashed at rest, and does not alter the current password',async()=>{
 const db=fixture();const grant=issueOwnerReset(db,email,1000);assert.equal(grant.token.length,43);assert.equal(grant.expiresAt,901000);assert.equal(db.prepare('SELECT password_hash FROM owner_credentials').get().password_hash,'original-hash');assert.ok(!JSON.stringify(db.prepare('SELECT * FROM owner_reset_grants').all()).includes(grant.token));assert.equal((await resetOwnerPassword(db,req(grant.token),901001)).status,400);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM owner_sessions').get().n,1);assert.throws(()=>issueOwnerReset(db,'unknown@example.test'),/No existing/);db.close();
});
test('bad origin, wrong owner, weak password and mismatch cannot consume the code',async()=>{
 const db=fixture(),g=issueOwnerReset(db,email);
 assert.equal((await resetOwnerPassword(db,req(g.token,{},'https://outside.example'))).status,403);
 assert.equal((await resetOwnerPassword(db,req(g.token,{email:'someone@example.test'}))).status,400);
 assert.equal((await resetOwnerPassword(db,req(g.token,{password:'short',confirmPassword:'short'}))).status,400);
 assert.equal((await resetOwnerPassword(db,req(g.token,{confirmPassword:'different'}))).status,400);
 assert.equal(db.prepare('SELECT used_at FROM owner_reset_grants').get().used_at,null);
 assert.equal((await resetOwnerPassword(db,req(g.token))).status,200);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM participants').get().n,1);db.close();
});
test('one successful reset consumes the grant and revokes owner sessions atomically',async()=>{
 const db=fixture(),g=issueOwnerReset(db,email);const responses=await Promise.all([resetOwnerPassword(db,req(g.token)),resetOwnerPassword(db,req(g.token))]);assert.deepEqual(responses.map(r=>r.status).sort(),[200,400]);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM owner_sessions').get().n,0);const c=db.prepare('SELECT * FROM owner_credentials').get();assert.notEqual(c.password_hash,'original-hash');assert.notEqual(c.salt,'original-salt');assert.equal((await resetOwnerPassword(db,req(g.token))).status,400);db.close();
});
test('reissuing a grant invalidates the previous code; streamed requests are bounded',async()=>{
 const db=fixture(),old=issueOwnerReset(db,email),next=issueOwnerReset(db,email);assert.equal((await resetOwnerPassword(db,req(old.token))).status,400);const huge=new Request('https://paw.example.test/api/hosted-owner-reset',{method:'POST',headers:{Origin:'https://paw.example.test'},body:'x'.repeat(5000)});assert.equal((await resetOwnerPassword(db,huge)).status,413);assert.equal((await resetOwnerPassword(db,req(next.token))).status,200);db.close();
});

test('hosting owner password is scoped, repeatable, revokes sessions and blocks reset override',async()=>{
 const {applyOwnerEnvironment}=await import('./scripts/owner-environment.mjs');
 const db=fixture();db.prepare('INSERT INTO owner_credentials VALUES(?,?,?)').run('other@example.test','other-hash','other-salt');
 const g=issueOwnerReset(db,email);
 await assert.rejects(applyOwnerEnvironment(db,email,'short'),/16–128/);
 await assert.rejects(applyOwnerEnvironment(db,'missing@example.test',password),/existing owner/);
 assert.equal(await applyOwnerEnvironment(db,email,password),true);
 const first=db.prepare('SELECT * FROM owner_credentials WHERE email=?').get(email);
 db.prepare('INSERT INTO owner_sessions VALUES(?,?,?,?)').run('new-session',email,first.salt,9999999999);
 assert.equal(await applyOwnerEnvironment(db,email,password),false);
 assert.deepEqual(db.prepare('SELECT * FROM owner_credentials WHERE email=?').get(email),first);
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM owner_sessions').get().n,1);
 assert.equal((await resetOwnerPassword(db,req(g.token),Date.now(),email)).status,409);
 assert.equal(await applyOwnerEnvironment(db,email,password+'changed'),true);
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM owner_sessions').get().n,0);
 assert.equal(db.prepare('SELECT password_hash FROM owner_credentials WHERE email=?').get('other@example.test').password_hash,'other-hash');db.close();
});
