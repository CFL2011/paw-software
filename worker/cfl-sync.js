import {hasCallingRuntime} from './calling-runtime.js';
import {hydrateCallingRuntime,serializeCallingRoot} from './calling-runtime.js';
// Server-only CFL registration import. Credentials are never sent to the browser.
const text=(v,n=200)=>typeof v==='string'?v.trim().slice(0,n):'';
const phone=v=>{const d=text(v,40).replace(/\D/g,'');return d.length===10?'91'+d:d};
const externalId=v=>text(v,200);
export function mergeCflRegistrations(original,feed,now=new Date().toISOString()){
 if(feed?.version!==1||!Array.isArray(feed.workshops)||!Array.isArray(feed.registrations)||feed.workshops.length>5000||feed.registrations.length>50000)throw Error('Invalid CFL feed.');
 const root=structuredClone(original),result={workshopsCreated:0,created:0,existing:0,skipped:0},mapping=new Map(),seen=new Set();
 root.batches||={};
 for(const workshop of feed.workshops){
  const id=externalId(workshop?.id),title=text(workshop?.title,100);
  if(!id||!title||seen.has(id))throw Error('Invalid or duplicate CFL workshop.');seen.add(id);
  const entries=Object.entries({main:root,...root.batches});
  const matches=entries.filter(([,batch])=>!batch.archivedAt&&batch.cflWorkshopId===id);
  for(const [batchId,batch] of matches){
   if(batch.archivedAt)continue;
   const scope=batch.cflSourceBatchId||'';
   batch.contacts||=[];
   // Dashboard labels are metadata only; software batch names belong to the owner.
   batch.cflWorkshopId=id;batch.cflWorkshopTitle=title;
   const key=JSON.stringify([id,scope]);if(!mapping.has(key))mapping.set(key,[]);
   mapping.get(key).push({batchId,batch});
  }
 }
 const seenRegistrations=new Set(),seenByBatch=new Map();
 for(const registration of feed.registrations){
  const id=externalId(registration?.id),workshopId=externalId(registration?.workshopId),targets=[...(mapping.get(JSON.stringify([workshopId,externalId(registration?.batchId)]))||[]),...(externalId(registration?.batchId)?mapping.get(JSON.stringify([workshopId,'']))||[]:[])],name=text(registration?.fullName,120),number=phone(registration?.mobile);
  if(!id||seenRegistrations.has(id))throw Error('Invalid or duplicate CFL registration ID.');seenRegistrations.add(id);
  if(!seen.has(workshopId))throw Error('Registration references a missing CFL workshop.');
  if(!targets.length)continue;
  for(const target of targets){
  if(!seenByBatch.has(target.batchId))seenByBatch.set(target.batchId,new Set());seenByBatch.get(target.batchId).add(id);
  if(!name||!/^\d{10,15}$/.test(number)){result.skipped++;continue}
  const all=Object.entries({main:root,...root.batches}).flatMap(([batchId,b])=>(b.contacts||[]).filter(c=>c.cflRegistrationIds?.includes(id)||c.cflRegistrationId===id).map(contact=>({batchId,contact})));
  // Retain a unique source-batch transfer, but never take a copy from another
  // destination which is still connected to this registration's source.
  const local=all.filter(entry=>entry.batchId===target.batchId);
  const previousBatch=all.length===1?(all[0].batchId==='main'?root:root.batches[all[0].batchId]):null;
  if(!local.length&&targets.length===1&&all.length===1&&previousBatch&&!previousBatch.archivedAt&&previousBatch.cflWorkshopId&&(previousBatch.cflWorkshopId!==workshopId||(previousBatch.cflSourceBatchId&&previousBatch.cflSourceBatchId!==externalId(registration.batchId)))){
   if(all.length!==1||(all[0].contact.cflRegistrationIds||[id]).length!==1)throw Error('A source transfer needs review because multiple registrations share this PAW contact.');
   const previous=all[0],source=previous.batchId==='main'?root:root.batches[previous.batchId];
   if(target.batch.contacts.some(c=>c.team==='during'&&phone(c.phone)===number))throw Error('A source transfer conflicts with an existing contact. Review the two records first.');
   source.contacts=source.contacts.filter(c=>c!==previous.contact);result.transferred=(result.transferred||0)+1;
   previous.contact.member='';previous.contact.cflMovedAt=now;target.batch.contacts.push(previous.contact);previous.batchId=target.batchId;
  }
  const own=all.filter(entry=>entry.batchId===target.batchId);
  if(own.length>1)throw Error('CFL registration has duplicate links within this PAW batch.');
  let contact=own[0]?.contact||target.batch.contacts.find(c=>c.team==='during'&&phone(c.phone)===number);
  if(contact){result.existing++}else{
   contact={id:crypto.randomUUID(),name,phone:number,registrationEmail:text(registration.email,254),city:text(registration.city,100),country:number.startsWith('91')&&number.length===12?'India':'',region:number.startsWith('91')&&number.length===12?'india':'unknown',team:'during',kind:registration.isRepeater===true?'repeater':registration.isRepeater===false?'first':'unknown',member:'',status:'બાકી',welcome:false,assignments:[false,false,false,false],notes:'',next:'',calls:0};
   contact.cflImportedAt=now;target.batch.contacts.push(contact);result.created++;
  }
  contact.cflRegistrationId||=id;
  contact.cflRegistrationIds=[...new Set([...(contact.cflRegistrationIds||[]),id])];
  contact.cflWorkshopId=workshopId;
  contact.cflRegistrationNumber=text(registration.registrationNumber);
  contact.cflRegistrationStatus=text(registration.registrationStatus)||'confirmed';
  contact.cflBatch=text(registration.batch);contact.cflBatchId=externalId(registration.batchId);
  contact.cflBatchUnresolved=registration.batchUnresolved===true;
  contact.cflSourceMissing=false;
  const profile=JSON.stringify([name,number,text(registration.email,254),text(registration.city,100),registration.isRepeater]);
  if(contact.cflSourceProfile&&contact.cflSourceProfile!==profile){
   if(target.batch.contacts.some(c=>c.id!==contact.id&&c.team==='during'&&phone(c.phone)===number))throw Error('A source phone update conflicts with another PAW contact. Review the records first.');
   contact.name=name;contact.phone=number;contact.registrationEmail=text(registration.email,254);contact.city=text(registration.city,100);
   if(typeof registration.isRepeater==='boolean')contact.kind=registration.isRepeater?'repeater':'first';
   contact.cflUpdatedAt=now;
  }
  if(!contact.cflSourceProfile&&typeof registration.isRepeater==='boolean'&&contact.kind==='unknown')contact.kind=registration.isRepeater?'repeater':'first';
  contact.cflSourceProfile=profile;contact.cflSourceUpdatedAt=text(registration.updatedAt,40);
  contact.cflRegisteredAt=text(registration.createdAt,40);
  // Each destination has its own independent calling/allocation progress.
  }
 }
 if(feed.fullSnapshot===true){
  for(const [batchId,batch] of Object.entries({main:root,...root.batches}))for(const c of batch.contacts||[]){
   if(c.cflRegistrationId&&batch.cflWorkshopId&&!batch.archivedAt){c.cflSourceMissing=!(c.cflRegistrationIds||[c.cflRegistrationId]).some(id=>seenByBatch.get(batchId)?.has(id));}
  }
 }
 return {root,result};
}
const inflight=new WeakMap();
export async function syncCflRegistrations(env,fetcher=fetch){
 if(inflight.has(env))return inflight.get(env);
 const task=(async()=>{
  const feed=await fetchCflFeed(env,fetcher);
  for(let attempt=0;attempt<5;attempt++){
   const row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
   if(!row)throw Error('Initialize the PAW owner before syncing.');
   const merged=mergeCflRegistrations(await hydrateCallingRuntime(env,JSON.parse(row.value)),feed);
   merged.root.cflSync={lastSuccess:new Date().toISOString(),result:merged.result,intervalSeconds:60,lastError:null};
   const saved=await persistCflRoot(env,row,merged);
   if(saved.meta.changes)return merged.root.cflSync;
  }
  throw Error('PAW is busy. Sync will retry on the next interval.');
 })();inflight.set(env,task);try{return await task}finally{inflight.delete(env)}
}

