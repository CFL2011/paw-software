import {hydrateCallingRuntime,serializeCallingRoot} from './calling-runtime.js';
import {transliterateNameText} from './name-transliteration.js';
// The large master pool is normalized and paginated; it is never serialized into app_state.
const masterJson=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const masterFail=(message,status=400)=>{throw Object.assign(new Error(message),{status})};
const mstr=(v,n=500)=>String(v??'').trim().slice(0,n);
export function normalizeMasterPhone(raw,region='india'){let digits=String(raw??'').replace(/\D/g,'');if(/[eE]/.test(String(raw)))return null;if(region==='india'){if(digits.length===12&&digits.startsWith('91'))digits=digits.slice(2);else if(digits.length===11&&digits.startsWith('0'))digits=digits.slice(1);return /^[6-9]\d{9}$/.test(digits)?'91'+digits:null}return /^\d{7,15}$/.test(digits)?digits:null}
export function masterEnglishName(name){return !!mstr(name)&&![...String(name)].some(ch=>/\p{L}/u.test(ch)&&!/\p{Script=Latin}/u.test(ch))}
function proposeEnglishName(original){
  const proposed=original.normalize('NFC').replace(/[^\s]+/gu,word=>{
    if(masterEnglishName(word))return word;
    const latin=transliterateNameText(word,{unknown:'?'});
    if(!/[a-z]/i.test(latin)||latin.includes('?'))return word;
    return latin.toLowerCase().replace(/^[a-z]/,letter=>letter.toUpperCase());
  }).replace(/\s+/g,' ').trim();
  return /[a-z]/i.test(proposed)&&masterEnglishName(proposed)?mstr(proposed):'';
}
async function completeMissingMasterNames(env){
  const rows=(await env.DB.prepare("SELECT p.id,p.original_name FROM master_people p JOIN master_imports i ON i.id=p.import_id WHERE p.name_en='' AND p.name_review=1 AND i.status='completed' AND p.source_id LIKE 'owner-upload:%'").all()).results;
  const proposals=rows.map(row=>({id:row.id,name:proposeEnglishName(row.original_name)})).filter(row=>row.name);
  let updated=0;
  for(let start=0;start<proposals.length;start+=100){
    const result=await env.DB.prepare(`UPDATE master_people SET name_en=json_extract(candidate.value,'$.name'),updated_at=?
      FROM json_each(?) AS candidate WHERE master_people.id=json_extract(candidate.value,'$.id') AND master_people.name_en=''`)
      .bind(new Date().toISOString(),JSON.stringify(proposals.slice(start,start+100))).run();
    updated+=result.meta.changes;
  }
  return {updated};
}
const calledMaster = alias=>`(COALESCE(json_extract(${alias}.record_json,'$.calls'),0)>0 OR COALESCE(json_extract(${alias}.record_json,'$.lastCallAt'),'')<>'' OR EXISTS(
 SELECT 1 FROM json_each(json_extract(${alias}.record_json,'$.callLog')) c
 WHERE json_extract(c.value,'$.placed') IS NOT 0))`;
