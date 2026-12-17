import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mergeCflRegistrations,syncCflRegistrations} from './worker/cfl-sync.js';
const state=()=>({owner:'owner',batchName:'PAW 29',users:[{id:'owner',role:'owner',active:true}],contacts:[],history:[]});
const feed=()=>({version:1,workshops:[{id:'workshop-30',title:'PAW - 30'}],registrations:[{id:'reg-1',workshopId:'workshop-30',fullName:'Test Person',mobile:'+91 99999 99999'}]});
test('backfill 37 registrations; repeat sync creates no duplicates and keeps workshop separation',()=>{
 const f=feed();f.registrations=Array.from({length:37},(_,i)=>({...f.registrations[0],id:'r'+i,mobile:String(9000000000+i)}));
 const first=mergeCflRegistrations(state(),f);assert.equal(first.result.created,37);
 const second=mergeCflRegistrations(first.root,f);assert.equal(second.result.created,0);assert.deepEqual(second.root,first.root);
 f.workshops.push({id:'workshop-31',title:'PAW - 31'});f.registrations.push({...f.registrations[0],id:'reg-next',workshopId:'workshop-31'});
 const third=mergeCflRegistrations(second.root,f);assert.equal(third.result.created,1);assert.equal(Object.values(third.root.batches).length,2);
});
test('links existing PAW-30 and national phone without overwriting calling work',()=>{
 const s=state();s.batches={existing:{batchName:'PAW 30',contacts:[{id:'old',team:'during',phone:'9999999999',notes:'Keep notes',member:'member'}],users:[],history:[]}};
 const merged=mergeCflRegistrations(s,feed());assert.equal(merged.result.workshopsCreated,0);assert.equal(merged.result.created,0);assert.equal(merged.root.batches.existing.contacts[0].notes,'Keep notes');assert.equal(merged.root.batches.existing.contacts[0].member,'member');
 const f=feed();f.registrations[0].mobile='8888888888';assert.equal(mergeCflRegistrations(merged.root,f).result.created,0);
});
test('fails closed on duplicate IDs, missing workshop and ambiguous mapping',()=>{
 const f=feed();f.registrations.push(f.registrations[0]);assert.throws(()=>mergeCflRegistrations(state(),f),/duplicate/);
 const orphan=feed();orphan.registrations[0].workshopId='missing';assert.throws(()=>mergeCflRegistrations(state(),orphan),/missing/);
 const s=state();s.batches={a:{batchName:'PAW 30'},b:{batchName:'PAW-30'}};assert.throws(()=>mergeCflRegistrations(s,feed()),/Ambiguous/);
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

test('canonical source label repairs a legacy main-batch label without moving or duplicating records',()=>{
 const s=state();s.cflWorkshopId='workshop-30';s.contacts=[{id:'existing',team:'during',phone:'919999999999',notes:'Preserve work',cflRegistrationId:'reg-1'}];
 const first=mergeCflRegistrations(s,feed());assert.equal(first.root.batchName,'PAW - 30');assert.equal(first.root.contacts.length,1);assert.equal(first.root.contacts[0].notes,'Preserve work');assert.equal(first.result.created,0);
 const second=mergeCflRegistrations(first.root,feed());assert.deepEqual(second.root,first.root);
 second.root.batchName='Owner custom label';assert.equal(mergeCflRegistrations(second.root,feed()).root.batchName,'Owner custom label');
});
