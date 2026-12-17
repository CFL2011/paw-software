// Server-only CFL registration import. Credentials are never sent to the browser.
const text=(v,n=200)=>typeof v==='string'?v.trim().slice(0,n):'';
const key=v=>text(v,100).toLowerCase().replace(/[\s_-]+/g,'');
const phone=v=>{const d=text(v,40).replace(/\D/g,'');return d.length===10?'91'+d:d};
const externalId=v=>text(v,200);
export function mergeCflRegistrations(original,feed){
 if(feed?.version!==1||!Array.isArray(feed.workshops)||!Array.isArray(feed.registrations)||feed.workshops.length>5000||feed.registrations.length>50000)throw Error('Invalid CFL feed.');
 const root=structuredClone(original),result={workshopsCreated:0,created:0,existing:0,skipped:0},mapping=new Map(),seen=new Set();
 root.batches||={};
 for(const workshop of feed.workshops){
  const id=externalId(workshop?.id),title=text(workshop?.title,100);
  if(!id||!title||seen.has(id))throw Error('Invalid or duplicate CFL workshop.');seen.add(id);
  const entries=Object.entries({main:root,...root.batches});
  let matches=entries.filter(([,batch])=>batch.cflWorkshopId===id);
  if(!matches.length)matches=entries.filter(([,batch])=>!batch.cflWorkshopId&&!batch.archivedAt&&key(batch.batchName||'PAW 29')===key(title));
  if(matches.length>1)throw Error('Ambiguous PAW workshop mapping.');
  let [batchId,batch]=matches[0]||[];
  if(batch?.archivedAt)throw Error('A CFL workshop is mapped to an archived PAW batch.');
  if(!batch){
   batchId='cfl-'+encodeURIComponent(id);
   if(root.batches[batchId])throw Error('CFL workshop identifier collision.');
   const owner=root.users.find(u=>u.id===root.owner);
   batch={owner:root.owner,batchName:title,users:owner?[structuredClone(owner)]:[],contacts:[],history:[],teamLocks:{mission:true,during:true},workshop:{name:title,dates:[text(workshop.startDate,10),'','',text(workshop.endDate,10)]},createdAt:new Date().toISOString(),rosterImports:{'paw29-user-screenshots-v1':{source:'CFL workshop; no default roster'}}};
   root.batches[batchId]=batch;result.workshopsCreated++;
  }
  // Follow the canonical source label while preserving later owner custom names.
  if(!batch.cflWorkshopTitle || !batch.batchName || batch.batchName===batch.cflWorkshopTitle){
   const oldName=batch.batchName;batch.batchName=title;
   if(batch.workshop && (!batch.workshop.name || batch.workshop.name===oldName || batch.workshop.name==='PAW Workshop'))batch.workshop.name=title;
  }
  batch.cflWorkshopId=id;batch.cflWorkshopTitle=title;mapping.set(id,{batchId,batch});
 }
 const seenRegistrations=new Set();
 for(const registration of feed.registrations){
  const id=externalId(registration?.id),workshopId=externalId(registration?.workshopId),target=mapping.get(workshopId),name=text(registration?.fullName,120),number=phone(registration?.mobile);
  if(!id||seenRegistrations.has(id))throw Error('Invalid or duplicate CFL registration ID.');seenRegistrations.add(id);
  if(!target)throw Error('Registration references a missing CFL workshop.');
  if(!name||!/^\d{10,15}$/.test(number)){result.skipped++;continue}
  const all=Object.entries({main:root,...root.batches}).flatMap(([batchId,b])=>(b.contacts||[]).filter(c=>c.cflRegistrationIds?.includes(id)||c.cflRegistrationId===id).map(contact=>({batchId,contact})));
  if(all.some(entry=>entry.batchId!==target.batchId))throw Error('CFL registration is already linked to another workshop.');
  if(all.length>1)throw Error('CFL registration has duplicate PAW links.');
  let contact=all[0]?.contact||target.batch.contacts.find(c=>c.team==='during'&&phone(c.phone)===number);
  if(contact){result.existing++}else{
   contact={id:crypto.randomUUID(),name,phone:number,registrationEmail:text(registration.email,254),city:text(registration.city,100),country:number.startsWith('91')&&number.length===12?'India':'',region:number.startsWith('91')&&number.length===12?'india':'unknown',team:'during',kind:registration.isRepeater===true?'repeater':registration.isRepeater===false?'first':'unknown',member:'',status:'બાકી',welcome:false,assignments:[false,false,false,false],notes:'',next:'',calls:0};
   target.batch.contacts.push(contact);result.created++;
  }
  contact.cflRegistrationId||=id;
  contact.cflRegistrationIds=[...new Set([...(contact.cflRegistrationIds||[]),id])];
  contact.cflWorkshopId=workshopId;
  contact.cflRegistrationNumber=text(registration.registrationNumber);
  contact.cflRegistrationStatus=text(registration.registrationStatus)||'confirmed';
  contact.cflBatch=text(registration.batch);
  contact.cflRegisteredAt=text(registration.createdAt,40);
  // Existing calling, allocation and assignment work always stays intact.
 }
 return {root,result};
}
const inflight=new WeakMap();
export async function syncCflRegistrations(env,fetcher=fetch){
 if(inflight.has(env))return inflight.get(env);
 const task=(async()=>{
  if(!env.CFL_PAW_API_KEY||env.CFL_PAW_API_KEY.length<32)throw Error('CFL integration key is not configured.');
  const url=new URL('/api/v1/paw',env.CFL_BASE_URL||'https://dashboard.coachforlife.in');
  if(url.protocol!=='https:')throw Error('CFL must use HTTPS.');
  const response=await fetcher(url,{headers:{Authorization:'Bearer '+env.CFL_PAW_API_KEY},redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('CFL API returned HTTP '+response.status);
  let size=0;const chunks=[];for await(const chunk of response.body){size+=chunk.length;if(size>8*1024*1024)throw Error('CFL feed is too large.');chunks.push(chunk)}
  const body=new Uint8Array(size);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.length}
  const feed=JSON.parse(new TextDecoder().decode(body));
  for(let attempt=0;attempt<5;attempt++){
   const row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();
   if(!row)throw Error('Initialize the PAW owner before syncing.');
   const merged=mergeCflRegistrations(JSON.parse(row.value),feed);
   merged.root.cflSync={lastSuccess:new Date().toISOString(),result:merged.result,intervalSeconds:60};
   const saved=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(JSON.stringify(merged.root),'main',row.revision).run();
   if(saved.meta.changes)return merged.root.cflSync;
  }
  throw Error('PAW is busy. Sync will retry on the next interval.');
 })();inflight.set(env,task);try{return await task}finally{inflight.delete(env)}
}
