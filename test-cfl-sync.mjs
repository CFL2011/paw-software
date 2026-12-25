import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mergeCflRegistrations,syncCflRegistrations} from './worker/cfl-sync.js';
const state=()=>({owner:'owner',batchName:'PAW 29',cflWorkshopId:'workshop-30',users:[{id:'owner',role:'owner',active:true}],contacts:[],history:[]});
const feed=()=>({version:1,workshops:[{id:'workshop-30',title:'PAW - 30'}],registrations:[{id:'reg-1',workshopId:'workshop-30',fullName:'Test Person',mobile:'+91 99999 99999'}]});
test('backfill 37 registrations; repeat sync creates no duplicates and keeps workshop separation',()=>{
 const f=feed();f.registrations=Array.from({length:37},(_,i)=>({...f.registrations[0],id:'r'+i,mobile:String(9000000000+i)}));
 const first=mergeCflRegistrations(state(),f);assert.equal(first.result.created,37);
 const second=mergeCflRegistrations(first.root,f);assert.equal(second.result.created,0);assert.deepEqual(second.root,first.root);
 f.workshops.push({id:'workshop-31',title:'PAW - 31'});f.registrations.push({...f.registrations[0],id:'reg-next',workshopId:'workshop-31'});
 const third=mergeCflRegistrations(second.root,f);assert.equal(third.result.created,0);assert.equal(Object.values(third.root.batches).length,0);assert.equal(third.root.contacts.length,37);
});
test('links existing PAW-30 and national phone without overwriting calling work',()=>{
 const s=state();delete s.cflWorkshopId;s.batches={existing:{batchName:'PAW 30',cflWorkshopId:'workshop-30',contacts:[{id:'old',team:'during',phone:'9999999999',notes:'Keep notes',member:'member'}],users:[],history:[]}};
 const merged=mergeCflRegistrations(s,feed());assert.equal(merged.result.workshopsCreated,0);assert.equal(merged.result.created,0);assert.equal(merged.root.batches.existing.contacts[0].notes,'Keep notes');assert.equal(merged.root.batches.existing.contacts[0].member,'member');
 const f=feed();f.registrations[0].mobile='8888888888';assert.equal(mergeCflRegistrations(merged.root,f).result.created,0);
});
test('fails closed on duplicate source IDs and missing workshops',()=>{
 const f=feed();f.registrations.push(f.registrations[0]);assert.throws(()=>mergeCflRegistrations(state(),f),/duplicate/);
 const orphan=feed();orphan.registrations[0].workshopId='missing';assert.throws(()=>mergeCflRegistrations(state(),orphan),/missing/);

});
test('SQLite import persists atomically and retains data on API failure',async()=>{
 const db=new DatabaseSync(':memory:');db.exec('CREATE TABLE app_state(id TEXT PRIMARY KEY,value TEXT,revision INTEGER)');db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(state()));
 const bound=(sql,args=[])=>({bind:(...v)=>bound(sql,v),first:async()=>db.prepare(sql).get(...args),run:async()=>({meta:{changes:db.prepare(sql).run(...args).changes}})});
 const env={CFL_PAW_API_KEY:'x'.repeat(32),DB:{prepare:sql=>bound(sql)}};
 const fetcher=async(url,options)=>{assert.equal(url.href,'https://dashboard.coachforlife.in/api/v1/paw');assert.equal(options.redirect,'error');return Response.json(feed())};
 await Promise.all([syncCflRegistrations(env,fetcher),syncCflRegistrations(env,fetcher)]);
 const before=db.prepare('SELECT * FROM app_state').get();assert.equal(before.revision,1);
 await assert.rejects(syncCflRegistrations(env,async()=>new Response('',{status:503})),/503/);
 assert.deepEqual(db.prepare('SELECT * FROM app_state').get(),before);db.close();
});