export async function fetchCflFeed(env,fetcher=fetch){
 if(!env.CFL_PAW_API_KEY||env.CFL_PAW_API_KEY.length<32)throw Error('CFL integration key is not configured.');
 const url=new URL('/api/v1/paw',env.CFL_BASE_URL||'https://dashboard.coachforlife.in');
 if(url.protocol!=='https:')throw Error('CFL must use HTTPS.');
 const response=await fetcher(url,{headers:{Authorization:'Bearer '+env.CFL_PAW_API_KEY},redirect:'error',signal:AbortSignal.timeout(20000)});
 if(!response.ok)throw Error('CFL API returned HTTP '+response.status);
 let size=0;const chunks=[];for await(const chunk of response.body){size+=chunk.length;if(size>8*1024*1024)throw Error('CFL feed is too large.');chunks.push(chunk)}
 const body=new Uint8Array(size);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.length}
 const feed=JSON.parse(new TextDecoder().decode(body));
 if(feed.version!==1||!Array.isArray(feed.workshops)||!Array.isArray(feed.registrations)||feed.nextCursor||feed.fullSnapshot===false)throw Error('CFL must return a complete registration snapshot.');
 return feed;
}
export function connectCflBatch(original,feed,input){
 const root=structuredClone(original),workshop=feed.workshops.find(w=>w.id===input.workshopId);
 if(!workshop)throw Error('The selected CFL workshop no longer exists. Refresh the list.');
 const scope=externalId(input.sourceBatchId),source=scope?workshop.batches?.find(b=>b.id===scope):null;
 if(scope&&!source)throw Error('The selected CFL batch no longer exists.');
 if(input.targetBatchId==='__new')throw Error('Create a PAW batch using New batch first, then select it here.');
 const targetId=externalId(input.targetBatchId);
 root.batches||={};
 let batch=targetId==='main'?root:Object.hasOwn(root.batches,targetId)?root.batches[targetId]:null;
 if(!batch)throw Error('PAW batch not found. Create it using New batch first.');
 if(batch.archivedAt)throw Error('Restore the PAW batch before connecting.');
 if(batch.cflWorkshopId&&(batch.cflWorkshopId!==workshop.id||batch.cflSourceBatchId!==scope)){
  const linked=(batch.contacts||[]).filter(c=>c.team==='during'&&c.cflRegistrationId);
  if(linked.some(c=>!feed.registrations.some(r=>(c.cflRegistrationIds||[c.cflRegistrationId]).includes(r.id)&&r.workshopId===workshop.id&&(!scope||r.batchId===scope))))throw Error('This PAW batch contains registrations from another source. Choose a new PAW batch.');
 }
 batch.cflWorkshopId=workshop.id;batch.cflSourceBatchId=scope;batch.cflSourceBatchName=source?.name||'';
 root.cflSelectionEnabled=true;
 const merged=mergeCflRegistrations(root,feed);
 merged.root.cflSync={lastSuccess:new Date().toISOString(),result:merged.result,intervalSeconds:60,lastError:null};
 return {...merged,targetBatchId:targetId};
}
export function cflBatchSummary(root,batchId,now=new Date()){
 const batch=batchId==='main'?root:root.batches?.[batchId];if(!batch)return null;
 const date=d=>{const value=new Date(d);return Number.isNaN(+value)?'':new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(value)};
 const today=date(now),contacts=(batch.contacts||[]).filter(c=>c.team==='during'&&c.cflRegistrationId);
 return {connected:!!batch.cflWorkshopId,workshopId:batch.cflWorkshopId,workshopTitle:batch.cflWorkshopTitle,sourceBatchId:batch.cflSourceBatchId||'',sourceBatchName:batch.cflSourceBatchName||'',total:contacts.length,registeredToday:contacts.filter(c=>date(c.cflRegisteredAt)===today).length,importedToday:contacts.filter(c=>date(c.cflImportedAt)===today).length,missing:contacts.filter(c=>c.cflSourceMissing).length,unresolved:contacts.filter(c=>c.cflBatchUnresolved).length,lastSuccess:root.cflSync?.lastSuccess||null,lastError:root.cflSync?.lastError||null,intervalSeconds:60};
}