const missionContactCalled=c=>c.calls>0||!!c.lastCallAt||c.callLog?.some(call=>call.placed!==false);
export function missionNumberUsage(root,calledOnly=false){
 const numbers=new Set(root.calledRetiredMissionNumbers||[]);
 if(!calledOnly)for(const phone of root.retiredMissionNumbers||[])numbers.add(phone);
 for(const batch of Object.values({main:root,...root.batches})){
  for(const contact of batch.contacts||[]){
   if(contact.team!=='mission'||contact.masterId)continue;
   if(missionContactCalled(contact)||(!calledOnly&&contact.member)){
    const key=normalizeMasterPhone(contact.phone,contact.region||(contact.country&&!/^(india|bharat)$/i.test(contact.country)?'international':'india'));
    if(key)numbers.add(key);
   }
  }
 }
 return [...numbers];
}
function masterAvailability(root,batchId){
 const previous=[];
 if(batchId)for(const id of ['main',...Object.keys(root.batches||{})]){
  if(id===batchId)break;
  previous.push(id);
 }
 const inProgress=Object.values({main:root,...root.batches}).flatMap(batch=>Object.values(batch.activeCalls||{}).map(call=>call.contactId));
 return [JSON.stringify(missionNumberUsage(root)),JSON.stringify(previous),batchId||'',JSON.stringify(inProgress)];
}
const poolAvailable=`COALESCE(json_extract(p.source_details,'$.called'),0)=0 AND p.phone_review=0 AND p.name_en<>'' AND p.import_id IN(SELECT id FROM master_imports WHERE status='completed')
 AND p.phone_key NOT IN(SELECT value FROM json_each(?))
 AND NOT EXISTS(SELECT 1 FROM master_assignments prior WHERE prior.master_id=p.id
   AND ((prior.batch_id NOT IN(SELECT value FROM json_each(?)) AND NOT(length(prior.member_id)=0 AND (prior.batch_id=? OR json_extract(prior.record_json,'$.calls')=0 AND prior.assigned_by='')))
    OR ${calledMaster('prior')} OR 'master-'||prior.master_id IN(SELECT value FROM json_each(?))))`;
