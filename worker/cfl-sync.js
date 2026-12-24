// Server-only CFL registration import. Credentials are never sent to the browser.
const text=(v,n=200)=>typeof v==='string'?v.trim().slice(0,n):'';
const key=v=>text(v,100).toLowerCase().replace(/[\s_-]+/g,'');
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
  let matches=entries.filter(([,batch])=>batch.cflWorkshopId===id);
  if(!matches.length&&!root.cflSelectionEnabled)matches=entries.filter(([,batch])=>!batch.cflWorkshopId&&!batch.archivedAt&&key(batch.batchName||'PAW 29')===key(title));
  if(!matches.length&&!root.cflSelectionEnabled){
   const batchId='cfl-'+encodeURIComponent(id);
   if(root.batches[batchId])throw Error('CFL workshop identifier collision.');
   const batch=newCflBatch(root,title,workshop,now);root.batches[batchId]=batch;matches=[[batchId,batch]];result.workshopsCreated++;
  }
  const broad=matches.filter(([,b])=>!b.cflSourceBatchId);
  if(broad.length>1||(broad.length&&matches.length>1))throw Error('Ambiguous PAW workshop mapping.');
  const scopes=new Set();
  for(const [batchId,batch] of matches){
   if(batch.archivedAt)continue;
   const scope=batch.cflSourceBatchId||'';
   if(scopes.has(scope))throw Error('Ambiguous PAW workshop mapping.');scopes.add(scope);
   if(!batch.cflWorkshopTitle || !batch.batchName || batch.batchName===batch.cflWorkshopTitle){
    const oldName=batch.batchName;batch.batchName=scope?title+' · '+(workshop.batches?.find(b=>b.id===scope)?.name||batch.cflSourceBatchName||scope):title;
    if(batch.workshop&&(!batch.workshop.name||batch.workshop.name===oldName||batch.workshop.name==='PAW Workshop'))batch.workshop.name=batch.batchName;
   }
   batch.cflWorkshopId=id;batch.cflWorkshopTitle=title;
   mapping.set(JSON.stringify([id,scope]),{batchId,batch});
  }
 }
 const seenRegistrations=new Set();
 for(const registration of feed.registrations){
  const id=externalId(registration?.id),workshopId=externalId(registration?.workshopId),target=mapping.get(JSON.stringify([workshopId,externalId(registration?.batchId)]))||mapping.get(JSON.stringify([workshopId,''])),name=text(registration?.fullName,120),number=phone(registration?.mobile);
  if(!id||seenRegistrations.has(id))throw Error('Invalid or duplicate CFL registration ID.');seenRegistrations.add(id);
  if(!seen.has(workshopId))throw Error('Registration references a missing CFL workshop.');
  if(!target)continue;
  if(!name||!/^\d{10,15}$/.test(number)){result.skipped++;continue}
  const all=Object.entries({main:root,...root.batches}).flatMap(([batchId,b])=>(b.contacts||[]).filter(c=>c.cflRegistrationIds?.includes(id)||c.cflRegistrationId===id).map(contact=>({batchId,contact})));
  if(all.some(entry=>entry.batchId!==target.batchId)){
   if(all.length!==1||(all[0].contact.cflRegistrationIds||[id]).length!==1)throw Error('A source transfer needs review because multiple registrations share this PAW contact.');
   const previous=all[0],source=previous.batchId==='main'?root:root.batches[previous.batchId];
   if(target.batch.contacts.some(c=>c.team==='during'&&phone(c.phone)===number))throw Error('A source transfer conflicts with an existing contact. Review the two records first.');
   source.contacts=source.contacts.filter(c=>c!==previous.contact);
   previous.contact.member='';previous.contact.cflMovedAt=now;target.batch.contacts.push(previous.contact);previous.batchId=target.batchId;
  }
  if(all.length>1)throw Error('CFL registration has duplicate PAW links.');
  let contact=all[0]?.contact||target.batch.contacts.find(c=>c.team==='during'&&phone(c.phone)===number);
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
  // Existing calling, allocation and assignment work always stays intact.
 }
 if(feed.fullSnapshot===true){
  for(const [,batch] of Object.entries({main:root,...root.batches}))for(const c of batch.contacts||[]){
   if(c.cflRegistrationId)c.cflSourceMissing=!(c.cflRegistrationIds||[c.cflRegistrationId]).some(id=>seenRegistrations.has(id));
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
   const merged=mergeCflRegistrations(JSON.parse(row.value),feed);
   merged.root.cflSync={lastSuccess:new Date().toISOString(),result:merged.result,intervalSeconds:60,lastError:null};
   const saved=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(JSON.stringify(merged.root),'main',row.revision).run();
   if(saved.meta.changes)return merged.root.cflSync;
  }
  throw Error('PAW is busy. Sync will retry on the next interval.');
 })();inflight.set(env,task);try{return await task}finally{inflight.delete(env)}
}

function newCflBatch(root,title,workshop={},now=new Date().toISOString()){
 const owner=root.users.find(u=>u.id===root.owner);
 return {owner:root.owner,batchName:title,users:owner?[structuredClone(owner)]:[],contacts:[],history:[],teamLocks:{mission:true,during:true},workshop:{name:title,dates:[text(workshop.startDate,10),'','',text(workshop.endDate,10)]},createdAt:now,rosterImports:{'paw29-user-screenshots-v1':{source:'CFL workshop; no default roster'}}};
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
 const targetId=input.targetBatchId==='__new'?'cfl-'+crypto.randomUUID():externalId(input.targetBatchId);
 root.batches||={};
 let batch=targetId==='main'?root:root.batches[targetId];
 if(!batch){if(input.targetBatchId!=='__new')throw Error('PAW batch not found.');batch=newCflBatch(root,workshop.title+(source?' · '+source.name:''),workshop);root.batches[targetId]=batch}
 if(batch.archivedAt)throw Error('Restore the PAW batch before connecting.');
 for(const [id,other] of Object.entries({main:root,...root.batches})){
  if(id===targetId||other.archivedAt||other.cflWorkshopId!==workshop.id)continue;
  if(!scope||!other.cflSourceBatchId||other.cflSourceBatchId===scope)throw Error('This source is already connected to '+other.batchName+'. Open that PAW batch to use it.');
 }
 if(batch.cflWorkshopId&&(batch.cflWorkshopId!==workshop.id||batch.cflSourceBatchId!==scope)){
  const linked=(batch.contacts||[]).filter(c=>c.cflRegistrationId);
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
 const today=date(now),contacts=(batch.contacts||[]).filter(c=>c.cflRegistrationId);
 return {connected:!!batch.cflWorkshopId,workshopId:batch.cflWorkshopId,workshopTitle:batch.cflWorkshopTitle,sourceBatchId:batch.cflSourceBatchId||'',sourceBatchName:batch.cflSourceBatchName||'',total:contacts.length,registeredToday:contacts.filter(c=>date(c.cflRegisteredAt)===today).length,importedToday:contacts.filter(c=>date(c.cflImportedAt)===today).length,missing:contacts.filter(c=>c.cflSourceMissing).length,unresolved:contacts.filter(c=>c.cflBatchUnresolved).length,lastSuccess:root.cflSync?.lastSuccess||null,lastError:root.cflSync?.lastError||null,intervalSeconds:60};
}
