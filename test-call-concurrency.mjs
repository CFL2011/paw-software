import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {testD1} from './test-db.mjs';
import worker,{initial,rosterImportKey} from './worker/index.js';
function fixture(count=400){
 const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_state.sql','utf8'));
 const env={DB:testD1(db)},root=initial('owner','owner@example.test');root.rosterImports={[rosterImportKey]:{}};root.teamLocks={mission:false,during:false};root.contacts=[];
 for(let i=0;i<count;i++){root.users.push({id:'u'+i,name:'Synthetic '+i,role:'member',team:'during',active:true});root.contacts.push({id:'c'+i,name:'Fixture '+i,team:'during',member:'u'+i,country:'India',calls:0});}
 db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
 const call=async(i,body)=>{const r=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':'u'+i},body:JSON.stringify({revision:0,...body})}),env);return {status:r.status,...await r.json()}};
 // Independent durable SQL readback; call rows no longer rewrite the root JSON.
 const state=()=>{const s=JSON.parse(db.prepare("SELECT value FROM app_state WHERE id='main'").get().value);for(const r of db.prepare('SELECT * FROM calling_records').all())Object.assign(s.contacts.find(c=>c.id===r.contact_id),JSON.parse(r.record_json));s.activeCalls=Object.fromEntries(db.prepare('SELECT member_id,session_json FROM calling_sessions WHERE session_json IS NOT NULL').all().map(r=>[r.member_id,JSON.parse(r.session_json)]));s.history.push(...db.prepare('SELECT history_json FROM calling_activity ORDER BY seq').all().map(r=>JSON.parse(r.history_json)));return s;};
 return {db,env,root,call,state};
}
test('400 unrelated starts and remarks save on first attempt with a shared stale global revision',async()=>{
 const {db,call,state}=fixture();
 try{
  let results=await Promise.all(Array.from({length:400},(_,i)=>call(i,{action:'callStart',id:'c'+i,callVersion:0})));
  assert.deepEqual([...new Set(results.map(x=>x.status))],[200]);let saved=state();assert.equal(Object.keys(saved.activeCalls).length,400);assert.equal(saved.history.length,400);
  const sessions=Object.fromEntries(Object.entries(saved.activeCalls).map(([id,c])=>[id,c.id]));
  results=await Promise.all(Array.from({length:400},(_,i)=>call(i,{action:'call',id:'c'+i,callVersion:1,callSessionId:sessions['u'+i],status:'વાત થઈ',notes:'Durable fixture '+i})));
  assert.deepEqual([...new Set(results.map(x=>x.status))],[200]);saved=state();assert.equal(Object.keys(saved.activeCalls).length,0);assert.equal(saved.history.length,800);
  for(let i=0;i<400;i++){assert.equal(saved.contacts[i].calls,1);assert.equal(saved.contacts[i].notes,'Durable fixture '+i);assert.equal(saved.contacts[i].callVersion,2);assert.equal(saved.contacts[i].callLog.length,1);}
  assert.equal((await call(0,{action:'call',id:'c0',callVersion:1,callSessionId:sessions.u0,status:'વાત થઈ',notes:'Replay'})).status,200);assert.equal(state().contacts[0].calls,1);
  assert.equal((await call(0,{action:'callStart',id:'c0',callVersion:0})).status,409);
  assert.equal((await call(0,{action:'callStart',id:'c1',callVersion:2})).status,404);
  assert.equal((await call(0,{action:'callStart',id:'c0',callVersion:2})).status,200);
  assert.equal((await call(0,{action:'call',id:'c0',callVersion:3,callSessionId:'wrong-session',status:'વાત થઈ',notes:'Invalid'})).status,409);
  assert.equal((await call(0,{action:'callStart',id:'c2',callVersion:0})).status,404);
 }finally{db.close()}
});
