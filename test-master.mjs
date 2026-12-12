import assert from'node:assert/strict';import{DatabaseSync}from'node:sqlite';import{readFileSync}from'node:fs';import{testD1}from'./test-db.mjs';import worker,{initial,rosterImportKey}from'./worker/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('./drizzle/0000_state.sql','utf8'));const env={DB:testD1(db),MASTER_IMPORT_KEY:'test-import-secret',MASTER_IMPORT_EXPIRES:'2099-01-01T00:00:00Z'};const root=initial('owner','owner@test.in');root.rosterImports={[rosterImportKey]:{}};root.teamLocks={mission:false,during:false};root.users.push({id:'leader',name:'Leader',role:'leader',team:'mission',active:true},...['m1','m2','m3'].map(id=>({id,name:id,email:id+'@test.in',role:'member',team:'mission',leader:'leader',region:'india',active:true})),{id:'intl',name:'International member',email:'intl@test.in',role:'member',team:'mission',region:'international',active:true});db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main',JSON.stringify(root));
async function request(uid,path='state',body,batch='main'){const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const headers={'Content-Type':'application/json','X-Paw-Batch':batch};if(uid){headers.Origin='https://paw.test';headers['oai-authenticated-user-id']=uid;headers['oai-authenticated-user-email']=uid+'@test.in'}else headers['X-Master-Import-Key']=env.MASTER_IMPORT_KEY;const r=await worker.fetch(new Request('https://paw.test/api/'+path,{method:body?'POST':'GET',headers,...(body?{body:JSON.stringify({revision,...body})}:{})}),env);return{status:r.status,...await r.json()}}
const n=23064,id='synthetic-23064';assert.equal((await request(null,'master/ingest',{action:'init',importId:id,sourceId:'test-sheet:0',sourceUrl:'https://docs.google.com/spreadsheets/d/synthetic/edit',sourceTab:'Sheet1',expectedRows:n})).status,200);
for(let offset=0;offset<n;offset+=500){const rows=Array.from({length:Math.min(500,n-offset)},(_,j)=>{const i=offset+j;return{sourceRow:i+2,sourceSr:i+1,originalName:i<53?'વ્યક્તિ '+i:'Person '+i,nameEn:'Person '+i,phone:i>=n-3?'12345678901':'7'+String(i).padStart(9,'0'),nameReview:i<53}});const b={action:'chunk',importId:id,chunkIndex:offset/500,rows};const result=await request(null,'master/ingest',b);assert.equal(result.status,200,JSON.stringify(result));if(offset===0){assert.equal((await request('owner','master/action',{action:'allocate',member:'m1',count:1})).status,400);const retry=await request(null,'master/ingest',b);assert.equal(retry.import.stored,500);assert.equal(retry.import.received,500)}}
let complete=await request(null,'master/ingest',{action:'complete',importId:id});assert.equal(complete.status,200);assert.equal(complete.summary.total,n);assert.equal(complete.summary.assigned,0);assert.equal(complete.summary.available,n-3);assert.equal(complete.summary.phoneReview,3);assert.equal(complete.summary.nameReview,53);assert.equal(complete.import.chunks,47);assert.equal(complete.import.received,n);
let list=await request('owner','master/list');assert.equal(list.rows.length,50);assert.equal(list.total,n);assert.equal(list.rows[0].source_row,2);assert.equal((await request('owner','master/list?page=461')).rows.length,14);assert.equal((await request('owner','master/list?filter=phone_review')).total,3);assert.equal((await request('owner','master/list?filter=name_review')).total,53);assert.equal((await request('m1','master/list')).status,403);assert.equal((await request('m1')).contacts.length,0);
const passed=await request('owner','master/list?filter=passed');
assert(passed.total<n);
assert(passed.rows.length&&passed.rows.every(row=>!row.phone_review&&!row.name_review));
assert.equal((await request('owner','action',{action:'teamLock',team:'mission',locked:true})).status,200);
assert.equal((await request('owner','master/action',{action:'allocate',member:'m1',count:1})).status,403);
assert.equal((await request('owner')).masterSummary.assigned,0);
assert.equal((await request('owner','action',{action:'teamLock',team:'mission',locked:false})).status,200);
assert.equal((await request('owner','master/action',{action:'allocate',member:'intl',count:1})).status,400);assert.equal((await request('owner','master/action',{action:'allocate',member:'m1',count:15,kind:'repeater'})).status,200);assert.equal((await request('m1')).contacts.length,15);assert.equal((await request('m2')).contacts.length,0);let owner=await request('owner');assert.equal(owner.masterSummary.assigned,15);assert.equal(owner.contacts.length,15);assert.equal(JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).contacts.length,0);const contact=(await request('m1')).contacts[0];assert(contact.masterId);assert.equal((await request('m1','action',{action:'callStart',id:contact.id})).status,200);assert.equal((await request('m1','action',{action:'call',id:contact.id,status:'વાત થઈ',notes:'Master pool call saved.',afterCallRemark:'Follow up tomorrow.',registrationRemark:'Link sent'})).status,200);assert.equal((await request('m1')).contacts[0].calls,1);assert.equal((await request('m1')).contacts[0].notes,'Master pool call saved.');assert.equal((await request('owner','action',{action:'transfer',from:'m1',to:'m2'})).status,200);assert.equal((await request('m2')).contacts.length,15);assert.equal((await request('m2')).contacts[0].notes,'Master pool call saved.');assert.equal((await request('m1')).status,403);
const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const concurrent=await Promise.all(['m2','m3'].map(member=>request('owner','master/action',{action:'allocate',member,count:10,revision})));assert.equal(concurrent.filter(x=>x.status===200).length,1);assert.equal(concurrent.filter(x=>x.status===409).length,1);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM master_assignments').get().n,25);assert.equal((await request('owner','master/list?filter=assigned')).total,25);assert.equal(JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).contacts.length,0);
list=await request('owner','master/list?filter=phone_review');const held=list.rows[0];assert.equal((await request('owner','master/action',{action:'review',id:held.id,nameEn:held.name_en,phone:'7'+String(23063).padStart(9,'0'),country:'India',region:'india'})).status,200);assert.equal((await request('owner','master/list?filter=phone_review')).total,2);const orig=db.prepare('SELECT phone_original FROM master_people WHERE id=?').get(held.id).phone_original;assert.equal(orig,'12345678901');
const smallRoot=JSON.stringify(JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value));assert(smallRoot.length<20000);assert(!smallRoot.includes('Person 23000'));console.log('Passed: full 23,064-row normalized import, 47 idempotent chunks, exact readback, no automatic allocation, held invalid phones, name-review flags, owner pagination, member privacy, country matching, atomic concurrent allocation, persisted calls/transfers and a small legacy root state.');
// A leader move must update live scope and the denormalized master roster together.
assert.equal((await request('owner','action',{action:'user',user:{name:'Second Leader',role:'leader',team:'mission',region:'india'}})).status,200);
let snapshot=await request('owner');const secondLeader=snapshot.users.find(x=>x.name==='Second Leader'),assignedRow=db.prepare('SELECT member_id,master_id FROM master_assignments LIMIT 1').get(),moving=snapshot.users.find(x=>x.id===assignedRow.member_id),priorLeader=moving.leader;
assert.equal((await request('owner','action',{action:'user',user:{...moving,leader:secondLeader.id}})).status,200);
const afterMove=await request('owner');assert.equal(afterMove.users.find(x=>x.id===moving.id).leader,secondLeader.id);assert.equal(db.prepare('SELECT leader_name FROM master_assignments WHERE master_id=?').get(assignedRow.master_id).leader_name,'Second Leader');assert(!(await request(priorLeader)).contacts.some(c=>c.member===moving.id));assert((await request(secondLeader.id)).contacts.some(c=>c.member===moving.id));
assert.equal((await request('owner','action',{action:'teamMemberRemove',id:moving.id})).status,400);
assert.equal((await request('owner','action',{action:'user',user:{name:'Idle Member',phone:'7000099999',country:'India',role:'member',team:'mission',region:'india',leader:secondLeader.id}})).status,200);const idle=(await request('owner')).users.find(x=>x.name==='Idle Member');assert.equal((await request('owner','action',{action:'teamMemberRemove',id:idle.id})).status,200);assert.equal((await request('owner')).users.find(x=>x.id===idle.id).active,false);
console.log('Passed: leader move updates master rows and old/new leader permissions; assigned-member removal requires a transfer; unassigned removal disables the member.');
const latestMember=await request(moving.id,'calling-context');assert.equal(latestMember.status,200);assert.equal(latestMember.callingContext.leader.name,'Second Leader');assert.equal(latestMember.callingContext.member.id,moving.id);assert.equal(latestMember.callingContext.batchName,'PAW 29');assert(!JSON.stringify(latestMember).includes('7000099999'));assert.equal((await request('owner','calling-context')).status,403);assert.equal((await request(moving.id)).callingContext.leader.id,secondLeader.id);
const trial=await request('owner','member-trial?member='+moving.id+'&batch=main');assert.equal(trial.status,200);assert.equal(trial.trial,true);assert(trial.state.contacts.length>0);assert(trial.state.contacts.every(c=>c.member===moving.id));assert.equal(trial.state.me.id,moving.id);assert.equal(trial.state.callingContext.leader.name,'Second Leader');assert.equal(trial.state.masterSummary,null);assert.equal(trial.state.history.length,0);assert.equal((await request(moving.id,'member-trial?member='+moving.id+'&batch=main')).status,403);assert.equal((await request('owner','member-trial?member='+idle.id+'&batch=main')).status,404);
const importId='owner-international-test';assert.equal((await request('owner','master/action',{action:'upload',uploadAction:'init',importId,expectedRows:1})).status,200);assert.equal((await request('owner','master/action',{action:'upload',uploadAction:'chunk',importId,chunkIndex:0,rows:[{sourceRow:2,nameEn:'Canada Person',originalName:'Canada Person',phone:'14165551234',country:'Canada',region:'international'}]})).status,200);assert.equal((await request('owner','master/action',{action:'upload',uploadAction:'complete',importId})).status,200);assert.equal((await request('owner','master/list?region=international')).total,1);assert.equal((await request('owner','master/action',{action:'allocate',member:'intl',count:1})).status,200);assert.equal((await request('intl')).contacts[0].country,'Canada');

