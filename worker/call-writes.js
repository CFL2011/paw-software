import {hasCallingRuntime,persistRuntimeCall} from './calling-runtime.js';
import {rememberCallingWrite} from './calling-state.js';
// Target-scoped optimistic writes: unrelated callers never share a revision guard.
const callJsonbSupport=new WeakMap();
async function callUsesJsonb(env){if(callJsonbSupport.has(env.DB))return callJsonbSupport.get(env.DB);let supported=false;try{await env.DB.prepare("SELECT jsonb('{}') AS supported").first();supported=true;}catch{}callJsonbSupport.set(env.DB,supported);return supported;}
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
 if(await hasCallingRuntime(env)){
  const result=await persistRuntimeCall(env,{batchId,user,before,after,activeBefore,activeAfter,history},raw);
  if(result.meta.changes){if(!before.masterId)after._callRuntimeBatch=batchId;rememberCallingWrite(env,result.revision,{batchId,user,after,activeAfter,history:result.history});}
  return result;
 }
 let setters=[],patch=[];
 if(contactPath){setters.push(contactPath+',json(?)');patch.push(base+'.contacts',base+'.contacts',before.id,JSON.stringify(after));}
 if(activeAfter){setters.push('?,json(?)');patch.push(activePath,JSON.stringify(activeAfter));}
 setters.push('?,json_insert(CASE WHEN json_array_length(json_extract(app_state.value,?))>=1000 THEN json_remove(json_extract(app_state.value,?),\'$[0]\') ELSE COALESCE(json_extract(app_state.value,?),\'[]\') END,\'$[#]\',json(?))',"'$.callWriteToken',?");
 patch.push(base+'.history',base+'.history',base+'.history',base+'.history',JSON.stringify(history),token);
 let value='json_set(value,'+setters.join(',')+')';
 if(!activeAfter){value='json_remove('+value+',?)';patch.push(activePath);}
 let sql='UPDATE app_state SET value='+value+',revision=revision+1 WHERE '+guards.join(' AND ')+' RETURNING revision';
 if(await callUsesJsonb(env)){
  // Parse the document once. JSONB keeps nested edits and history operations in
  // binary form until the single final TEXT serialization; storage stays JSON.
  const binaryValue=value.replace(/json_(set|remove|insert)\(/g,'jsonb_$1(').replace(/json\(\?\)/g,'jsonb(?)').replace(/json_extract\(app_state\.value,/g,'jsonb_extract(call_state.doc,').replace('jsonb_set(value,','jsonb_set(call_state.doc,');
  const binaryGuards=guards.join(' AND ').replace(/app_state\.value/g,'call_state.doc').replace(/json_each\(json_extract\(call_state\.doc,\?\)\)/g,'json_each(jsonb_extract(call_state.doc,?))');
  // The path lookup also traverses the binary document without serializing the
  // entire contact array. Its inner json_each.value remains the contact value.
  sql="WITH call_state AS MATERIALIZED (SELECT jsonb(value) AS doc FROM app_state WHERE id='main') UPDATE app_state SET value=json("+binaryValue+"),revision=revision+1 FROM call_state WHERE "+binaryGuards+' RETURNING revision';
 }
 const rootWrite=env.DB.prepare(sql).bind(...patch,...args);
 const remember=rows=>{const revision=rows?.[0]?.revision;if(revision!==undefined)rememberCallingWrite(env,revision,{batchId,user,after,activeAfter,history});return {meta:{changes:rows?.length||0}};};
 if(!before.masterId)return remember((await rootWrite.all()).results);
 const recordWrite=env.DB.prepare("UPDATE master_assignments SET record_json=? WHERE master_id=? AND batch_id=? AND member_id=? AND record_json=? AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND json_extract(app_state.value,'$.callWriteToken')=?)").bind(JSON.stringify(after),before.masterId,batchId,user.id,raw,token);
 const result=await env.DB.batch([rootWrite,recordWrite]);
 if(result[0].results?.length&&result[1].meta.changes!==1)throw new Error('Atomic call record write failed');
 return remember(result[0].results);
}