export async function persistCflRoot(env,row,merged){
 // Call-only writes change revision but not canonical profiles. Normal imports
 // can safely compare the root value, because call fields live in durable rows.
 // A cross-batch move still requires a stable revision so a just-saved call is
 // rehydrated before its source runtime row can be retired.
 const valueGuard=await hasCallingRuntime(env)&&!merged.result.transferred&&!merged.requiresStableRevision;
 const encoded=serializeCallingRoot(merged.root),update=env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND '+(valueGuard?'value=?':'revision=?')).bind(encoded,'main',valueGuard?row.value:row.revision);
 if(merged.removedContactIds?.length&&await hasCallingRuntime(env)){
  // The guarded root change and removal of normalized activity are one transaction.
  const cleanup=env.DB.prepare("DELETE FROM calling_activity WHERE batch_id=? AND contact_id IN (SELECT value FROM json_each(?)) AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND value=?)").bind(merged.targetBatchId,JSON.stringify(merged.removedContactIds),row.revision+1,encoded);
  return (await env.DB.batch([update,cleanup]))[0];
 }
 return update.run();
}

// Removes only the selected destination's During copy and disconnects it so cron
// cannot re-create the removed records. Other PAW copies and Dashboard are intact.
export function removeCflBatchData(original,input){
 const root=structuredClone(original),targetId=externalId(input.targetBatchId),batch=targetId==='main'?root:root.batches&&Object.hasOwn(root.batches,targetId)?root.batches[targetId]:null;
 if(!batch||batch.archivedAt)throw Error('PAW batch not found.');
 if(input.team!=='during')throw Error('Dashboard data can only be removed from the During team.');
 if(!batch.cflWorkshopId)throw Error('This PAW batch is not connected. Refresh the page.');
 if(input.confirmBatchName!==batch.batchName||input.workshopId!==batch.cflWorkshopId||(input.sourceBatchId||'')!==(batch.cflSourceBatchId||''))throw Error('Connection changed. Refresh and confirm the PAW batch again.');
 const removed=(batch.contacts||[]).filter(c=>c.team==='during'&&c.cflRegistrationId),ids=new Set(removed.map(c=>c.id));
 if(input.expectedCount!==removed.length)throw Error('Dashboard data changed. Refresh and confirm the count again.');
 if(Object.values(batch.activeCalls||{}).some(call=>ids.has(call.contactId)))throw Error('Finish active calls on this Dashboard data before removing it.');
 batch.contacts=(batch.contacts||[]).filter(c=>!ids.has(c.id));
 for(const key of ['cflWorkshopId','cflWorkshopTitle','cflSourceBatchId','cflSourceBatchName'])delete batch[key];
 batch.history=(batch.history||[]).filter(h=>!ids.has(h.contactId));batch.history.push({at:new Date().toISOString(),type:'cfl-data-removed',count:removed.length});
 return {root,result:{removed:removed.length},targetBatchId:targetId,removedContactIds:[...ids],requiresStableRevision:true};
}
