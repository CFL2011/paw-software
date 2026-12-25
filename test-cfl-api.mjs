import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import worker,{initial} from './worker/index.js';
test('CFL endpoints are owner-only, list metadata without participant data, and connect atomically',async()=>{
 const db=new DatabaseSync(':memory:');for(const file of readdirSync('drizzle').filter(n=>n.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+file,'utf8'));
 const root=initial('owner','owner@example.test');root.contacts=[];root.batches={};db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
 const query=(sql,args=[])=>({bind:(...values)=>query(sql,values),first:async()=>db.prepare(sql).get(...args)||null,all:async()=>({results:db.prepare(sql).all(...args)}),run:async()=>({meta:{changes:db.prepare(sql).run(...args).changes}})});
 const env={CFL_PAW_API_KEY:'x'.repeat(32),DB:{prepare:sql=>query(sql)}};
 const feed={version:1,fullSnapshot:true,workshops:[{id:'w',title:'PAW synthetic',batches:[{id:'b',name:'Morning',status:'open'}]}],registrations:[{id:'r',workshopId:'w',batchId:'b',fullName:'Private fixture participant',mobile:'9999999999'}]};
 const original=globalThis.fetch;globalThis.fetch=async()=>Response.json(feed);
 const call=(path,method='GET',body,owner=true)=>worker.fetch(new Request('https://paw.test'+path,{method,headers:{Origin:'https://paw.test',...(owner?{'oai-authenticated-user-id':'owner'}:{'oai-authenticated-user-id':'not-owner'}),'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),env);
 try{
  for(const [path,method] of [['/api/cfl-sources','GET'],['/api/cfl-connect','POST'],['/api/cfl-sync','GET'],['/api/cfl-remove-data','POST']])assert.equal((await call(path,method,method==='POST'?{}:null,false)).status,403);
  const sources=await call('/api/cfl-sources');assert.equal(sources.status,200);const list=await sources.text();assert.ok(!list.includes('Private fixture participant'));assert.ok(list.includes('Morning'));
  const connected=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'main'});assert.equal(connected.status,200);assert.equal((await connected.json()).result.created,1);
  const repeated=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'main'});assert.equal(repeated.status,200);assert.equal((await repeated.json()).result.created,0);
  const conflict=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'__new'});assert.equal(conflict.status,409);
  const status=await (await call('/api/cfl-sync?batch=main')).json();assert.equal(status.summary.total,1);assert.equal(status.records.length,1);assert.equal(status.summary.sourceBatchId,'b');
  assert.equal((await call('/api/cfl-sync?batch=missing')).status,404);
  const saved=JSON.parse(db.prepare('SELECT value FROM app_state').get().value);assert.equal(saved.contacts.length,1);assert.deepEqual(saved.batches,{});
 }finally{globalThis.fetch=original;db.close()}
});

test('CFL fan-out and confirmed removal keep other destinations and normalized work isolated',async()=>{
 const {createSqliteD1}=await import('./scripts/sqlite-d1.mjs');const db=new DatabaseSync(':memory:');for(const file of readdirSync('drizzle').filter(n=>n.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+file,'utf8'));
 const root=initial('owner','owner@example.test');root.contacts=[];root.batchName='PAW 30';root.batches={check:{...initial('owner','owner@example.test'),batchName:'PAW CHECK',contacts:[]}};db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
 const env={CFL_PAW_API_KEY:'x'.repeat(32),DB:createSqliteD1(db)},f={version:1,fullSnapshot:true,workshops:[{id:'w',title:'Source',batches:[{id:'b',name:'Batch'}]}],registrations:[{id:'r',workshopId:'w',batchId:'b',fullName:'Synthetic',mobile:'9999999999'}]},original=globalThis.fetch;globalThis.fetch=async()=>Response.json(f);
 const call=(path,body,uid='owner')=>worker.fetch(new Request('https://paw.test'+path,{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':uid},body:JSON.stringify(body)}),env);
 const read=()=>JSON.parse(db.prepare('SELECT value FROM app_state').get().value);
 try{
  for(const targetBatchId of ['main','check'])assert.equal((await call('/api/cfl-connect',{workshopId:'w',sourceBatchId:'b',targetBatchId})).status,200);
  let r=read();const mainId=r.contacts[0].id,checkId=r.batches.check.contacts[0].id;assert.notEqual(mainId,checkId);
  db.prepare('INSERT INTO calling_records VALUES(?,?,?,?)').run('check',checkId,2,JSON.stringify({notes:'Selected copy note',calls:1,callVersion:2}));db.prepare('INSERT INTO calling_records VALUES(?,?,?,?)').run('main',mainId,2,JSON.stringify({notes:'Keep other batch note',calls:1,callVersion:2}));
  for(const [b,id]of [['main',mainId],['check',checkId]])db.prepare('INSERT INTO calling_activity(batch_id,contact_id,history_json) VALUES(?,?,?)').run(b,id,JSON.stringify({at:'2026-12-25T00:00:00Z',contactId:id,_callActivity:b}));
  const input={targetBatchId:'check',team:'during',workshopId:'w',sourceBatchId:'b',expectedCount:1,confirmBatchName:'PAW CHECK'};
  const before=db.prepare('SELECT * FROM app_state').get();assert.equal((await call('/api/cfl-remove-data',input,'stranger')).status,403);assert.equal((await call('/api/cfl-remove-data',{...input,team:'mission'})).status,409);assert.equal((await call('/api/cfl-remove-data',{...input,expectedCount:2})).status,409);assert.deepEqual(db.prepare('SELECT * FROM app_state').get(),before);
  const base=env.DB;env.DB={...base,batch:statements=>{db.prepare("UPDATE app_state SET revision=revision+1 WHERE id='main'").run();return base.batch(statements)}};
  assert.equal((await call('/api/cfl-remove-data',input)).status,409);assert.equal(read().batches.check.contacts.length,1);assert.equal(db.prepare('SELECT COUNT(*) n FROM calling_records WHERE batch_id=?').get('check').n,1);env.DB=base;
  const removed=await call('/api/cfl-remove-data',input);assert.equal(removed.status,200);assert.equal((await removed.json()).result.removed,1);
  r=read();assert.equal(r.contacts.length,1);assert.equal(r.batches.check.contacts.length,0);assert.equal(r.batches.check.cflWorkshopId,undefined);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM calling_records WHERE batch_id=?').get('check').n,0);assert.equal(db.prepare('SELECT COUNT(*) n FROM calling_activity WHERE batch_id=?').get('check').n,0);assert.equal(JSON.parse(db.prepare('SELECT record_json FROM calling_records WHERE batch_id=?').get('main').record_json).notes,'Keep other batch note');
  assert.equal((await call('/api/cfl-sync',{})).status,200);r=read();assert.equal(r.contacts.length,1);assert.equal(r.batches.check.contacts.length,0);
 }finally{globalThis.fetch=original;db.close()}
});
