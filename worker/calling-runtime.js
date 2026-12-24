// Call fields and sessions are independent durable rows. Batch metadata and
// assignment/profile changes retain their existing root compare-and-swap guard.
export const callRuntimeFields=['callVersion','status','notes','lastAttemptNote','next','calls','lastCallAt','afterCallRemark','registrationRemark','welcome','callLog','lastCompletedSessionId','lastCompletedMemberId'];
const runtimeAvailability=new WeakMap();
export async function hasCallingRuntime(env){if(runtimeAvailability.has(env.DB))return runtimeAvailability.get(env.DB);const row=await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='calling_records'").first();const ok=!!row;runtimeAvailability.set(env.DB,ok);return ok;}
export async function hydrateCallingRuntime(env,root){
 if(!await hasCallingRuntime(env))return root;
 const batches={main:root,...root.batches},byId=new Map();
 for(const [id,b]of Object.entries(batches))for(const c of b.contacts||[])byId.set(JSON.stringify([id,c.id]),c);
 const records=(await env.DB.prepare('SELECT batch_id,contact_id,record_json FROM calling_records').all()).results;
 for(const r of records){const c=byId.get(JSON.stringify([r.batch_id,r.contact_id]));if(c)Object.assign(c,JSON.parse(r.record_json),{_callRuntimeBatch:r.batch_id});}
 const sessions=(await env.DB.prepare('SELECT batch_id,member_id,session_json FROM calling_sessions').all()).results;
 for(const r of sessions){const b=batches[r.batch_id];if(!b)continue;b.activeCalls||={};b._callSessionUsers||=[];b._callSessionUsers.push(r.member_id);if(r.session_json)b.activeCalls[r.member_id]=JSON.parse(r.session_json);else delete b.activeCalls[r.member_id];}
 const activity=(await env.DB.prepare('SELECT batch_id,history_json FROM calling_activity ORDER BY seq').all()).results;
 const grouped=new Map();for(const r of activity){if(!grouped.has(r.batch_id))grouped.set(r.batch_id,[]);grouped.get(r.batch_id).push(JSON.parse(r.history_json));}for(const [id,rows]of grouped){const b=batches[id];if(b)b.history=[...(b.history||[]).filter(h=>!h._callActivity),...rows].sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))).slice(-1000);}
 return root;
}
export function serializeCallingRoot(root){
 const project=(b,id)=>{const copy={...b};copy.contacts=(b.contacts||[]).map(c=>{const row={...c};if(c._callRuntimeBatch===id)for(const k of callRuntimeFields)delete row[k];delete row._callRuntimeBatch;return row;});copy.history=(b.history||[]).filter(h=>!h._callActivity);if(b._callSessionUsers){const backed=new Set(b._callSessionUsers);copy.activeCalls=Object.fromEntries(Object.entries(b.activeCalls||{}).filter(([id])=>!backed.has(id)));}delete copy._callSessionUsers;return copy;};
 const value=project(root,'main');value.batches=Object.fromEntries(Object.entries(root.batches||{}).map(([id,b])=>[id,project(b,id)]));return JSON.stringify(value);
}
export async function persistRuntimeCall(env,{batchId,user,before,after,activeBefore,activeAfter,history},managedRaw){
 const base=batchId==='main'?'$':'$.batches.'+JSON.stringify(batchId),activePath=base+'.activeCalls.'+JSON.stringify(user.id),token=crypto.randomUUID();
 const omit=[...callRuntimeFields,'_callRuntimeBatch'],paths=omit.map(k=>'$.'+k);
 const remove="json_remove(?,"+omit.map(()=>'?').join(',')+")";
 const guards=["app_state.id='main'","EXISTS(SELECT 1 FROM calling_user_guards WHERE batch_id=? AND member_id=? AND locked=0 AND archived=0 AND json(user_json)=json(?))","(SELECT session_json FROM calling_sessions WHERE batch_id=? AND member_id=?) IS ?"];
 const args=[batchId,user.id,JSON.stringify(user),batchId,user.id,activeBefore?JSON.stringify(activeBefore):null];
 if(before.masterId){guards.push('EXISTS(SELECT 1 FROM master_assignments WHERE master_id=? AND batch_id=? AND member_id=? AND record_json=?)');args.push(before.masterId,batchId,user.id,managedRaw);}
 else{
  guards.push('EXISTS(SELECT 1 FROM calling_contact_guards WHERE batch_id=? AND contact_id=? AND profile_json='+remove+')');args.push(batchId,before.id,JSON.stringify(before),...paths);
  guards.push('COALESCE((SELECT version FROM calling_records WHERE batch_id=? AND contact_id=?),(SELECT legacy_version FROM calling_contact_guards WHERE batch_id=? AND contact_id=?),0)=?');args.push(batchId,before.id,batchId,before.id,before.callVersion||0);
 }
 const historyRow={...history,_callActivity:token},guard="EXISTS(SELECT 1 FROM calling_commits WHERE token=?)";
 const statements=[env.DB.prepare("INSERT INTO calling_commits(token) SELECT ? FROM app_state WHERE "+guards.join(' AND ')).bind(token,...args),env.DB.prepare("UPDATE app_state SET revision=revision+1 WHERE id='main' AND "+guard+' RETURNING revision').bind(token)];
 if(before.masterId)statements.push(env.DB.prepare('UPDATE master_assignments SET record_json=? WHERE master_id=? AND batch_id=? AND '+guard).bind(JSON.stringify(after),before.masterId,batchId,token));
 else{const fields=Object.fromEntries(callRuntimeFields.filter(k=>Object.hasOwn(after,k)).map(k=>[k,after[k]]));statements.push(env.DB.prepare('INSERT INTO calling_records(batch_id,contact_id,version,record_json) SELECT ?,?,?,? WHERE '+guard+' ON CONFLICT(batch_id,contact_id) DO UPDATE SET version=excluded.version,record_json=excluded.record_json').bind(batchId,after.id,after.callVersion,JSON.stringify(fields),token));}
 statements.push(env.DB.prepare('INSERT INTO calling_sessions(batch_id,member_id,session_json) SELECT ?,?,? WHERE '+guard+' ON CONFLICT(batch_id,member_id) DO UPDATE SET session_json=excluded.session_json').bind(batchId,user.id,activeAfter?JSON.stringify(activeAfter):null,token));
 statements.push(env.DB.prepare('INSERT INTO calling_activity(batch_id,contact_id,history_json) SELECT ?,?,? WHERE '+guard).bind(batchId,before.id,JSON.stringify(historyRow),token));
 statements.push(env.DB.prepare('DELETE FROM calling_activity WHERE batch_id=? AND seq<COALESCE((SELECT seq FROM calling_activity WHERE batch_id=? ORDER BY seq DESC LIMIT 1 OFFSET 999),-1) AND '+guard).bind(batchId,batchId,token));
 statements.push(env.DB.prepare('DELETE FROM calling_commits WHERE token=?').bind(token));
 const result=await env.DB.batch(statements);const revision=result[1].results?.[0]?.revision;
 return {meta:{changes:revision===undefined?0:1},revision,history:historyRow};
}
