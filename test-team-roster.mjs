import assert from 'node:assert/strict';import vm from 'node:vm';import {addTeamRoster} from './worker/team-roster.js';import {teamUI} from './worker/team-ui.js';import worker,{initial,rosterImportKey} from './worker/index.js';import {DatabaseSync} from 'node:sqlite';import {testD1} from './test-db.mjs';import {readFileSync} from 'node:fs';
let id=0;const rows=[{ref:'a',name:'Test Leader',role:'leader',region:'india'},{ref:'b',name:'Test Member',phone:'7000000000',country:'India',role:'member',region:'india',leader:'a'},{ref:'c',name:'Global Leader',role:'leader',region:'international'},{ref:'d',name:'Global Member',role:'member',region:'international',leader:'c'}];let s={users:[]};assert.throws(()=>addTeamRoster(s,{team:'mission',rows},()=>String(++id)));assert.equal(s.users.length,0);assert.deepEqual(addTeamRoster(s,{team:'mission',rows,reviewed:true},()=>String(++id)),{added:4,skipped:0});assert.equal(s.users[1].leader,s.users[0].id);assert.equal(s.users[3].region,'international');assert.equal(s.users[1].phone,'7000000000');assert.deepEqual(addTeamRoster(s,{team:'mission',rows,reviewed:true},()=>String(++id)),{added:0,skipped:4});const before=JSON.stringify(s);assert.throws(()=>addTeamRoster(s,{team:'mission',rows:[...rows,{ref:'bad',role:'member',name:'Bad',region:'india',leader:'c'}],reviewed:true},()=>String(++id)));assert.equal(JSON.stringify(s),before);assert.throws(()=>addTeamRoster(s,{team:'mission',rows:[{...rows[0],name:'ગુજરાતી'}],reviewed:true},()=>String(++id)));assert.throws(()=>addTeamRoster(s,{team:'mission',rows:[{...rows[0],role:'owner'}],reviewed:true},()=>String(++id)));
const ctx={D:{teamLocks:{mission:false,during:false},users:[]},at:(g,h,e)=>e};vm.createContext(ctx);vm.runInContext(teamUI,ctx);
// Synthetic TSV models two spreadsheet columns; nothing is user data.
const cells=[ [60,10,'Alpha Leader'],[60,30,'Name'],[200,30,'Phone Number'],[60,50,'Alice Member'],[200,50,'7000000000'],[60,90,'Beta Leader'],[60,110,'Name'],[200,110,'Phone Number'],[60,130,'Bob Member'],[200,130,'7000000001'],[380,10,'Global Leader (International)'],[380,30,'Name'],[520,30,'Phone Number'],[380,50,'Global Member'],[520,50,'12345678901'] ];const tsv='level\tpage\tblock\tpar\tline\tword\tleft\ttop\twidth\theight\tconf\ttext\n'+cells.map(([x,y,t])=>['5',1,1,1,1,1,x,y,t==='Name'?40:100,12,95,t].join('\t')).join('\n');const draft=ctx.rosterFromOcr(tsv);assert.equal(draft.length,6);assert.equal(draft.filter(x=>x.role==='leader').length,3);assert.equal(draft[1].leader,draft[0].ref);assert.equal(draft[3].leader,draft[2].ref);assert.equal(draft[5].region,'international');assert.equal(draft[5].leader,draft[4].ref);
// Region labels may sit above a leader, wrap below the name, or follow the header.
// Every member inherits that team's group; it must not leak to the next team/column.
{
 const makeTsv=cells=>tsv.split('\n')[0]+'\n'+cells.map(([x,y,t])=>['5',1,1,1,1,1,x,y,t==='Name'?40:100,12,95,t].join('\t')).join('\n');
 for(const label of ['International','(International)','lnternational','Internatlonal']){
  for(const layout of ['above','wrapped','below-header']){
   const title=layout==='above'?[[60,10,label],[60,30,'Global Leader'],[60,50,'Name']]:layout==='wrapped'?[[60,10,'Global Leader'],[60,30,label],[60,50,'Name']]:[[60,10,'Global Leader'],[60,30,'Name'],[60,50,label]];
   const parsed=ctx.rosterFromOcr(makeTsv([...title,[60,70,'Global Member'],[60,110,'India Leader'],[60,130,'Name'],[60,150,'India Member'],[380,10,'Other Leader'],[380,30,'Name'],[380,50,'Other Member']]));
   assert.equal(parsed.length,6,layout+' '+label);
   assert.equal(parsed.find(x=>x.name==='Global Leader').region,'international');
   assert.equal(parsed.find(x=>x.name==='Global Member').region,'international');
   assert.equal(parsed.find(x=>x.name==='India Member').region,'india');
   assert.equal(parsed.find(x=>x.name==='Other Member').region,'india');
   const saved={users:[]};addTeamRoster(saved,{team:'during',rows:parsed,reviewed:true},()=>String(++id));
   assert.equal(saved.users.find(x=>x.name==='Global Member').region,'international');
  }
 }
 const inline=ctx.rosterFromOcr(makeTsv([[60,10,'Global Leader (lnternational)'],[60,30,'Name'],[60,50,'Global Member']]));
 assert.equal(inline.length,2);assert.equal(inline[0].name,'Global Leader');assert.equal(inline[1].region,'international');
}
// Grid marks are ignored; a real name with an incomplete phone stays in the review draft.
const noisyCells=[
 [60,10,'Jignesh bhai'],[60,30,'Name'],[180,30,'Phone Number'],
 [60,50,'Hemant ['],[180,50,'7000000001'],
 [60,68,'E——'],[60,86,'ET'],[60,104,'SSS'],[60,122,'Incomplete'],[180,122,'70000001'],
 [380,10,'Karma bhai'],[380,30,'Name'],[500,30,'Phone Number'],
 [380,50,'Pratham bhai'],[500,50,'7000000002'],[380,68,'SSS ——']
];
const noisyTsv=tsv.split('\n')[0]+'\n'+noisyCells.map(([x,y,t])=>['5',1,1,1,1,1,x,y,40,12,95,t].join('\t')).join('\n');
assert.equal(JSON.stringify(ctx.rosterFromOcr(noisyTsv).map(({name,role,phone})=>[name,role,phone])),
 JSON.stringify([['Jignesh bhai','leader',''],['Hemant','member','7000000001'],['Incomplete','member',''],['Karma bhai','leader',''],['Pratham bhai','member','7000000002']]));
