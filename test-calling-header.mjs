import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import{DatabaseSync}from'node:sqlite';import{readFileSync,readdirSync}from'node:fs';
import{page}from'./worker/page.js';import worker,{initial,rosterImportKey}from'./worker/index.js';import{createSqliteD1}from'./scripts/sqlite-d1.mjs';
const users=[{id:'head',role:'head',name:'Head Fixture',phone:'+1 202 555 0101',team:'mission'},{id:'other-head',role:'head',name:'Other team head',phone:'+1 202 555 0199',team:'during'},{id:'leader',role:'leader',name:'Leader Fixture',phone:'+1 202 555 0102',team:'mission'},{id:'member',role:'member',leader:'leader',name:'Member Fixture',phone:'+1 202 555 0103',team:'mission'}].map(u=>({...u,active:true}));
test('calling desk exposes the current scoped head, leader and member names and phone numbers',async()=>{
 const db=new DatabaseSync(':memory:');for(const f of readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+f,'utf8'));
 const root=initial('owner','owner@example.invalid');root.rosterImports={[rosterImportKey]:{}};root.users.push(...users);root.teamLocks={mission:false,during:false};root.contacts=[];db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
 const env={DB:createSqliteD1(db)},read=async uid=>{const r=await worker.fetch(new Request('https://paw.test/api/state',{headers:{'oai-authenticated-user-id':uid}}),env);assert.equal(r.status,200);return r.json()};
 try{const leader=await read('leader');assert.equal(leader.callingHeads.find(h=>h.id==='head').phone,users[0].phone);assert(!leader.callingHeads.some(h=>h.id==='other-head'));
 const member=await read('member');assert.equal(member.callingContext.member.phone,users[3].phone);assert.equal(member.callingContext.leader.phone,users[2].phone);assert.equal(member.callingContext.heads.find(h=>h.id==='head').phone,users[0].phone);assert(!JSON.stringify(member).includes(users[1].phone));}finally{db.close()}
});
test('desk header renders all three contacts, handles missing details and escapes profile text',()=>{
 const c={D:{me:{role:'owner'},users:structuredClone(users),callingHeads:[users[0]],batchName:'Synthetic PAW'},team:'mission',deskMember:'member',esc:v=>String(v).replace(/[<>&"]/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[k])),at:(_g,_h,e)=>e,tn:()=> 'Mission PAW Calling Team'};vm.createContext(c);vm.runInContext(page.split('\n').find(l=>l.startsWith('function callingSheetHeader(')),c);
 let html=c.callingSheetHeader();for(const u of [users[0],users[2],users[3]]){assert(html.includes(u.name));assert(html.includes(u.phone))}assert(!html.includes(users[1].phone));
 c.D.users.find(u=>u.id==='member').phone='';html=c.callingSheetHeader();assert(html.includes('Contact number not added'));c.deskMember='';html=c.callingSheetHeader();assert(html.includes('Select an ICL Member'));assert(html.includes('Not assigned yet'));
 c.deskMember='member';c.D.users.find(u=>u.id==='member').name='<img src=x onerror=alert(1)>';html=c.callingSheetHeader();assert(!html.includes('<img'));assert(html.includes('&lt;img'));
});