const mixedImport='owner-mixed-names';
const uploadMixed=(uploadAction,options={})=>request('owner','master/action',{action:'upload',uploadAction,importId:mixedImport,...options});
assert.equal((await uploadMixed('init',{expectedRows:2})).status,200);
assert.equal((await uploadMixed('chunk',{chunkIndex:0,rows:[
  {sourceRow:2,sourceSr:'41',nameEn:'Sample English Name',originalName:'Sample English Name',phone:'8987654301'},
  {sourceRow:4,sourceSr:'43',nameEn:'નમૂના વ્યક્તિ',originalName:'નમૂના વ્યક્તિ',phone:'8987654302'},
]})).status,200);
const mixedReceipt=await uploadMixed('complete');
assert.equal(mixedReceipt.status,200);
assert.equal(mixedReceipt.import.stored,2);
assert.equal(mixedReceipt.import.nameReview,1);
const mixedHeld=(await request('owner','master/list?filter=name_review&q=8987654302')).rows[0];
assert.equal(mixedHeld.original_name,'નમૂના વ્યક્તિ');
assert.equal(mixedHeld.source_sr,'43');
assert.match(mixedHeld.name_en,/^[A-Za-z ]+$/);
assert.equal((await request('owner','master/list?filter=ready&q=8987654302')).total,1);
assert.equal((await request('owner','master/list?filter=ready&q=8987654301')).total,1);