// Large image drafts retain all recognized people, even with blank, weak or incomplete phones.
{
 const cells=[[60,10,'Large Leader'],[60,30,'Name'],[200,30,'Phone Number']];
 const letters=n=>String.fromCharCode(65+Math.floor(n/26))+String.fromCharCode(65+n%26);
 for(let n=0;n<120;n++){
  cells.push([60,50+n*20,'Member '+letters(n),n%3===0?55:95]);
  if(n%3!==0)cells.push([200,50+n*20,n%3===1?'70000001':'7000000000',95]);
 }
 const input=tsv.split('\n')[0]+'\n'+cells.map(([x,y,t,confidence=95])=>[5,1,1,1,1,1,x,y,t==='Name'?40:100,12,confidence,t].join('\t')).join('\n');
 const all=ctx.rosterFromOcr(input);assert.equal(all.length,121);assert.equal(all.filter(x=>x.role==='member').length,120);
 assert.equal(all.filter(x=>x.ocrReview).length,80);assert(all.slice(1).every(x=>x.leader===all[0].ref));
 const saved={users:[]};addTeamRoster(saved,{team:'mission',rows:all,reviewed:true},()=>String(++id));assert.equal(saved.users.length,121);
 const elements={teamDraftRows:{innerHTML:''},saveTeamDraft:{},teamReviewed:{checked:true}},ui={D:{users:[]},$:key=>elements[key],esc:value=>String(value??''),at:(g,h,e)=>e,role:{leader:'Leader',member:'Member'},regionName:x=>x};vm.createContext(ui);vm.runInContext(teamUI,ui);ui.input=all;
 vm.runInContext('teamDraft=input;renderTeamDraft()',ui);
 assert.equal((elements.teamDraftRows.innerHTML.match(/aria-label="Name row /g)||[]).length,121);
 assert(elements.teamDraftRows.innerHTML.includes('Name row 121'));assert(elements.teamDraftRows.innerHTML.includes('Add Leader'));assert(elements.teamDraftRows.innerHTML.includes('Add Member'));assert(elements.teamDraftRows.innerHTML.includes('Phone needs checking'));
 vm.runInContext("addTeamDraftRow('member')",ui);assert.equal(vm.runInContext('teamDraft.length',ui),122);assert.equal(elements.teamReviewed.checked,false);
 vm.runInContext('removeTeamDraft(121)',ui);assert.equal(vm.runInContext('teamDraft.length',ui),121);
}
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_state.sql','utf8'));const state=initial('owner','owner@test.in');state.rosterImports={[rosterImportKey]:{at:'test'}};state.users.push({id:'head',name:'Head',role:'head',active:true,team:'both'});db.prepare('INSERT INTO app_state VALUES (?,?,0)').run('main',JSON.stringify(state));const env={DB:testD1(db)};async function post(uid,body){const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const r=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','oai-authenticated-user-id':uid},body:JSON.stringify({action:'teamRoster',revision,...body})}),env);return{status:r.status,body:await r.json()}}
assert.equal((await post('head',{team:'mission',rows,reviewed:true})).status,403);assert.equal((await post('owner',{team:'mission',rows,reviewed:true})).status,200);const stored=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);assert.equal(stored.users.find(u=>u.name==='Test Member').phone,'7000000000');assert.equal(stored.users.find(u=>u.name==='Test Member').country,'India');assert.equal(stored.contacts.length,0);const bad=await post('owner',{team:'during',rows:[rows[1]],reviewed:true});assert.equal(bad.status,400);assert.equal(JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value).users.length,stored.users.length);
const secondHead={name:'Mission Head Two',email:'head-two@test.in',role:'head',team:'mission'};
assert.equal((await post('head',{action:'user',user:secondHead})).status,403);
assert.equal((await post('owner',{action:'user',user:secondHead})).status,200);
const current=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
assert.deepEqual(current.users.filter(u=>u.role==='head'&&u.active&&(u.team==='mission'||u.team==='both')).map(u=>u.name),[...stored.users.filter(u=>u.role==='head'&&u.active&&(u.team==='mission'||u.team==='both')).map(u=>u.name),'Mission Head Two']);
for (const file of ['tesseract.min.js','worker.min.js','tesseract-core-lstm.wasm.js','eng.traineddata.gz']) {
 const r=await worker.fetch(new Request('https://paw.test/ocr/v2/'+file),env);
 assert.equal(r.status,200);
 assert.equal(r.headers.get('Content-Encoding'),null);
 const bytes=Buffer.from(await r.arrayBuffer());
 assert(bytes.length>1000);
 if(file.endsWith('.js'))new vm.Script(bytes.toString('utf8'));
 else assert.deepEqual([...bytes.subarray(0,2)],[0x1f,0x8b]);
}
console.log('Passed: owner-only atomic bulk roster, idempotent duplicates, manual role/leader mapping, country groups, English names, two-column screenshot parsing and self-hosted OCR assets.');
// The saved view reads the same persistent users for image and manual creation.
{
const c={owner:()=>true,team:'mission',D:{batchName:'PAW 30',users:[{id:'h1',name:'Mission Head',role:'head',team:'mission',active:true},{id:'h2',name:'Shared Head',role:'head',team:'both',active:true},{id:'h3',name:'During Head',role:'head',team:'during',active:true},{id:'l1',name:'First Leader',role:'leader',team:'mission',active:true,country:'India',phone:'7000000000'},{id:'l2',name:'Second Leader',role:'leader',team:'mission',active:true},{id:'m1',name:'Member Under First',phone:'7000000001',role:'member',team:'mission',leader:'l1',active:true},{id:'m2',name:'Member Under Second',role:'member',team:'mission',leader:'l2',active:true},{id:'old',name:'Inactive Person',role:'member',team:'mission',leader:'l1',active:false},{id:'during',name:'Other Phase',role:'member',team:'during',leader:'l1',active:true},{id:'loose',name:'No Leader Yet',role:'member',team:'mission',active:true}]},esc:x=>String(x??''),at:(g,h,e)=>e,tn:()=> 'Mission',regionName:()=> 'India',callingRegion:()=> 'india',role:{leader:'Leader',member:'Member'}};vm.createContext(c);vm.runInContext(teamUI,c);const html=c.savedTeamBoard();assert(html.includes('PAW 30'));assert.match(html,/ICL Heads \(2\)/);assert(html.includes('Mission Head'));assert(html.includes('Shared Head'));assert(!html.includes('During Head'));assert(html.includes('Add ICL Head'));const cards=html.match(/<details class="saved-team">[\s\S]*?<\/details>/g);assert.equal(cards.length,2);assert(cards[0].includes('Member Under First'));assert(!cards[0].includes('Member Under Second'));assert(cards[1].includes('Member Under Second'));assert(!cards[1].includes('Member Under First'));assert(html.includes('7000000001'));assert(html.includes('No Leader Yet'));assert(html.includes('Inactive Person'));assert(html.includes('Removed teams / members'));assert(!html.includes('Other Phase'));c.owner=()=>false;assert.equal(c.savedTeamBoard(),'');
}
// Manual count cannot remain at one when the owner requests five members.
{
const c={at:(g,h,e)=>e,toast:()=>{},teamCountries:()=>['India'],teamBuilder:()=>{}};vm.createContext(c);vm.runInContext(teamUI,c);vm.runInContext("teamBuilder=()=>{};manualLeader={name:'Leader',phone:'7000000000',country:'India'};manualCount=5;manualMembers=[{name:'Only One',phone:'7000000001',country:'India'}];manualStep=2",c);assert.equal(vm.runInContext('manualMembersNext()',c),false);assert.equal(vm.runInContext('manualStep',c),2);vm.runInContext('setManualCount(5)',c);assert.equal(vm.runInContext('manualMembers.length',c),5);assert.equal(vm.runInContext('manualMembersNext()',c),false);vm.runInContext("manualMembers=Array.from({length:5},(_,i)=>({name:'Member '+i,phone:'700000000'+i,country:'India'}))",c);assert.equal(vm.runInContext('manualMembersNext()',c),true);
const fresh={users:[]};assert.throws(()=>addTeamRoster(fresh,{team:'mission',rows:rows.slice(0,2),reviewed:true,expectedMembers:5},()=>String(++id)));assert.equal(fresh.users.length,0);
}
// The allocation form reveals one step at a time and never mixes leaders' members.
{
let html='';const elements=new Map(),c={D:{teamLocks:{mission:false,during:false},users:[{id:'a',name:'Alpha Leader',role:'leader',team:'mission',active:true},{id:'b',name:'Beta Leader',role:'leader',team:'mission',active:true},{id:'m',name:'Alpha Member',role:'member',team:'mission',leader:'a',active:true},{id:'n',name:'Beta Member',role:'member',team:'mission',leader:'b',active:true}]},owner:()=>true,previewRole:'',team:'mission',at:(g,h,e)=>e,esc:String,regionName:()=> 'India',callingRegion:()=> 'india',modal:x=>{html=x},$:id=>{if(!elements.has(id))elements.set(id,{});return elements.get(id)}};vm.createContext(c);vm.runInContext(teamUI,c);c.openLeaderAllocation('master');assert(html.includes('allocationLeader'));assert(!html.includes('allocationMember'));assert(!html.includes('name="count"'));c.chooseAllocationLeader('a');assert(html.includes('Alpha Member'));assert(!html.includes('Beta Member'));assert(!html.includes('name="count"'));c.chooseAllocationMember('m');assert(html.includes('name="count"'));assert(!html.includes('name="repeaters"'));c.chooseAllocationLeader('b');assert(!html.includes('Alpha Member'));assert(!html.includes('name="count"'));
}
// Whole-team removal is owner-only, atomic, and preserves assigned work.
{
 const current=()=>JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
 const leader=current().users.find(x=>x.role==='leader'&&x.active&&x.team==='mission');
 const child=current().users.find(x=>x.role==='member'&&x.leader===leader.id&&x.active);
 assert(leader&&child);
 assert.equal((await post('head',{action:'teamRemove',id:leader.id})).status,403);
 const before=current();before.contacts.push({id:'protected',member:child.id,team:'mission',name:'Assigned',phone:'7000000099'});
 db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(before),'main');
 assert.equal((await post('owner',{action:'teamRemove',id:leader.id})).status,400);
 assert.equal(current().users.find(x=>x.id===leader.id).active,true);
 before.contacts=[];db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(before),'main');
 assert.equal((await post('owner',{action:'teamRemove',id:leader.id})).status,200);
 const after=current();assert.equal(after.users.find(x=>x.id===leader.id).active,false);assert.equal(after.users.find(x=>x.id===child.id).active,false);
 assert.equal(after.users.length,before.users.length);
 assert(after.users.filter(x=>x.id!==leader.id&&x.leader!==leader.id&&x.active).length>0);
 console.log('Passed: owner-only whole-team removal, assigned-work guard, retained records and unaffected other teams.');
}