test('source labels never rename an existing software batch or move its records',()=>{
 const s=state();s.cflWorkshopId='workshop-30';s.contacts=[{id:'existing',team:'during',phone:'919999999999',notes:'Preserve work',cflRegistrationId:'reg-1'}];
 const first=mergeCflRegistrations(s,feed());assert.equal(first.root.batchName,'PAW 29');assert.equal(first.root.contacts.length,1);assert.equal(first.root.contacts[0].notes,'Preserve work');assert.equal(first.result.created,0);
 const second=mergeCflRegistrations(first.root,feed());assert.deepEqual(second.root,first.root);
 second.root.batchName='Owner custom label';assert.equal(mergeCflRegistrations(second.root,feed()).root.batchName,'Owner custom label');
});

test('explicit connection imports only selected batch, keeps empty sources and permits overlapping destinations',async()=>{
 const {connectCflBatch,cflBatchSummary}=await import('./worker/cfl-sync.js');
 const f=feed();f.fullSnapshot=true;f.workshops[0].batches=[{id:'morning',name:'Morning',status:'open'},{id:'evening',name:'Evening',status:'open'}];
 f.registrations=[{...f.registrations[0],batchId:'morning',createdAt:'2027-01-03T07:00:00Z'},{...f.registrations[0],id:'reg-2',mobile:'8888888888',batchId:'evening'}];
 const first=connectCflBatch(state(),f,{workshopId:'workshop-30',sourceBatchId:'morning',targetBatchId:'main'});
 assert.equal(first.root.contacts.length,1);assert.equal(first.root.cflSourceBatchId,'morning');assert.equal(first.root.cflSelectionEnabled,true);
 first.root.batches={other:{batchName:'Other',contacts:[],users:[],history:[]}};
 const overlap=connectCflBatch(first.root,f,{workshopId:'workshop-30',sourceBatchId:'',targetBatchId:'other'});assert.equal(overlap.root.contacts.length,1);assert.equal(overlap.root.batches.other.contacts.length,2);assert.notEqual(overlap.root.contacts[0].id,overlap.root.batches.other.contacts[0].id);
 assert.throws(()=>connectCflBatch(first.root,f,{workshopId:'workshop-30',sourceBatchId:'evening',targetBatchId:'__new'}),/New batch/);
 first.root.batches={evening:{owner:'owner',batchName:'Software evening',contacts:[],users:[],history:[]}};
 const next=connectCflBatch(first.root,f,{workshopId:'workshop-30',sourceBatchId:'evening',targetBatchId:'evening'});
 assert.equal(next.root.contacts.length,1);assert.equal(next.root.batches[next.targetBatchId].contacts.length,1);
 const repeat=mergeCflRegistrations(next.root,f);assert.equal(repeat.result.created,0);assert.deepEqual(repeat.root,next.root);
 assert.equal(cflBatchSummary(repeat.root,'main',new Date('2027-01-03T20:00:00+05:30')).registeredToday,1);
 const unseen=feed();unseen.workshops[0].id='unselected';unseen.registrations[0].workshopId='unselected';assert.equal(mergeCflRegistrations(next.root,unseen).result.created,0);
});
test('source edits preserve notes and allocations; source removal is flagged without deletion',()=>{
 const f=feed();f.fullSnapshot=true;const first=mergeCflRegistrations(state(),f,'2027-01-03T00:00:00Z');const batch=first.root;batch.contacts[0].notes='Keep work';batch.contacts[0].member='staff';
 f.registrations[0].fullName='Changed source';f.registrations[0].city='Surat';
 const next=mergeCflRegistrations(first.root,f,'2027-01-04T00:00:00Z'),contact=next.root.contacts[0];assert.equal(contact.name,'Changed source');assert.equal(contact.city,'Surat');assert.equal(contact.notes,'Keep work');assert.equal(contact.member,'staff');assert.equal(contact.cflImportedAt,'2027-01-03T00:00:00Z');
 f.registrations=[];const missing=mergeCflRegistrations(next.root,f);assert.equal(missing.root.contacts[0].cflSourceMissing,true);assert.equal(missing.root.contacts.length,1);
});
test('registration transfer moves once to the connected destination while retaining work',async()=>{
 const {connectCflBatch}=await import('./worker/cfl-sync.js');const f=feed();f.workshops[0].batches=[{id:'a',name:'A'},{id:'b',name:'B'}];f.registrations[0].batchId='a';
 const first=connectCflBatch(state(),f,{workshopId:'workshop-30',sourceBatchId:'a',targetBatchId:'main'});
 first.root.batches={second:{owner:'owner',batchName:'Software second',contacts:[],users:[],history:[]}};
 const next=connectCflBatch(first.root,f,{workshopId:'workshop-30',sourceBatchId:'b',targetBatchId:'second'});next.root.contacts[0].notes='Keep note';next.root.contacts[0].member='old-member';f.registrations[0].batchId='b';
 const moved=mergeCflRegistrations(next.root,f);assert.equal(moved.root.contacts.length,0);const c=moved.root.batches[next.targetBatchId].contacts[0];assert.equal(c.notes,'Keep note');assert.equal(c.member,'');assert.equal(mergeCflRegistrations(moved.root,f).result.created,0);
});
test('partial responses cannot be treated as the full source snapshot',async()=>{
 const {fetchCflFeed}=await import('./worker/cfl-sync.js');const f=feed();f.fullSnapshot=false;
 await assert.rejects(fetchCflFeed({CFL_PAW_API_KEY:'x'.repeat(32)},async()=>Response.json(f)),/complete/);
});

 test('unconnected Dashboard workshops never create or match software batches, including legacy state',()=>{
 const s=state();delete s.cflWorkshopId;s.batchName='PAW - 30';delete s.cflSelectionEnabled;
 const result=mergeCflRegistrations(s,feed());assert.equal(result.result.created,0);assert.deepEqual(result.root.batches,{});assert.equal(result.root.batchName,'PAW - 30');
 });
 test('reversible batch-list cleanup preserves records, local batches and source connection',async()=>{
 const {restoreLocalBatches}=await import('./scripts/restore-local-batches.mjs');
 const s=state();s.batchName='PAW - 30 · Main Batch';s.cflWorkshopTitle='PAW - 30';s.cflSourceBatchName='Main Batch';s.cflSourceBatchId='source-main';s.contacts=[{id:'keep'}];
 s.batches={'cfl-old':{batchName:'Dashboard old',cflWorkshopId:'old',contacts:[{id:'preserve'}],rosterImports:{'paw29-user-screenshots-v1':{source:'CFL workshop; no default roster'}}},local:{batchName:'Local batch',contacts:[]},'cfl-user-choice':{batchName:'Explicit owner batch',cflWorkshopId:'other',contacts:[]}};
 const migrated=restoreLocalBatches(s,'2026-12-24T10:00:00Z');assert.equal(migrated.archived.length,1);assert.equal(migrated.root.batches['cfl-old'].contacts[0].id,'preserve');assert.equal(migrated.root.batches.local.archivedAt,undefined);assert.equal(migrated.root.batches['cfl-user-choice'].archivedAt,undefined);assert.equal(migrated.root.batchName,'PAW - 30');assert.equal(migrated.root.contacts[0].id,'keep');assert.equal(migrated.root.cflSourceBatchId,'source-main');assert.equal(restoreLocalBatches(migrated.root).archived.length,0);
 });

