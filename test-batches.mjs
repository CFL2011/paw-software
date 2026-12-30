import{testD1}from'./test-db.mjs';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker,{initial,rosterImportKey} from './worker/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('./drizzle/0000_state.sql','utf8'));
const env={DB:testD1(db)};
const s=initial('owner','owner@test.in');s.rosterImports={[rosterImportKey]:{at:'test'}};s.teamLocks={mission:false,during:false};s.users.push({id:'leader',name:'Leader',role:'leader',active:true,team:'mission',region:'international'},{id:'member',name:'Member',email:'member@test.in',role:'member',active:true,team:'mission',leader:'leader',region:'international'});s.contacts.push({id:'old',name:'Old',phone:'123456789',country:'Canada',region:'international',team:'mission',member:'member',status:'Registered',calls:2,notes:'Preserve',assignments:[true,false,false,false]});
db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main',JSON.stringify(s));
async function req(uid,batch='main',action,body={}){const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const r=await worker.fetch(new Request('https://paw.test/api/state',{method:action?'POST':'GET',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':uid,'oai-authenticated-user-email':uid+'@test.in','X-Paw-Batch':batch},...(action?{body:JSON.stringify({action,revision,...body})}:{})}),env);return {status:r.status,...await r.json()}}
assert.equal((await req('member','main','batchCreate',{name:'Forbidden'})).status,403);
const schedule={workshop:{start:'2027-02-13',end:'2027-02-19'},mission:{start:'2027-01-09',end:'2027-01-26'},during:{start:'2027-02-06',end:'2027-02-22'}};
assert.equal((await req('owner','main','batchCreate',{name:'Missing dates'})).status,400);
assert.equal((await req('owner','main','batchCreate',{name:'Bad dates',schedule:{...schedule,mission:{start:'2027-02-30',end:'2027-03-01'}}})).status,400);
const made=await req('owner','main','batchCreate',{name:'PAW 30',copyTeam:true,teamPassword:'PAW 30',schedule});assert.equal(made.status,200);const id=made.createdBatchId;const saved=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).batches[id];assert.deepEqual(saved.callingDates,{mission:schedule.mission,during:schedule.during});assert.equal(saved.workshop.dates[0],schedule.workshop.start);assert.equal(saved.workshop.dates[3],schedule.workshop.end);let fresh=await req('owner',id);assert.equal(fresh.contacts.length,0);assert.equal(fresh.users.length,5);assert.equal(fresh.batchName,'PAW 30');assert.equal(fresh.teamLocks.mission,true);const m=fresh.users.find(x=>x.name==='Member'),leader=fresh.users.find(x=>x.name==='Leader');assert.notEqual(m.id,'member');assert.equal(m.leader,leader.id);assert.equal(m.region,'international');assert.equal((await req('owner','main')).contacts[0].notes,'Preserve');assert.equal((await req('owner',id)).history.length,0);
const missionImport={team:'mission',rows:[{name:'New',phone:'123456780',country:'Canada',state:'Ontario',city:'Toronto',occupation:'Teacher'}]};
assert.equal((await req('owner',id,'import',missionImport)).status,403);
assert.equal((await req('owner',id,'allocate',{member:m.id,count:1})).status,403);
await req('owner',id,'teamLock',{team:'mission',locked:false});
assert.equal((await req('owner',id,'import',missionImport)).status,200);
assert.equal((await req('owner',id)).contacts[0].city,'Toronto');
assert.equal((await req('owner','main')).contacts.length,1);
assert.equal((await req('owner',id,'allocate',{member:m.id,count:1})).status,200);const newContact=(await req('owner',id)).contacts[0];
assert.equal((await req('member',id)).status,403); // New batches stay Off until explicitly enabled.
assert.equal((await req('member','main','setMemberLiveBatch',{id:'main'})).status,403);
assert.equal((await req('owner','main','setBatchMemberAccess',{id,active:true})).status,200);
let access=(await req('owner')).batchMemberAccess;assert.equal(access.main,true);assert.equal(access[id],true);
assert.equal((await req('member',id)).contacts[0].id,newContact.id);
assert.equal((await req('member','main','callStart',{id:newContact.id})).status,404);
assert.equal((await req('member','main','callStart',{id:'old'})).status,200);
const oldCall=(await req('member','main')).activeCall;assert.equal(oldCall.contactId,'old');
assert.equal((await req('member',id,'callStart',{id:newContact.id})).status,200);
const newCall=(await req('member',id)).activeCall;
assert.equal((await req('owner','main','setBatchMemberAccess',{id:'main',active:false})).status,200);
assert.equal((await req('member','main')).status,403);assert.deepEqual((await req('member',id)).activeCall,newCall);
assert.equal((await req('owner','main','setBatchMemberAccess',{id,active:false})).status,200);
assert.equal((await req('member',id)).status,403);
access=(await req('owner')).batchMemberAccess;assert.equal(access.main,false);assert.equal(access[id],false);
assert.equal((await req('owner','main','setBatchMemberAccess',{id:'main',active:true})).status,200);
assert.deepEqual((await req('member','main')).activeCall,oldCall);
assert.equal((await req('member','main','call',{id:'old',status:'વાત થઈ',notes:'Finished'})).status,200);
assert.equal((await req('owner','main','setBatchMemberAccess',{id,active:true})).status,200);
assert.equal((await req('member',id)).activeCall.contactId,newContact.id);
assert.equal((await req('member',id,'call',{id:newContact.id,status:'વાત થઈ',notes:'Finished'})).status,200);

assert.equal((await req('owner',id,'batchCreate',{name:'PAW 30'})).status,400);const empty=await req('owner',id,'batchCreate',{name:'PAW 31',copyTeam:false,teamPassword:'PAW 31',schedule});assert.equal((await req('owner',empty.createdBatchId)).users.length,1);assert.equal((await req('member',empty.createdBatchId)).status,403);assert.equal((await req('owner',empty.createdBatchId,'user',{user:{name:'New member',email:'new@test.in',role:'member',team:'mission'}})).status,200);assert.equal((await req('owner','main','setMemberLiveBatch',{id:empty.createdBatchId})).status,200);const newcomer=await req('new');assert.equal(newcomer.status,200);assert.equal(newcomer.batchId,empty.createdBatchId);assert.equal(newcomer.batches.length,1);assert.equal((await req('owner','missing')).status,404);
assert.equal((await req('owner',id,'workshop',{name:'PAW 30',dates:['2026-12-01','2026-12-03','2026-12-05','2026-12-07'],startsAt:'2026-12-01T19:00'})).status,200);assert.equal((await req('owner',id,'workshop',{name:'bad',dates:['2026-12-01','','',''],startsAt:'2026-12-02T19:00'})).status,400);
const page=readFileSync('./worker/page.js','utf8');const ctx={Date,Map,at:(g,h,e)=>e};vm.createContext(ctx);for(const name of ['welcomeReportVisible','registrationCohort','chartGroups']){const line=page.split('\n').find(l=>l.startsWith('function '+name+'('));vm.runInContext(line,ctx)}assert.equal(ctx.welcomeReportVisible({startsAt:'2026-12-01T19:00'},Date.parse('2026-12-01T13:29:59Z')),true);assert.equal(ctx.welcomeReportVisible({startsAt:'2026-12-01T19:00'},Date.parse('2026-12-01T13:30:00Z')),false);const cohort=ctx.registrationCohort([{id:'1',phone:'111',team:'mission',status:'Registered',country:'India'},{id:'2',phone:'111',team:'during',country:'Canada'},{id:'3',team:'mission',status:'બાકી'},{id:'4',team:'during'}]);assert.equal(cohort.length,2);assert.equal(cohort[0].country,'Canada');assert.equal(ctx.chartGroups(cohort,'country').find(x=>x.label==='Information missing').count,1);assert.ok(page.includes('<th>Sr. No.</th><th>Participant</th>'));
console.log('Passed: persistent isolated batches, empty/copy roster, preserved old records, access checks, pending calls preserved independently per batch, demographics, exact IST welcome cutoff, deduplicated registrations and missing-value charts.');

vm.runInContext(page.split('\n').find(l=>l.startsWith('function batchReportText(')),ctx);ctx.D={batchName:'PAW Test',contacts:[{id:'i',team:'mission',phone:'111',status:'Registered',region:'international',kind:'first'},{id:'j',team:'during',phone:'111',region:'international',kind:'first',assignments:[true,false,false,false]},{id:'k',team:'during',phone:'222',region:'india',kind:'repeater',assignments:[true,true,false,false]}]};const report=ctx.batchReportText();assert.ok(report.includes('total Registrations: 2\ninternational registration :- 1\nfirst time :- 1\nrepeater :- 1'));assert.ok(!report.includes('Mission:'));assert.equal(ctx.batchReportText('assignments'),'Assignments 1 = 2\nAssignments 2 = 1\nAssignments 3 = 0\nAssignments 4 = 0');console.log('Passed: short separate reports, deduplicated first/repeater/international counts and assignment completion totals.');
// Owner can reversibly remove a batch without deleting its records.
{
 const before=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);before.batches[id].activeCalls={};db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(before),'main');
 assert.equal((await req('member','main','batchArchive',{id})).status,403);
 const archived=await req('owner','main','batchArchive',{id});assert.equal(archived.status,200);
 const state=await req('owner','main');assert(!state.batches.some(b=>b.id===id));assert(state.removedBatches.some(b=>b.id===id));
 const after=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);assert(after.batches[id].archivedAt);assert.equal(after.batches[id].users.length,before.batches[id].users.length);assert.equal(after.batches[id].contacts.length,before.batches[id].contacts.length);
 assert.equal((await req('member',id)).status,403);
 const history=(uid,key=id)=>worker.fetch(new Request('https://paw.test/api/batch-history?id='+key,{headers:{'oai-authenticated-user-id':uid,'oai-authenticated-user-email':uid+'@test.in'}}),env);
 const snapshot=()=>db.prepare('SELECT value,revision FROM app_state WHERE id=?').get('main');
 const original=snapshot();
 assert.equal((await history('member')).status,403);
 assert.equal((await history('owner','missing')).status,404);
 assert.equal((await history('owner','main')).status,200);
 const report=await (await history('owner')).json();
 assert.equal(report.contacts.length,after.batches[id].contacts.length);
 assert(report.contacts.some(c=>c.callLog.some(l=>l.notes==='Finished')));
 assert(!JSON.stringify(report).match(/password|sessionId|teamPassword/i));
 assert.deepEqual(snapshot(),original);
 assert.equal((await req('owner','main','batchRestore',{id})).status,200);
 assert((await req('owner','main')).batches.some(b=>b.id===id));
 assert(!JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).batches[id].archivedAt);
 console.log('Passed: owner-only archive/restore, retained team/data, hidden active list and denied archived access.');
}

