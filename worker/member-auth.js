import {hydrateCallingRuntime,serializeCallingRoot} from './calling-runtime.js';
import {callingAuthRoot} from './calling-state.js';
const COOKIE='__Host-paw_member',TTL=7*86400,ITERATIONS=100000;
const enc=new TextEncoder();
const authJson=(x,status=200,headers={})=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store',...headers}});
function authFail(message,status=400){throw Object.assign(new Error(message),{status})}
function randomToken(n=32){const bytes=crypto.getRandomValues(new Uint8Array(n));return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function digest(text){const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(text)));return [...bytes].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function hashPassword(password,salt,iterations=ITERATIONS){const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);const bytes=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations,hash:'SHA-256'},key,256));return [...bytes].map(x=>x.toString(16).padStart(2,'0')).join('')}
function equal(a,b){if(a.length!==b.length)return false;let out=0;for(let i=0;i<a.length;i++)out|=a.charCodeAt(i)^b.charCodeAt(i);return out===0}
function cookie(token,age=TTL){return COOKIE+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age}
export function memberLogoutResponse(location){return new Response(null,{status:303,headers:{Location:location,'Set-Cookie':cookie('',0),'Cache-Control':'no-store'}})}
function sessionDigest(token,env){
 return digest(env.SHARED_LOGIN_PUBLIC==='true'?'paw-direct-v1:'+token:token);
}
export async function resolveMemberSession(req,env){const token=(req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!token||!/^(?:scope\.(?:head|leader|member)\.)?[a-zA-Z0-9_-]{43}$/.test(token))return null;const scopedRole=token.startsWith('scope.')?token.split('.')[1]:null;const row=await env.DB.prepare('SELECT a.id,a.username,a.email,a.batch_id AS account_batch_id,a.member_id AS account_member_id,a.created_at,COALESCE(s.batch_id,a.batch_id) AS batch_id,COALESCE(s.member_id,a.member_id) AS member_id,a.must_change,a.version,s.token_hash FROM member_sessions s JOIN member_accounts a ON a.id=s.account_id WHERE s.token_hash=? AND s.expires_at>? AND s.account_version=a.version AND a.disabled=0').bind(await sessionDigest(token,env),Math.floor(Date.now()/1000)).first();if(!row)return null;const cached=await callingAuthRoot(env);if(!cached)return null;const {root}=cached,current=sessionMember(root,row,env);
if(scopedRole)return current?.member.role===scopedRole?{...row,scopedRole}:null;
if(root.batchMemberAccess&&!current)return null;const chosen=await chooseAccountMembership(env,root,row,root.batchMemberAccess?{batch:row.batch_id}:undefined);if(!chosen)return null;if(!current?.s.activeCalls?.[row.member_id]&&(chosen.batch_id!==row.batch_id||chosen.member_id!==row.member_id)){await env.DB.prepare('UPDATE member_sessions SET batch_id=?,member_id=? WHERE token_hash=?').bind(chosen.batch_id,chosen.member_id,row.token_hash).run();row.batch_id=chosen.batch_id;row.member_id=chosen.member_id}return row}
async function readRoot(env){const row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();if(!row)authFail('Owner setup is required.',503);return{row,root:await hydrateCallingRuntime(env,JSON.parse(row.value))}}
export function batchMemberAccess(root){
 const entries=Object.entries({main:root,...root.batches}),saved=root.batchMemberAccess;
 const explicit=saved&&typeof saved==='object'&&!Array.isArray(saved);
 const legacy=Object.hasOwn(root,'memberLiveBatch')?root.memberLiveBatch:entries.filter(([,b])=>!b.archivedAt).sort((a,b)=>(b[1].createdAt||'').localeCompare(a[1].createdAt||''))[0]?.[0];
 return Object.fromEntries(entries.map(([id,b])=>[id,!b.archivedAt&&(explicit?saved[id]===true:id===legacy)]));
}
export function initializeBatchMemberAccess(root){
 if(!root.batchMemberAccess||typeof root.batchMemberAccess!=='object'||Array.isArray(root.batchMemberAccess))root.batchMemberAccess=batchMemberAccess(root);
 return root.batchMemberAccess;
}
export function memberBatchActive(root,batchId){return batchMemberAccess(root)[batchId]===true}
export function liveMemberBatch(root){
 const access=batchMemberAccess(root);
 if(access[root.memberLiveBatch])return root.memberLiveBatch;
 return Object.entries({main:root,...root.batches}).filter(([id])=>access[id]).sort((a,b)=>(b[1].createdAt||'').localeCompare(a[1].createdAt||''))[0]?.[0]||null;
}
export function staffBatchAllowed(root,batchId,role,publicLogin){
 if(!['member','leader','head'].includes(role))return true;
 if(root.batchMemberAccess)return memberBatchActive(root,batchId);
 return !(role==='member'||publicLogin||Object.hasOwn(root,'memberLiveBatch'))||memberBatchActive(root,batchId);
}
function sessionMember(root,account,env){const s=account.batch_id==='main'?root:root.batches?.[account.batch_id],member=!s?.archivedAt&&s?.users.find(x=>x.id===account.member_id&&x.active&&['member','leader','head'].includes(x.role));if(!member||!staffBatchAllowed(root,account.batch_id,member.role,env.SHARED_LOGIN_PUBLIC==='true'))return null;return{s,member}}
export async function accountForMember(env,batch,member){return await env.DB.prepare('SELECT a.* FROM member_accounts a WHERE (a.batch_id=? AND a.member_id=?) OR EXISTS(SELECT 1 FROM staff_account_memberships m WHERE m.account_id=a.id AND m.batch_id=? AND m.member_id=?) LIMIT 1').bind(batch,member,batch,member).first()}
async function accountPlacements(env,root,account,scope){
 const links=(await env.DB.prepare('SELECT batch_id,member_id,linked_at FROM staff_account_memberships WHERE account_id=? ORDER BY linked_at DESC').bind(account.id).all()).results;
 const primary={batch_id:account.account_batch_id||account.batch_id,member_id:account.account_member_id||account.member_id,linked_at:account.created_at};
 if(!links.some(link=>link.batch_id===primary.batch_id&&link.member_id===primary.member_id))links.push(primary);
 const email=String(account.email||'').trim().toLowerCase();
 if(email)for(const [batchId,batch] of Object.entries({main:root,...root.batches})){
  if(scope?.batch&&scope.batch!==batchId)continue;
  for(const person of batch.users||[]){
   if(!person.active||!['member','leader','head'].includes(person.role)||(scope?.role&&person.role!==scope.role)||String(person.email||'').trim().toLowerCase()!==email)continue;
   if(links.some(link=>link.batch_id===batchId&&link.member_id===person.id))continue;
   const owner=await accountForMember(env,batchId,person.id);
   if(!owner||owner.id===account.id)links.push({batch_id:batchId,member_id:person.id,linked_at:batch.createdAt||account.created_at});
  }
 }
 return links.map(link=>{
  const found=sessionMember(root,link,env);
  if(!found||(scope&&((scope.batch&&link.batch_id!==scope.batch)||(scope.role&&found.member.role!==scope.role))))return null;
  const {s,member}=found;
  const open=member.team==='both'?['mission','during'].some(team=>s.teamLocks?.[team]===false):s.teamLocks?.[member.team]===false;
  return {...link,...found,current:Number(s.createdAt?Date.parse(s.createdAt):0),open:scope?open:member.role==='head'||open};
 }).filter(Boolean);
}
async function chooseAccountMembership(env,root,account,scope){
 const valid=await accountPlacements(env,root,account,scope);
 valid.sort((a,b)=>Number(b.open)-Number(a.open)||b.current-a.current||Number(b.member.role==='head')-Number(a.member.role==='head')||String(b.linked_at).localeCompare(String(a.linked_at)));
 return valid[0]||null;
}
export async function staffPlacementOptions(env,root,session){
 const placements=await accountPlacements(env,root,session,{role:session.scopedRole,batch:session.batch_id});
 return placements.map(({s,member,open})=>({
  id:member.id,team:member.team,open,leader:s.users.find(user=>user.id===member.leader&&user.active)?.name||'',
 }));
}
async function makeSession(env,account,scopedRole=null){const token=(scopedRole?'scope.'+scopedRole+'.':'')+randomToken(),now=Math.floor(Date.now()/1000);await env.DB.prepare('INSERT INTO member_sessions(token_hash,account_id,account_version,expires_at,created_at,batch_id,member_id) VALUES(?,?,?,?,?,?,?)').bind(await sessionDigest(token,env),account.id,account.version,now+TTL,now,account.batch_id,account.member_id).run();return cookie(token)}
async function rateKey(req,username){const ip=req.headers.get('CF-Connecting-IP')||'unknown';return['ip:'+await digest(ip),'user:'+await digest(username)]}
const DIRECT_LOGIN_WINDOW=120000;
async function checkRate(env,keys,windowMs=900000){const now=Date.now();for(const key of keys){const r=await env.DB.prepare('SELECT * FROM member_auth_limits WHERE key=?').bind(key).first();if(r&&now-r.window_start<windowMs&&r.attempts>=(key.startsWith('ip:')?30:8)){
 const seconds=Math.ceil((r.window_start+windowMs-now)/1000);
 authFail(windowMs===900000?'Too many attempts. Please try again in 15 minutes.':'Too many attempts. Try again in '+seconds+' seconds.',429);
}}}
async function failedRate(env,keys,windowMs=900000){const now=Date.now();await env.DB.batch(keys.map(key=>env.DB.prepare('INSERT INTO member_auth_limits(key,attempts,window_start) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window_start<? THEN 1 ELSE attempts+1 END,window_start=CASE WHEN window_start<? THEN ? ELSE window_start END').bind(key,now,now-windowMs,now-windowMs,now)))}
async function generateStaffPassword(batch,role){
 const setup=batch.roleSetupPasswords?.[role];
 if(!setup)return randomToken(15);
 const key=await crypto.subtle.importKey('raw',enc.encode(setup.hash),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const bytes=new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(randomToken(24)))).slice(0,18);
 return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_');
}
function memberRosterContactWrite(env,batchId,memberId,contact){
 const path=batchId==='main'?'$.users':'$.batches."'+batchId+'".users';
 return env.DB.prepare(
  `UPDATE app_state SET value=json_set(value,
   (SELECT ? || '[' || key || ']' FROM json_each(app_state.value,?) WHERE json_extract(json_each.value,'$.id')=?),
   json_patch((SELECT json_each.value FROM json_each(app_state.value,?) WHERE json_extract(json_each.value,'$.id')=?),?)),
   revision=revision+1 WHERE id='main'
   AND EXISTS(SELECT 1 FROM json_each(app_state.value,?) WHERE json_extract(json_each.value,'$.id')=? AND json_extract(json_each.value,'$.active')=1)`
 ).bind(path,path,memberId,path,memberId,JSON.stringify(contact),path,memberId);
}
export async function provisionMemberAccount(env,root,batchId,body,syncRoster=false){const s=batchId==='main'?root:root.batches?.[batchId],member=s?.users.find(x=>x.id===body.memberId&&x.active&&['member','leader','head'].includes(x.role));if(!member)authFail('Select an active ICL Head, Leader or Member.');const old=await accountForMember(env,batchId,member.id);if(old&&body.action!=='reset')authFail('Login already exists. Use Reset password.',409);const username=String(body.username||old?.username||'').trim().toLowerCase(),email=String(body.email??old?.email??'').trim().toLowerCase()||null;if(!/^[a-z0-9][a-z0-9._-]{3,79}$/.test(username))authFail('Member ID must contain 4–80 English letters, digits, dot, dash or underscore.');if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))authFail('Enter a valid email.');const duplicate=await env.DB.prepare('SELECT id FROM member_accounts WHERE (username=? OR (? IS NOT NULL AND email=?)) AND id<>?').bind(username,email,email,old?.id||'').first();const rosterWrites=syncRoster?[memberRosterContactWrite(env,batchId,member.id,{
 email,...(body.phone!==undefined?{phone:body.phone}:{})
})]:[];
if(duplicate){const existing=email?await env.DB.prepare('SELECT * FROM member_accounts WHERE email=?').bind(email).first():null;if(existing&&!old&&body.action==='create'){const samePerson=(existing.batch_id==='main'?root:root.batches?.[existing.batch_id])?.users.find(x=>x.id===existing.member_id);if(!samePerson||samePerson.name.trim().toLowerCase()!==member.name.trim().toLowerCase())authFail('This email belongs to another name. Check the roster before linking.',409);await env.DB.batch([env.DB.prepare('INSERT INTO staff_account_memberships(account_id,batch_id,member_id,linked_at) VALUES(?,?,?,?)').bind(existing.id,batchId,member.id,new Date().toISOString()),...rosterWrites]);return{accountId:existing.id,username:existing.username,email,memberName:member.name,batchName:s.batchName||'PAW 29',linkedExisting:true,mustChange:false}}authFail('This Member ID or email is already in use.',409)}const password=body.temporaryPassword===undefined?await generateStaffPassword(s,member.role):String(body.temporaryPassword);if((env.SHARED_LOGIN_PUBLIC==='true'&&body.temporaryPassword!==undefined&&!body.ownerPasswordApproved)||password.length<6||password.length>128)authFail('Owner password must contain 6–128 characters.');const salt=randomToken(),passwordHash=await hashPassword(password,salt),id=old?.id||crypto.randomUUID(),at=new Date().toISOString();if(old){await env.DB.batch([env.DB.prepare('UPDATE member_accounts SET username=?,email=?,password_hash=?,salt=?,must_change=0,disabled=0,version=version+1,updated_at=? WHERE id=?').bind(username,email,passwordHash,salt,at,id),env.DB.prepare('DELETE FROM member_sessions WHERE account_id=?').bind(id),...rosterWrites])}else await env.DB.batch([env.DB.prepare('INSERT INTO member_accounts(id,username,email,batch_id,member_id,password_hash,salt,iterations,must_change,disabled,version,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,0,0,1,?,?)').bind(id,username,email,batchId,member.id,passwordHash,salt,ITERATIONS,at,at),...rosterWrites]);return{accountId:id,username,email,temporaryPassword:password,memberName:member.name,batchName:s.batchName||'PAW 29',mustChange:false}}
export async function memberAuthPublic(req,env){try{const path=new URL(req.url).pathname;if(!env.DB)return authJson({error:'Database unavailable'},503);if(req.method!=='POST'&&!['/api/member-auth/session','/api/member-auth/join-status'].includes(path))return authJson({error:'Method not allowed'},405);if(req.method==='POST'&&req.headers.get('Origin')!==new URL(req.url).origin)return authJson({error:'Invalid origin'},403);const size=Number(req.headers.get('Content-Length'));if(size>4096)authFail('Request too large.',413);const now=Math.floor(Date.now()/1000);
if(path==='/api/member-auth/placement'){
 const session=await resolveMemberSession(req,env);
 if(!session?.scopedRole)authFail('Sign in with your ICL role to switch assignments.',403);
 const {root}=await readRoot(env),{memberId}=await req.json();
 const placement=(await staffPlacementOptions(env,root,session)).find(entry=>entry.id===memberId);
 if(!placement?.open)authFail('This team assignment is unavailable.',403);
 const saved=await env.DB.prepare('UPDATE member_sessions SET member_id=? WHERE token_hash=? AND batch_id=? AND member_id=?')
  .bind(memberId,session.token_hash,session.batch_id,session.member_id).run();
 if(!saved.meta.changes)authFail('Your team assignment changed. Refresh and try again.',409);
 return authJson({ok:true});
}
if(path==='/api/member-auth/logout'){const s=await resolveMemberSession(req,env);if(s)await env.DB.prepare('DELETE FROM member_sessions WHERE token_hash=?').bind(s.token_hash).run();return authJson({ok:true},200,{'Set-Cookie':cookie('',0)})}
if(env.SHARED_LOGIN_PUBLIC==='true'&&['/api/member-auth/join-entry','/api/member-auth/join-status','/api/member-auth/join-profile'].includes(path))
 authFail('Ask your Owner to create your PAW login.',403);
if(path==='/api/member-auth/join-entry'){const b=await req.json(),email=String(b.email||'').trim().toLowerCase(),keys=(await rateKey(req,email)).map(k=>k.replace(':',':join:'));await checkRate(env,keys);const target=await latestJoinBatch(env);const {root}=await readRoot(env);const targetId=target?.batch_id||'main';const sharedSetup=paw30SharedSetup(root,env,targetId);if(email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||(sharedSetup?(!verifiedSetupEmail(req,email)||!equal(String(b.password||''),memberBatchSetupCode(targetId==='main'?root:root.batches?.[targetId]))):!await batchPasswordMatches(env,target?.batch_id||'legacy',String(b.password||'')))){await failedRate(env,keys);authFail('Enter a valid email and the team password.',401)}const token=randomToken();await env.DB.batch([env.DB.prepare('DELETE FROM team_join_sessions WHERE expires_at<?').bind(now),env.DB.prepare('INSERT INTO team_join_sessions(token_hash,email,expires_at,batch_id) VALUES(?,?,?,?)').bind(await digest(token),email,now+3600,target?.batch_id||null)]);const pending=target?.batch_id?await env.DB.prepare('SELECT status FROM batch_join_requests WHERE batch_id=? AND email=?').bind(target.batch_id,email).first():await env.DB.prepare('SELECT status FROM team_join_requests WHERE email=?').bind(email).first();return authJson({ok:true,onboarding:true,pending:!!pending},200,{'Set-Cookie':'__Host-paw_join='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=3600'})}
if(path==='/api/member-auth/join-status'){const token=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-paw_join='))?.slice(16);if(!token||!/^[a-zA-Z0-9_-]{43}$/.test(token))authFail('Please log in.',401);const grant=await env.DB.prepare('SELECT email,batch_id FROM team_join_sessions WHERE token_hash=? AND expires_at>?').bind(await digest(token),now).first();if(!grant)authFail('Please log in.',401);const{root}=await readRoot(env);if(!memberBatchActive(root,grant.batch_id||'main'))authFail('This batch is closed for members.',403);const account=await env.DB.prepare('SELECT * FROM member_accounts WHERE email=? AND disabled=0').bind(grant.email).first();if(account){const chosen=await chooseAccountMembership(env,root,account);if(chosen&&(!grant.batch_id||chosen.batch_id===grant.batch_id)){
 if(paw30SharedSetup(root,env,chosen.batch_id)&&(!account.must_change||chosen.member.role!=='member'||!verifiedSetupEmail(req,account.email)))
  authFail('Sign in with your personal password.',401);
 return authJson({ok:true,linked:true},200,{'Set-Cookie':await makeSession(env,{...account,...chosen})})}}const pending=grant.batch_id?await env.DB.prepare('SELECT status FROM batch_join_requests WHERE batch_id=? AND email=?').bind(grant.batch_id,grant.email).first():await env.DB.prepare('SELECT status FROM team_join_requests WHERE email=?').bind(grant.email).first();return authJson({ok:true,email:grant.email,pending:!!pending})}
if(path==='/api/member-auth/join-profile'){const token=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-paw_join='))?.slice(16);if(!token||!/^[a-zA-Z0-9_-]{43}$/.test(token))authFail('Enter your email and password first.',401);const grant=await env.DB.prepare('SELECT email,batch_id FROM team_join_sessions WHERE token_hash=? AND expires_at>?').bind(await digest(token),now).first();if(!grant)authFail('Please log in again.',401);const{root}=await readRoot(env);if(!memberBatchActive(root,grant.batch_id||'main'))authFail('This batch is closed for members.',403);if(paw30SharedSetup(root,env,grant.batch_id||'main')&&!verifiedSetupEmail(req,grant.email))authFail('Sign in with your own account email.',401);const b=await req.json(),name=String(b.name||'').trim(),phone=String(b.phone||'').trim(),requestedRole=String(b.role||'');if(!name||name.length>100||phone.length>25||phone.replace(/\D/g,'').length<7||!['member','leader'].includes(requestedRole))authFail('Enter your name, phone number and choose ICL Member or Leader.');if(grant.batch_id){await env.DB.prepare('INSERT INTO batch_join_requests(batch_id,email,name,phone,requested_role,status,created_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(batch_id,email) DO NOTHING').bind(grant.batch_id,grant.email,name,phone,requestedRole,'pending',new Date().toISOString()).run()}else await env.DB.prepare('INSERT INTO team_join_requests(email,name,phone,requested_role,status,created_at) VALUES(?,?,?,?,?,?) ON CONFLICT(email) DO NOTHING').bind(grant.email,name,phone,requestedRole,'pending',new Date().toISOString()).run();return authJson({ok:true,pending:true})}
if(env.SHARED_LOGIN_PUBLIC==='true'){
 if(path==='/api/member-auth/login'){
  const body=await req.json(),email=String(body.username||'').trim().toLowerCase(),password=String(body.password||'');
  const invalid='Invalid email or password. Contact your Owner if you need a reset.';
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||email.length>254||!password||password.length>128)authFail(invalid,401);
  const keys=(await rateKey(req,email)).map(key=>key.replace(':',':direct:'));
  await checkRate(env,keys,DIRECT_LOGIN_WINDOW);
  const {root}=await readRoot(env);
  const scoped=body.role!==undefined||body.batch!==undefined;
  if(scoped&&(!['head','leader','member'].includes(body.role)||(body.batch!==undefined&&(typeof body.batch!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(body.batch)))))authFail('Use a valid PAW role and batch link.');
  const liveId=body.batch||liveMemberBatch(root);
  const requestedScope=scoped?{role:body.role,...(body.batch?{batch:body.batch}:{})}:null;
  const live=liveId==='main'?root:root.batches?.[liveId];
  const stored=await env.DB.prepare('SELECT * FROM member_accounts WHERE email=?').bind(email).first();
  const accounts=new Map(stored?[[stored.id,stored]]:[]);
  for(const member of (live?.users||[]).filter(person=>person.active&&person.role===(requestedScope?.role||'member')&&person.email?.trim().toLowerCase()===email)){
   const linked=await accountForMember(env,liveId,member.id);
   if(linked)accounts.set(linked.id,linked);
  }
  const matched=[];
  for(const candidateAccount of accounts.values()){
   if(candidateAccount.disabled)continue;
   const scope=await chooseAccountMembership(env,root,candidateAccount,requestedScope);
   const rosterEmail=scope?.member.email?.trim().toLowerCase();
   const loginEmail=candidateAccount.email||rosterEmail;
   if(scope&&loginEmail===email)matched.push({account:candidateAccount,membership:scope});
  }
  const {account,membership}=matched.length===1?matched[0]:{};
  const credential=membership?.s.roleLoginPasswords?.[membership.member.role]||account;
  const candidate=await hashPassword(password,credential?.salt||'invalid-account-placeholder');
  if(!account||!equal(candidate,credential.hash||credential.password_hash)){
   await failedRate(env,keys,DIRECT_LOGIN_WINDOW);
   authFail(invalid,401);
  }
  if(account.must_change){
   const confirmed=await env.DB.prepare('UPDATE member_accounts SET must_change=0 WHERE id=? AND version=? AND disabled=0').bind(account.id,account.version).run();
   if(!confirmed.meta.changes)authFail(invalid,401);
  }
  await env.DB.prepare('DELETE FROM member_auth_limits WHERE key=?').bind(keys[1]).run();
  return authJson({ok:true,mustChange:false},200,{'Set-Cookie':await makeSession(env,{...account,...membership},requestedScope?.role)});
 }
}
if(path==='/api/member-auth/login'){const body=await req.json(),username=String(body.username||'').trim().toLowerCase(),password=String(body.password||'');if(username.length>254||password.length>128)authFail('Invalid Member ID/email or password.',401);const account=await env.DB.prepare('SELECT * FROM member_accounts WHERE username=? OR email=?').bind(username,username).first();if(!account)return memberAuthPublic(new Request(new URL('/api/member-auth/join-entry',req.url),{method:'POST',headers:req.headers,body:JSON.stringify({email:username,password})}),env);const keys=await rateKey(req,username);await checkRate(env,keys);const candidate=await hashPassword(password,account?.salt||'invalid-account-placeholder');const {root}=await readRoot(env);const membership=account?await chooseAccountMembership(env,root,account):null,sharedSetup=membership&&paw30SharedSetup(root,env,membership.batch_id),
 setupPassword=canUseMemberBatchSetup(req,membership,account,password),
 reservedCode=equal(password,memberBatchSetupCode(membership?.s))&&!!memberBatchSetupCode(membership?.s),
 teamPassword=membership&&!sharedSetup?await batchPasswordMatches(env,membership.batch_id,password):false;if(!account||account.disabled||(reservedCode?!setupPassword:(!equal(candidate,account.password_hash)&&!teamPassword))||!membership){await failedRate(env,keys);authFail('Invalid Member ID/email or password.',401)}if(account.must_change){await env.DB.prepare('UPDATE member_accounts SET must_change=0 WHERE id=?').bind(account.id).run();account.must_change=0}await env.DB.prepare('DELETE FROM member_auth_limits WHERE key=?').bind(keys[1]).run();return authJson({ok:true,mustChange:false,username:account.username},200,{'Set-Cookie':await makeSession(env,{...account,...await chooseAccountMembership(env,root,account)})})}
const session=await resolveMemberSession(req,env);if(!session)authFail('Please log in.',401);const{root}=await readRoot(env);if(!sessionMember(root,session,env))authFail('This account is no longer active.',403);if(path==='/api/member-auth/session')return authJson({ok:true,username:session.username,mustChange:false});if(path==='/api/member-auth/password'){authFail('Only your PAW Owner can set or reset this password.',403);const body=await req.json(),password=String(body.newPassword||''),current=String(body.currentPassword||'');if(password.length<12||password.length>128)authFail('Use a new password of 12–128 characters.');const account=await env.DB.prepare('SELECT * FROM member_accounts WHERE id=?').bind(session.id).first(),keys=await rateKey(req,account.username);await checkRate(env,keys);const setupMembership=sessionMember(root,session,env);
if(!equal(await hashPassword(current,account.salt),account.password_hash)&&(env.SHARED_LOGIN_PUBLIC==='true'||!canUseMemberBatchSetup(req,setupMembership,account,current))){await failedRate(env,keys);authFail('Current password is incorrect.',401)}if(current===password||equal(password,memberBatchSetupCode(setupMembership.s)))authFail('Choose a different password.');const salt=randomToken(),passwordHash=await hashPassword(password,salt),at=new Date().toISOString();const changed=await env.DB.batch([env.DB.prepare('UPDATE member_accounts SET password_hash=?,salt=?,must_change=0,version=version+1,updated_at=? WHERE id=? AND version=?').bind(passwordHash,salt,at,account.id,account.version),env.DB.prepare('DELETE FROM member_sessions WHERE account_id=? AND account_version<=?').bind(account.id,account.version)]);if(!changed[0].meta.changes)authFail('Password changed elsewhere. Log in again.',401);return authJson({ok:true},200,{'Set-Cookie':await makeSession(env,{...account,version:account.version+1,batch_id:session.batch_id,member_id:session.member_id},session.scopedRole)})}authFail('Not found',404);
}catch(e){return authJson({error:e.status?e.message:'Login could not be completed.'},e.status||500)}}
async function roleShareKey(env){
 const raw=Uint8Array.from(atob(env.PAW_ROLE_SHARE_KEY),char=>char.charCodeAt(0));
 if(raw.length!==32)throw Error('Invalid role share key');
 return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
}
function roleShareParameters(batchId,role,iv){
 return {name:'AES-GCM',iv,additionalData:enc.encode(JSON.stringify([batchId,role]))};
}
export async function sealBatchRolePassword(env,batchId,role,password){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await roleShareKey(env);
 const encrypted=await crypto.subtle.encrypt(roleShareParameters(batchId,role,iv),key,enc.encode(password));
 return {
  iv:btoa(String.fromCharCode(...iv)),
  value:btoa(String.fromCharCode(...new Uint8Array(encrypted)))
 };
}
async function shareTarget(env,root,batchId,{memberId,email,role}){
 const batch=batchId==='main'?root:root.batches?.[batchId];
 const member=!batch?.archivedAt&&batch?.users.find(person=>person.active&&person.id===memberId);
 if(!member||!['member','leader','head'].includes(member.role))authFail('Select an active ICL staff login.',404);
 if(role!==undefined&&role!==member.role)authFail('The role changed. Open Share again.',409);
 const account=await accountForMember(env,batchId,member.id);
 if(!account?.email||account.disabled||account.email!==email)authFail('Open Share again after saving the current login email.',409);
 return {batch,role:member.role,credential:batch.roleLoginPasswords?.[member.role]};
}
async function readBatchRolePasswordForShare(env,root,batchId,body){
 const {role,credential}=await shareTarget(env,root,batchId,body);
 const sealed=credential?.share;
 const unavailable={password:null,configured:!!credential?.hash,canStore:!!env.PAW_ROLE_SHARE_KEY};
 if(!sealed||!env.PAW_ROLE_SHARE_KEY)return unavailable;
 try{
  const key=await roleShareKey(env);
  const iv=Uint8Array.from(atob(sealed.iv),char=>char.charCodeAt(0));
  const encrypted=Uint8Array.from(atob(sealed.value),char=>char.charCodeAt(0));
  const plain=await crypto.subtle.decrypt(roleShareParameters(batchId,role,iv),key,encrypted);
  return {password:new TextDecoder().decode(plain)};
 }catch{
  // A restored database may not have its old encryption key. Verify the
  // Owner's current password for this role before replacing the sealed copy.
  return unavailable;
 }
}
async function enableRoleSharing(env,batchId,body){
 if(env.SHARED_LOGIN_PUBLIC!=='true'||!env.PAW_ROLE_SHARE_KEY)authFail('Password sharing is unavailable.',503);
 const {row,root}=await readRoot(env);
 const {batch,role,credential}=await shareTarget(env,root,batchId,body);
 const {password,mode}=body;
 if(body.role!==role||mode!==(credential?.hash?'verify':'set'))authFail('Login settings changed. Open Share again.',409);
 if(typeof password!=='string'||password.length<12||password.length>128)authFail('Use 12–128 characters.');
 if(mode==='verify'){
  if(!equal(await hashPassword(password,credential.salt),credential.hash))authFail('The current role password does not match.');
 }else{
  // Never turn a legacy setup code into a shared login on a read or copy.
  if(body.confirmRoleChange!==true)authFail('Confirm the password for everyone in this role.');
  for(const other of Object.values(batch.roleLoginPasswords||{})){
   if(other?.hash&&equal(await hashPassword(password,other.salt),other.hash))authFail('Use a different password for each ICL role.');
  }
 }
 const saved=credential?.hash?credential:await createBatchPassword(password);
 saved.share=await sealBatchRolePassword(env,batchId,role,password);
 const roles={...batch.roleLoginPasswords,[role]:saved};
 const path=batchId==='main'?'$.roleLoginPasswords':'$.batches."'+batchId+'".roleLoginPasswords';
 const result=await env.DB.prepare("UPDATE app_state SET value=json_set(value,?,json(?)),revision=revision+1 WHERE id='main' AND revision=?")
  .bind(path,JSON.stringify(roles),row.revision).run();
 if(!result.meta.changes)authFail('The team changed. Open Share again.',409);
 return {ok:true};
}
export async function memberAccountsOwner(req,env,root,batchId,ownerAuthorized){try{if(!ownerAuthorized)authFail('Owner only',403);if(req.method==='GET'){const rows=(await env.DB.prepare('SELECT a.id,a.username,a.email,a.batch_id,a.member_id,a.must_change,a.disabled,a.created_at,a.updated_at FROM member_accounts a WHERE a.batch_id=? UNION SELECT a.id,a.username,a.email,m.batch_id,m.member_id,a.must_change,a.disabled,a.created_at,a.updated_at FROM staff_account_memberships m JOIN member_accounts a ON a.id=m.account_id WHERE m.batch_id=?').bind(batchId,batchId).all()).results;const batch=batchId==='main'?root:root.batches?.[batchId];const rolePasswordsConfigured=Object.fromEntries(['member','leader','head'].map(role=>[role,!!batch?.roleLoginPasswords?.[role]?.hash]));return authJson({accounts:rows,rolePasswordsConfigured})}if(req.method!=='POST')authFail('Method not allowed',405);const b=await req.json();if(b.action==='share-password')return authJson(await readBatchRolePasswordForShare(env,root,batchId,b));
if(b.action==='enable-role-sharing')return authJson(await enableRoleSharing(env,batchId,b));
if(b.action==='disable'){const account=await env.DB.prepare('SELECT a.id FROM member_accounts a WHERE a.id=? AND (a.batch_id=? OR EXISTS(SELECT 1 FROM staff_account_memberships m WHERE m.account_id=a.id AND m.batch_id=?))').bind(b.id,batchId,batchId).first();if(!account)authFail('Account not found',404);await env.DB.batch([env.DB.prepare('UPDATE member_accounts SET disabled=1,version=version+1 WHERE id=?').bind(account.id),env.DB.prepare('DELETE FROM member_sessions WHERE account_id=?').bind(account.id)]);return authJson({ok:true})}if(b.action==='email'){const account=await accountForMember(env,batchId,b.memberId);if(!account)authFail('Account not found',404);const email=String(b.email||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))authFail('Enter a valid email.');const duplicate=await env.DB.prepare('SELECT id FROM member_accounts WHERE email=? AND id<>?').bind(email,account.id).first();if(duplicate)authFail('This email is already linked to another account.',409);await env.DB.prepare('UPDATE member_accounts SET email=?,updated_at=? WHERE id=?').bind(email,new Date().toISOString(),account.id).run();return authJson({ok:true,email})}if(!['create','reset','save'].includes(b.action))authFail('Unknown action');if(!String(b.email||'').trim())authFail('Email is required for the shared team login.');const targetBatch=batchId==='main'?root:root.batches?.[batchId];
const targetMember=targetBatch?.users.find(person=>person.id===b.memberId);
const saving=b.action==='save';
const chosen=String(b.ownerPassword||'');
if(saving){
 if(!targetMember?.active||!['head','leader','member'].includes(targetMember.role))authFail('Select an active team member.');
 const email=String(b.email).trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)authFail('Enter a valid email.');
 const account=await accountForMember(env,batchId,b.memberId);
 if(b.phone!==undefined){
  b.phone=String(b.phone??'').trim();
  const digits=b.phone.replace(/\D/g,'').replace(/^00/,'');
  if(b.phone&&(b.phone.length>25||!/^\+?[\d ()-]+$/.test(b.phone)||digits.length<8||digits.length>15))
   authFail('Enter a valid mobile number, including the country code for international numbers.');
 }
 if(account&&email===account.email&&!chosen&&!account.disabled){
  if(b.phone===undefined||b.phone===(targetMember.phone||''))return authJson({ok:true,unchanged:true,email});
  const result=await memberRosterContactWrite(env,batchId,b.memberId,{phone:b.phone}).run();
  if(!result.meta.changes)authFail('This team member is no longer active.',409);
  return authJson({ok:true,email,phone:b.phone,memberName:targetMember.name});
 }
 if(account&&email!==account.email){
  const otherPlacements=account.email&&Object.entries({main:root,...root.batches}).some(([id,batch])=>
   batch.users.some(person=>(id!==batchId||person.id!==targetMember.id)&&person.active&&['member','leader','head'].includes(person.role)&&
    String(person.email||'').trim().toLowerCase()===account.email));
  if(otherPlacements||await env.DB.prepare('SELECT 1 FROM staff_account_memberships WHERE account_id=? LIMIT 1').bind(account.id).first())
   authFail('This login is shared across team assignments. To hand over the sheet, select another ICL Member.',409);
  if(chosen&&equal(await hashPassword(chosen,account.salt),account.password_hash))authFail('Choose a new password for the new email.');
 }
 b.action=account?'reset':'create';
}
if(chosen&&(env.SHARED_LOGIN_PUBLIC!=='true'||chosen.length<12||chosen.length>128||(!saving&&targetMember?.role!=='member')))
 authFail('Use a password of 12–128 characters.');
const username=b.action==='create'&&b.username===undefined?'staff-'+crypto.randomUUID():b.username;
const result=await provisionMemberAccount(env,root,batchId,{...b,username,ownerPasswordApproved:!!chosen,...(chosen?{temporaryPassword:chosen}:{})},saving);
const batch=batchId==='main'?root:root.batches?.[batchId];
const member=batch?.users.find(person=>person.id===b.memberId);
const batchSetupCode=env.SHARED_LOGIN_PUBLIC!=='true'&&member?.role==='member'&&result.mustChange&&!result.linkedExisting?memberBatchSetupCode(batch):'';
return authJson({ok:true,...result,...(batchSetupCode?{batchSetupCode}:{})})}catch(e){return authJson({error:e.status?e.message:'Account could not be updated.'},e.status||500)}}
export async function memberAuthBootstrap(req,env){try{if(req.method!=='POST'||req.headers.get('Origin')||!env.MEMBER_SETUP_KEY||!env.MEMBER_SETUP_EXPIRES||!Number.isFinite(Date.parse(env.MEMBER_SETUP_EXPIRES))||Date.now()>Date.parse(env.MEMBER_SETUP_EXPIRES)||!equal(req.headers.get('X-Member-Setup-Key')||'',env.MEMBER_SETUP_KEY))authFail('Not found',404);const body=await req.json();if(body.memberId!==env.MEMBER_SETUP_ID||body.batchId!==env.MEMBER_SETUP_BATCH)authFail('Wrong bootstrap scope',403);const key=await digest(env.MEMBER_SETUP_KEY);if(await env.DB.prepare('SELECT id FROM member_auth_bootstraps WHERE id=?').bind(key).first())authFail('Bootstrap already used',409);const{root,row}=await readRoot(env);const credentials=await provisionMemberAccount(env,root,body.batchId,{action:'create',memberId:body.memberId,username:body.username});await env.DB.prepare('INSERT INTO member_auth_bootstraps VALUES(?,?,?)').bind(key,credentials.accountId,new Date().toISOString()).run();const s=body.batchId==='main'?root:root.batches[body.batchId],member=s.users.find(x=>x.id===body.memberId);if(body.openPhase===true){s.teamLocks={mission:true,during:true,...s.teamLocks,[member.team]:false};s.history.push({at:new Date().toISOString(),by:'Owner-authorized member-login trial',note:'Opened '+member.team+' for member login trial.'});const r=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision).run();if(!r.meta.changes)authFail('Login created; refresh and unlock the phase in Owner settings.',409)}return authJson({ok:true,...credentials,phaseLocked:!!s.teamLocks?.[member.team]})}catch(e){return authJson({error:e.status?e.message:'Bootstrap failed'},e.status||500)}}