test('one Dashboard source fans out independently to many software batches without within-batch duplicates',async()=>{
 const {connectCflBatch}=await import('./worker/cfl-sync.js');const f=feed();f.fullSnapshot=true;
 f.registrations=Array.from({length:37},(_,i)=>({...f.registrations[0],id:'reg-'+i,mobile:String(9000000000+i)}));
 let root=state();root.batches={check:{batchName:'PAW CHECK',contacts:[],users:[],history:[]},third:{batchName:'Third',contacts:[],users:[],history:[]}};
 for(const targetBatchId of ['main','check','third'])root=connectCflBatch(root,f,{workshopId:'workshop-30',sourceBatchId:'',targetBatchId}).root;
 root.contacts[0].notes='Main note';root.contacts[0].calls=5;root.batches.check.contacts[0].notes='Check note';root.batches.check.contacts[0].member='check-staff';
 const repeated=mergeCflRegistrations(root,f);assert.equal(repeated.result.created,0);
 assert.equal(new Set([repeated.root.contacts[0].id,repeated.root.batches.check.contacts[0].id,repeated.root.batches.third.contacts[0].id]).size,3);
 f.registrations.push({...f.registrations[0],id:'new-registration',mobile:'8888888888'});
 const next=mergeCflRegistrations(repeated.root,f);assert.equal(next.result.created,3);
 for(const b of [next.root,...Object.values(next.root.batches)])assert.equal(b.contacts.length,38);
 assert.equal(next.root.contacts[0].notes,'Main note');assert.equal(next.root.contacts[0].calls,5);assert.equal(next.root.batches.check.contacts[0].notes,'Check note');assert.equal(next.root.batches.check.contacts[0].member,'check-staff');assert.equal(next.root.batches.third.contacts[0].calls,0);
});
test('removing a destination disconnects only its During import, with stale-confirmation and active-call guards',async()=>{
 const {connectCflBatch,removeCflBatchData}=await import('./worker/cfl-sync.js');const f=feed();f.fullSnapshot=true;let root=state();root.batches={check:{batchName:'PAW CHECK',contacts:[],users:[],history:[]}};
 for(const targetBatchId of ['main','check'])root=connectCflBatch(root,f,{workshopId:'workshop-30',sourceBatchId:'',targetBatchId}).root;
 root.batches.check.contacts.push({id:'manual',team:'during',phone:'911111111111'},{id:'mission',team:'mission',phone:'912222222222'});
 const input={targetBatchId:'check',team:'during',workshopId:'workshop-30',sourceBatchId:'',expectedCount:1,confirmBatchName:'PAW CHECK'};
 assert.throws(()=>removeCflBatchData(root,{...input,team:'mission'}),/During/);assert.throws(()=>removeCflBatchData(root,{...input,confirmBatchName:'wrong'}),/confirm/);assert.throws(()=>removeCflBatchData(root,{...input,expectedCount:0}),/count/);
 root.batches.check.activeCalls={caller:{contactId:root.batches.check.contacts[0].id}};assert.throws(()=>removeCflBatchData(root,input),/active calls/);delete root.batches.check.activeCalls;
 const removed=removeCflBatchData(root,input);assert.equal(removed.result.removed,1);assert.equal(removed.root.batches.check.cflWorkshopId,undefined);assert.equal(removed.root.contacts.length,1);assert.deepEqual(removed.root.batches.check.contacts.map(c=>c.id),['manual','mission']);
 const after=mergeCflRegistrations(removed.root,f);assert.equal(after.root.batches.check.contacts.length,2);assert.equal(after.result.created,0);assert.equal(after.root.contacts.length,1);
 const reconnect=connectCflBatch(after.root,f,{workshopId:'workshop-30',sourceBatchId:'',targetBatchId:'check'});assert.equal(reconnect.root.batches.check.contacts.length,3);assert.equal(reconnect.root.contacts.length,1);
});

