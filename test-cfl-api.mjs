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
  for(const [path,method] of [['/api/cfl-sources','GET'],['/api/cfl-connect','POST'],['/api/cfl-sync','GET']])assert.equal((await call(path,method,method==='POST'?{}:null,false)).status,403);
  const sources=await call('/api/cfl-sources');assert.equal(sources.status,200);const list=await sources.text();assert.ok(!list.includes('Private fixture participant'));assert.ok(list.includes('Morning'));
  const connected=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'main'});assert.equal(connected.status,200);assert.equal((await connected.json()).result.created,1);
  const repeated=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'main'});assert.equal(repeated.status,200);assert.equal((await repeated.json()).result.created,0);
  const conflict=await call('/api/cfl-connect','POST',{workshopId:'w',sourceBatchId:'b',targetBatchId:'__new'});assert.equal(conflict.status,409);
  const status=await (await call('/api/cfl-sync?batch=main')).json();assert.equal(status.summary.total,1);assert.equal(status.records.length,1);assert.equal(status.summary.sourceBatchId,'b');
  assert.equal((await call('/api/cfl-sync?batch=missing')).status,404);
  const saved=JSON.parse(db.prepare('SELECT value FROM app_state').get().value);assert.equal(saved.contacts.length,1);assert.deepEqual(saved.batches,{});
 }finally{globalThis.fetch=original;db.close()}
});