// Removed teams restore the same IDs and links; creation remains available after refresh.
{
 const current=()=>JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
 const before=current(),leader=before.users.find(x=>x.role==='leader'&&!x.active),children=before.users.filter(x=>x.role==='member'&&x.leader===leader.id);
 assert(leader&&children.length);
 assert.equal((await post('head',{action:'teamRestore',id:leader.id})).status,403);
 assert.equal((await post('owner',{action:'teamRestore',id:leader.id})).status,200);
 const restored=current();assert(restored.users.find(x=>x.id===leader.id).active);assert(children.every(x=>restored.users.find(p=>p.id===x.id).active));assert.equal(restored.users.length,before.users.length);assert.equal(JSON.stringify(restored.contacts),JSON.stringify(before.contacts));
 assert.equal((await post('owner',{action:'teamRestore',id:leader.id})).status,404);
 const batch=initial('owner','owner@test.in');batch.batchName='Isolated';batch.rosterImports={[rosterImportKey]:{}};const root=current();root.batches={isolated:batch};db.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=?').run(JSON.stringify(root),'main');
 const revision=db.prepare('SELECT revision FROM app_state').get().revision;
 const result=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','X-Paw-Batch':'isolated','oai-authenticated-user-id':'owner'},body:JSON.stringify({action:'teamRoster',team:'mission',rows:rows.slice(0,2),reviewed:true,revision})}),env);assert.equal(result.status,200);
 for(let n=0;n<2;n++){const response=await worker.fetch(new Request('https://paw.test/api/state',{headers:{'X-Paw-Batch':'isolated','oai-authenticated-user-id':'owner'}}),env);assert.equal(response.status,200);const state=await response.json();assert.equal(state.batchId,'isolated');assert.equal(state.users.filter(x=>x.active&&['leader','member'].includes(x.role)).length,2)}
 const context={owner:()=>true,previewRole:'',view:'contacts',activeBatch:'isolated',team:'mission'};vm.createContext(context);vm.runInContext(teamUI,context);assert.equal(context.canCreateTeam(),true);context.view='desk';assert.equal(context.canCreateTeam(),false);
 const board={D:{users:before.users},team:leader.team,at:(g,h,e)=>e,esc:String,role:{leader:'Leader',member:'Member'}};vm.createContext(board);vm.runInContext(teamUI,board);assert(board.removedTeamBoard().includes('Restore'));assert(board.removedTeamBoard().includes(leader.name));
}
// Multiple manual leaders are staged, reviewed and saved atomically in the selected batch.
{
 const elements=new Map(),c={owner:()=>true,previewRole:'',view:'contacts',activeBatch:'main',team:'mission',D:{batchName:'Multi Leader Fixture',users:[]},at:(g,h,e)=>e,esc:x=>String(x??''),tn:()=> 'Mission',toast:()=>{},modal:html=>{c.html=html},$:key=>{if(!elements.has(key))elements.set(key,{style:{}});return elements.get(key)}};
 vm.createContext(c);vm.runInContext(teamUI,c);vm.runInContext("teamCountries=()=>['India'];manualStep=3;manualLeader={name:'First Leader',phone:'7000000001',country:'India'};manualMembers=[{name:'First Member',phone:'7000000002',country:'India'}];manualCount=1",c);
 assert.equal(c.queueManualTeam(),true);assert.equal(vm.runInContext('manualTeams.length',c),1);assert.equal(vm.runInContext('manualStep',c),1);
 vm.runInContext("manualLeader={name:'Second Leader',phone:'7000000003',country:'India'};manualMembers=[{name:'Second Member',phone:'7000000004',country:'India'}];manualCount=1;manualStep=3;teamBuilder()",c);
 assert(c.html.includes('Add another Leader and Members'));assert(c.html.includes('First Leader'));assert(c.html.includes('Second Leader'));assert(c.html.includes('teamSaveError'));
 let sent;c.save=async(action,payload)=>{sent={action,...payload};return false};assert.equal(await c.confirmManualTeam(),false);assert.equal(vm.runInContext('manualTeams.length',c),1);assert.equal(vm.runInContext('manualStep',c),3);
 const fresh={users:[]};assert.deepEqual(addTeamRoster(fresh,sent,()=>String(++id)),{added:4,skipped:0});assert.equal(fresh.users[1].leader,fresh.users[0].id);assert.equal(fresh.users[3].leader,fresh.users[2].id);
 const incomplete=JSON.parse(JSON.stringify(sent));incomplete.rows.pop();assert.throws(()=>addTeamRoster({users:[]},incomplete,()=>String(++id)),/every leader/);
 c.save=async()=>true;assert.equal(await c.confirmManualTeam(),true);assert(c.html.includes('Team saved'));assert(c.html.includes('2 Leaders'));assert(c.html.includes('View saved team'));assert(c.html.includes('Add another Leader and Members'));assert.equal(vm.runInContext('manualTeams.length',c),0);
 const root=JSON.parse(db.prepare('SELECT value FROM app_state').get().value);root.batches.multi={...initial('owner','owner@test.in'),batchName:'Multi',rosterImports:{[rosterImportKey]:{}}};db.prepare('UPDATE app_state SET value=?,revision=revision+1').run(JSON.stringify(root));const revision=db.prepare('SELECT revision FROM app_state').get().revision;
 const response=await worker.fetch(new Request('https://paw.test/api/action',{method:'POST',headers:{Origin:'https://paw.test','Content-Type':'application/json','X-Paw-Batch':'multi','oai-authenticated-user-id':'owner'},body:JSON.stringify({...sent,revision})}),env);assert.equal(response.status,200);
 for(let i=0;i<3;i++){const r=await worker.fetch(new Request('https://paw.test/api/state',{headers:{'X-Paw-Batch':'multi','oai-authenticated-user-id':'owner'}}),env),x=await r.json();assert.equal(r.status,200);assert.equal(x.users.filter(p=>p.active&&p.role==='leader').length,2);assert.equal(x.users.filter(p=>p.active&&p.role==='member').length,2)}
}
