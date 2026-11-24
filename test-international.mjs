import{testD1}from'./test-db.mjs';
import assert from'node:assert/strict';import{DatabaseSync}from'node:sqlite';import{readFileSync}from'node:fs';import worker,{initial,rosterImportKey,memberCallingRegion,participantCallingRegion,importScreenshotRoster}from'./worker/index.js';
let roster=initial('o','owner@test.in');importScreenshotRoster(roster);const mital=roster.users.find(u=>u.name==='Mital Doshi'&&u.team==='mission');assert.equal(memberCallingRegion(roster,mital),'international');assert.equal(participantCallingRegion({phone:'919999999999',country:'Canada'}),'international');assert.equal(participantCallingRegion({phone:'6599999999'}),'unknown');
const db=new DatabaseSync(':memory:');db.exec(readFileSync('./drizzle/0000_state.sql','utf8'));const env={DB:testD1(db)};let s=initial('owner','owner@test.in');s.rosterImports={[rosterImportKey]:{at:'test'}};s.teamLocks={mission:false,during:false};s.users.push(...[['i1','india','mission'],['i2','india','mission'],['x1','international','mission'],['x2','international','mission'],['dx','international','during']].map(([id,region,team])=>({id,name:id,email:id+'@test.in',role:'member',region,team,leader:'',active:true})),{id:'li',name:'International leader',role:'leader',region:'international',team:'mission',active:true},{id:'ll',name:'Other leader',role:'leader',region:'india',team:'mission',active:true},{id:'child',name:'International child',role:'member',team:'mission',leader:'li',active:true});db.prepare('INSERT INTO app_state (id,value,revision) VALUES (?,?,0)').run('main',JSON.stringify(s));
async function req(uid,action,body={}){const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const r=await worker.fetch(new Request('https://paw.test/api/'+(action?'action':'state'),{method:action?'POST':'GET',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':uid,'oai-authenticated-user-email':uid+'@test.in'},...(action?{body:JSON.stringify({action,revision,...body})}:{})}),env);return {status:r.status,...await r.json()}}
let r=await req('owner','import',{team:'mission',rows:[{name:'India participant',phone:'9990000001',country:'India'},{name:'Canada participant',phone:'9990000002',country:'Canada'},{name:'Unknown participant',phone:'9990000003'}]});assert.equal(r.status,200);assert.equal((await req('owner','allocate',{member:'i1',count:1})).status,200);let out=await req('owner');assert.equal(out.contacts.find(c=>c.country==='India').member,'i1');assert.equal(out.contacts.find(c=>c.country==='Canada').member,'');assert.equal((await req('owner','allocate',{member:'i1',count:1})).status,400);assert.equal((await req('owner','allocate',{member:'dx',count:1})).status,400);assert.equal((await req('owner','allocate',{member:'x1',count:1})).status,200);out=await req('owner');const canada=out.contacts.find(c=>c.country==='Canada'),india=out.contacts.find(c=>c.country==='India'),unknown=out.contacts.find(c=>c.region==='unknown');assert.equal(canada.member,'x1');assert.equal(unknown.member,'');assert.equal((await req('owner','allocate',{member:'x1',count:1})).status,400);assert.equal((await req('owner','transfer',{from:'x1',to:'i2'})).status,400);assert.equal((await req('owner','transfer',{from:'x1',to:'x2'})).status,200);assert.equal((await req('owner')).contacts.find(c=>c.id===canada.id).member,'x2');
assert.equal((await req('owner','user',{user:{id:'x2',name:'x2',email:'x2@test.in',role:'member',team:'mission',region:'india',leader:''}})).status,400);assert.equal((await req('owner','participantRegion',{id:india.id,country:'Canada',region:'international'})).status,200);assert.equal((await req('owner')).contacts.find(c=>c.id===india.id).member,'');assert.equal((await req('owner','participantRegion',{id:unknown.id,country:'India',region:'india'})).status,200);assert.equal((await req('owner','allocate',{member:'i1',count:1})).status,200);assert.equal((await req('owner')).contacts.find(c=>c.id===unknown.id).member,'i1');assert.equal((await req('owner','import',{team:'mission',rows:[{name:'Conflicting',phone:'9990000004',country:'Canada',region:'india'}]})).status,400);assert.equal((await req('owner','transfer',{from:'li',to:'ll'})).status,200);assert.equal((await req('owner')).users.find(u=>u.id==='child').region,'international');
assert.equal((await req('owner','allocate',{member:'x1',count:1,phase:'during',region:'international'})).status,400);
assert.equal((await req('owner','allocate',{member:'x1',count:1,phase:'mission',region:'india'})).status,400);
// During uses its own international pool and keeps repeaters opt-in.
assert.equal((await req('owner','import',{team:'during',rows:[
  {name:'International first',phone:'9990000051',country:'Kenya',kind:'first'},
  {name:'International repeater',phone:'9990000052',country:'Canada',kind:'repeater'},
  {name:'India first',phone:'9990000053',country:'India',kind:'first'},
]})).status,200);
assert.equal((await req('owner','allocate',{member:'dx',count:1})).status,200);
assert.equal((await req('owner','allocate',{member:'dx',count:1})).status,400);
const repeaterReport=await req('owner','allocate',{member:'dx',count:1,kind:'repeater'});
assert.equal(repeaterReport.status,200);
assert.deepEqual(repeaterReport.allocationReport,{
  region:'international',allocated:{first:0,repeater:1,unknown:0},remaining:{first:0,repeater:0,unknown:0},
});
out=await req('owner');
assert.deepEqual(out.allocationLedger.find(entry=>entry.report?.allocated.repeater===1).report,repeaterReport.allocationReport);
assert.equal(out.contacts.find(c=>c.name==='International first').member,'dx');
assert.equal(out.contacts.find(c=>c.name==='International repeater').member,'dx');
assert.equal(out.contacts.find(c=>c.name==='India first').member,'');
assert.equal((await req('owner','import',{team:'during',rows:[
  {name:'International first',phone:'9990000051',country:'Kenya',kind:'first',email:'Example@Example.test'},
]})).status,200);
const currentRoot=JSON.parse(db.prepare("SELECT value FROM app_state WHERE id='main'").get().value);
assert.equal(currentRoot.contacts.find(c=>c.name==='International first').registrationEmail,'example@example.test');
assert.equal((await req('dx')).contacts.find(c=>c.name==='International first').registrationEmail,undefined);
assert.equal((await req('owner','import',{team:'during',rows:[
  {name:'New participant',phone:'9990000054',country:'Kenya',kind:'first',email:'invalid-address'},
]})).status,400);

// A legacy mismatch cannot be used to start a call through the app.
s=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);s.contacts.find(c=>c.id===canada.id).member='i1';db.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=?').run(JSON.stringify(s),'main');assert.equal((await req('i1','callStart',{id:canada.id})).status,403);
console.log('Passed: international-only allocation and transfers, unknown countries held, country/group consistency, no phone-number guessing, phase isolation and preserved international roles after leader transfer.');

assert.equal((await req('owner','import',{team:'during',rows:[
  {name:'Mixed repeater',phone:'9990000061',country:'Canada',kind:'repeater'},
  {name:'Mixed first',phone:'9990000062',country:'Canada',kind:'first'},
  {name:'Unclassified',phone:'9990000063',country:'Canada'},
]})).status,200);
assert.equal((await req('owner','allocate',{member:'dx',count:3,kind:'both'})).status,400);
const mixed=await req('owner','allocate',{member:'dx',count:1,kind:'both'});
assert.equal(mixed.status,200);
assert.deepEqual(mixed.allocationReport,{
  region:'international',allocated:{first:1,repeater:0,unknown:0},remaining:{first:0,repeater:1,unknown:1},
});
const desk=await req('dx');
assert.equal(desk.contacts.find(contact=>contact.name==='Mixed first').kind,'first');
assert.equal(desk.contacts.find(contact=>contact.name==='International repeater').kind,'repeater');
assert.ok(!desk.contacts.some(contact=>contact.name==='Mixed repeater'||contact.name==='Unclassified'));