assert.equal((await req('coowner')).status,403);
assert.equal((await req('member','main','addOwner',{name:'Another owner',email:'coowner@test.in'})).status,403);
assert.equal((await req('owner','main','addOwner',{name:'Another owner',email:' COOWNER@test.in '})).status,200);
const coowner=await req('coowner');
assert.equal(coowner.me.role,'owner');
assert.equal(coowner.canManageLocks,true);
assert.equal(coowner.canManageOwners,false);
assert.equal(coowner.batches.length,(await req('owner')).batches.length);
assert.equal((await req('coowner','main','addOwner',{name:'Third owner',email:'third@test.in'})).status,403);
assert.equal((await req('coowner','main','teamLock',{team:'mission',locked:true})).status,200);
env.PAW_OWNER_EMAILS='configured@test.in';
assert.equal((await req('configured')).me.role,'owner');
assert.equal((await req('owner')).ownerEmails.find(x=>x.email==='configured@test.in').name,'PAW Owner');

const rolePasswords={member:'Member setup 401',leader:'Leader setup 402',head:'Head setup 403'};
assert.equal((await req('owner','main','batchCreate',{name:'PAW 98',rolePasswords:{...rolePasswords,head:rolePasswords.leader},schedule})).status,400);
const roleBatch=await req('owner','main','batchCreate',{name:'PAW 98',rolePasswords,schedule});
assert.equal(roleBatch.status,200);
const roleBatchState=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).batches[roleBatch.createdBatchId];
for(const role of ['member','leader','head']){
  assert.ok(roleBatchState.roleSetupPasswords[role].hash);
  assert.ok(!JSON.stringify(roleBatchState).includes(rolePasswords[role]));
}
assert.equal((await req('owner',roleBatch.createdBatchId)).roleSetupPasswords,undefined);

