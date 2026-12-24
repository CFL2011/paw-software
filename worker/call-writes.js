// Target-scoped optimistic writes: unrelated callers never share a revision guard.
const stableCallValue=value=>JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);
export async function persistCallWrite(env,{batchId,user,before,after,activeBefore,activeAfter,history}){
 const base=batchId==='main'?'$':'$.batches.'+JSON.stringify(batchId);
 const activePath=base+'.activeCalls.'+JSON.stringify(user.id),token=crypto.randomUUID();
 const guards=["id='main'","json_extract(app_state.value,?) IS NULL","json_extract(app_state.value,?)=0","json_extract(app_state.value,?) IS ?","EXISTS(SELECT 1 FROM json_each(json_extract(app_state.value,?)) person WHERE json_extract(person.value,'$.id')=? AND json(person.value)=json(?))"];
 const args=[base+'.archivedAt',base+'.teamLocks.'+user.team,activePath,activeBefore?JSON.stringify(activeBefore):null,base+'.users',user.id,JSON.stringify(user)];
 let contactPath,raw;
 if(before.masterId){
  const row=await env.DB.prepare('SELECT a.*,p.name_en,p.original_name,p.phone_display,p.country,p.region,p.kind,p.phone_key FROM master_assignments a JOIN master_people p ON p.id=a.master_id WHERE a.master_id=? AND a.batch_id=? AND a.member_id=?').bind(before.masterId,batchId,user.id).first();
  if(!row)return {meta:{changes:0}};
  const current={...JSON.parse(row.record_json),masterId:row.master_id,name:row.name_en,originalName:row.original_name,phone:row.phone_display,dialPhone:row.phone_key?'+'+row.phone_key:row.phone_display,country:row.country,region:row.region,kind:row.kind,member:row.member_id,assignedAt:row.assigned_at,assignedBy:row.assigned_by};
  if(stableCallValue(current)!==stableCallValue(before))return {meta:{changes:0}};
  raw=row.record_json;
  guards.push('EXISTS(SELECT 1 FROM master_assignments WHERE master_id=? AND batch_id=? AND member_id=? AND record_json=?)');args.push(before.masterId,batchId,user.id,raw);
 }else{
  // Locate by ID inside the SQL statement, so an unrelated import/reorder is harmless.
  contactPath="(? || '[' || (SELECT key FROM json_each(json_extract(app_state.value,?)) WHERE json_extract(value,'$.id')=? LIMIT 1) || ']')";
  guards.push("EXISTS(SELECT 1 FROM json_each(json_extract(app_state.value,?)) contact WHERE json_extract(contact.value,'$.id')=? AND json(contact.value)=json(?))");args.push(base+'.contacts',before.id,JSON.stringify(before));
 }
 let value='value',patch=[];
 if(contactPath){value='json_set('+value+','+contactPath+',json(?))';patch.push(base+'.contacts',base+'.contacts',before.id,JSON.stringify(after));}
 if(activeAfter){value='json_set('+value+',?,json(?))';patch.push(activePath,JSON.stringify(activeAfter));}else{value='json_remove('+value+',?)';patch.push(activePath);}
 value='json_set('+value+',?,json_insert(CASE WHEN json_array_length(json_extract(app_state.value,?))>=1000 THEN json_remove(json_extract(app_state.value,?),\'$[0]\') ELSE COALESCE(json_extract(app_state.value,?),\'[]\') END,\'$[#]\',json(?)),\'$.callWriteToken\',?)';
 patch.push(base+'.history',base+'.history',base+'.history',base+'.history',JSON.stringify(history),token);
 const rootWrite=env.DB.prepare('UPDATE app_state SET value='+value+',revision=revision+1 WHERE '+guards.join(' AND ')).bind(...patch,...args);
 if(!before.masterId)return rootWrite.run();
 const recordWrite=env.DB.prepare("UPDATE master_assignments SET record_json=? WHERE master_id=? AND batch_id=? AND member_id=? AND record_json=? AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND json_extract(app_state.value,'$.callWriteToken')=?)").bind(JSON.stringify(after),before.masterId,batchId,user.id,raw,token);
 const result=await env.DB.batch([rootWrite,recordWrite]);
 if(result[0].meta.changes&&result[1].meta.changes!==1)throw new Error('Atomic call record write failed');
 return result[0];
}
