import{testD1}from'./test-db.mjs';
import{DatabaseSync}from'node:sqlite';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import worker,{initial,rosterImportKey}from'./worker/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('./drizzle/0000_state.sql','utf8'));const env={DB:testD1(db)};let fixture=initial('owner','owner@test.in');fixture.rosterImports={[rosterImportKey]:{at:'test'}};db.prepare('INSERT INTO app_state (id,value,revision) VALUES (?,?,0)').run('main',JSON.stringify(fixture));let rev=0;
async function req(action,body={},uid='owner',email='owner@test.in'){const r=await worker.fetch(new Request('https://paw.test/api/'+(action?'action':'state'),{method:action?'POST':'GET',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':uid,'oai-authenticated-user-email':email},...(action?{body:JSON.stringify({action,revision:rev,...body})}:{})}),env);let x=await r.json();return{status:r.status,...x}}
async function post(a,b){let r=await req(a,b);assert.equal(r.status,200,JSON.stringify(r));rev++;return r}
let s=await req();assert.equal(s.me.role,'owner');
await post('user',{user:{name:'Leader',email:'leader@test.in',role:'leader',team:'during',leader:''}});s=await req();const l=s.users.find(x=>x.name==='Leader').id;
for(let i=1;i<=2;i++)await post('user',{user:{name:'Member '+i,email:'m'+i+'@test.in',role:'member',team:'during',leader:l}});s=await req();let [a,b]=s.users.filter(x=>x.role==='member');
const duringRows={team:'during',rows:[{name:'First',phone:'9999999901',kind:'first',region:'india'},{name:'Repeat',phone:'9999999902',kind:'repeater',region:'india'}]};
assert.equal((await req('import',duringRows)).status,403);
assert.equal((await req('allocate',{member:a.id,count:1,repeaters:false})).status,403);

// Locked data is withheld server-side, not just hidden in the interface.
let locked=await req(null,{},'m1','m1@test.in');assert.deepEqual(locked.contacts,[]);assert.deepEqual(locked.accessibleTeams,[]);assert.equal(locked.workshop,null);assert.equal(locked.users.length,1);assert.equal(locked.canManageLocks,false);
let lockedLeader=await req(null,{},'leader','leader@test.in');assert.equal(lockedLeader.contacts.length,0);assert.equal(lockedLeader.users.length,1);
assert.equal((await req('call',{id:'unavailable',status:'વાત થઈ'},'m1','m1@test.in')).status,403);
assert.equal((await req('teamLock',{team:'during',locked:false},'m1','m1@test.in')).status,403);
await post('user',{user:{id:'ankur',name:'Head',email:'head@test.in',role:'head',team:'both',leader:''}});
let head=await req(null,{},'head','head@test.in');assert.equal(head.contacts.length,0);assert.equal(head.canManageLocks,false);assert.deepEqual(head.accessibleTeams,[]);assert.equal((await req('teamLock',{team:'during',locked:false},'head','head@test.in')).status,403);
assert.equal((await req('teamLock',{team:'during',locked:false},'different-id','owner@test.in')).status,403);
await post('teamLock',{team:'during',locked:false});await post('import',duringRows);assert.equal((await req()).teamLocks.mission,true);
head=await req(null,{},'head','head@test.in');
assert.deepEqual(head.accessibleTeams,['during']);
assert.equal(head.contacts.length,2);
assert.equal((await req('allocate',{member:a.id,count:1,repeaters:false},'head','head@test.in')).status,403);
assert.equal((await req('transfer',{from:a.id,to:b.id},'head','head@test.in')).status,403);
assert.ok(head.users.every(user=>user.team==='during'||user.team==='both'));

await post('allocate',{member:a.id,count:1,repeaters:false});
await post('teamLock',{team:'during',locked:true});
assert.deepEqual((await req(null,{},'m1','m1@test.in')).contacts,[]);
assert.equal((await req('allocate',{member:a.id,count:1,kind:'repeater'})).status,403);
await post('teamLock',{team:'during',locked:false});
let m=await req(null,{},'m1','m1@test.in');assert.equal(m.contacts.length,1);assert.equal((await req('call',{id:m.contacts[0].id,status:'વાત થઈ',welcome:true,notes:'done',next:''},'owner','owner@test.in')).status,403);
let started=await req('callStart',{id:m.contacts[0].id},'m1','m1@test.in');assert.equal(started.status,200);rev++;
let call=await req('call',{id:m.contacts[0].id,status:'વાત થઈ',welcome:true,notes:'done',next:''},'m1','m1@test.in');assert.equal(call.status,200);rev++;
await post('assignments',{rows:[{phone:'9999999901',assignment:1}]});await post('transfer',{from:a.id,to:b.id});s=await req();assert.equal(s.contacts[0].member,b.id);assert.equal(s.contacts[0].assignments[0],true);assert.equal(s.contacts[0].calls,1);assert.equal((await req(null,{},'m1','m1@test.in')).status,403);let leader=await req(null,{},'leader','leader@test.in');assert.equal(leader.contacts.length,1);assert.equal(leader.contacts[0].welcome,true);
console.log('Passed: import, first-time allocation, member-only call update, completion import, transfer with preserved history, inactive access denied, leader visibility.');

await post('teamLock',{team:'during',locked:true});let closedAgain=await req(null,{},'m2','m2@test.in');assert.equal(closedAgain.contacts.length,0);await post('teamLock',{team:'during',locked:false});let reopened=await req(null,{},'m2','m2@test.in');assert.equal(reopened.contacts[0].calls,1);assert.equal(reopened.contacts[0].assignments[0],true);console.log('Passed: default locks, owner-only stable-ID control, head bypass, locked read/write denial and preserved records after reopening.');
let forms=await req();assert.equal(forms.assignmentTemplates.length,4);assert.equal(forms.assignmentTemplates[0].type,'profile');assert(forms.assignmentTemplates.slice(1).every(a=>a.type==='written'));
const profile={title:'Profile draft',instructions:'Sample instructions',questions:[{prompt:'Sample question',section:'strength',options:[1,2,3,4].map(i=>({text:'Option '+i,description:'Explanation '+i}))}]};
assert.equal((await req('assignmentTemplate',{id:1,language:'en',content:profile},'m2','m2@test.in')).status,403);assert.equal((await req('assignmentTemplate',{id:1,language:'en',content:profile},'head','head@test.in')).status,403);
await post('assignmentTemplate',{id:1,language:'en',content:profile});
await post('assignmentTemplate',{id:2,language:'hi',content:{title:'Written draft',instructions:'Instructions',questions:[{prompt:'Written question'}]}});
let bad=await req('assignmentTemplate',{id:2,language:'en',content:{title:'Bad options',questions:[{prompt:'Q',options:['a','b','c','d']}]}});assert.equal(bad.status,400);
bad=await req('assignmentTemplate',{id:1,language:'en',content:{...profile,questions:[{...profile.questions[0],options:[]}]}});assert.equal(bad.status,400);
forms=await req();assert.equal(forms.assignmentTemplates[0].content.en.questions[0].options.length,4);assert.equal(forms.assignmentTemplates[0].content.gu.questions.length,40);assert.equal(forms.assignmentTemplates[0].content.mr.questions.length,40);assert.equal(forms.assignmentTemplates[1].content.gu,undefined);assert.equal((await req(null,{},'m2','m2@test.in')).assignmentTemplates.length,0);assert.equal((await req(null,{},'head','head@test.in')).assignmentTemplates.length,0);
await post('teamLock',{team:'during',locked:true});assert.equal((await req(null,{},'m2','m2@test.in')).assignmentSetup,false);assert.equal((await req(null,{},'head','head@test.in')).assignmentTemplates.length,0);
console.log('Passed: 4 draft templates, owner-only editing, language isolation, profile 4-option validation, written-only assignments 2–4, draft privacy and phase locks.');