const purgeId=roleBatch.createdBatchId;
assert.equal((await req('owner','main','batchPurge',{id:purgeId,confirmation:'PAW 98'})).status,409);
assert.equal((await req('owner','main','batchArchive',{id:purgeId})).status,200);
assert.equal((await req('owner','main','batchPurge',{id:purgeId,confirmation:'wrong'})).status,400);
assert.equal((await req('member','main','batchPurge',{id:purgeId,confirmation:'PAW 98'})).status,403);
assert.equal((await req('owner','main','batchCreate',{name:'PAW 98',rolePasswords,schedule})).status,400);
db.prepare('INSERT INTO assignment_settings(batch_id,assignment) VALUES(?,1)').run(purgeId);
db.prepare('INSERT INTO assignment_settings(batch_id,assignment) VALUES(?,1)').run('main');
db.prepare('INSERT INTO workshop_files VALUES(?,?,?,?,?,?,?,?,?,?)').run('test-file',purgeId,null,null,'material','sample.pdf','application/pdf','test-upload',42,'2026-11-25');
const removedFiles=[];
env.FILES={delete:async keys=>removedFiles.push(...keys)};
assert.equal((await req('owner','main','batchPurge',{id:purgeId,confirmation:'PAW 98'})).status,200);
assert.deepEqual(removedFiles,['test-upload']);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM workshop_files WHERE batch_id=?').get(purgeId).n,0);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM assignment_settings WHERE batch_id=?').get(purgeId).n,0);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM assignment_settings WHERE batch_id=?').get('main').n,1);
assert.equal((await req('owner','main','batchRestore',{id:purgeId})).status,404);
const recreated=await req('owner','main','batchCreate',{name:'PAW 98',rolePasswords,schedule});
assert.equal(recreated.status,200);
assert.notEqual(recreated.createdBatchId,purgeId);

