import {dailyVideo} from './daily-video.js';
import {hydrateCallingRuntime,serializeCallingRoot} from './calling-runtime.js';
import {memberCallingSnapshot,callingSnapshotMetrics} from './calling-state.js';
export {callingSnapshotMetrics};
import {persistCallWrite} from './call-writes.js';
import {mergeCflRegistrations,syncCflRegistrations,fetchCflFeed,connectCflBatch,cflBatchSummary,persistCflRoot,removeCflBatchData} from './cfl-sync.js';
import {coachForLifeLogo} from './coach-for-life-logo.js';
import {pawTeamHubLogo} from './paw-team-hub-logo.js';
import {homeShortcutAsset} from './home-shortcut.js';
import {changeBlessings,blessingStandings,blessingPublic,personalBlessing,blessingInvite,blessingReferralPath,blessingCongratulations} from './blessings.js';
import {spreadsheetAssets} from './spreadsheet-assets.js';
import {backupExport} from './backup.js';
import {staffRosterService} from './staff-roster-import.js';
import {participantApi,workshopStaffApi,assignmentTemplates,assignmentOneDemo,assignmentLanguageCodes} from './workshop-system.js';
import {resolveMemberSession,memberAuthPublic,memberAccountsOwner,memberAuthBootstrap,memberLogoutResponse,staffPlacementOptions,createBatchPassword,sealBatchRolePassword,liveMemberBatch,batchMemberAccess,memberBatchActive,initializeBatchMemberAccess,staffBatchAllowed,accountForMember,resolveOwnerSession,ownerPasswordAuth} from './member-auth.js';
import {ocrAssets} from './ocr-assets.js';
import {addTeamRoster} from './team-roster.js';
import {page} from './page.js';
import {masterIngest,masterOwnerApi,masterSummary,masterManagedContacts,masterLedger,persistMasterChanges,missionNumberUsage} from './master.js';
import {CFL_SOURCES,readCflCache,refreshCflCache,cflEventBoard} from './events.js';
import {chartAssets} from './chart-assets.js';
const OWNER='owner';
export const screenshotRoster={"mission": [{"leader": "Prakash Patel", "members": ["Ragini Patel", "Rudraksh Aswar", "Rupal Parekh", "Sanjay Ujaliya", "Shivani"]}, {"leader": "Bela Shah", "members": ["Shubhangi Patil", "Shyam Lal Ram", "Tripti Pundhir", "Vikas Sahu", "Sujata Tushar Bhayde", "Shital Tadvi"]}, {"leader": "Dhara Panchal", "members": ["Ganesham", "Komal Prakash Sathe", "Mona Ji", "Nisha Bharti Singh", "Pintuben Mukeshbhai Ahir"]}, {"leader": "Amit Kumar", "members": ["Aarya", "Amaresh Acharya", "Aruna Gatagat", "Manek Patel"]}, {"leader": "Manek Patel", "members": ["Azmat Kaish", "Chandrakala Maheshwari", "CHHOTELAL RAMAVADH DUBEY", "Prakash Patel"]}, {"leader": "Falguni Kapadia (International)", "members": ["Zankhana Maheta", "Shital Gajipara", "Alka Shinde", "Mital Doshi", "Monika"]}], "during": [{"leader": "Sagar Patoliya", "members": ["Pintuben Mukeshbhai Ahir", "Komal Prakash Sathe"]}, {"leader": "Anjali Singh", "members": ["Meena Khivesara", "Ganesham", "Rupal Parekh"]}, {"leader": "Babu Bhai", "members": ["Ragini Patel", "Kapil Sharma", "Sanjay Ujaliya", "Amit Kumar"]}, {"leader": "Rina Patel", "members": ["Aruna Gatagat", "Vaishali Sachin Sonawani", "Chandrakala Maheshwari", "Bela Shah"]}, {"leader": "Ashwin Hapaliya", "members": ["Mona", "Prakash Patel", "Godawari Vishram Shegokar"]}, {"leader": "Ragini Patel", "members": ["Sujata Tushar Bhayde", "Kunjesh Vithalani", "Milind Bhagat", "Aparna Singade", "Radha Deshpande"]}, {"leader": "Falguni Kapadia (International)", "members": ["Monika Patel", "Mital Doshi", "Shital Gajipara"]}]};
export const rosterImportKey='paw29-user-screenshots-v1';
export function importScreenshotRoster(s,now=new Date().toISOString()){
 if(s.rosterImports?.[rosterImportKey])return false;
 const normalized=n=>String(n).trim().toLowerCase().replace(/\s+/g,' ');
 let added=0;
 const ensure=(name,role,team,leader='')=>{let existing=s.users.find(u=>u.team===team&&u.role===role&&normalized(u.name)===normalized(name));if(existing){if(role==='member'&&!existing.leader)existing.leader=leader;return existing}const u={id:crypto.randomUUID(),name,email:'',role,team,leader,active:true};s.users.push(u);added++;return u};
 for(const [team,groups]of Object.entries(screenshotRoster)){for(const group of groups){const leader=ensure(group.leader,'leader',team);for(const name of group.members)ensure(name,'member',team,leader.id)}}
 s.rosterImports={...s.rosterImports,[rosterImportKey]:{at:now,added,source:'Owner-provided PAW 29 roster screenshots'}};
 s.history.push({at:now,by:s.users.find(u=>u.id===s.owner)?.name||'Owner',note:'Mission PAW / During PAW : Screenshot મુજબ Leader–Memberની યાદી ઉમેરી ('+added+')'});
 return true
}
export function initial(uid,email){return {owner:uid,teamLocks:{mission:true,during:true},users:[{id:uid,name:'Owner',email,role:OWNER,team:'both',leader:'',active:true},{id:'ankur',name:'Ankur Bharadwaj',email:'',role:'head',team:'both',leader:'',active:true},{id:'roopa',name:'Roopa Ben',email:'',role:'incharge',team:'both',leader:'',active:true}],contacts:[],history:[],workshop:{name:'PAW Workshop',dates:['','','','']}}}
export function normalizeDefaultStaffNames(root){let changed=false;const defaults={'અંકુરભાઈ':'Ankur Bharadwaj','अंकुरभाई':'Ankur Bharadwaj','રૂપાબેન':'Roopa Ben','रूपाबेन':'Roopa Ben'};for(const batch of Object.values({main:root,...root.batches})){for(const user of batch.users||[]){if(defaults[user.name]&&['head','incharge'].includes(user.role)){user.name=defaults[user.name];changed=true}}}return changed}
export function memberCallingRegion(s,u){if(['india','international'].includes(u?.region))return u.region;const leader=s.users.find(x=>x.id===u?.leader);if(['india','international'].includes(leader?.region))return leader.region;return /international/i.test(u?.name||'')||/international/i.test(leader?.name||'')?'international':'india'}
export function countryRegion(country){const n=String(country||'').trim().toLowerCase();if(!n||['unknown','unconfirmed','n/a','na'].includes(n))return 'unknown';return ['india','in','bharat','ભારત','भारत','ઇન્ડિયા'].includes(n)?'india':'international'}
export function participantCallingRegion(c){return ['india','international'].includes(c?.region)?c.region:countryRegion(c?.country)}
function checkedRegion(region,country){region=String(region||'').trim().toLowerCase();if(!['','unknown','india','international'].includes(region))fail('Calling group India અથવા International પસંદ કરો.');const inferred=countryRegion(country);if(region&&region!=='unknown'&&inferred!=='unknown'&&region!==inferred)fail('દેશ અને Calling group મેળ ખાતા નથી.');return region&&region!=='unknown'?region:inferred}
export function callingPhoneKey(c){const digits=String(c.phone||'').replace(/\D/g,'');return participantCallingRegion(c)==='india'&&digits.length===10?'91'+digits:digits}
function allMissionContacts(root){return Object.values({main:root,...root.batches}).flatMap(b=>b.contacts||[]).filter(c=>c.team==='mission')}
export function teamLocks(s){return {mission:s.teamLocks?.mission!==false,during:s.teamLocks?.during!==false}}
export function canAccess(s,u,t){return (u.role==='owner'||!teamLocks(s)[t])&&(u.team==='both'||u.team===t)}
export function visible(s,u){const people=s.users.filter(p=>p.active&&p.role==='member'&&(u.team==='both'||p.team===u.team)&&p.leader===u.id).map(p=>p.id);return s.contacts.filter(c=>canAccess(s,u,c.team)).filter(c=>u.role==='owner'||u.role==='incharge'||(u.role==='head'&&(u.team==='both'||c.team===u.team))||(u.role==='leader'&&people.includes(c.member)&&(u.team==='both'||c.team===u.team))||(u.role==='member'&&c.member===u.id&&c.team===u.team))}
const json=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
function fail(message,status=400){throw Object.assign(new Error(message),{status})}
const str=(v,n=500)=>String(v??'').trim().slice(0,n);
const teams=['mission','during'];const roles=['owner','head','leader','member','incharge'];const statuses=['બાકી','વાત થઈ','ફરી કૉલ','જવાબ નથી','રસ નથી','Registered'];
export function memberCallingContext(s,u,batchId){if(u.role!=='member')return null;const member=s.users.find(x=>x.id===u.id&&x.active&&x.role==='member');if(!member)return null;const leader=s.users.find(x=>x.id===member.leader&&x.active&&x.role==='leader'&&x.team===member.team);return {batchId,batchName:s.batchName||'PAW 29',team:member.team,member:{id:member.id,name:member.name,phone:member.phone||''},leader:leader?{id:leader.id,name:leader.name,phone:leader.phone||''}:null,heads:s.users.filter(x=>x.active&&x.role==='head'&&(x.team==='both'||x.team===member.team)).map(x=>({id:x.id,name:x.name,phone:x.phone||''}))}}
async function purgeArchivedBatch(env,root,batchId,revision,actor,confirmation){
 const batch=root.batches?.[batchId];
 if(!batch||batchId==='main')fail('Only an added batch can be permanently deleted.',404);
 if(!batch.archivedAt)fail('Remove this batch before permanently deleting it.',409);
 const name=batch.batchName||'PAW 29';
 if(confirmation!==name)fail('Type the exact batch name to confirm permanent deletion.');
 const keys=(await env.DB.prepare('SELECT object_key FROM workshop_files WHERE batch_id=?').bind(batchId).all()).results.map(row=>row.object_key);
 if(keys.length&&!env.FILES)fail('File storage is unavailable. Try again before deleting this batch.',503);
 root.calledRetiredMissionNumbers=missionNumberUsage({contacts:batch.contacts,calledRetiredMissionNumbers:root.calledRetiredMissionNumbers},true);
 delete root.batches[batchId];
 if(root.memberLiveBatch===batchId)root.memberLiveBatch=null;if(root.batchMemberAccess)delete root.batchMemberAccess[batchId];
 if(root.allocationHistory)root.allocationHistory=root.allocationHistory.filter(entry=>entry.batchId!==batchId);
 root.history=[...(root.history||[]),{at:new Date().toISOString(),by:actor,note:'Permanently deleted batch '+name+'.'}].slice(-1000);
 const token=crypto.randomUUID();
 root.masterWriteToken=token;
 const guard="EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)";
 const cleanup=(sql,...params)=>env.DB.prepare(sql+' AND '+guard).bind(...params,revision+1,token);
 const first=env.DB.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main' AND revision=?").bind(serializeCallingRoot(root),revision);
 const statements=[first,
  cleanup('DELETE FROM member_sessions WHERE batch_id=?',batchId),
  cleanup('DELETE FROM staff_account_memberships WHERE batch_id=?',batchId),
  cleanup(`UPDATE member_accounts AS a SET (batch_id,member_id)=(SELECT m.batch_id,m.member_id FROM staff_account_memberships m WHERE m.account_id=a.id ORDER BY m.linked_at DESC,m.batch_id,m.member_id LIMIT 1)
   WHERE a.batch_id=? AND EXISTS(SELECT 1 FROM staff_account_memberships m WHERE m.account_id=a.id)`,batchId),
  cleanup('DELETE FROM member_sessions WHERE account_id IN(SELECT id FROM member_accounts WHERE batch_id=?)',batchId),
  cleanup('DELETE FROM member_accounts WHERE batch_id=?',batchId),
  cleanup(`UPDATE master_assignments SET member_id='',member_name='',leader_name='',assigned_by='',
   record_json=json_set('{}','$.calls',CASE WHEN COALESCE(json_extract(record_json,'$.calls'),0)>0 OR COALESCE(json_extract(record_json,'$.lastCallAt'),'')<>'' OR EXISTS(
    SELECT 1 FROM json_each(json_extract(record_json,'$.callLog')) WHERE json_extract(value,'$.placed') IS NOT 0) THEN 1 ELSE 0 END,
    '$.earlierBatchIds',json_extract(record_json,'$.earlierBatchIds')) WHERE batch_id=?`,batchId),
  ...['master_allocation_log','staff_roster_receipts','batch_team_passwords','batch_join_requests','team_join_sessions','participant_links','assignment_entry_sessions','public_assignment_participants','assignment_settings','assignment_submissions','assignment_submission_history','workshop_files']
   .map(table=>cleanup('DELETE FROM '+table+' WHERE batch_id=?',batchId)),
 ];
 const queueId='batch-file-cleanup:'+batchId;
 if(keys.length)statements.push(env.DB.prepare('INSERT INTO app_state(id,value,revision) SELECT ?,?,0 WHERE '+guard).bind(queueId,JSON.stringify(keys),revision+1,token));
 const [saved]=await env.DB.batch(statements);
 if(!saved.meta.changes)fail('Another update was saved. Refresh and try again.',409);
 try{
  for(let i=0;i<keys.length;i+=100)await env.FILES.delete(keys.slice(i,i+100));
  if(keys.length)await env.DB.prepare('DELETE FROM app_state WHERE id=?').bind(queueId).run();
 }catch{
  return json({ok:true,message:'Batch permanently deleted. Storage cleanup for its uploaded files is pending.'});
 }
 return json({ok:true,message:'Batch permanently deleted. You can reuse its name.'});
}
async function deleteDuringImport(env,root,batch,batchId,revision,actor,body){
 const entry=(batch.callingImports||[]).find(file=>file.id===body.id&&!file.deleted);
 if(!entry)fail('Import not found.',404);
 if(body.confirmation!=='DELETE')fail('Type DELETE to confirm.');
 const ids=batch.contacts.filter(contact=>contact.callingImportId===entry.id).map(contact=>contact.id);
 const selected=new Set(ids),jsonIds=JSON.stringify(ids);
 if(Object.values(batch.activeCalls||{}).some(call=>selected.has(call.contactId)))fail('Finish or cancel the active call before deleting this import.',409);
 const keys=(await env.DB.prepare("SELECT object_key FROM workshop_files WHERE batch_id=? AND contact_id IN(SELECT value FROM json_each(?))").bind(batchId,jsonIds).all()).results.map(row=>row.object_key);
 if(keys.length&&!env.FILES)fail('File storage is unavailable. Try again before deleting this import.',503);
 batch.contacts=batch.contacts.filter(contact=>!selected.has(contact.id)&&!contact.masterId);
 for(const contact of batch.contacts)if(contact.registrationEmailImportId===entry.id){
  delete contact.registrationEmail;
  delete contact.registrationEmailImportId;
 }
 entry.deleted=true;
 delete entry.name;
 batch.history=[...(batch.history||[]),{at:new Date().toISOString(),by:actor,note:'Deleted a During calling data import.'}].slice(-1000);
 const token=crypto.randomUUID(),queueId='calling-import-file-cleanup:'+token;
 root.masterWriteToken=token;
 const guard="EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)";
 const writes=[env.DB.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main' AND revision=?").bind(serializeCallingRoot(root),revision),
  ...['participant_links','assignment_entry_sessions','assignment_submissions','assignment_submission_history','workshop_files'].map(table=>
   env.DB.prepare('DELETE FROM '+table+' WHERE batch_id=? AND contact_id IN(SELECT value FROM json_each(?)) AND '+guard).bind(batchId,jsonIds,revision+1,token)),
 ];
 if(keys.length)writes.push(env.DB.prepare('INSERT INTO app_state(id,value,revision) SELECT ?,?,0 WHERE '+guard).bind(queueId,JSON.stringify(keys),revision+1,token));
 const [saved]=await env.DB.batch(writes);
 if(!saved.meta.changes)fail('The import changed. Refresh and try again.',409);
 try{
  for(let i=0;i<keys.length;i+=100)await env.FILES.delete(keys.slice(i,i+100));
  if(keys.length)await env.DB.prepare('DELETE FROM app_state WHERE id=?').bind(queueId).run();
 }catch{
  return json({ok:true,message:'Calling records deleted. Storage cleanup for uploaded files is pending.'});
 }
 return json({ok:true,message:'Import and its calling records deleted.'});
}
function callingImportSummaries(batch){
 const files=(batch.callingImports||[]).filter(file=>!file.deleted).map(({cflEvent,...file})=>({...file,india:0,international:0}));
 const byId=new Map(files.map(file=>[file.id,file]));
 for(const contact of batch.contacts||[]){
  const file=byId.get(contact.callingImportId),region=participantCallingRegion(contact);
  if(file&&(region==='india'||region==='international'))file[region]++;
 }
 return files;
}
// New public-login batches use the same credentials as the batch settings form.
async function batchLoginCredentials(env,batchId,passwords){
 const roles=['member','leader','head'];
 if(roles.some(role=>typeof passwords?.[role]!=='string'||passwords[role].length<12||passwords[role].length>128))
  fail('Use 12–128 characters for each role password.');
 if(new Set(roles.map(role=>passwords[role])).size!==roles.length)fail('Use a different password for each ICL role.');
 return Object.fromEntries(await Promise.all(roles.map(async role=>{
  const credential=await createBatchPassword(passwords[role]);
  if(env.PAW_ROLE_SHARE_KEY)credential.share=await sealBatchRolePassword(env,batchId,role,passwords[role]);
  return [role,credential];
 })));
}
// Opt-in server-to-server adapter. The destination is never supplied by the sender.
async function receiveCflRegistration(req,env){
 const secret=env.CFL_WEBHOOK_SECRET, target=env.CFL_PAW_BATCH, source=env.CFL_EVENT_ID;
 if(typeof secret!=='string'||secret.trim().length<32||!target||!source)return json({error:'Not configured'},503);
 if(req.method!=='POST')return json({error:'POST required'},405);
 if(req.headers.get('Authorization')!=='Bearer '+secret)return json({error:'Unauthorized'},401);
 if(req.headers.get('Content-Type')?.split(';')[0].trim()!=='application/json')return json({error:'Expected JSON'},415);
 if(!req.body)return json({error:'Missing body'},400);
 const reader=req.body.getReader(),decoder=new TextDecoder();
 let size=0,raw='',data;
 for(;;){
  const {done,value}=await reader.read();if(done)break;
  size+=value.length;if(size>16384){await reader.cancel();return json({error:'Payload too large'},413)}
  raw+=decoder.decode(value,{stream:true});
 }
 try{data=JSON.parse(raw+decoder.decode())}catch{return json({error:'Invalid JSON'},400)}
 if(data?.eventId!==source||data?.type!=='registration.completed')return json({error:'Unexpected event'},422);
 const field=(key,max=100)=>typeof data[key]==='string'&&data[key].trim().length<=max?data[key].trim():'';
 const id=field('registrationId'),name=field('name'),phone=field('phone',35).replace(/[ ()+-]/g,''),email=field('email',254).toLowerCase();
 const country=field('country'),region=field('region');
 if(!id||!name||!/^\+?[0-9 ()-]+$/.test(field('phone',35))||!/^\d{7,15}$/.test(phone)||
    (data.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))||!['india','international'].includes(region))
   return json({error:'Invalid registration fields'},422);
 try{checkedRegion(region,country)}catch{return json({error:'Country and region disagree'},422)}
 const row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
 if(!row)return json({error:'Workspace unavailable'},503);
 const root=JSON.parse(row.value);
 const batch=target==='main'?root:Object.hasOwn(root.batches||{},target)?root.batches[target]:null;
 if(!batch||batch.archivedAt||teamLocks(batch).during)return json({error:'Batch unavailable or locked'},409);
 const contacts=batch.contacts.filter(c=>c.team==='during');
 const old=contacts.find(c=>c.cflEvent===source&&c.cflRegistration===id);
 if(old)return callingPhoneKey(old)===callingPhoneKey({phone,region,country})?json({duplicate:true}):json({error:'Registration conflict'},409);
 if(contacts.some(c=>callingPhoneKey(c)===callingPhoneKey({phone,region,country})))return json({error:'Existing number requires review'},409);
 const at=new Date().toISOString(),day=at.slice(0,10);
 batch.callingImports??=[];
 let file=batch.callingImports.find(f=>!f.deleted&&f.cflEvent===source&&f.at.slice(0,10)===day);
 if(!file){
  file={id:'owner-'+crypto.randomUUID(),name:'CFL registrations '+day,count:0,at,cflEvent:source};
  batch.callingImports.push(file);
 }
 batch.contacts.push({id:crypto.randomUUID(),name,phone,country,region,city:field('city'),state:field('state'),occupation:field('occupation'),gender:field('gender'),
  ...(email?{registrationEmail:email}:{}),callingImportId:file.id,cflEvent:source,cflRegistration:id,
  team:'during',kind:['first','repeater'].includes(data.kind)?data.kind:'unknown',member:'',status:'બાકી',welcome:false,
  assignments:[false,false,false,false],notes:'',next:'',calls:0});
 file.count++;
 const result=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(JSON.stringify(root),'main',row.revision).run();
 return result.meta.changes?json({added:true},201):json({error:'Concurrent change, retry'},503);
}
export default {async fetch(req,env){const url=new URL(req.url);
 const reel=url.pathname.match(/^\/paw-reel-v2-(\d{1,2})\.mp4$/);
 if(reel && dailyVideo[Number(reel[1])] && ['GET','HEAD'].includes(req.method)){
  const bytes=Uint8Array.from(atob(dailyVideo[Number(reel[1])]),c=>c.charCodeAt(0));
  const headers={'Content-Type':'video/mp4','Cache-Control':'public, max-age=3600','Accept-Ranges':'bytes','Content-Length':String(bytes.length)};
  if(req.method==='HEAD')return new Response(null,{headers});
  const range=req.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/i);
  if(!range||(!range[1]&&!range[2]))return new Response(bytes,{headers});
  const start=range[1]?Number(range[1]):Math.max(0,bytes.length-Number(range[2]));
  const end=range[1]&&range[2]?Math.min(bytes.length-1,Number(range[2])):bytes.length-1;
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.length}});
  return new Response(bytes.slice(start,end+1),{status:206,headers:{...headers,'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+bytes.length}});
 }
 if(url.pathname==='/api/cfl/registration')return receiveCflRegistration(req,env);if(url.pathname==='/assignment-1-demo')return assignmentOneDemo(req,url);if(req.method==='GET'){if(url.pathname==='/coach-for-life-logo.png')return coachForLifeLogo();if(url.pathname==='/paw-team-hub-logo.png')return pawTeamHubLogo();const asset=homeShortcutAsset(url.pathname);if(asset)return asset;}const blessingPath=url.pathname.match(/^\/blessings\/(profile|join)\/([a-zA-Z0-9_-]+)\/(?:[^/]+\/)?([a-z0-9-]+)$/);if(blessingPath)return blessingPublic(req,env,blessingPath[2],blessingPath[3],blessingPath[1]==='join');if(url.pathname==='/owner')return memberLogoutResponse('/signin-with-chatgpt?return_to=%2F');const ocrPath=url.pathname.replace(/^\/ocr\/v2\//,'/ocr/');if(ocrAssets[ocrPath]){
 const asset=ocrAssets[ocrPath],bytes=Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0));
 const body=asset.compressed?new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')):bytes;
 return new Response(body,{headers:{'Content-Type':asset.type,'Cache-Control':'private, max-age=86400','X-Content-Type-Options':'nosniff'}});
}if(url.pathname==='/spreadsheet-reader.js')return new Response(spreadsheetAssets,{headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});if(url.pathname==='/charts.js')return new Response(chartAssets,{headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'public, max-age=3600'}});if(!url.pathname.startsWith('/api/')){
 const focusedBlessings=url.pathname==='/blessings'||(['/owner-login','/member-login'].includes(url.pathname)&&url.searchParams.get('return_to')==='/blessings');
 const attributes=(env.SHARED_LOGIN_PUBLIC==='true'?' data-direct-login="true"':'')+(focusedBlessings?' data-blessings-app="true"':'');
 const html=page.replace('<html lang="gu">','<html lang="gu"'+attributes+'>');
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; base-uri 'none'; frame-ancestors 'self' https://chatgpt.com; form-action 'self'"}});
}
try{if(url.pathname==='/api/owner-backup-export')return backupExport(req,env);if(url.pathname==='/api/staff-roster-import')return staffRosterService(req,env,screenshotRoster);if(url.pathname.startsWith('/api/participant-')&&url.pathname!=='/api/participant-link')return participantApi(req,env);if(url.pathname==='/api/member-auth/bootstrap')return memberAuthBootstrap(req,env);if(url.pathname.startsWith('/api/member-auth/'))return memberAuthPublic(req,env);if(url.pathname==='/api/master/ingest'){if(!env.DB)return json({error:'Database unavailable'},503);return await masterIngest(req,env)}if(url.pathname==='/api/events/status'&&req.method==='GET'&&!req.headers.get('oai-authenticated-user-id')){if(!env.DB)return json({error:'Database unavailable'},503);const cache=await readCflCache(env);return json({checkedAt:cache?.checkedAt||null,nextPaw:cache?.nextPaw||null,workshopCount:cache?.workshops?.length||0,checks:cache?.checks||{}})}if(url.pathname==='/api/cfl-public-events'&&req.method==='GET'){if(!env.DB)return json({error:'Database unavailable'},503);const cache=await refreshCflCache(env);return json({checkedAt:cache.checkedAt,nextPaw:cache.nextPaw,workshopCount:cache.workshops.length,checks:cache.checks})}if(['/api/owner-auth/login','/api/owner-auth/logout'].includes(url.pathname))return ownerPasswordAuth(req,env);const memberSession=env.DB?await resolveMemberSession(req,env):null,memberCookie=(req.headers.get('Cookie')||'').includes('__Host-paw_member=');const directOwner=!memberCookie?await resolveOwnerSession(req,env):null;
const uid=memberSession?.member_id||(directOwner?'owner-login:'+directOwner.email:!memberCookie?req.headers.get('oai-authenticated-user-id'):null),
 email=memberSession?'':(directOwner?.email||req.headers.get('oai-authenticated-user-email')||'').toLowerCase();if(!uid)return json({error:'Login જરૂરી છે',signin:true,memberLogin:true},401);if(memberSession?.must_change)return json({error:'Choose your own password first.',memberLogin:true,mustChange:true},401);if(!env.DB)return json({error:'Database જોડાણ ઉપલબ્ધ નથી. સાચો ડેટા હજી સાચવાતો નથી.'},503);if(req.method!=='GET'&&req.headers.get('Origin')!==url.origin)return json({error:'Invalid origin'},403);
const earlyCallingBody=memberSession&&url.pathname==='/api/action'&&req.method==='POST'?await req.clone().json():null;
const scopedSnapshot=memberSession&&((req.method==='GET'&&url.pathname==='/api/state')||['callStart','call'].includes(earlyCallingBody?.action))?await memberCallingSnapshot(env,memberSession):null;
let row=scopedSnapshot?.row||await env.DB.prepare('SELECT value, revision FROM app_state WHERE id = ?').bind('main').first();if(!row){await env.DB.prepare('INSERT OR IGNORE INTO app_state (id,value,revision) VALUES (?,?,0)').bind('main',JSON.stringify(initial(uid,email))).run();row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first()}
const root=scopedSnapshot?.root||await hydrateCallingRuntime(env,JSON.parse(row.value));
const primaryOwnerProfile=root.users.find(user=>user.id===root.owner);
const primaryOwner=!memberSession&&(directOwner?primaryOwnerProfile?.email?.toLowerCase()===email:uid===root.owner);
const configuredOwners=String(env.PAW_OWNER_EMAILS||'').split(',').map(value=>value.trim().toLowerCase()).filter(Boolean)
 .map(ownerEmail=>({name:'PAW Owner',email:ownerEmail}));
const ownerEmails=[...new Map([...configuredOwners,...(root.ownerEmails||[])].map(entry=>[entry.email,entry])).values()]
 .filter(entry=>entry.email!==primaryOwnerProfile?.email?.toLowerCase());
const delegatedOwner=!memberSession&&email&&ownerEmails.find(account=>account.email===email);
const ownerAuthorized=primaryOwner||!!delegatedOwner;
if(url.pathname==='/api/batch-history'){
 if(!ownerAuthorized)return json({error:'Owner only'},403);
 if(req.method!=='GET')return json({error:'Read only'},405);
 const id=url.searchParams.get('id');
 const batch=id==='main'?root:id&&Object.hasOwn(root.batches||{},id)?root.batches[id]:null;
 if(!batch)return json({error:'Batch not found'},404);
 const pick=(r,fields)=>Object.fromEntries(fields.split(' ').map(k=>[k,r[k]]));
 return json({dates:batch.workshop?.dates||[],archivedAt:batch.archivedAt,
  users:batch.users.filter(u=>u.role!=='owner').map(u=>pick(u,'id name phone role leader team region active')),
  contacts:batch.contacts.map(c=>({...pick(c,'id name phone team member calls status notes afterCallRemark registrationRemark next assignments city cflRegistrationId cflRegisteredAt registrationEmail region kind welcome'),
   callLog:(c.callLog||[]).map(l=>pick(l,'memberName at placed status notes next'))}))});
}

if(['/api/cfl-sync','/api/cfl-sources','/api/cfl-connect','/api/cfl-remove-data'].includes(url.pathname)){
 if(!ownerAuthorized)return json({error:'Owner only'},403);
 if(url.pathname==='/api/cfl-sources'){
  if(req.method!=='GET')return json({error:'Method not allowed'},405);
  const feed=await fetchCflFeed(env);
  return json({workshops:feed.workshops.map(w=>({...w,registrationCount:feed.registrations.filter(r=>r.workshopId===w.id).length,batches:(w.batches||[]).map(b=>({...b,registrationCount:feed.registrations.filter(r=>r.workshopId===w.id&&r.batchId===b.id).length}))})),connections:Object.entries({main:root,...root.batches}).filter(([,b])=>b.cflWorkshopId&&!b.archivedAt).map(([id,b])=>({targetBatchId:id,targetName:b.batchName,workshopId:b.cflWorkshopId,sourceBatchId:b.cflSourceBatchId||''}))});
 }
 if(url.pathname==='/api/cfl-remove-data'){
  if(req.method!=='POST')return json({error:'Method not allowed'},405);
  const input=await req.json();
  for(let attempt=0;attempt<5;attempt++){
   const current=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
   let merged;
   try{merged=removeCflBatchData(await hydrateCallingRuntime(env,JSON.parse(current.value)),input)}catch(error){return json({error:error.message},409)}
   const saved=await persistCflRoot(env,current,merged);
   if(saved.meta.changes)return json({ok:true,targetBatchId:merged.targetBatchId,result:merged.result});
  }
  return json({error:'PAW is busy. Refresh and try removing again.'},409);
 }
 if(url.pathname==='/api/cfl-connect'){
  if(req.method!=='POST')return json({error:'Method not allowed'},405);
  const input=await req.json(),feed=await fetchCflFeed(env);
  for(let attempt=0;attempt<5;attempt++){
   const current=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
   let merged;
   try { merged=connectCflBatch(await hydrateCallingRuntime(env,JSON.parse(current.value)),feed,input); } catch(error) { return json({error:error.message},409); }
   const saved=await persistCflRoot(env,current,merged);
   if(saved.meta.changes)return json({ok:true,targetBatchId:merged.targetBatchId,result:merged.result});
  }
  return json({error:'PAW is busy. Try connecting again.'},409);
 }
 if(req.method==='GET'){
  const selected=url.searchParams.get('batch')||'main',batch=selected==='main'?root:root.batches?.[selected];
  if(!batch||batch.archivedAt)return json({error:'PAW batch not found'},404);
  return json({configured:!!env.CFL_PAW_API_KEY,...root.cflSync,summary:cflBatchSummary(root,selected),records:(batch.contacts||[]).filter(c=>c.team==='during'&&c.cflRegistrationId).sort((a,b)=>String(b.cflImportedAt||b.cflRegisteredAt||'').localeCompare(a.cflImportedAt||a.cflRegisteredAt||'')).slice(0,100).map(c=>({id:c.id,name:c.name,phone:c.phone,registeredAt:c.cflRegisteredAt,importedAt:c.cflImportedAt,status:c.cflRegistrationStatus,missing:c.cflSourceMissing,unresolved:c.cflBatchUnresolved}))});
 }
 if(req.method!=='POST')return json({error:'Method not allowed'},405);
 return json(await syncCflRegistrations(env));
}
if(directOwner&&!ownerAuthorized)return json({error:'This owner login is no longer allowed.',signin:true},403);
if(url.pathname==='/api/owner-auth/setup'){
 if(!ownerAuthorized)return json({error:'Owner only'},403);
 return ownerPasswordAuth(req,env,address=>(primaryOwner||email===address)&&
  (primaryOwnerProfile?.email?.toLowerCase()===address||ownerEmails.some(account=>account.email===address)));
}

const defaultNamesChanged=normalizeDefaultStaffNames(root);let batchId=memberSession?.batch_id||req.headers.get('X-Paw-Batch')||(url.pathname==='/api/workshop-file'?url.searchParams.get('batch'):null)||'main';let s=batchId==='main'?root:root.batches?.[batchId];if(!s)return json({error:'Batch મળ્યો નથી.'},404);if(s.archivedAt&&ownerAuthorized){const next=Object.entries({main:root,...root.batches}).find(([id,b])=>!b.archivedAt);if(next){batchId=next[0];s=next[1]}}let u=directOwner&&primaryOwner?{...primaryOwnerProfile,active:true,role:'owner',team:'both'}:delegatedOwner&&!primaryOwner?{id:uid,name:delegatedOwner.name,email,role:'owner',team:'both',active:true}:
 s.users.find(x=>x.active&&(x.id===uid||(x.email&&x.email.toLowerCase()===email)));if(!u&&batchId==='main'){const found=Object.entries(root.batches||{}).find(([id,b])=>!b.archivedAt&&b.users.some(x=>x.active&&(x.id===uid||(x.email&&x.email.toLowerCase()===email))));if(found){batchId=found[0];s=found[1];u=s.users.find(x=>x.active&&(x.id===uid||(x.email&&x.email.toLowerCase()===email)))}}if(!u||(u.role==='owner'&&!ownerAuthorized))return json({error:'તમારું Login હજી ટીમ સાથે જોડાયેલું નથી. Ownerને તમારું Email ઉમેરવા કહો.'},403);
if(!staffBatchAllowed(root,batchId,u.role,env.SHARED_LOGIN_PUBLIC==='true')){
 const liveId=liveMemberBatch(root),live=liveId==='main'?root:root.batches?.[liveId];
 const member=!memberSession&&live?.users.find(person=>person.active&&person.role===u.role&&(person.id===uid||(email&&person.email?.toLowerCase()===email)));
 if(root.batchMemberAccess||batchId!=='main'||!member)return json({error:'This PAW batch is Off. Ask the Owner to turn this batch On.',memberBatchLocked:true},403);
 batchId=liveId;s=live;u=member;
}
if(s.archivedAt&&u.role!=='owner')return json({error:'This batch has been removed by the Owner.'},403);
if(u.role!=='owner'&&!memberSession){if(env.SHARED_LOGIN_PUBLIC==='true')return json({error:'Sign in with your PAW email and password.',memberLogin:true},401);const account=await env.DB.prepare('SELECT a.id FROM member_accounts a WHERE (a.batch_id=? AND a.member_id=?) OR EXISTS(SELECT 1 FROM staff_account_memberships m WHERE m.account_id=a.id AND m.batch_id=? AND m.member_id=?)').bind(batchId,u.id,batchId,u.id).first();if(account)return json({error:'Use your registered team email and password.',memberLogin:true},401)}
if(url.pathname==='/api/blessings'){
 const language=url.searchParams.get('lang')==='en'?'en':'hi';
 const liveId=root.blessingsLiveBatch||liveMemberBatch(root);
 const memberView=u.role==='member';
 const currentId=ownerAuthorized||memberView?batchId:liveId;
 const current=ownerAuthorized||memberView?s:currentId==='main'?root:root.batches?.[currentId];
 const campaign=(!memberView||currentId===liveId)&&!current?.archivedAt&&current?.blessings?.url?current:null;
 const account=memberSession?.id?'member:'+memberSession.id:ownerAuthorized?'owner:'+(email||uid):'staff:'+uid;
 // Members create their own profile explicitly. Leaders can use their saved roster details.
 if(req.method==='GET'&&campaign&&u.role==='leader'&&!campaign.blessings.profiles.some(profile=>profile.account===account)&&u.phone){
  try{
   personalBlessing(campaign,account,{name:u.name,phone:u.phone},message=>{throw Object.assign(new Error(message),{status:400})});
   const saved=await env.DB.prepare('UPDATE app_state SET value=?, revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision).run();
   if(saved.meta.changes)row.revision++;
  }catch{}
 }
 const profileResponse=()=>{
  const data=campaign?.blessings;
  const profiles=data?blessingStandings(data):[];
  const standings=profiles.filter(p=>p.points>0);
  const profile=profiles.find(p=>p.account===account);
  let rank=0;
  const ranked=standings.map((p,index)=>{
   if(p.points!==standings[index-1]?.points)rank=index+1;
   // Keep other members' identities private on the member scoreboard.
   if(memberView)return {name:p.account===account?p.name:'—',count:p.count,points:p.points,rank};
   return {name:p.name,count:p.count,points:p.points,rank};
  });
  const name=campaign?.batchName||'PAW 29';
  const link=profile?new URL(blessingReferralPath(currentId,profile),url).href:'';
  const previous=memberView&&!campaign&&s.blessings?blessingStandings(s.blessings).find(p=>p.account===account):null;
  return {...(previous&&{progress:{count:previous.count,points:previous.points}}),current:campaign?{id:currentId,name,...(!memberView&&{url:data.url})}:null,leaderboard:ranked,personal:profile?{
   link,message:blessingInvite(campaign,link,language),congratulations:blessingCongratulations(data,profile,link,language),points:profile.points,count:profile.count,referrals:data.registrations.filter(entry=>entry.ref===profile.id).map(entry=>entry.registrant).filter(Boolean),
   rank:profile.points?standings.findIndex(p=>p.points===profile.points)+1:null
  }:null};
 };
 if(req.method==='GET')return json({...profileResponse(),...(ownerAuthorized?{
  url:s.blessings?.url||'',active:liveId===batchId,
  selectedName:s.batchName||'PAW 29',inviteSchedule:s.blessings?.inviteSchedule||{},invitePreview:blessingInvite(s,language==='en'?'[Personal referral link]':'[व्यक्तिगत रेफ़रल लिंक]',language),
  profiles:s.blessings?blessingStandings(s.blessings).map(({id,name,count,points})=>({id,name,count,points})):[]
 }:{})});
 if(req.method!=='POST')return json({error:'Method not allowed'},405);
 if(!campaign)return json({error:'The Owner has not opened Blessings registration yet.'},409);
 const body=await req.json();
 if(body.batchId!==currentId)return json({error:'The Blessings batch changed. Open Blessings again.'},409);
 const profileCreated=!campaign.blessings.profiles.some(p=>p.account===account);
 if(profileCreated){
  personalBlessing(campaign,account,body,fail);
  const saved=await env.DB.prepare('UPDATE app_state SET value=?, revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision).run();
  if(!saved.meta.changes)return json({error:'Another update was saved. Try again.'},409);
 }
 return json({...profileResponse(),revision:row.revision+(profileCreated?1:0)});
}
if(u.role==='head'&&req.method!=='GET')return json({error:'ICL Head access is read-only.'},403);
if(url.pathname==='/api/events/refresh'){if(req.method!=='POST')return json({error:'Method not allowed'},405);if(!['owner','head'].includes(u.role))return json({error:'Owner / ICL Head only'},403);const cache=await refreshCflCache(env);return json({ok:true,events:cflEventBoard(cache,root.announcementPlans||{})})}
if(req.method==='GET'&&u.role==='owner'&&uid===root.owner&&((batchId==='main'&&importScreenshotRoster(s))||defaultNamesChanged)){
 await env.DB.prepare('UPDATE app_state SET value=?, revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision).run();
 row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();Object.assign(root,await hydrateCallingRuntime(env,JSON.parse(row.value)));s=batchId==='main'?root:root.batches[batchId];normalizeDefaultStaffNames(root);u=s.users.find(x=>x.active&&x.id===uid);if(!u)return json({error:'Login જરૂરી છે',signin:true},401);
}
if(memberSession&&!['member','leader','head'].includes(u.role))return json({error:'Member account is inactive.',memberLogin:true},403);
if(url.pathname==='/api/member-accounts')return memberAccountsOwner(req,env,root,batchId,ownerAuthorized);
if(url.pathname==='/api/member-trial'){if(req.method!=='GET')return json({error:'Method not allowed'},405);if(!ownerAuthorized)return json({error:'Owner only'},403);const targetBatch=url.searchParams.get('batch')||batchId,trialState=targetBatch==='main'?root:root.batches?.[targetBatch];if(!trialState)return json({error:'Batch not found'},404);const member=trialState.users.find(x=>x.active&&x.role==='member'&&x.id===url.searchParams.get('member'));if(!member)return json({error:'Member not found'},404);const context=memberCallingContext(trialState,member,targetBatch),managedTrial=await masterManagedContacts(env,{root,s:trialState,u:member,batchId:targetBatch}),contacts=[...(trialState.contacts||[]).filter(c=>c.member===member.id&&c.team===member.team),...managedTrial];return json({trial:true,state:{me:member,batchId:targetBatch,batchName:trialState.batchName||'PAW 29',callingContext:context,callingHeads:context.heads,users:trialState.users.filter(x=>x.id===member.id||x.id===context.leader?.id),contacts:contacts.map(({registrationEmail,cflEvent,cflRegistration,...c})=>({...c,remarkPending:false})),accessibleTeams:[member.team],teamLocks:teamLocks(trialState),trialLockBypassed:!canAccess(trialState,member,member.team),activeCall:null,revision:row.revision,batches:[{id:targetBatch,name:trialState.batchName||'PAW 29'}],masterSummary:null,allocationLedger:[],history:[],workshop:member.team==='during'?trialState.workshop:null,events:null,canManageLocks:false}})}
if(url.pathname==='/api/calling-context'){if(req.method!=='GET')return json({error:'Method not allowed'},405);if(u.role!=='member')return json({error:'Member only'},403);return json({...env.LOCAL_MODE&&{localMode:true},sharedLoginPublic:env.SHARED_LOGIN_PUBLIC==='true',auth:memberSession?{kind:'member-password',username:memberSession.username}:null,callingContext:memberCallingContext(s,u,batchId),revision:row.revision})}
if(url.pathname.startsWith('/api/master/'))return await masterOwnerApi(req,env,{root,s,u,batchId,revision:row.revision,regionForUser:memberCallingRegion,phoneKey:callingPhoneKey,locks:teamLocks(s)});
const managed=await masterManagedContacts(env,{root,s,u,batchId}),managedBefore=new Map(managed.map(c=>[c.id,JSON.stringify(c)]));managedBefore.staff=new Map(s.users.map(x=>[x.id,JSON.stringify([x.name,x.leader,s.users.find(z=>z.id===x.leader)?.name])]));s.contacts=[...s.contacts,...managed];
if(['/api/workshop-upload','/api/workshop-file'].includes(url.pathname))return json({error:'Unavailable'},404);
if(['/api/certificate-setup','/api/certificate-upload','/api/certificate-file','/api/workshop-admin','/api/workshop-upload','/api/workshop-file','/api/submissions','/api/assignment-reopen','/api/assignment-photo-review','/api/submission-file','/api/participant-link'].includes(url.pathname))return workshopStaffApi(req,env,{root,s,u,batchId,ownerAuthorized,visible:visible(s,u)});
if(req.method==='GET'){let contacts=visible(s,u).map(({registrationEmail,cflEvent,cflRegistration,_callRuntimeBatch,...c})=>({...c,region:participantCallingRegion(c),remarkPending:Object.values(s.activeCalls||{}).some(a=>a.contactId===c.id)})),userids=new Set(contacts.map(c=>c.member)),accessibleTeams=teams.filter(t=>canAccess(s,u,t));return json({...env.LOCAL_MODE&&{localMode:true},sharedLoginPublic:env.SHARED_LOGIN_PUBLIC==='true',auth:memberSession?{kind:'member-password',username:memberSession.username}:directOwner?{kind:'owner-password'}:null,callingContext:memberCallingContext(s,u,batchId),staffPlacements:memberSession?.scopedRole?await staffPlacementOptions(env,root,memberSession):undefined,masterSummary:u.role==='owner'?await masterSummary(env,root,batchId):null,cflIntegration:u.role==='owner'?cflBatchSummary(root,batchId):undefined,callingImports:u.role==='owner'?callingImportSummaries(s):undefined,allocationLedger:u.role==='owner'?[...(root.allocationHistory||[]),...await masterLedger(env)].sort((a,b)=>b.at.localeCompare(a.at)):[],callingHeads:s.users.filter(x=>x.active&&x.role==='head'&&(u.role==='owner'||accessibleTeams.some(t=>x.team==='both'||x.team===t))).map(x=>({id:x.id,name:x.name,phone:x.phone||'',team:x.team})),events:['owner','head'].includes(u.role)?cflEventBoard(await readCflCache(env),root.announcementPlans||{}):null,batchId,batchName:s.batchName||'PAW 29',removedBatches:u.role==='owner'?Object.entries({main:root,...root.batches}).filter(([id,b])=>b.archivedAt).map(([id,b])=>({id,name:b.batchName||'PAW 29',removedAt:b.archivedAt})):[],batches:Object.entries({main:root,...root.batches}).filter(([id,b])=>!b.archivedAt&&staffBatchAllowed(root,id,u.role,env.SHARED_LOGIN_PUBLIC==='true')&&(ownerAuthorized||b.users.some(x=>x.active&&(x.id===uid||(x.email&&x.email.toLowerCase()===email))))).map(([id,b])=>({id,name:b.batchName||'PAW 29',active:memberBatchActive(root,id)})),me:u,activeCall:u.role==='member'?(s.activeCalls?.[u.id]||null):null,revision:row.revision,teamLocks:teamLocks(s),accessibleTeams,canManageLocks:ownerAuthorized,canManageOwners:primaryOwner,memberLiveBatch:ownerAuthorized?liveMemberBatch(root):undefined,batchMemberAccess:ownerAuthorized?batchMemberAccess(root):undefined,
...(ownerAuthorized?{ownerEmails:[{name:primaryOwnerProfile?.name||'Owner',email:primaryOwnerProfile?.email||'',primary:true},...ownerEmails]}:{}),contacts,users:s.users.filter(x=>(x.id===u.id||u.role==='owner'||(['head','incharge'].includes(u.role)&&accessibleTeams.some(t=>x.team==='both'||x.team===t))||(u.role==='leader'&&x.leader===u.id&&accessibleTeams.includes(x.team))||(x.id===u.leader&&x.role==='leader'&&accessibleTeams.includes(x.team))||userids.has(x.id))).map(x=>({...x,region:memberCallingRegion(s,x)})),workshop:u.role==='owner'||accessibleTeams.includes('during')?s.workshop:null,history:u.role==='owner'?s.history.slice(-100).reverse():[],assignmentTemplates:u.role==='owner'?assignmentTemplates(s):[],assignmentSetup:accessibleTeams.includes('during'),connections:{registration:false,assignments:false}})}
if(req.method!=='POST')return json({error:'Method not allowed'},405);const b=earlyCallingBody||await req.json();if(b.action==='teamRoster'){
 if(!ownerAuthorized)return json({error:'Owner only'},403);
 for(let attempt=0;attempt<8;attempt++){
  const latest=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first(),updated=await hydrateCallingRuntime(env,JSON.parse(latest.value)),target=batchId==='main'?updated:updated.batches?.[batchId];
  if(!target||target.archivedAt)return json({error:'Choose an existing PAW batch.'},400);
  const result=addTeamRoster(target,b,()=>crypto.randomUUID()),message='Team saved: '+result.added+' added, '+result.skipped+' already present.';
  if(!result.added&&!result.linked)return json({ok:true,message,revision:latest.revision});
  target.history||=[];target.history.push({at:new Date().toISOString(),by:u.name,note:message});target.history=target.history.slice(-1000);
  const saved=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND value=? RETURNING revision').bind(serializeCallingRoot(updated),'main',latest.value).first();
  if(saved)return json({ok:true,message,revision:saved.revision});
 }
 return json({error:'PAW is busy. Your draft is unchanged; try saving again.'},409);
}
if(['setBatchMemberAccess','setMemberLiveBatch'].includes(b.action)){
 if(!ownerAuthorized)return json({error:'Owner only'},403);
 const id=b.action==='setMemberLiveBatch'?(b.id===null?batchId:b.id):b.id,active=b.action==='setMemberLiveBatch'?b.id!==null:b.active;
 if(typeof id!=='string'||typeof active!=='boolean')return json({error:'Choose a PAW batch and On/Off state.'},400);
 for(let attempt=0;attempt<8;attempt++){
  const latest=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
  const updated=await hydrateCallingRuntime(env,JSON.parse(latest.value)),target=id==='main'?updated:Object.hasOwn(updated.batches||{},id)?updated.batches[id]:null;
  if(!target||target.archivedAt)return json({error:'Choose an existing PAW batch.'},400);
  const access=initializeBatchMemberAccess(updated),changed=access[id]!==active;access[id]=active;
  if(changed){target.history||=[];target.history.push({at:new Date().toISOString(),by:u.name,note:(active?'Opened':'Closed')+' staff access for this PAW batch only.'});}
  const saved=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND value=? RETURNING revision').bind(serializeCallingRoot(updated),'main',latest.value).first();
  if(saved)return json({ok:true,message:(active?'Activated':'Turned off')+' '+target.batchName+'; other batches unchanged.',batchMemberAccess:batchMemberAccess(updated),batchAccessRevision:saved.revision,revision:saved.revision});
 }
 return json({error:'PAW is busy. Please retry the batch switch.'},409);
}
if(['call','callStart'].includes(b.action)&&['member','leader'].includes(u.role)&&!canAccess(s,u,u.team))fail('આ વિભાગ Ownerએ Lock કર્યો છે.',403);const scopedCall=['call','callStart'].includes(b.action);let callBefore,callActiveBefore,callUserBefore;
if(scopedCall){
 const target=visible(s,u).find(c=>c.id===b.id);
 if(u.role!=='member')fail('Calling ફક્ત ICL Member કરી શકે છે.',403);if(!target)fail('Participant મળ્યો નથી.',404);
 if(b.action==='call'&&b.callSessionId&&target.lastCompletedSessionId===b.callSessionId&&target.lastCompletedMemberId===u.id)return json({ok:true,message:'Callનું પરિણામ પહેલેથી સાચવ્યું છે.'});
 if(b.callVersion!==undefined?(!Number.isSafeInteger(b.callVersion)||b.callVersion!==(target.callVersion||0)):b.revision!==row.revision)fail('આ Participantમાં Update થયો છે. Refresh કરીને ફરી કરો.',409);
 if(b.action==='call'&&b.callSessionId!==undefined&&s.activeCalls?.[u.id]?.id!==b.callSessionId)fail('આ Call session બદલાઈ ગયું છે. Refresh કરો.',409);
 callBefore=structuredClone(target);callActiveBefore=structuredClone(s.activeCalls?.[u.id]||null);callUserBefore=structuredClone(u);
}else if(b.revision!==row.revision)return json({error:'બીજો Update આવ્યો છે. Refresh કરીને ફરી પ્રયત્ન કરો.'},409);let note='',allocationReport,memberEmailUpdate,blessingNotification;const admin=()=>{if(!ownerAuthorized)fail('Owner only',403)};
if(['blessingsSetup','blessingsProfile','blessingsCredit'].includes(b.action)){
 admin();
 note=changeBlessings(s,b,fail);
 if(b.action==='blessingsSetup'&&b.activate===true)root.blessingsLiveBatch=batchId;
 if(b.action==='blessingsCredit'){
  const profile=blessingStandings(s.blessings).find(p=>p.id===b.ref);
  const link=new URL(blessingReferralPath(batchId,profile),url).href;
  const message=blessingCongratulations(s.blessings,profile,link,b.language);
  const phone=profile.phone||'';
  const recipient=/^\+[1-9]\d{7,14}$/.test(phone)?phone.slice(1):/^[6-9]\d{9}$/.test(phone)?'91'+phone:'';
  blessingNotification={name:profile.name,message,whatsapp:recipient?'https://wa.me/'+recipient+'?text='+encodeURIComponent(message):''};
 }
}
else if(b.action==='batchPurge'){
 admin();
 s.contacts=s.contacts.filter(contact=>!contact.masterId);
 return await purgeArchivedBatch(env,root,String(b.id||''),row.revision,u.name,b.confirmation);
}
else if(b.action==='deleteDuringImport'){admin();return await deleteDuringImport(env,root,s,batchId,row.revision,u.name,b)}
else if(b.action==='announcement'){if(!['owner','head'].includes(u.role))fail('ફક્ત Owner / ICL Head Announcement Update કરી શકે છે.',403);if(!['opportunity','planned','done','skipped'].includes(b.status))fail('Announcement Status પસંદ કરો.');const board=cflEventBoard(await readCflCache(env),root.announcementPlans||{});const occurrence=board?.occurrences.find(e=>e.key===b.key);if(!occurrence)fail('Event મળ્યો નથી; Refresh કરો.',409);root.announcementPlans={...root.announcementPlans,[b.key]:{status:b.status,remark:str(b.remark,1000),by:u.name,at:new Date().toISOString()}};note='PAW Announcement : '+occurrence.title+' · '+occurrence.date+' : '+b.status}
else if(['batchArchive','batchRestore'].includes(b.action)){admin();const id=String(b.id||batchId),target=id==='main'?root:root.batches?.[id];if(!target)fail('Batch not found',404);const all=Object.entries({main:root,...root.batches});if(b.action==='batchArchive'){initializeBatchMemberAccess(root)[id]=false;if(target.archivedAt)fail('Batch already removed.',409);const remaining=all.filter(([key,x])=>key!==id&&!x.archivedAt);if(!remaining.length)fail('Keep at least one active batch before removing this batch.');if(Object.keys(target.activeCalls||{}).length)fail('Finish active calls before removing this batch.');target.archivedAt=new Date().toISOString();target.archivedBy=u.name;target.history=[...(target.history||[]),{at:target.archivedAt,by:u.name,note:'Batch removed; records retained for restore.'}];root.batchActionNext=id===batchId?remaining[0][0]:batchId}else{if(!target.archivedAt)fail('Batch is already active.',409);initializeBatchMemberAccess(root)[id]=false;delete target.archivedAt;delete target.archivedBy;target.history=[...(target.history||[]),{at:new Date().toISOString(),by:u.name,note:'Batch restored with existing records.'}];root.batchActionNext=id}note=b.action==='batchArchive'?'Batch removed. You can restore it from Removed batches.':'Batch restored.'}
else if(b.action==='batchCreate'){admin();const name=str(b.name,100);if(!name)fail('Batchનું નામ ઉમેરો.');if(Object.values({main:root,...root.batches}).some(x=>(x.batchName||'PAW 29').toLowerCase()===name.toLowerCase()))fail('આ Batchનું નામ પહેલેથી છે.');const schedule={};for(const kind of ['workshop','mission','during']){const start=String(b.schedule?.[kind]?.start||''),end=String(b.schedule?.[kind]?.end||''),valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;if(!valid(start)||!valid(end)||end<start)fail('Enter valid start and end dates for '+kind+'.');schedule[kind]={start,end}}const passwordRoles=['member','leader','head'];
const rolePasswords=b.rolePasswords;
if(rolePasswords!==undefined&&(!rolePasswords||passwordRoles.some(role=>typeof rolePasswords[role]!=='string')||new Set(passwordRoles.map(role=>rolePasswords[role])).size!==3))
 fail('Enter a different setup password for ICL Member, Leader and Head.');
const id=crypto.randomUUID(),fresh=initial(root.owner,root.users.find(x=>x.id===root.owner)?.email||'');
fresh.batchName=name;
if(rolePasswords){
 if(env.SHARED_LOGIN_PUBLIC==='true'){
  if(!ownerAuthorized)fail('Owner only',403);
  fresh.roleLoginPasswords=await batchLoginCredentials(env,id,rolePasswords);
 }else{
  fresh.roleSetupPasswords=Object.fromEntries(await Promise.all(passwordRoles.map(async role=>[role,await createBatchPassword(rolePasswords[role])])));
 }
}
const teamCredential=fresh.roleLoginPasswords?.member||fresh.roleSetupPasswords?.member||await createBatchPassword(b.teamPassword);
fresh.callingDates={mission:schedule.mission,during:schedule.during};fresh.createdAt=new Date().toISOString();fresh.workshop={name,dates:[schedule.workshop.start,'','',schedule.workshop.end],startsAt:'',dateRange:schedule.workshop};fresh.rosterImports={[rosterImportKey]:{source:'New batch; no default roster'}};fresh.users=[{...root.users.find(x=>x.id===root.owner)}];if(b.copyTeam===true){const people=s.users.filter(x=>x.active&&x.role!=='owner'),ids=new Map(people.map(x=>[x.id,crypto.randomUUID()]));fresh.users.push(...people.map(x=>({...x,id:ids.get(x.id),leader:ids.get(x.leader)||'',region:memberCallingRegion(s,x)})))}initializeBatchMemberAccess(root)[id]=false;root.batches={...root.batches,[id]:fresh};s.contacts=s.contacts.filter(c=>!c.masterId);const result=await env.DB.batch([env.DB.prepare('UPDATE app_state SET value=?, revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision),env.DB.prepare("INSERT INTO batch_team_passwords(batch_id,password_hash,salt,created_at) SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,?)=?)").bind(id,teamCredential.hash,teamCredential.salt,fresh.createdAt,row.revision+1,'$.batches.\"'+id+'\".createdAt',fresh.createdAt)]);if(!result[0].meta.changes||!result[1].meta.changes)fail('Refresh કરીને ફરી કરો.',409);return json({ok:true,message:'નવી Batch અને અલગ ટીમ તૈયાર છે.',createdBatchId:id})}
else if(b.action==='batchRoleLoginPasswords'){
  if(!ownerAuthorized)fail('Owner only',403);
  const targetId=String(b.batchId||'');
  const target=targetId==='main'?root:Object.hasOwn(root.batches||{},targetId)&&root.batches[targetId];
  if(!target||target.archivedAt)fail('Choose an active batch.',404);
  target.roleLoginPasswords=await batchLoginCredentials(env,targetId,b.passwords);
  note='ICL role login passwords saved for '+(target.batchName||'PAW 29');
}
else if(b.action==='addOwner'){
  if(!primaryOwner)fail('Only the primary owner can add owner emails.',403);
  const ownerEmail=String(b.email||'').trim().toLowerCase(),name=str(b.name,100);
  if(!name||ownerEmail.length>254||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ownerEmail))fail('Enter a name and valid owner email.');
  const currentEmail=root.users.find(x=>x.id===root.owner)?.email?.toLowerCase();
  if(ownerEmail===email||ownerEmail===currentEmail||ownerEmails.some(x=>x.email===ownerEmail))fail('This email already has owner access.',409);
  root.ownerEmails=[...(root.ownerEmails||[]),{name,email:ownerEmail}];
  note='Owner access added for '+ownerEmail;
}
else if(b.action==='teamLock'){admin();if(!teams.includes(b.team)||typeof b.locked!=='boolean')fail('ટીમ અને Lockની સ્થિતિ પસંદ કરો.');s.teamLocks=teamLocks(s);s.teamLocks[b.team]=b.locked;note=(b.team==='mission'?'Mission PAW':'During PAW')+(b.locked?' : વિભાગ Lock કર્યો':' : વિભાગ Unlock કર્યો')}
else if(b.action==='workshopSessions'){admin();if(!Array.isArray(b.ends)||b.ends.length!==4||b.ends.some(x=>x&&!Number.isFinite(Date.parse(x+'+05:30'))))fail('Set four valid session end times.');s.workshop={...s.workshop,sessionEnds:b.ends.map(x=>str(x,16))};note='Session end times saved.'}
else if(b.action==='assignmentTemplate'){admin();let id=Number(b.id);if(![1,2,3,4].includes(id)||!assignmentLanguageCodes(id).includes(b.language))fail('Assignment અને ભાષા પસંદ કરો.');let c=b.content;if(!c||typeof c!=='object'||!Array.isArray(c.questions)||c.questions.length>(id===1?40:50))fail('પ્રશ્નોની સંખ્યા યોગ્ય નથી.');let normalized={title:str(c.title,150),instructions:str(c.instructions,6000),questions:c.questions.map((q,i)=>{if(!q||typeof q!=='object')fail('પ્રશ્ન યોગ્ય નથી.');if(id!==1){if(q.options?.length)fail('Assignment 2, 3 અને 4માં વિકલ્પો રાખવાના નથી.');return {id:'q'+(i+1),prompt:str(q.prompt,2000)}}if(!Array.isArray(q.options)||q.options.length!==4||!['strength','weakness'].includes(q.section))fail('Profileના દરેક પ્રશ્નમાં 4 વિકલ્પ અને વિભાગ જરૂરી છે.');return {id:'q'+(i+1),prompt:str(q.prompt,2000),section:q.section,options:q.options.map(o=>({text:str(o?.text,300),description:str(o?.description,1000),...(['popular','powerful','perfect','peaceful'].includes(o?.category)&&{category:o.category})}))}})};if(!normalized.title)fail('Assignmentનું નામ ઉમેરો.');s.assignmentTemplates=assignmentTemplates(s);let target=s.assignmentTemplates.find(a=>a.id===id);target.content[b.language]=id>1?{...normalized,edited:true}:normalized;target.updatedAt=new Date().toISOString();target.type=id===1?'profile':'written';note='Assignment '+id+' : Draft સાચવ્યો ('+b.language+')'}
else if(b.action==='user'){admin();const x=b.user;if([...str(x.name,100)].some(ch=>/\p{L}/u.test(ch)&&!/\p{Script=Latin}/u.test(ch)))fail('વ્યક્તિનું નામ Englishમાં ઉમેરો. Languageની પસંદગી અલગ છે.');let old=s.users.find(p=>p.id===x.id);if(!str(x.name)||!roles.includes(x.role))fail('નામ અને સાચી જવાબદારી પસંદ કરો.');if((x.role==='owner'||old?.role==='owner')&&!primaryOwner)fail('Only the primary owner can edit the primary owner profile.',403);if(x.role==='owner'&&x.id!==s.owner)fail('Owner બદલી શકાતો નથી.');if(x.id===s.owner&&x.role!=='owner')fail('Ownerની જવાબદારી બદલી શકાતી નથી.');if(!['both',...teams].includes(x.team)||(['member','leader'].includes(x.role)&&x.team==='both'))fail('ટીમ પસંદ કરો.');if(x.role==='member'&&x.leader){const leader=s.users.find(p=>p.id===x.leader&&p.active&&p.role==='leader');const group=['india','international'].includes(x.region)?x.region:(old?memberCallingRegion(s,old):memberCallingRegion(s,leader));if(leader&&memberCallingRegion(s,leader)!==group)fail('Leader and member calling groups must match.')}const em=str(x.email,254).toLowerCase();if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))fail('સાચું Email ઉમેરો.');const staffRoles=['head','leader','member'];
const sameEmail=person=>String(person.email||'').trim().toLowerCase()===em;
const matching=em?Object.values({main:root,...root.batches}).flatMap(batch=>batch.users.filter(p=>p.active&&p.id!==x.id&&sameEmail(p))):[];
if(matching.some(p=>!staffRoles.includes(p.role)||!staffRoles.includes(x.role)))fail('Use a separate email for Owner or PAW Incharge access.',409);
const staffNameKey=person=>str(person.name).toLowerCase().replace(/\s+/g,' ');
if(old&&matching.length&&(!sameEmail(old)||staffNameKey(old)!==staffNameKey(x))&&
 !matching.some(p=>staffNameKey(p)===staffNameKey(x)))fail('Use the name already saved for this staff login.');
if(!old&&matching.length){
 const existing=s.users.filter(p=>p.active&&p.role===x.role&&sameEmail(p));
 const samePlacement=existing.find(p=>(p.team===x.team||(x.role==='head'&&p.team==='both'))&&
  (x.role!=='member'||(p.leader||'')===(x.leader||'')));
 if(samePlacement||(x.role==='head'&&x.team==='both'&&teams.every(phase=>existing.some(p=>p.team===phase))))
  return json({ok:true,message:'Team assignment saved.'});
 if(x.role==='head'&&x.team==='both')old=existing[0];
 // An existing staff login identifies the person even when their name was entered differently.
 x.name=(existing[0]||matching[0]).name;
}
if(x.leader&&!s.users.some(p=>p.id===x.leader&&p.active&&p.role==='leader'&&p.team===x.team))fail('આ જ ટીમનો Leader પસંદ કરો.');if(old&&s.contacts.some(c=>c.member===old.id)&&(x.role!=='member'||x.team!==old.team))fail('પહેલાં Memberનું કામ Transfer કરો.');if(old&&s.users.some(p=>p.leader===old.id)&&(x.role!=='leader'||x.team!==old.team))fail('પહેલાં Leaderની ટીમ Transfer કરો.');const region=['india','international'].includes(x.region)?x.region:(old?memberCallingRegion(s,old):memberCallingRegion(s,{name:x.name,leader:x.leader}));if(old&&s.contacts.some(c=>c.member===old.id&&participantCallingRegion(c)!=='unknown'&&participantCallingRegion(c)!==region))fail('પહેલાં અલગ Calling groupના Participants Transfer કરો.');const country=str(x.country??old?.country,100);if(country&&((country==='India')!==(region==='india')))fail('Country and calling group must match.');if(old?.role==='leader'&&s.users.some(p=>p.active&&p.leader===old.id&&memberCallingRegion(s,p)!==region))fail('Move members to a matching leader before changing this calling group.');if(env.SHARED_LOGIN_PUBLIC==='true'&&old?.role==='member'&&x.role==='member'&&x.email!==undefined){
 const account=await accountForMember(env,batchId,old.id);
 if(account&&em!==account.email&&(em||old.email)){
  const otherPlacements=Object.values({main:root,...root.batches}).some(batch=>batch.users.some(p=>
   p.id!==old.id&&p.active&&staffRoles.includes(p.role)&&String(p.email||'').trim().toLowerCase()===account.email));
  if(otherPlacements||await env.DB.prepare('SELECT 1 FROM staff_account_memberships WHERE account_id=? LIMIT 1').bind(account.id).first())
   fail('This login is shared by multiple team assignments. Use Login or Transfer to change an assignment.',409);
  if(!em)fail('Enter the login email for this member.');
  const duplicate=await env.DB.prepare('SELECT id FROM member_accounts WHERE email=? AND id<>?').bind(em,account.id).first();
  if(duplicate)fail('This email already belongs to another PAW login.',409);
  memberEmailUpdate={accountId:account.id,email:em};
 }
}
const next={id:old?.id||crypto.randomUUID(),name:str(x.name,100),email:em,phone:str(x.phone??old?.phone,25),country,staffReview:{...old?.staffReview,...(x.confirmCountry===true?{country:false}:{})},role:x.role,team:x.team,region,leader:x.role==='member'?str(x.leader):'',active:old?.active??true};if(old?.role==='leader')s.users.filter(p=>p.leader===old.id&&!p.region).forEach(p=>p.region=memberCallingRegion(s,p));if(old)Object.assign(old,next);else s.users.push(next);note='વ્યક્તિની વિગતો સાચવી: '+next.name}
else if(b.action==='teamRemove'){admin();const leader=s.users.find(x=>x.id===b.id&&x.role==='leader'&&x.active);if(!leader)fail('Leader not found.',404);const people=s.users.filter(x=>x.active&&x.team===leader.team&&(x.id===leader.id||(x.role==='member'&&x.leader===leader.id))),ids=new Set(people.map(x=>x.id));if(s.contacts.some(c=>ids.has(c.member)))fail('Transfer the assigned participants to another team before removing this team.');for(const person of people){person.active=false;if(s.activeCalls)delete s.activeCalls[person.id]}note='Removed team: '+leader.name+' · '+(people.length-1)+' members'}
else if(b.action==='teamRestore'){admin();const person=s.users.find(x=>x.id===b.id&&!x.active&&['leader','member'].includes(x.role));if(!person)fail('Removed team or member not found.',404);const people=person.role==='leader'?s.users.filter(x=>!x.active&&x.team===person.team&&(x.id===person.id||x.role==='member'&&x.leader===person.id)):[person],ids=new Set(people.map(x=>x.id));for(const p of people){if(s.users.some(x=>x.active&&x.team===p.team&&x.role===p.role&&x.name.trim().toLowerCase()===p.name.trim().toLowerCase()))fail('An active person already has this name. Review before restoring: '+p.name);if(p.role==='member'&&!ids.has(p.leader)&&!s.users.some(x=>x.id===p.leader&&x.active&&x.role==='leader'&&x.team===p.team))fail('Restore this member’s leader first.')}for(const p of people)p.active=true;note='Restored '+(person.role==='leader'?'team: ':'member: ')+person.name+' · '+people.length+' people'}
else if(b.action==='teamMemberRemove'){admin();const member=s.users.find(x=>x.id===b.id&&x.role==='member'&&x.active);if(!member)fail('Member not found.',404);if(s.contacts.some(c=>c.member===member.id))fail('Transfer the assigned participants to another member before removing this member.');member.active=false;if(s.activeCalls)delete s.activeCalls[member.id];note='Removed from team: '+member.name}
else if(b.action==='transfer'){admin();let a=s.users.find(p=>p.id===b.from&&p.active),z=s.users.find(p=>p.id===b.to&&p.active);if(!a||!z||a.id===z.id||a.team!==z.team||a.role!==z.role||!['member','leader'].includes(a.role))fail('આ જ ટીમ અને જવાબદારીની બીજી વ્યક્તિ પસંદ કરો.');if(a.role==='member'&&s.contacts.some(c=>c.member===a.id&&participantCallingRegion(c)!=='unknown'&&participantCallingRegion(c)!==memberCallingRegion(s,z)))fail('International Participants ફક્ત International Memberને જ આપી શકાય; Calling group મેળવો.');if(a.role==='member'){const moved=s.contacts.filter(c=>c.member===a.id),at=new Date().toISOString(),leader=s.users.find(x=>x.id===z.leader);moved.forEach(c=>{c.member=z.id;c.assignedAt=at;c.assignedBy=u.name;c.assignmentHistory=[...(c.assignmentHistory||[]),{action:'transfer',at,from:a.id,fromName:a.name,to:z.id,toName:z.name,leaderName:leader?.name||'',by:u.name}]});root.allocationHistory=[...(root.allocationHistory||[]),{id:crypto.randomUUID(),action:'transfer',at,team:z.team,batchId,batchName:s.batchName||'PAW 29',memberId:z.id,memberName:z.name,fromName:a.name,leaderName:leader?.name||'',count:moved.length,by:u.name}]}else s.users.forEach(p=>{if(p.leader===a.id){p.region=memberCallingRegion(s,p);p.leader=z.id}});a.active=false;if(s.activeCalls)delete s.activeCalls[a.id];note=a.name+' → '+z.name+' : કામ Transfer કર્યું; જૂની વ્યક્તિ નિષ્ક્રિય'}
else if(b.action==='import'){admin();if(!teams.includes(b.team)||!Array.isArray(b.rows)||!b.rows.length||b.rows.length>1000)fail('એક વાર 1 થી 1000 Rows ઉમેરો.');if(teamLocks(s)[b.team])fail('Unlock the selected calling team before uploading data.',403);
let importFile;
if(b.importId!==undefined){
 if(b.team!=='during'||!/^owner-[a-zA-Z0-9-]{8,100}$/.test(b.importId)||!str(b.fileName,100))fail('Invalid calling import.');
 s.callingImports??=[];
 importFile=s.callingImports.find(file=>file.id===b.importId);
 if(importFile?.deleted)fail('This import was deleted. Start a new upload.',409);
 if(!importFile){importFile={id:b.importId,name:str(b.fileName,100),count:0,at:new Date().toISOString()};s.callingImports.push(importFile)}
}
let count=0,updatedEmails=0;for(const r of b.rows){let phone=str(r.phone,25).replace(/\D/g,''),name=str(r.name,100);if(!name||phone.length<7||phone.length>15)continue;
const registrationEmail=b.team==='during'?String(r.email||r['email id']||r['email address']||'').trim().toLowerCase():'';
if(registrationEmail&&(registrationEmail.length>254||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(registrationEmail)))fail('Check the email format for '+name+'.');
const existing=s.contacts.filter(c=>c.phone===phone&&c.team===b.team);
if(existing.length){
  const [contact]=existing;
  if(existing.length===1&&registrationEmail&&!contact.registrationEmail&&contact.name.trim().normalize('NFC').toLowerCase()===name.normalize('NFC').toLowerCase()){
    contact.registrationEmail=registrationEmail;
    if(importFile)contact.registrationEmailImportId=importFile.id;
    updatedEmails++;
  }
  continue;
}if(b.team==='mission'&&allMissionContacts(root).some(c=>callingPhoneKey(c)===callingPhoneKey({phone,country:r.country,region:checkedRegion(r.region,r.country)})))continue;s.contacts.push({id:crypto.randomUUID(),name,phone,...(importFile?{callingImportId:importFile.id}:{}),...(registrationEmail?{registrationEmail}:{}),...(b.team==='during'&&r.phoneOriginal&&str(r.phoneOriginal,35)!==phone?{registrationPhoneOriginal:str(r.phoneOriginal,35)}:{}),gender:str(r.gender||r.sex,40),country:str(r.country,100),state:str(r.state,100),city:str(r.city,100),occupation:str(r.occupation,100),region:checkedRegion(r.region,r.country),team:b.team,kind:b.team==='during'?(['first','repeater'].includes(r.kind)?r.kind:'unknown'):'unknown',member:'',status:'બાકી',welcome:b.team==='during'&&/^done$/i.test(str(r['welcome call status'],100)),
 ...(b.team==='during'?{welcomeImportStatus:str(r['welcome call status'],100),whatsappJoinStatus:str(r['join in whatsapp'],100)}:{}),assignments:[false,false,false,false],notes:'',next:'',calls:0});count++}if(importFile)importFile.count+=count;note=count+' નવા Participants ઉમેર્યા'+(updatedEmails?' · '+updatedEmails+' registration emails added':'');if(!count&&!updatedEmails&&!(b.team==='during'&&b.allowNoChanges===true))fail('નવી માન્ય Rows મળી નથી. નામ/ફોન તપાસો અથવા Duplicate છે.')}
else if(b.action==='participantRegion'){admin();const c=s.contacts.find(c=>c.id===b.id);if(!c)fail('Participant મળ્યો નથી.',404);const region=checkedRegion(b.region,b.country);if(region==='unknown')fail('દેશ અથવા Calling group પસંદ કરો.');const member=s.users.find(x=>x.id===c.member);if(member&&region!==memberCallingRegion(s,member)){if(Object.values(s.activeCalls||{}).some(a=>a.contactId===c.id))fail('પહેલાં ચાલતા Callની Remark સાચવો.');c.member=''}c.country=str(b.country,100);for(const k of ['state','city','occupation'])if(b[k]!==undefined)c[k]=str(b[k],100);c.region=region;note=c.name+' : દેશ / Calling group સાચવ્યો'}
else if(b.action==='unassign'){
  admin();
  const member=s.users.find(person=>person.active&&person.role==='member'&&person.id===b.member&&person.team===b.phase);
  if(!member)fail('Select a member from this calling team.',400);
  if(b.all!==true&&(!Array.isArray(b.ids)||!b.ids.length||b.ids.some(id=>typeof id!=='string')))fail('Select participants to unassign.',400);
  const ids=new Set(b.all===true?[]:b.ids);
  const selected=s.contacts.filter(contact=>contact.team===member.team&&contact.member===member.id&&(b.all===true||ids.has(contact.id)));
  if(!selected.length||(b.all!==true&&selected.length!==ids.size))fail('The selected allocation changed. Refresh and try again.',409);
  if(selected.some(contact=>s.activeCalls?.[member.id]?.contactId===contact.id))fail('Save or cancel the active call before unassigning that participant.',409);
  const at=new Date().toISOString();
  for(const contact of selected){
    contact.member='';
    delete contact.assignedAt;
    delete contact.assignedBy;
  }
  root.allocationHistory=[...(root.allocationHistory||[]),{
    id:crypto.randomUUID(),action:'unassigned',at,team:member.team,batchId,batchName:s.batchName||'PAW 29',
    memberId:member.id,memberName:member.name,leaderName:s.users.find(person=>person.id===member.leader)?.name||'',
    count:selected.length,by:u.name,
  }];
  note=selected.length+' participants returned to unassigned data.';
}
else if(b.action==='allocate'){
  admin();
  const member=s.users.find(person=>person.id===b.member&&person.active&&person.role==='member');
  const count=Number(b.count);
  if(member?.staffReview?.country)fail('Confirm the member country before allocation.');
  if(!member||!Number.isInteger(count)||count<1)fail('Member અને સંખ્યા પસંદ કરો.');
  const region=memberCallingRegion(s,member),during=member.team==='during';
  if(teamLocks(s)[member.team])fail('Unlock the selected calling team before allocating data.',403);
  if((b.phase!==undefined&&b.phase!==member.team)||(b.region!==undefined&&b.region!==region))fail('Choose a member from the selected calling team and region.');
  if(b.kind!==undefined&&(!during||!['first','repeater','both','unknown'].includes(b.kind)))fail('Choose a valid During PAW participant type.');
  const available=s.contacts.filter(c=>c.team===member.team&&!c.member&&participantCallingRegion(c)===region);
  let pool;
  if(during){
    const first=available.filter(c=>c.kind==='first'),repeaters=available.filter(c=>c.kind==='repeater');
    pool=b.kind==='unknown'?available.filter(c=>!['first','repeater'].includes(c.kind)):b.kind==='first'?first:b.kind==='repeater'?repeaters:b.kind==='both'?[...first,...repeaters]:
      b.repeaters===true?available:first;
  }else{
    const seen=new Set([...missionNumberUsage(root,batchId),
      ...(await env.DB.prepare("SELECT p.phone_key FROM master_people p LEFT JOIN master_assignments a ON a.master_id=p.id WHERE a.master_id IS NOT NULL OR json_extract(p.source_details,'$.called')=1").all()).results.map(p=>p.phone_key)]);
    pool=available.filter(c=>{
      const key=callingPhoneKey(c);
      if(seen.has(key))return false;
      seen.add(key);
      return true;
    });
  }
  if(pool.length<count)fail('માત્ર '+pool.length+' Participants ફાળવવાના બાકી છે.');
  const at=new Date().toISOString(),leader=s.users.find(x=>x.id===member.leader),assigned=pool.slice(0,count);
  if(during){
    const totals=rows=>{
      const result={first:0,repeater:0,unknown:0};
      for(const row of rows)result[row.kind==='first'||row.kind==='repeater'?row.kind:'unknown']++;
      return result;
    };
    const allocated=totals(assigned),remaining=totals(available);
    for(const kind of Object.keys(remaining))remaining[kind]-=allocated[kind];
    allocationReport={region,allocated,remaining};
  }
  for(const contact of assigned){
    contact.member=member.id;
    contact.assignedAt=at;
    contact.assignedBy=u.name;
    contact.assignmentHistory=[...(contact.assignmentHistory||[]),{action:'allocated',at,to:member.id,toName:member.name,leaderName:leader?.name||'',by:u.name}];
  }
  root.allocationHistory=[...(root.allocationHistory||[]),{id:crypto.randomUUID(),action:'allocated',at,team:member.team,batchId,batchName:s.batchName||'PAW 29',memberId:member.id,memberName:member.name,leaderName:leader?.name||'',count,by:u.name,...(allocationReport?{report:allocationReport}:{})}];
  note=member.name+'ને વધારાના '+count+' Participants ફાળવ્યા';
}
else if(b.action==='callStart'){if(u.role!=='member')fail('Calling ફક્ત ICL Member શરૂ કરી શકે છે.',403);let c=visible(s,u).find(c=>c.id===b.id);if(!c)fail('Participant મળ્યો નથી.',404);if(participantCallingRegion(c)!=='unknown'&&participantCallingRegion(c)!==memberCallingRegion(s,u))fail('આ Participantનો Calling group Member સાથે મેળ ખાતો નથી.',403);if(b.assignment!==undefined){if(c.team!=='during'||!Number.isInteger(b.assignment)||b.assignment<1||b.assignment>4)fail('Assignmentનો નંબર પસંદ કરો.');if(c.assignments?.[b.assignment-1]===true)fail('આ Assignment Done છે; Reminder Callની જરૂર નથી.',409);}s.activeCalls=s.activeCalls||{};if(s.activeCalls[u.id])fail('પહેલાના Callનું પરિણામ અને Remark સાચવો; પછી જ બીજો Call શરૂ થશે.',409);s.activeCalls[u.id]={id:crypto.randomUUID(),contactId:c.id,assignment:b.assignment||null,startedAt:new Date().toISOString()};note=c.name+' : Call શરૂ; Remark બાકી'}
else if(b.action==='call'){if(u.role!=='member')fail('Calling Update ફક્ત ICL Member કરે છે.',403);let c=visible(s,u).find(c=>c.id===b.id);if(!c)fail('Participant મળ્યો નથી.',404);const current=s.activeCalls?.[u.id];if(!current||current.contactId!==c.id)fail('આ Participantનો Call પહેલાં શરૂ કરો અને તેનું જ પરિણામ ભરો.',409);if((!statuses.includes(b.status)&&b.status!=='કૉલ થયો નથી')||b.status==='બાકી')fail('Callનું પરિણામ પસંદ કરો.');const remark=str(b.notes,2000);if(!remark)fail('વાતચીતનું નિષ્કર્ષ / Remark લખવું ફરજિયાત છે.');let now=new Date().toISOString();const placed=b.status!=='કૉલ થયો નથી';if(placed){c.status=b.status;c.notes=remark;c.lastAttemptNote='';c.next=str(b.next,30);c.calls=(Number(c.calls)||0)+1;c.lastCallAt=now;if(c.team==='mission'){if(b.afterCallRemark!==undefined&&b.afterCallRemark!==null)c.afterCallRemark=str(b.afterCallRemark,1000);if(b.registrationRemark!==undefined&&b.registrationRemark!==null)c.registrationRemark=str(b.registrationRemark,1000)}if(c.team==='during')c.welcome=b.welcome===true}else c.lastAttemptNote=remark;c.callLog=[...(c.callLog||[]),{sessionId:current.id,memberId:u.id,memberName:u.name,startedAt:current.startedAt,at:now,status:b.status,assignment:current.assignment||null,placed,notes:remark,afterCallRemark:c.afterCallRemark||'',registrationRemark:c.registrationRemark||'',next:placed?c.next:''}].slice(-50);delete s.activeCalls[u.id];note=c.name+(placed?' : Callનું પરિણામ અને Remark સાચવ્યા':' : Call થયો નથી; Remark સાચવી')}
else if(b.action==='assignments'){admin();if(!Array.isArray(b.rows)||b.rows.length>1000)fail('માન્ય ફાઇલ ઉમેરો.');let count=0;for(const r of b.rows){let phone=str(r.phone,25).replace(/\D/g,'');let c=s.contacts.find(c=>c.team==='during'&&c.phone===phone);let idx=Number(r.assignment)-1;if(c&&idx>=0&&idx<4&&Number.isInteger(idx)){c.assignments[idx]=true;count++}}note=count+' Assignment Entries Import કરી';if(!count)fail('મેળ ખાતા ફોન અને Assignment નંબર મળ્યા નથી.')}
else if(b.action==='workshop'){admin();if(!str(b.name)||!Array.isArray(b.dates)||b.dates.length!==4)fail('Workshop અને 4 Dates ઉમેરો.');let dates=b.dates.map(d=>str(d,10));if(dates.some(d=>d&&!/^\d{4}-\d{2}-\d{2}$/.test(d)))fail('તારીખ યોગ્ય નથી.');if(dates.every(Boolean)&&dates.slice(1).some((d,i)=>(Date.parse(d)-Date.parse(dates[i]))/86400000!==2))fail('Sessions વચ્ચે એક દિવસનો ગાળો રાખો.');const startsAt=str(b.startsAt,35);if(startsAt&&(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(startsAt)||!Number.isFinite(Date.parse(startsAt+'+05:30'))))fail('શરૂઆતનો સમય યોગ્ય નથી.');if(startsAt&&dates[0]&&startsAt.slice(0,10)!==dates[0])fail('શરૂઆતની તારીખ Session 1 સાથે મેળવો.');const sessionEnds=b.sessionEnds||s.workshop?.sessionEnds||['','','',''];if(!Array.isArray(sessionEnds)||sessionEnds.length!==4||sessionEnds.some(x=>x&&!Number.isFinite(Date.parse(x+'+05:30'))))fail('Session end times are invalid.');s.workshop={name:str(b.name,100),dates,startsAt,sessionEnds};note='Workshopની વિગતો સાચવી'}else fail('Unknown action');
const nextBatchId=root.batchActionNext;delete root.batchActionNext;s.history.push({at:new Date().toISOString(),by:u.name,note});s.history=s.history.slice(-1000);let result;if(scopedCall){const after=s.contacts.find(c=>c.id===b.id);after.callVersion=(callBefore.callVersion||0)+1;if(b.action==='call'){after.lastCompletedSessionId=callActiveBefore.id;after.lastCompletedMemberId=u.id;}result=await persistCallWrite(env,{batchId,user:callUserBefore,before:callBefore,after,activeBefore:callActiveBefore,activeAfter:s.activeCalls?.[u.id]||null,history:s.history.at(-1)});}else result=await persistMasterChanges(env,root,s,batchId,row.revision,managedBefore,memberEmailUpdate);if(!result.meta.changes)return json({error:'એકસાથે Update થયો. Refresh કરીને ફરી કરો.'},409);return json({ok:true,message:note,...(blessingNotification?{blessingNotification}:{}),...(allocationReport?{allocationReport}:{}),...(nextBatchId?{createdBatchId:nextBatchId}:{})})
}catch(e){return json({error:e.status?e.message:'સાચવી શકાયું નથી. કૃપા કરીને ફરી પ્રયત્ન કરો.'},e.status||500)}}};