export async function createBatchPassword(password){password=String(password||'');if(password.length<6||password.length>128)authFail('ICL Team Password must contain 6–128 characters.');const salt=randomToken();return{salt,hash:await hashPassword(password,salt)}}
function memberBatchSetupCode(batch){
 if(!batch)return '';
 const match=String(batch.batchName||'PAW 29').trim().match(/^paw\s*(\d+)$/i);
 return match?'iclmemberpaw'+match[1]:'';
}
function paw30SharedSetup(root,env,batchId){
 const batch=batchId==='main'?root:root.batches?.[batchId];
 return !!env.PAW30_MEMBER_SETUP_CODE&&memberBatchSetupCode(batch)==='iclmemberpaw30';
}
function verifiedSetupEmail(req,email){
 return !!req.headers.get('oai-authenticated-user-id')&&!!email&&
  (req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase()===email.toLowerCase();
}
function canUseMemberBatchSetup(req,membership,account,password){
 const code=memberBatchSetupCode(membership?.s);
 return !!code&&membership.member.role==='member'&&!!account.must_change&&
  verifiedSetupEmail(req,account.email)&&equal(password,code);
}
async function batchPasswordMatches(env,batchId,password){const saved=await env.DB.prepare('SELECT password_hash,salt FROM batch_team_passwords WHERE batch_id=?').bind(batchId).first();return saved?equal(await hashPassword(password,saved.salt),saved.password_hash):password==='PAW 30'}
async function latestJoinBatch(env){
 const {root}=await readRoot(env),id=liveMemberBatch(root);
 if(!id)authFail('PAW member access is closed for all batches.',403);
 const row=await env.DB.prepare('SELECT batch_id FROM batch_team_passwords WHERE batch_id=?').bind(id).first();
 if(!row&&id!=='main')authFail('The live batch team password has not been set.',403);
 return row;
}

const OWNER_COOKIE='__Host-paw_owner';
const ownerCookie=(token,age)=>OWNER_COOKIE+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age;
const ownerToken=req=>(req.headers.get('Cookie')||'').split(';').map(value=>value.trim()).find(value=>value.startsWith(OWNER_COOKIE+'='))?.slice(OWNER_COOKIE.length+1);
const ownerEmailKey=value=>String(value||'').trim().toLowerCase();

export async function resolveOwnerSession(req,env){
 const token=ownerToken(req);
 if(!env.DB||!token||!/^[-_a-zA-Z0-9]{43}$/.test(token))return null;
 return await env.DB.prepare(`SELECT s.email FROM owner_sessions s JOIN owner_credentials c
  ON c.email=s.email AND c.salt=s.credential_salt WHERE s.token_hash=? AND s.expires_at>?`)
  .bind(await digest('owner:'+token),Math.floor(Date.now()/1000)).first();
}
export async function ownerPasswordAuth(req,env,canSetPassword){
 try{
  const url=new URL(req.url);
  if(req.method!=='POST')authFail('Method not allowed',405);
  if(req.headers.get('Origin')!==url.origin)authFail('Invalid origin',403);
  if(!env.DB)authFail('Database unavailable',503);
  if(url.pathname==='/api/owner-auth/logout'){
   const token=ownerToken(req);
   if(token)await env.DB.prepare('DELETE FROM owner_sessions WHERE token_hash=?').bind(await digest('owner:'+token)).run();
   return authJson({ok:true},200,{'Set-Cookie':ownerCookie('',0)});
  }
  if(!['/api/owner-auth/login','/api/owner-auth/setup'].includes(url.pathname))authFail('Not found',404);
  if(Number(req.headers.get('Content-Length'))>4096)authFail('Request too large',413);
  if(url.pathname.endsWith('/setup')&&!canSetPassword)authFail('Owner only',403);
  const body=await req.json(),email=ownerEmailKey(body.email),password=String(body.password||'');
  const validEmail=email.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  if(url.pathname.endsWith('/setup')){
   if(!validEmail||!canSetPassword(email))authFail('Choose an approved owner email.',403);
   if(password.length<16||password.length>128)authFail('Use a password of 16–128 characters.');
   const salt=randomToken(),hash=await hashPassword(password,salt);
   await env.DB.batch([
    env.DB.prepare(`INSERT INTO owner_credentials(email,password_hash,salt) VALUES(?,?,?)
     ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash,salt=excluded.salt`).bind(email,hash,salt),
    env.DB.prepare('DELETE FROM owner_sessions WHERE email=?').bind(email),
   ]);
   return authJson({ok:true});
  }
  const invalid='Invalid owner email or password.';
  if(!validEmail||password.length<16||password.length>128)authFail(invalid,401);
  const keys=(await rateKey(req,email)).map(key=>key.replace(':',':owner:'));
  await checkRate(env,keys);
  const credential=await env.DB.prepare('SELECT * FROM owner_credentials WHERE email=?').bind(email).first();
  const candidate=await hashPassword(password,credential?.salt||'owner-invalid-account-placeholder');
  if(!credential||!equal(candidate,credential.password_hash)){await failedRate(env,keys);authFail(invalid,401)}
  const {root}=await readRoot(env),primary=root.users.find(user=>user.id===root.owner);
  const allowed=[primary?.email,...(root.ownerEmails||[]).map(owner=>owner.email),...String(env.PAW_OWNER_EMAILS||'').split(',')].some(address=>ownerEmailKey(address)===email);
  if(!allowed){await failedRate(env,keys);authFail(invalid,401)}
  const token=randomToken(),now=Math.floor(Date.now()/1000),age=TTL;
  const result=await env.DB.prepare(`INSERT INTO owner_sessions(token_hash,email,credential_salt,expires_at)
   SELECT ?,email,salt,? FROM owner_credentials WHERE email=? AND salt=?`)
   .bind(await digest('owner:'+token),now+age,email,credential.salt).run();
  if(!result.meta.changes)authFail('Sign in again with the latest password.',401);
  await env.DB.batch([
   env.DB.prepare('DELETE FROM member_auth_limits WHERE key=?').bind(keys[1]),
   env.DB.prepare('DELETE FROM owner_sessions WHERE expires_at<=?').bind(now),
  ]);
  return authJson({ok:true},200,{'Set-Cookie':ownerCookie(token,age)});
 }catch(error){
  return authJson({error:error.status?error.message:'Owner login could not be completed.'},error.status||500);
 }
}