db.prepare("UPDATE master_people SET name_en='' WHERE id=?").run(mixedHeld.id);
assert.equal((await request('owner','master/action',{action:'completeMissingNames'})).updated,1);
assert.equal((await request('owner','master/action',{action:'completeMissingNames'})).updated,0);
const uploadDuplicate=(uploadAction,options={})=>request('owner','master/action',{action:'upload',uploadAction,importId:'owner-duplicate-mixed',...options});
assert.equal((await uploadDuplicate('init',{expectedRows:2})).status,200);
assert.equal((await uploadDuplicate('chunk',{chunkIndex:0,rows:[
 {sourceRow:2,nameEn:'Repeat Number',originalName:'Repeat Number',phone:'+91 8987654301'},
 {sourceRow:3,nameEn:'New Number',originalName:'New Number',phone:'8987654303'},
]})).status,200);
const duplicateReceipt=await uploadDuplicate('complete');
assert.equal(duplicateReceipt.status,200);
assert.equal(duplicateReceipt.import.received,2);
assert.equal(duplicateReceipt.import.stored,1);
assert.equal((await request('owner','master/list?q=8987654301')).total,1);

const internationalContact=(await request('intl')).contacts.find(c=>c.name==='Canada Person');
assert.ok(internationalContact);
const unassign={action:'unassign',member:'intl',phase:'mission',ids:[internationalContact.id]};
assert.equal((await request('intl','action',unassign)).status,403);
assert.equal((await request('intl','action',{action:'callStart',id:internationalContact.id})).status,200);
assert.equal((await request('owner','action',unassign)).status,409);
assert.equal((await request('intl','action',{action:'call',id:internationalContact.id,status:'વાત થઈ',notes:'Retained call note'})).status,200);
assert.equal((await request('owner','action',unassign)).status,200);
assert.equal((await request('intl')).contacts.length,0);
assert.equal((await request('owner','master/list?region=international&filter=ready')).total,0);
assert.equal((await request('owner','master/action',{action:'allocate',member:'intl',count:1})).status,400);
const summary=(await request('owner','master/list')).summary;
assert(summary.batchAllocated>summary.batchAssigned);
assert(summary.batchCalled>=1);
assert(summary.used>0);
assert((await request('owner','master/list?region=international')).rows.some(row=>row.call_note==='Retained call note'));
const batch={name:'PAW 40',copyTeam:true,teamPassword:'Another batch password',
 schedule:{workshop:{start:'2027-02-13',end:'2027-02-19'},mission:{start:'2027-01-09',end:'2027-01-26'},during:{start:'2027-02-06',end:'2027-02-22'}}};