test('overlapping all-batch and scoped destinations retain independent progress when source batch changes',async()=>{
 const {connectCflBatch}=await import('./worker/cfl-sync.js');const f=feed();f.fullSnapshot=true;f.workshops[0].batches=[{id:'a',name:'A'},{id:'b',name:'B'}];f.registrations[0].batchId='a';
 let root=state();root.batches={a:{batchName:'A local',contacts:[],users:[],history:[]},b:{batchName:'B local',contacts:[],users:[],history:[]}};
 for(const [targetBatchId,sourceBatchId]of [['main',''],['a','a'],['b','b']])root=connectCflBatch(root,f,{workshopId:'workshop-30',targetBatchId,sourceBatchId}).root;
 root.contacts[0].notes='All note';root.batches.a.contacts[0].notes='A note';f.registrations[0].batchId='b';const next=mergeCflRegistrations(root,f);
 assert.equal(next.root.contacts[0].notes,'All note');assert.equal(next.root.contacts[0].cflSourceMissing,false);assert.equal(next.root.batches.a.contacts[0].notes,'A note');assert.equal(next.root.batches.a.contacts[0].cflSourceMissing,true);assert.equal(next.root.batches.b.contacts.length,1);assert.equal(next.root.batches.b.contacts[0].calls,0);assert.equal(next.root.batches.b.contacts[0].notes,'');
});