export async function masterSummary(env,root={},batchId){
 const available=masterAvailability(root,batchId);
 const totals=await env.DB.prepare(`SELECT COUNT(*) AS total,
 COALESCE(SUM(p.phone_review=1),0) AS phoneReview,COALESCE(SUM(p.name_review=1),0) AS nameReview,
 COALESCE(SUM(length(a.member_id)>0),0) AS assigned,
 COALESCE(SUM(${calledMaster('a')} OR json_extract(p.source_details,'$.called')=1 OR p.phone_key IN(SELECT value FROM json_each(?))),0) AS used,
 COALESCE(SUM(a.batch_id=? OR ? IN (SELECT value FROM json_each(json_extract(a.record_json,'$.earlierBatchIds')))),0) AS batchAllocated,
 COALESCE(SUM(a.batch_id=? AND length(a.member_id)>0),0) AS batchAssigned,
 COALESCE(SUM(a.batch_id=? AND ${calledMaster('a')}),0) AS batchCalled,
 COALESCE(SUM(${poolAvailable}),0) AS available,
 COALESCE(SUM(p.region='india' AND ${poolAvailable}),0) AS availableIndia
 FROM master_people p LEFT JOIN master_assignments a ON a.master_id=p.id`).bind(JSON.stringify(missionNumberUsage(root,true)),...Array(4).fill(batchId||''),...available,...available).first();
 const batch=batchId==='main'?root:root.batches?.[batchId];
 const legacy=(batch?.contacts||[]).filter(c=>c.team==='mission'&&!c.masterId);
 totals.batchAllocated+=legacy.filter(c=>c.member||c.assignedAt||c.assignmentHistory?.length||missionContactCalled(c)).length;
 totals.batchAssigned+=legacy.filter(c=>c.member).length;
 totals.batchCalled+=legacy.filter(missionContactCalled).length;
 return totals;
}
export async function masterImportStatus(env,id){const batch=await env.DB.prepare('SELECT * FROM master_imports WHERE id=?').bind(id).first();if(!batch)return null;const counts=await env.DB.prepare('SELECT COUNT(*) AS stored,COALESCE(SUM(phone_review=1),0) AS phoneReview,COALESCE(SUM(name_review=1),0) AS nameReview FROM master_people WHERE import_id=?').bind(id).first();const receipt=await env.DB.prepare('SELECT COUNT(*) AS chunks,COALESCE(SUM(received),0) AS received,COALESCE(SUM(inserted),0) AS inserted FROM master_import_chunks WHERE import_id=?').bind(id).first();return{...batch,...counts,...receipt}}
export async function masterIngest(req,env){const key=req.headers.get('X-Master-Import-Key')||'';if(!env.MASTER_IMPORT_KEY||key!==env.MASTER_IMPORT_KEY||!Number.isFinite(Date.parse(env.MASTER_IMPORT_EXPIRES||''))||Date.now()>Date.parse(env.MASTER_IMPORT_EXPIRES||'1970-01-01'))return masterJson({error:'Import access expired or unavailable'},403);if(req.headers.get('Origin'))return masterJson({error:'Use the authenticated owner import screen'},403);if(req.method==='GET'){return masterJson({summary:await masterSummary(env),import:await masterImportStatus(env,new URL(req.url).searchParams.get('importId')||'')})}if(req.method!=='POST')return masterJson({error:'Method not allowed'},405);const b=await req.json(),id=mstr(b.importId,180);if(!/^[a-zA-Z0-9:_-]{5,180}$/.test(id))masterFail('Invalid import id');const state=await env.DB.prepare("SELECT value,revision FROM app_state WHERE id='main'").first();
const root=state?await hydrateCallingRuntime(env,JSON.parse(state.value)):null,batchId=req.headers.get('X-Paw-Batch')||'main';
const batch=batchId==='main'?root:root?.batches?.[batchId];
if(!batch||batch.archivedAt||batch.teamLocks?.mission!==false)masterFail('Unlock Mission PAW Calling Team before uploading data.',403);
const unlocked="EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=?)";
const importing="EXISTS(SELECT 1 FROM master_imports WHERE id=? AND status='uploading')";
if(b.action==='init'){if(!Number.isInteger(b.expectedRows)||b.expectedRows<1||b.expectedRows>100000)masterFail('Invalid import size');const sourceId=mstr(b.sourceId,180),sourceUrl=mstr(b.sourceUrl,500);if((!sourceUrl.startsWith('https://docs.google.com/spreadsheets/d/')&&!(env.OWNER_CSV_UPLOAD===true&&sourceUrl==='Owner CSV upload'))||!/^[-a-zA-Z0-9:_]{1,180}$/.test(sourceId))masterFail('Source Sheet required');await env.DB.prepare('INSERT OR IGNORE INTO master_imports(id,source_id,source_url,source_tab,expected_rows,started_at,status) SELECT ?,?,?,?,?,?,? WHERE '+unlocked).bind(id,sourceId,sourceUrl,mstr(b.sourceTab,100),b.expectedRows,new Date().toISOString(),'uploading',state.revision).run();const initialized=await masterImportStatus(env,id);if(!initialized)masterFail('Batch changed during upload. Refresh and try again.',409);if(initialized.source_id!==sourceId||initialized.source_url!==sourceUrl||initialized.source_tab!==mstr(b.sourceTab,100)||initialized.expected_rows!==b.expectedRows)masterFail('Import id belongs to a different source snapshot.',409);return masterJson({ok:true,import:initialized})}const imp=await masterImportStatus(env,id);if(!imp)masterFail('Import not initialized',404);if(b.action==='chunk'){if(!Number.isInteger(b.chunkIndex)||b.chunkIndex<0||!Array.isArray(b.rows)||!b.rows.length||b.rows.length>500)masterFail('Invalid import chunk');if(imp.status==='completed')return masterJson({ok:true,alreadyComplete:true,import:imp});if(JSON.stringify(b.rows).length>900000)masterFail('Chunk too large');const now=new Date().toISOString();const rows=b.rows.map(r=>{if(!Number.isInteger(r.sourceRow)||r.sourceRow<2)masterFail('Invalid source row');const original=String(r.originalName??'').slice(0,500),name=mstr(r.nameEn,500),phone=String(r.phone??'').slice(0,100);const validName=masterEnglishName(name);if(!original.trim()||(!validName&&env.OWNER_CSV_UPLOAD!==true))masterFail('Verified/proposed English display name required');const region=r.region==='international'?'international':'india',country=region==='india'?'India':mstr(r.country,100);if(region==='international'&&(!country||['india','in','bharat','भारत','ભારત'].includes(country.toLowerCase())))masterFail('International rows need their country.');const phoneKey=normalizeMasterPhone(phone,region);
const sourceCallRemark=mstr(r.sourceCallRemark,150),sourceDetails={
 state:mstr(r.state,100),callRemark:sourceCallRemark,afterCallRemark:mstr(r.sourceAfterCallRemark,800),
 registrationRemark:mstr(r.sourceRegistrationRemark,800),remark:mstr(r.sourceRemark,1500),
 called:/^(?:done|called|wrong no\.?(?: number)?|wrong number|not answered|no answer|spoke|call back|callback|connected|answered|busy)$/i.test(sourceCallRemark)
};
return{sourceDetails,country,region,id:imp.source_id+':'+r.sourceRow,importId:id,sourceId:imp.source_id,sourceRow:r.sourceRow,sourceSr:String(r.sourceSr??'').slice(0,50),originalName:original,nameEn:validName?name:proposeEnglishName(original),phoneOriginal:mstr(r.phoneOriginal,100)||phone,phoneDisplay:phone,phoneKey,phoneReview:phoneKey?0:1,nameReview:r.nameReview||!validName?1:0,at:now}});const writes=await env.DB.batch([env.DB.prepare(`INSERT OR IGNORE INTO master_people(id,import_id,source_id,source_row,source_sr,original_name,name_en,phone_original,phone_display,phone_key,country,region,kind,phone_review,name_review,created_at,updated_at,source_details) SELECT json_extract(value,'$.id'),json_extract(value,'$.importId'),json_extract(value,'$.sourceId'),json_extract(value,'$.sourceRow'),json_extract(value,'$.sourceSr'),json_extract(value,'$.originalName'),json_extract(value,'$.nameEn'),json_extract(value,'$.phoneOriginal'),json_extract(value,'$.phoneDisplay'),json_extract(value,'$.phoneKey'),json_extract(value,'$.country'),json_extract(value,'$.region'),'unknown',json_extract(value,'$.phoneReview'),json_extract(value,'$.nameReview'),json_extract(value,'$.at'),json_extract(value,'$.at'),json_extract(value,'$.sourceDetails') FROM json_each(?) WHERE NOT EXISTS(SELECT 1 FROM master_import_chunks WHERE import_id=? AND chunk_index=?) AND ${unlocked} AND ${importing}`).bind(JSON.stringify(rows),id,b.chunkIndex,state.revision,id),env.DB.prepare(`INSERT OR IGNORE INTO master_import_chunks(import_id,chunk_index,received,inserted,at) SELECT ?,?,?,(SELECT COUNT(*) FROM master_people WHERE import_id=?)-COALESCE((SELECT SUM(inserted) FROM master_import_chunks WHERE import_id=?),0),? WHERE ${unlocked} AND ${importing}`).bind(id,b.chunkIndex,rows.length,id,id,now,state.revision,id)]);if(!writes[1].meta.changes&&!await env.DB.prepare('SELECT 1 FROM master_import_chunks WHERE import_id=? AND chunk_index=?').bind(id,b.chunkIndex).first())masterFail('Batch or import changed during upload. Refresh and try again.',409);return masterJson({ok:true,import:await masterImportStatus(env,id)})}if(b.action==='complete'){const status=await masterImportStatus(env,id);if(status.received!==status.expected_rows||(env.OWNER_CSV_UPLOAD!==true&&status.stored!==status.expected_rows))masterFail('Import count differs from the source; keep incomplete for review.',409);const done=await env.DB.prepare("UPDATE master_imports SET status='completed',completed_at=? WHERE id=? AND "+unlocked).bind(new Date().toISOString(),id,state.revision).run();if(!done.meta.changes)masterFail('Batch or import changed during upload. Refresh and try again.',409);return masterJson({ok:true,import:await masterImportStatus(env,id),summary:await masterSummary(env)})}masterFail('Unknown import action')}
export async function masterManagedContacts(env,ctx){let sql='SELECT a.*,p.name_en,p.original_name,p.phone_display,p.country,p.region,p.kind,p.phone_key FROM master_assignments a JOIN master_people p ON p.id=a.master_id WHERE a.batch_id=? AND length(a.member_id)>0',args=[ctx.batchId];if(ctx.u.role==='member'){sql+=' AND a.member_id=?';args.push(ctx.u.id)}else if(ctx.u.role==='leader'){sql+=' AND a.member_id IN(SELECT value FROM json_each(?))';args.push(JSON.stringify(ctx.s.users.filter(u=>u.active&&u.leader===ctx.u.id&&u.role==='member').map(u=>u.id)))}const rows=(await env.DB.prepare(sql).bind(...args).all()).results;return rows.map(r=>{const c=JSON.parse(r.record_json);return{...c,masterId:r.master_id,name:r.name_en,originalName:r.original_name,phone:r.phone_display,dialPhone:r.phone_key?'+'+r.phone_key:r.phone_display,country:r.country,region:r.region,kind:r.kind,member:r.member_id,assignedAt:r.assigned_at,assignedBy:r.assigned_by}})}
export async function masterLedger(env){return(await env.DB.prepare('SELECT id,action,at,batch_id AS batchId,batch_name AS batchName,from_member AS fromName,member_id AS memberId,member_name AS memberName,leader_name AS leaderName,count,by_name AS "by" FROM master_allocation_log ORDER BY at DESC LIMIT 1000').all()).results.map(r=>({...r,team:'mission'}))}
function masterWhere(url,root,batchId){const query=mstr(url.searchParams.get('q'),100),filter=url.searchParams.get('filter')||'',region=url.searchParams.get('region')||'';let where='1=1',args=[];if(query){where+=' AND (p.name_en LIKE ? OR p.original_name LIKE ? OR p.phone_display LIKE ? OR p.phone_key LIKE ?)';args.push(...Array(4).fill('%'+query+'%'))}if(filter==='assigned')where+=" AND length(a.member_id)>0";if(filter==='unassigned')where+=" AND COALESCE(length(a.member_id),0)=0";if(filter==='passed')where+=' AND p.phone_review=0 AND p.name_review=0';if(filter==='phone_review')where+=' AND p.phone_review=1';if(filter==='name_review')where+=' AND p.name_review=1';if(filter==='ready'){where+=' AND '+poolAvailable;args.push(...masterAvailability(root,batchId))}if(['india','international'].includes(region)){where+=' AND p.region=?';args.push(region)}return{where,args}}
async function deleteMasterImport(env,ctx,body){
 const {id,confirmation}=body;
 const file=await env.DB.prepare('SELECT * FROM master_imports WHERE id=?').bind(String(id||'')).first();
 if(!file)masterFail('Import not found.',404);
 if(confirmation!=='DELETE')masterFail('Type DELETE to confirm.');
 const inProgress=Object.values({main:ctx.root,...ctx.root.batches}).flatMap(batch=>Object.values(batch.activeCalls||{}).map(call=>call.contactId));
 const active=await env.DB.prepare("SELECT 1 FROM master_people WHERE import_id=? AND 'master-'||id IN(SELECT value FROM json_each(?)) LIMIT 1").bind(file.id,JSON.stringify(inProgress)).first();
 if(active)masterFail('Finish or cancel the active call before deleting this import.',409);
 const token=crypto.randomUUID();
 ctx.root.masterWriteToken=token;
 ctx.root.history=[...(ctx.root.history||[]),{at:new Date().toISOString(),by:ctx.u.name,note:'Deleted a Mission calling data import.'}].slice(-1000);
 const guard="EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)";
 const [saved,,, ,removed]=await env.DB.batch([
  env.DB.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main' AND revision=? AND EXISTS(SELECT 1 FROM master_imports WHERE id=?)").bind(serializeCallingRoot(ctx.root),ctx.revision,file.id),
  ...["DELETE FROM master_assignments WHERE master_id IN(SELECT id FROM master_people WHERE import_id=?)","DELETE FROM master_people WHERE import_id=?","DELETE FROM master_import_chunks WHERE import_id=?","DELETE FROM master_imports WHERE id=?"]
   .map(sql=>env.DB.prepare(sql+' AND '+guard).bind(file.id,ctx.revision+1,token)),
 ]);
 if(!saved.meta.changes||!removed.meta.changes)masterFail('The import changed. Refresh and try again.',409);
 return masterJson({ok:true,message:'Import and its calling records deleted.'});
}
export async function masterOwnerApi(req,env,ctx){if(ctx.u.role!=='owner')return masterJson({error:'Owner only'},403);const url=new URL(req.url);if(req.method==='GET'){const{where,args}=masterWhere(url,ctx.root,ctx.batchId),page=Math.max(0,Math.min(100000,Math.floor(Number(url.searchParams.get('page'))||0))),size=50;const count=await env.DB.prepare('SELECT COUNT(*) AS count FROM master_people p LEFT JOIN master_assignments a ON a.master_id=p.id WHERE '+where).bind(...args).first();const rows=(await env.DB.prepare(`SELECT p.*,a.member_id,a.member_name,a.leader_name,a.batch_id,a.batch_name,a.assigned_at,a.assigned_by,json_extract(a.record_json,'$.status') AS call_status,json_extract(a.record_json,'$.notes') AS call_note,
json_extract(p.source_details,'$.state') AS source_state,json_extract(p.source_details,'$.callRemark') AS source_call_remark,
json_extract(p.source_details,'$.afterCallRemark') AS source_after_call_remark,json_extract(p.source_details,'$.registrationRemark') AS source_registration_remark,
json_extract(p.source_details,'$.remark') AS source_remark,json_extract(p.source_details,'$.called') AS source_called
FROM master_people p LEFT JOIN master_assignments a ON a.master_id=p.id WHERE ${where} ORDER BY p.source_row,p.id LIMIT ? OFFSET ?`).bind(...args,size,page*size).all()).results;const imports=(await env.DB.prepare(`SELECT i.*,COALESCE(p.stored,0) AS stored,COALESCE(p.india,0) AS india,COALESCE(p.international,0) AS international
 FROM master_imports i LEFT JOIN (
  SELECT import_id,COUNT(*) AS stored,SUM(region='india') AS india,SUM(region='international') AS international
  FROM master_people GROUP BY import_id
 ) p ON p.import_id=i.id ORDER BY i.started_at DESC,i.id`).all()).results;return masterJson({summary:await masterSummary(env,ctx.root,ctx.batchId),rows,total:count.count,page,pageSize:size,imports})}if(req.method!=='POST')return masterJson({error:'Method not allowed'},405);const b=await req.json();if(b.action==='completeMissingNames')return masterJson(await completeMissingMasterNames(env));if(b.action==='deleteImport')return deleteMasterImport(env,ctx,b);if(b.action==='upload'){if(ctx.locks.mission)masterFail('Unlock Mission PAW Calling Team before uploading data.',403);if(!/^[a-zA-Z0-9_-]{8,100}$/.test(b.importId||'')||!['init','chunk','complete'].includes(b.uploadAction))masterFail('Invalid upload');const key=crypto.randomUUID(),payload={...b,action:b.uploadAction,sourceId:'owner-upload:'+b.importId,sourceUrl:'Owner CSV upload',sourceTab:mstr(b.fileName,100)||'Owner upload'};return masterIngest(new Request('https://internal/api/master/ingest',{method:'POST',headers:{'Content-Type':'application/json','X-Master-Import-Key':key,'X-Paw-Batch':ctx.batchId},body:JSON.stringify(payload)}),{...env,OWNER_CSV_UPLOAD:true,MASTER_IMPORT_KEY:key,MASTER_IMPORT_EXPIRES:new Date(Date.now()+60000).toISOString()})}if(b.action==='allocate')return masterAllocate(env,ctx,b);if(b.action==='review'){const p=await env.DB.prepare('SELECT p.*,a.master_id AS assigned FROM master_people p LEFT JOIN master_assignments a ON a.master_id=p.id WHERE p.id=?').bind(mstr(b.id,250)).first();if(!p)masterFail('Person not found',404);const name=mstr(b.nameEn,500);if(!masterEnglishName(name))masterFail('English display name required');const country=mstr(b.country,100)||p.country;const region=['india','international'].includes(b.region)?b.region:p.region;if((region==='india'&&!['india','bharat','भारत','ભારત'].includes(country.toLowerCase()))||(region==='international'&&['india','bharat','भारत','ભારત'].includes(country.toLowerCase())))masterFail('Country and calling group must match.');const phone=mstr(b.phone,100),phoneKey=normalizeMasterPhone(phone,region);if(!phoneKey)masterFail('Valid mobile number required');if(p.assigned&&(phoneKey!==p.phone_key||region!==p.region))masterFail('Assigned number/group cannot change; transfer/review the assignment first.',409);try{const saved=await env.DB.prepare('UPDATE master_people SET name_en=?,phone_display=?,phone_key=?,country=?,region=?,phone_review=0,name_review=0,updated_at=? WHERE id=? AND (NOT EXISTS(SELECT 1 FROM master_assignments a WHERE a.master_id=master_people.id) OR (phone_key=? AND region=?))').bind(name,phone,phoneKey,country,region,new Date().toISOString(),p.id,phoneKey,region).run();if(!saved.meta.changes)masterFail('This record was assigned while editing. Refresh and review the assignment.',409)}catch(e){if(/UNIQUE/i.test(e.message))masterFail('This phone number is already in the master list.',409);throw e}return masterJson({ok:true,message:'Details verified and saved.'})}masterFail('Unknown owner action')}