const next=await request('owner','action',{action:'batchCreate',...batch});
assert.equal(next.status,200);
const nextId=next.createdBatchId;
await request('owner','action',{action:'teamLock',team:'mission',locked:false},nextId);
const nextState=await request('owner','state',undefined,nextId);
const nextInternational=nextState.users.find(member=>member.role==='member'&&member.team==='mission'&&member.region==='international');
assert(nextInternational);
assert.equal((await request('owner','master/action',{action:'allocate',member:nextInternational.id,count:1},nextId)).status,400);
assert.equal(nextState.masterSummary.batchAllocated,0);
assert(nextState.masterSummary.available>summary.available);
assert.equal(nextState.masterSummary.used,summary.used);
const candidate=db.prepare(`SELECT a.master_id,a.member_id FROM master_assignments a JOIN master_people p ON p.id=a.master_id
 WHERE a.batch_id='main' AND length(a.member_id)>0 AND p.region='india' AND json_extract(a.record_json,'$.calls')=0
 ORDER BY p.source_row,p.id LIMIT 1`).get();
assert(candidate);
const nextIndia=nextState.users.find(member=>member.role==='member'&&member.team==='mission'&&member.region==='india'&&member.active);
assert.equal((await request('owner','master/action',{action:'allocate',member:nextIndia.id,count:1},nextId)).status,200);
assert.equal(db.prepare('SELECT batch_id FROM master_assignments WHERE master_id=?').get(candidate.master_id).batch_id,nextId);
assert(!(await request('owner')).contacts.some(c=>c.masterId===candidate.master_id));
assert.equal((await request('owner')).masterSummary.batchAllocated,summary.batchAllocated);
const afterRollover=(await request('owner','state',undefined,nextId)).masterSummary;
assert.equal(afterRollover.batchAllocated,1);
assert.equal(afterRollover.used,summary.used);
assert.equal(afterRollover.available,nextState.masterSummary.available-1);
// A late allocation to an earlier batch must not pull a record back from the newer batch.
assert.equal((await request('owner','master/action',{action:'allocate',member:candidate.member_id,count:1})).status,200);
assert.equal(db.prepare('SELECT batch_id FROM master_assignments WHERE master_id=?').get(candidate.master_id).batch_id,nextId);