const duringImportA={team:'during',importId:'owner-during-111',fileName:'one.xlsx',rows:[{name:'During One',phone:'9988776611',email:'one@example.test',country:'India',kind:'first'}]};
const duringImportB={team:'during',importId:'owner-during-222',fileName:'two.xlsx',rows:[{name:'During Two',phone:'9988776622',email:'two@example.test',country:'India',kind:'first'}]};
const duringId=recreated.createdBatchId;
assert.equal((await req('owner',duringId,'import',duringImportA)).status,403);
assert.equal((await req('owner',duringId,'teamLock',{team:'during',locked:false})).status,200);
assert.equal((await req('owner',duringId,'import',duringImportA)).status,200);
assert.equal((await req('owner',duringId,'import',duringImportB)).status,200);
const beforeDelete=await req('owner',duringId);
assert.deepEqual(beforeDelete.callingImports.map(file=>file.name),['one.xlsx','two.xlsx']);
const duringContact=beforeDelete.contacts.find(contact=>contact.name==='During One');
db.prepare('INSERT INTO participant_links VALUES(?,?,?,?)').run('old-test-link',duringId,duringContact.id,'2026-11-25');
assert.equal((await req('owner',duringId,'deleteDuringImport',{id:duringImportA.importId,confirmation:'no'})).status,400);
assert.equal((await req('owner',duringId,'deleteDuringImport',{id:duringImportA.importId,confirmation:'DELETE'})).status,200);
const afterDelete=await req('owner',duringId);
assert.deepEqual(afterDelete.contacts.map(contact=>contact.name),['During Two']);
assert.deepEqual(afterDelete.callingImports.map(file=>file.name),['two.xlsx']);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM participant_links WHERE batch_id=?').get(duringId).n,0);
assert.equal((await req('owner',duringId,'import',duringImportA)).status,409);

const legacyDuring={team:'during',importId:'owner-during-legacy',fileName:'during.xlsx',rows:[
 {name:'Legacy During',phone:'9988776633',gender:'F','welcome call status':'Done','join in whatsapp':'Yes','assignment 1':'Yes','assignment 2':'Done'},
]};
assert.equal((await req('owner',duringId,'import',legacyDuring)).status,200);
const importedDuring=(await req('owner',duringId)).contacts.find(contact=>contact.name==='Legacy During');
assert.equal(importedDuring.kind,'unknown');
assert.equal(importedDuring.gender,'F');
assert.equal(importedDuring.welcome,true);
assert.equal(importedDuring.whatsappJoinStatus,'Yes');
assert.deepEqual(importedDuring.assignments,[false,false,false,false]);
