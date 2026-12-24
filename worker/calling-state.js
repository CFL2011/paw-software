import {hydrateCallingRuntime} from './calling-runtime.js';
// One immutable-at-read snapshot per database binding. Every request checks the
// durable revision first, including account/lock changes made by another process.
const callingSnapshots=new WeakMap();
async function currentCallingSnapshot(env){
 const revisionRow=await env.DB.prepare("SELECT revision FROM app_state WHERE id='main'").first();
 if(!revisionRow)return null;
 let cache=callingSnapshots.get(env.DB);
 if(cache?.revision===revisionRow.revision){cache.hits++;return cache;}
 const row=await env.DB.prepare("SELECT value,revision FROM app_state WHERE id='main'").first();
 if(!row)return null;
 // Another read may already have hydrated this exact revision while we awaited.
 cache=callingSnapshots.get(env.DB);
 if(cache?.revision===row.revision){cache.hits++;return cache;}
 const root=await hydrateCallingRuntime(env,JSON.parse(row.value)),members=new Map(),contacts=new Map();
 for(const [batchId,batch] of Object.entries({main:root,...root.batches})){
  const byMember=new Map();members.set(batchId,byMember);
  for(const c of batch.contacts||[]){let list=byMember.get(c.member);if(!list)byMember.set(c.member,list=[]);list.push(c);contacts.set(JSON.stringify([batchId,c.id]),c);}
 }
 cache={root,revision:row.revision,members,contacts,pending:new Map(),hits:(cache?.hits||0),loads:(cache?.loads||0)+1};
 callingSnapshots.set(env.DB,cache);return cache;
}
// This root is internal read-only authentication input; never hand it to a
// mutating action or a browser response. Mutable handlers still read full state.
export async function callingAuthRoot(env){const c=await currentCallingSnapshot(env);return c?{root:c.root}:null;}
export async function memberCallingSnapshot(env,session){
 const c=await currentCallingSnapshot(env);if(!c)return null;
 const batchId=session.batch_id,batch=batchId==='main'?c.root:c.root.batches?.[batchId];
 const member=batch?.users?.find(u=>u.id===session.member_id&&u.active&&u.role==='member');
 if(!member)return null;
 const project=(source,id)=>{
  const {contacts,history,allocationHistory,calledRetiredMissionNumbers,batches,...metadata}=source;
  return {...metadata,contacts:id===batchId?(c.members.get(id)?.get(member.id)||[]).filter(p=>p.team===member.team):[],history:[]};
 };
 const root=project(c.root,'main');root.batches=Object.fromEntries(Object.entries(c.root.batches||{}).map(([id,b])=>[id,project(b,id)]));
 // Only this member's contacts are copied. The shared cache cannot be mutated by
 // a request, and no snapshot is served without the revision check above.
 return {row:{revision:c.revision},root:structuredClone(root)};
}
export function rememberCallingWrite(env,revision,{batchId,user,after,activeAfter,history}){
 const c=callingSnapshots.get(env.DB);if(!c||revision<=c.revision)return;
 if(c.pending.size>=1024){callingSnapshots.delete(env.DB);return;}
 c.pending.set(revision,{batchId,user,after:structuredClone(after),activeAfter:structuredClone(activeAfter),history});
 // Concurrent completions may arrive out of order. Never advance over an
 // unreported owner/import write; the next read then reloads durable state.
 while(c.pending.has(c.revision+1)){
  const p=c.pending.get(c.revision+1);c.pending.delete(c.revision+1);
  const batch=p.batchId==='main'?c.root:c.root.batches?.[p.batchId];if(!batch){callingSnapshots.delete(env.DB);return;}
  batch._callSessionUsers=[...new Set([...(batch._callSessionUsers||[]),p.user.id])];
  if(!p.after.masterId){const contact=c.contacts.get(JSON.stringify([p.batchId,p.after.id]));if(!contact){callingSnapshots.delete(env.DB);return;}Object.assign(contact,p.after);}
  batch.activeCalls||={};if(p.activeAfter)batch.activeCalls[p.user.id]=p.activeAfter;else delete batch.activeCalls[p.user.id];
  batch.history=[...(batch.history||[]),p.history].slice(-1000);c.revision++;
 }
}
export function callingSnapshotMetrics(env){const c=callingSnapshots.get(env.DB);return c?{hits:c.hits,loads:c.loads,revision:c.revision,pending:c.pending.size}:null;}