const fileUpload=(importId,fileName,uploadAction,rest={})=>request('owner','master/action',{action:'upload',importId,fileName,uploadAction,...rest});
await request('owner','action',{action:'teamLock',team:'mission',locked:true});
assert.equal((await fileUpload('owner-file-test-a','one.xlsx','init',{expectedRows:1})).status,403);
await request('owner','action',{action:'teamLock',team:'mission',locked:false});
for(const [id,name,phone] of [['owner-file-test-a','one.xlsx','8987654341'],['owner-file-test-b','two.xlsx','8987654342']]){
 assert.equal((await fileUpload(id,name,'init',{expectedRows:1})).status,200);
 assert.equal((await fileUpload(id,name,'chunk',{chunkIndex:0,rows:[{sourceRow:2,nameEn:'File contact',originalName:'File contact',phone}]})).status,200);
 assert.equal((await fileUpload(id,name,'complete')).status,200);
}
const importedFile=(await request('owner','master/list')).imports.find(file=>file.id==='owner-file-test-a');
assert.equal(importedFile.source_tab,'one.xlsx');
assert.equal((await request('owner','master/action',{action:'deleteImport',id:importedFile.id,confirmation:'no'})).status,400);
assert.equal((await request('owner','master/action',{action:'deleteImport',id:importedFile.id,confirmation:'DELETE'})).status,200);
assert.equal((await request('owner','master/list?q=8987654341')).total,0);
assert.equal((await request('owner','master/list?q=8987654342')).total,1);

const legacyId='owner-legacy-international';
assert.equal((await fileUpload(legacyId,'International calling.xlsx','init',{expectedRows:2})).status,200);
assert.equal((await fileUpload(legacyId,'International calling.xlsx','chunk',{chunkIndex:0,rows:[
 {sourceRow:5,nameEn:'Example UK',originalName:'Example UK',phone:'+447800900123',phoneOriginal:'07800 900123',region:'international',country:'UK',state:'Derbyshire',sourceCallRemark:'Done',sourceAfterCallRemark:'Explained workshop',sourceRegistrationRemark:'Link sent',sourceRemark:'Historical note'},
 {sourceRow:7,nameEn:'Example Canada',originalName:'Example Canada',phone:'+12025550100',phoneOriginal:'2025550100',region:'international',country:'Canada'},
]})).status,200);
assert.equal((await fileUpload(legacyId,'International calling.xlsx','complete')).status,200);
const importedUK=(await request('owner','master/list?q=447800900123')).rows[0];
assert.equal(importedUK.phone_original,'07800 900123');
assert.equal(importedUK.source_state,'Derbyshire');
assert.equal(importedUK.source_after_call_remark,'Explained workshop');
assert.equal(importedUK.source_registration_remark,'Link sent');
assert.equal(importedUK.source_remark,'Historical note');
assert.equal(importedUK.source_called,1);
assert.equal((await request('owner','master/list?filter=ready&q=447800900123')).total,0);
assert.equal((await request('owner','master/list?filter=ready&q=12025550100')).total,1);