async function masterAllocate(env,ctx,b){const member=ctx.s.users.find(u=>u.active&&u.role==='member'&&u.id===b.member&&u.team==='mission'),n=Number(b.count);if(member?.staffReview?.country)masterFail('Confirm this member’s country before allocating calls.');if(!member||!Number.isInteger(n)||n<1||n>1000)masterFail('Select a Mission member and 1–1000 participants.');if(ctx.locks.mission)masterFail('Unlock the Mission PAW Calling Team before allocating data.',403);if(b.revision!==ctx.revision)masterFail('Another update arrived. Refresh and retry.',409);const region=ctx.regionForUser(ctx.s,member);if((b.phase!==undefined&&b.phase!=='mission')||(b.region!==undefined&&b.region!==region))masterFail('Choose a Mission member from the selected region.');const eligible='p.region=? AND '+poolAvailable;const args=[region,...masterAvailability(ctx.root,ctx.batchId)],available=(await env.DB.prepare('SELECT COUNT(*) AS n FROM master_people p WHERE '+eligible).bind(...args).first()).n;if(available<n)masterFail('Only '+available+' matching unassigned records are available.');const token=crypto.randomUUID(),at=new Date().toISOString(),leader=ctx.s.users.find(u=>u.id===member.leader),batchName=ctx.s.batchName||'PAW 29';ctx.root.masterWriteToken=token;const rootSql=env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(ctx.root),'main',ctx.revision);const record={team:'mission',status:'બાકી',notes:'',calls:0,next:'',welcome:false,assignments:[false,false,false,false],afterCallRemark:'',registrationRemark:''};const insert=env.DB.prepare(`INSERT INTO master_assignments(master_id,batch_id,batch_name,member_id,member_name,leader_name,assigned_at,assigned_by,allocation_id,record_json) SELECT p.id,?,?,?,?,?,?,?,?,json_set(COALESCE((SELECT prior.record_json FROM master_assignments prior WHERE prior.master_id=p.id),?),'$.id','master-'||p.id,'$.masterId',p.id,'$.member',?,'$.name',p.name_en,'$.originalName',p.original_name,'$.phone',p.phone_display,'$.country',p.country,'$.region',p.region,'$.kind',p.kind,'$.assignedAt',?,'$.assignedBy',?,
 '$.earlierBatchIds',json((SELECT json_group_array(value) FROM (
  SELECT prior.batch_id AS value FROM master_assignments prior WHERE prior.master_id=p.id
  UNION SELECT history.value FROM master_assignments prior,json_each(json_extract(prior.record_json,'$.earlierBatchIds')) history WHERE prior.master_id=p.id
 )))) FROM master_people p WHERE ${eligible} AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?) AND (SELECT COUNT(*) FROM master_people p WHERE ${eligible})>=? ORDER BY EXISTS(SELECT 1 FROM master_assignments reusable WHERE reusable.master_id=p.id) DESC,p.source_row,p.id LIMIT ?
ON CONFLICT(master_id) DO UPDATE SET batch_id=excluded.batch_id,batch_name=excluded.batch_name,member_id=excluded.member_id,
member_name=excluded.member_name,leader_name=excluded.leader_name,assigned_at=excluded.assigned_at,assigned_by=excluded.assigned_by,
allocation_id=excluded.allocation_id,record_json=excluded.record_json`).bind(ctx.batchId,batchName,member.id,member.name,leader?.name||'',at,ctx.u.name,token,JSON.stringify(record),member.id,at,ctx.u.name,...args,ctx.revision+1,token,...args,n,n);const log=env.DB.prepare(`INSERT INTO master_allocation_log(id,action,at,batch_id,batch_name,member_id,member_name,leader_name,count,by_name) SELECT ?,'allocated',?,?,?,?,?,?,COUNT(*),? FROM master_assignments WHERE allocation_id=? HAVING COUNT(*)>0`).bind(token,at,ctx.batchId,batchName,member.id,member.name,leader?.name||'',ctx.u.name,token);const results=await env.DB.batch([rootSql,insert,log]);if(!results[0].meta.changes||results[1].meta.changes!==n)masterFail('Allocation changed concurrently. Refresh and retry.',409);return masterJson({ok:true,count:n,message:n+' participants assigned to '+member.name})}
export async function persistMasterChanges(env,root,s,batchId,revision,before,memberEmailUpdate){const managed=(s.contacts||[]).filter(c=>c.masterId),token=crypto.randomUUID();root.masterWriteToken=token;s.contacts=(s.contacts||[]).filter(c=>!c.masterId);const statements=[env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',revision)];if(memberEmailUpdate)statements.push(env.DB.prepare(`UPDATE member_accounts SET email=?,updated_at=?,version=version+1 WHERE id=? AND email<>?
 AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)`)
 .bind(memberEmailUpdate.email,new Date().toISOString(),memberEmailUpdate.accountId,memberEmailUpdate.email,revision+1,token));
const released=managed.filter(contact=>!contact.member);
if(released.length)statements.push(env.DB.prepare(`UPDATE master_assignments SET member_id='',member_name='',leader_name='',assigned_at='',assigned_by='',
 record_json=json_remove(json_set(record_json,'$.member',''),'$.assignedAt','$.assignedBy')
 WHERE batch_id=? AND master_id IN(SELECT value FROM json_each(?))
 AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)`)
 .bind(batchId,JSON.stringify(released.map(contact=>contact.masterId)),revision+1,token));
for(const c of managed){if(!c.member)continue;const member=s.users.find(u=>u.id===c.member),leader=s.users.find(u=>u.id===member?.leader);if(before.get(c.id)===JSON.stringify(c)&&(!before.staff||before.staff.get(c.member)===JSON.stringify([member?.name,member?.leader,leader?.name])))continue;statements.push(env.DB.prepare(`UPDATE master_assignments SET record_json=?,member_id=?,member_name=?,leader_name=?,assigned_at=?,assigned_by=? WHERE master_id=? AND batch_id=? AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.masterWriteToken')=?)`).bind(JSON.stringify(c),c.member,member?.name||'',leader?.name||'',c.assignedAt||new Date().toISOString(),c.assignedBy||'',c.masterId,batchId,revision+1,token))}if(statements.length===1)return(await statements[0].run());const result=await env.DB.batch(statements);return result[0]}
