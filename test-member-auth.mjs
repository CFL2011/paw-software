import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import {testD1} from './test-db.mjs';import worker,{initial,rosterImportKey} from './worker/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_state.sql','utf8'));const env={DB:testD1(db)};const root=initial('owner','owner@test.in');root.rosterImports={[rosterImportKey]:{}};root.teamLocks={mission:false,during:true};root.users.push({id:'leader',name:'Hemant Trial',role:'leader',team:'mission',active:true,region:'india'},{id:'member',name:'Viral Trial',role:'member',team:'mission',leader:'leader',active:true,region:'india'},{id:'other',name:'Other Member',role:'member',team:'mission',leader:'leader',active:true,region:'india'});root.contacts=Array.from({length:31},(_,i)=>({id:'p'+i,name:'Person '+i,phone:'7000000000',region:'india',team:'mission',member:i===30?'other':'member',status:'બાકી',calls:0,assignments:[false,false,false,false]}));db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
async function req(path,body,{uid,email,cookie,origin=true,batch='main'}={}){const r=await worker.fetch(new Request('https://paw.test'+path,{method:body?'POST':'GET',headers:{...(origin?{Origin:'https://paw.test'}:{}),'Content-Type':'application/json','X-Paw-Batch':batch,...(uid?{'oai-authenticated-user-id':uid}:{}),...(email?{'oai-authenticated-user-email':email}:{}),...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})}),env);let data;try{data=await r.json()}catch{data={}}return{status:r.status,data,cookie:r.headers.get('Set-Cookie')?.split(';')[0],headers:r.headers}}
let r=await req('/api/member-accounts',{action:'create',memberId:'member',username:'viral.paw29',email:'owner@test.in'},{uid:'owner'});assert.equal(r.status,200,JSON.stringify(r.data));assert.equal(r.data.batchSetupCode,undefined);const temp=r.data.temporaryPassword,accountId=r.data.accountId;assert(temp.length>=20);const account=db.prepare('SELECT * FROM member_accounts WHERE id=?').get(accountId);assert.notEqual(account.password_hash,temp);assert(!JSON.stringify(account).includes(temp));assert.equal((await req('/api/member-accounts',null,{uid:'member'})).status,401);assert.equal((await req('/api/member-auth/login',{username:'viral.paw29',password:temp},{origin:false})).status,403);
r=await req('/api/member-auth/login',{username:'VIRAL.PAW29',password:temp});assert.equal(r.status,200);assert.equal(r.data.mustChange,false);const currentCookie=r.cookie;assert(r.headers.get('Set-Cookie').includes('HttpOnly'));assert(r.headers.get('Set-Cookie').includes('Secure'));assert.equal((await req('/api/state',null,{cookie:currentCookie})).status,200);r=await req('/api/state',null,{cookie:currentCookie,uid:'owner'});assert.equal(r.status,200,JSON.stringify(r.data));assert.equal(r.data.me.id,'member');assert.equal(r.data.me.role,'member');assert.equal(r.data.contacts.length,30);assert(r.data.contacts.every(c=>c.member==='member'));assert.equal(r.data.masterSummary,null);assert.equal(r.data.callingContext.leader.name,'Hemant Trial');assert.equal(r.data.auth.kind,'member-password');assert.equal((await req('/api/member-accounts',null,{cookie:currentCookie})).status,403);assert.equal((await req('/api/master/list',null,{cookie:currentCookie})).status,403);
// Actual member updates are authorized only for their own contact.
let revision=r.data.revision;assert.equal((await req('/api/action',{action:'callStart',id:'p30',revision},{cookie:currentCookie})).status,404);assert.equal((await req('/api/action',{action:'callStart',id:'p0',revision},{cookie:currentCookie})).status,200);revision=(await req('/api/state',null,{cookie:currentCookie})).data.revision;assert.equal((await req('/api/action',{action:'call',id:'p0',status:'વાત થઈ',notes:'Synthetic auth test',revision},{cookie:currentCookie})).status,200);
r=await req('/api/member-auth/login',{username:'owner@test.in',password:temp});assert.equal(r.status,200);assert.equal((await req('/api/state',null,{cookie:r.cookie,uid:'owner'})).data.me.id,'member');assert.equal((await req('/api/member-auth/logout',{}, {cookie:r.cookie})).status,200);assert.equal((await req('/api/state',null,{cookie:r.cookie})).status,401);
r=await req('/api/member-accounts',{action:'reset',memberId:'member',username:'viral.paw29',email:'owner@test.in'},{uid:'owner'});assert.equal(r.status,200);const reset=r.data.temporaryPassword;assert.equal((await req('/api/state',null,{cookie:currentCookie})).status,401);assert.equal((await req('/api/member-auth/login',{username:'viral.paw29',password:temp})).status,401);assert.equal((await req('/api/member-auth/login',{username:'viral.paw29',password:reset})).status,200);assert.equal((await req('/api/member-accounts',{action:'disable',id:accountId},{uid:'owner'})).status,200);assert.equal((await req('/api/member-auth/login',{username:'viral.paw29',password:reset})).status,401);
for(let i=0;i<8;i++)await req('/api/member-auth/login',{username:'missing.user',password:'Incorrect-password'});assert.equal((await req('/api/member-auth/login',{username:'missing.user',password:'Incorrect-password'})).status,429);
const ownerReturn=await req('/owner');assert.equal(ownerReturn.status,303);assert(ownerReturn.headers.get('Set-Cookie').includes('Max-Age=0'));
// One-time private, scoped provisioning cannot be reused or called after expiry.
env.MEMBER_SETUP_KEY='test-only-setup-key';env.MEMBER_SETUP_EXPIRES='2099-01-01T00:00:00Z';env.MEMBER_SETUP_ID='other';env.MEMBER_SETUP_BATCH='main';async function bootstrap(body){const r=await worker.fetch(new Request('https://paw.test/api/member-auth/bootstrap',{method:'POST',headers:{'Content-Type':'application/json','X-Member-Setup-Key':env.MEMBER_SETUP_KEY},body:JSON.stringify(body)}),env);return{status:r.status,data:await r.json()}}
assert.equal((await bootstrap({memberId:'member',batchId:'main',username:'bad.test'})).status,403);assert.equal((await bootstrap({memberId:'other',batchId:'main',username:'other.trial'})).status,200);assert.equal((await bootstrap({memberId:'other',batchId:'main',username:'other.trial'})).status,409);env.MEMBER_SETUP_EXPIRES='invalid';assert.equal((await bootstrap({memberId:'other',batchId:'main',username:'other.trial'})).status,404);
console.log('Passed: real ID/email login, owner-controlled passwords and direct sheet access, salted hashes, opaque secure sessions, owner/member isolation, own-data calls, resets/revocation, disabled accounts, rate limits, CSRF and one-time bootstrap.');
// Head and Leader use the same login page; their staff identity determines scope.
let headPassword='',originalHeadCookie='';for(const role of ['head','leader']){const state=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);if(!state.users.some(x=>x.id===role)){state.users.push({id:role,name:'Test '+role,role,team:role==='head'?'both':'mission',active:true,region:'india'});db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(state),'main')}const create=await req('/api/member-accounts',{action:'create',memberId:role,email:role+'@example.test'},{uid:'owner'});assert.equal(create.status,200);const login=await req('/api/member-auth/login',{username:role+'@example.test',password:create.data.temporaryPassword});assert.equal(login.status,200);if(role==='head'){headPassword=create.data.temporaryPassword;originalHeadCookie=login.cookie;}const view=await req('/api/state',null,{cookie:login.cookie});assert.equal(view.status,200);assert.equal(view.data.me.role,role);assert.equal(view.data.assignmentTemplates.length,0);assert.equal((await req('/api/workshop-admin',null,{cookie:login.cookie})).status,403)}

// Reuse one verified email/password for the same person in later batches.
const madeBatch=await req('/api/action',{action:'batchCreate',revision:db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision,name:'PAW 30',copyTeam:true,teamPassword:'PAW 30',schedule:{workshop:{start:'2027-02-13',end:'2027-02-19'},mission:{start:'2027-01-09',end:'2027-01-26'},during:{start:'2027-02-06',end:'2027-02-22'}}},{uid:'owner'});assert.equal(madeBatch.status,200);const nextBatch=madeBatch.data.createdBatchId,nextUsers=(await req('/api/state',null,{uid:'owner',batch:nextBatch})).data.users,nextHead=nextUsers.find(u=>u.name==='Test head');const linked=await req('/api/member-accounts',{action:'create',memberId:nextHead.id,username:'head.paw30',email:'head@example.test'},{uid:'owner',batch:nextBatch});assert.equal(linked.status,200,JSON.stringify(linked.data));assert.equal(linked.data.linkedExisting,true);assert.equal(linked.data.temporaryPassword,undefined);assert.equal((await req('/api/action',{action:'setBatchMemberAccess',id:nextBatch,active:true},{uid:'owner'})).status,200);assert.equal((await req('/api/state',null,{cookie:originalHeadCookie})).data.batchId,'main');const reused=await req('/api/member-auth/login',{username:'head@example.test',password:headPassword});assert.equal(reused.status,200);const reusedState=await req('/api/state',null,{cookie:reused.cookie});assert.equal(reusedState.data.batchId,nextBatch);assert.equal(reusedState.data.me.id,nextHead.id);
// One person can have different roles in Mission and During; open phases determine the session scope.
let state=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);state.users.push({id:'dual-mission',name:'Same Person',role:'member',team:'mission',leader:'leader',active:true,region:'india'},{id:'dual-during',name:'Same Person',role:'leader',team:'during',active:true,region:'india'});state.memberLiveBatch='main';state.teamLocks={mission:false,during:true};db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(state),'main');const dual=await req('/api/member-accounts',{action:'create',memberId:'dual-mission',username:'same.person',email:'same@example.test'},{uid:'owner'});assert.equal(dual.status,200);assert.equal((await req('/api/member-accounts',{action:'create',memberId:'dual-during',username:'same.during',email:'same@example.test'},{uid:'owner'})).data.linkedExisting,true);const dualLogin=await req('/api/member-auth/login',{username:'same@example.test',password:dual.data.temporaryPassword});assert.equal((await req('/api/state',null,{cookie:dualLogin.cookie})).data.me.role,'member');state=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);state.teamLocks={mission:true,during:false};db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(state),'main');const switched=await req('/api/state',null,{cookie:dualLogin.cookie});assert.equal(switched.data.me.id,'dual-during');assert.equal(switched.data.me.role,'leader');

state=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
state.memberLiveBatch=nextBatch;state.batchMemberAccess={...state.batchMemberAccess,main:false,[nextBatch]:true};
db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(state),'main');
const oldMemberSession=await req('/api/state',null,{cookie:dualLogin.cookie});
assert.equal(oldMemberSession.status,401); // Off sessions cannot silently move into another active batch.

env.PAW30_MEMBER_SETUP_CODE='test-shared-setup-code';
const setupMember=state.batches[nextBatch].users.find(user=>user.role==='member');
const provisioned=await req('/api/member-accounts',{action:'create',memberId:setupMember.id,email:'setup@example.test'},{uid:'owner',batch:nextBatch});
assert.equal(provisioned.status,200);
assert.equal(provisioned.data.batchSetupCode,undefined);
assert.equal(linked.data.batchSetupCode,undefined);
const sharedLogin={username:'setup@example.test',password:'iclmemberpaw30'};
const verified={uid:'verified-member',email:'setup@example.test'};
assert.equal((await req('/api/member-auth/login',sharedLogin)).status,401);
assert.equal((await req('/api/member-auth/login',sharedLogin,{uid:'other',email:'other@example.test'})).status,401);
const startedSetup=await req('/api/member-auth/login',sharedLogin,verified);
assert.equal(startedSetup.status,401);

env.SHARED_LOGIN_PUBLIC='true';
assert.equal((await req('/api/state',null,{...verified})).status,403);
assert.equal((await req('/api/member-auth/login',sharedLogin,verified)).status,401);
assert.equal((await req('/api/member-auth/join-entry',{email:'setup@example.test',password:'iclmemberpaw30'})).status,403);
const directReset=await req('/api/member-accounts',{action:'reset',memberId:setupMember.id,email:'setup@example.test'},{uid:'owner',batch:nextBatch});
assert.equal(directReset.status,200);
assert.equal(directReset.data.batchSetupCode,undefined);
assert.equal((await req('/api/member-auth/login',{username:provisioned.data.username,password:directReset.data.temporaryPassword})).status,401);
const directLogin=await req('/api/member-auth/login',{username:'setup@example.test',password:directReset.data.temporaryPassword});
assert.equal(directLogin.status,200);
assert.equal(directLogin.data.mustChange,false);
const directSheet=await req('/api/state',null,{cookie:directLogin.cookie});
assert.equal(directSheet.status,200);
assert.equal(directSheet.data.me.id,setupMember.id);
assert.equal((await req('/api/master/list',null,{cookie:directLogin.cookie})).status,403);
assert.equal((await req('/api/state')).status,401);

const changedAddress='updated-member@example.test';
const ownerSnapshot=(await req('/api/state',null,{uid:'owner',batch:nextBatch})).data;
assert.equal((await req('/api/action',{action:'user',revision:ownerSnapshot.revision,user:{...setupMember,email:changedAddress}},{uid:'owner',batch:nextBatch})).status,200);
assert.equal((await req('/api/state',null,{cookie:directLogin.cookie})).status,401);
assert.equal((await req('/api/member-auth/login',{username:'setup@example.test',password:directReset.data.temporaryPassword})).status,401);
const updatedLogin=await req('/api/member-auth/login',{username:changedAddress,password:directReset.data.temporaryPassword});
assert.equal(updatedLogin.status,200);
assert.equal((await req('/api/state',null,{cookie:updatedLogin.cookie})).data.me.id,setupMember.id);

assert.equal((await req('/api/member-auth/password',{currentPassword:directReset.data.temporaryPassword,newPassword:'Member-cannot-change-98'},{cookie:updatedLogin.cookie})).status,403);
const ownerSelectedPassword='Owner-selected-private-489';
const ownerReset=await req('/api/member-accounts',{action:'reset',memberId:setupMember.id,email:changedAddress,ownerPassword:ownerSelectedPassword},{uid:'owner',batch:nextBatch});
assert.equal(ownerReset.status,200);
assert.equal((await req('/api/member-auth/login',{username:changedAddress,password:ownerSelectedPassword})).status,200);

const scopedCredential={username:changedAddress,password:ownerSelectedPassword,batch:nextBatch};
assert.equal((await req('/api/member-auth/login',{...scopedCredential,role:'leader'})).status,401);
assert.equal((await req('/api/member-auth/login',{...scopedCredential,role:'member',batch:'main'})).status,401);
const scopedLogin=await req('/api/member-auth/login',{...scopedCredential,role:'member'});
assert.equal(scopedLogin.status,200);
assert.match(scopedLogin.cookie,/=scope\.member\./);
const scopedState=await req('/api/state',null,{cookie:scopedLogin.cookie});
assert.equal(scopedState.data.me.id,setupMember.id);
assert.equal(scopedState.data.batchId,nextBatch);
const changeLiveBatch=id=>req('/api/action',{
 action:'setMemberLiveBatch',id,revision:db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision
},{uid:'owner'});
const headLogin={username:'head@example.test',password:headPassword,role:'head',batch:'main'};
assert.equal((await req('/api/member-auth/login',headLogin)).status,401);
assert.equal((await changeLiveBatch('main')).status,200);
assert.equal((await req('/api/state',null,{cookie:scopedLogin.cookie})).status,200); // Opening main does not close the other batch.
const genericOtherBatch=await req('/api/member-auth/login',{username:scopedCredential.username,password:scopedCredential.password,role:'member'});assert.equal(genericOtherBatch.status,200);assert.equal((await req('/api/state',null,{cookie:genericOtherBatch.cookie})).data.batchId,nextBatch);
const headScoped=await req('/api/member-auth/login',headLogin);
assert.equal(headScoped.status,200);
assert.equal((await req('/api/state',null,{cookie:headScoped.cookie})).data.batchId,'main');
const staffSessions=[headScoped.cookie];
for (const role of ['head','leader']) {
 const email = 'reset-'+role+'@example.test';
 const roster = (await req('/api/state',null,{uid:'owner'})).data;
 const person = roster.users.find(user=>user.id===role);
 assert.equal((await req('/api/action',{action:'user',revision:roster.revision,user:{...person,email:role+'@example.test'}},{uid:'owner'})).status,200);
 const issued = await req('/api/member-accounts',{action:'reset',memberId:role,email},{uid:'owner'});
 assert.equal(issued.status,200);
 const signedIn = await req('/api/member-auth/login',{username:email,password:issued.data.temporaryPassword,role,batch:'main'});
 assert.equal(signedIn.status,200);
 assert.equal((await req('/api/state',null,{cookie:signedIn.cookie})).data.me.role,role);
 staffSessions.push(signedIn.cookie);
}

assert.equal((await changeLiveBatch(null)).status,200);
for(const cookie of staffSessions)assert.equal((await req('/api/state',null,{cookie})).status,401);
assert.equal((await req('/api/state',null,{uid:'owner'})).status,200);
assert.equal((await changeLiveBatch(nextBatch)).status,200);
for(const cookie of staffSessions)assert.equal((await req('/api/state',null,{cookie})).status,401);

const saveLogin = fields=>req('/api/member-accounts',{
 action:'save',memberId:setupMember.id,email:changedAddress,...fields,
},{uid:'owner',batch:nextBatch});
assert.equal((await saveLogin({})).data.unchanged,true);
assert.equal((await saveLogin({phone:'invalid number'})).status,400);
const mobile='+91 90000 00012';
assert.equal((await saveLogin({phone:mobile})).data.phone,mobile);
const savedRoster=(await req('/api/state',null,{uid:'owner',batch:nextBatch})).data;
assert.equal(savedRoster.users.find(person=>person.id===setupMember.id).phone,mobile);
assert.equal((await saveLogin({phone:mobile})).data.unchanged,true);
assert.equal((await req('/api/state',null,{cookie:scopedLogin.cookie})).status,200);
const savedPassword='Private-save-password-142';
assert.equal((await saveLogin({ownerPassword:savedPassword})).data.temporaryPassword,savedPassword);
const loginAs = (username,password)=>req('/api/member-auth/login',{username,password,batch:nextBatch,role:'member'});
const updatedSession=await loginAs(changedAddress,savedPassword);
assert.equal(updatedSession.status,200);
const handoffEmail='handoff-member@example.test';
assert.equal((await saveLogin({email:handoffEmail,ownerPassword:savedPassword})).status,400);
const handoff=await saveLogin({email:handoffEmail});
assert.equal(handoff.status,200);
assert.equal((await req('/api/state',null,{cookie:updatedSession.cookie})).status,401);
assert.equal((await loginAs(changedAddress,handoff.data.temporaryPassword)).status,401);
assert.equal((await loginAs(handoffEmail,savedPassword)).status,401);
const replacement=await loginAs(handoffEmail,handoff.data.temporaryPassword);
assert.equal(replacement.status,200);
const sameSheet=(await req('/api/state',null,{cookie:replacement.cookie})).data;
assert.equal(sameSheet.me.id,setupMember.id);
assert.equal(sameSheet.me.email,handoffEmail);

const savedCreate=await req('/api/member-accounts',{action:'save',memberId:'member',email:'forbidden@example.test'},{cookie:replacement.cookie,batch:nextBatch});
assert.equal(savedCreate.status,403);

// An explicitly saved setup value belongs to this account's credentials only.
const permanentPassword='iclmemberpaw30';
const savedPermanent=await saveLogin({email:handoffEmail,ownerPassword:permanentPassword});
assert.equal(savedPermanent.status,200);
assert.equal(savedPermanent.data.temporaryPassword,permanentPassword);
for(let attempt=0;attempt<2;attempt++){
 const signedIn=await loginAs(handoffEmail,permanentPassword);
 assert.equal(signedIn.status,200);
 assert.equal(signedIn.data.mustChange,false);
 assert.equal((await req('/api/state',null,{cookie:signedIn.cookie})).data.me.id,setupMember.id);
}
assert.equal((await req('/api/member-auth/login',{username:'reset-head@example.test',password:permanentPassword,role:'head',batch:'main'})).status,401);

env.PAW_ROLE_SHARE_KEY=Buffer.alloc(32,42).toString('base64');
const rolePasswords={member:'Shared-member-test-62',leader:'Shared-leader-test-63',head:'Shared-head-test-64'};
const rolePasswordRevision=(await req('/api/state',null,{uid:'owner',batch:nextBatch})).data.revision;
const rolePasswordUpdate={action:'batchRoleLoginPasswords',batchId:nextBatch,passwords:rolePasswords,revision:rolePasswordRevision};
const rolePasswordMemberSession=await loginAs(handoffEmail,permanentPassword);
assert.equal(rolePasswordMemberSession.status,200);
assert.equal((await req('/api/action',rolePasswordUpdate,{cookie:rolePasswordMemberSession.cookie,batch:nextBatch})).status,403);
assert.equal((await req('/api/action',rolePasswordUpdate,{uid:'owner',batch:nextBatch})).status,200);
const sharedRoleSession=await loginAs(handoffEmail,rolePasswords.member);
assert.equal(sharedRoleSession.status,200);
assert.equal((await req('/api/state',null,{cookie:sharedRoleSession.cookie})).data.me.id,setupMember.id);
assert.equal((await loginAs(handoffEmail,rolePasswords.leader)).status,401);
assert.equal((await loginAs(handoffEmail,permanentPassword)).status,401);
const rolePasswordRow=db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value;
assert(!rolePasswordRow.includes(rolePasswords.member));

const sharePassword={action:'share-password',memberId:setupMember.id,email:handoffEmail};
const getShare= (body=sharePassword,options={uid:'owner',batch:nextBatch})=>req('/api/member-accounts',body,options);
const shared=await getShare();
assert.equal(shared.status,200);
assert.equal(shared.data.password,rolePasswords.member);
assert.equal(shared.headers.get('cache-control'),'no-store');
assert.equal((await getShare(sharePassword,{cookie:sharedRoleSession.cookie,batch:nextBatch})).status,403);
assert.equal((await getShare({...sharePassword,email:'stale@example.test'})).status,409);
assert.equal((await getShare(sharePassword,{uid:'owner',batch:'main'})).status,404);
const passwordState=(await req('/api/state',null,{uid:'owner',batch:nextBatch})).data;
assert.doesNotMatch(JSON.stringify(passwordState),/Shared-member-test|roleLoginPasswords/);

// Reuse one staff login across both phases, different leaders and separately scoped roles.
assert.equal((await changeLiveBatch('main')).status,200);
const putStaff=async user=>(await req('/api/action',{action:'user',user,
 revision:db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision},{uid:'owner'}));
const multiEmail='placements@example.test';
const multiPerson={name:'Placement Person',email:multiEmail,region:'india'};
for(const [name,team] of [['Placement Mission Leader','mission'],['Placement Other Leader','mission'],['Placement During Leader','during']]){
 const added=await putStaff({name,team,role:'leader',region:'india'});
 assert.equal(added.status,200,JSON.stringify(added.data));
}
const loadRoster=async()=>(await req('/api/state',null,{uid:'owner'})).data.users;
const leaders=(await loadRoster()).filter(user=>user.name.startsWith('Placement ')&&user.role==='leader');
for(const leader of leaders){
 const added=await putStaff({...multiPerson,role:'member',team:leader.team,leader:leader.id});
 assert.equal(added.status,200,JSON.stringify(added.data));
}
const duplicate=await putStaff({...multiPerson,role:'member',team:leaders[0].team,leader:leaders[0].id});
assert.equal(duplicate.status,200);
for(const team of ['mission','during']){
 const added=await putStaff({...multiPerson,name:'Alternate Spelling',role:'head',team});
 assert.equal(added.status,200,JSON.stringify(added.data));
}
const placements=(await loadRoster()).filter(user=>user.email===multiEmail);
assert.equal(placements.filter(user=>user.role==='member').length,3);
assert.equal(placements.filter(user=>user.role==='head').length,2);
assert(placements.every(user=>user.name===multiPerson.name));
const credential=await req('/api/member-accounts',{action:'create',email:multiEmail,memberId:placements[0].id},{uid:'owner'});
assert.equal(credential.status,200,JSON.stringify(credential.data));
let fixture=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
fixture.teamLocks={mission:false,during:false};
const during=placements.find(user=>user.team==='during'&&user.role==='member');
fixture.contacts.push({id:'placement-during-contact',name:'Assigned to During Only',team:'during',member:during.id,phone:'9000012345'});
db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(fixture),'main');
const memberPlacementLogin=await req('/api/member-auth/login',{
 username:multiEmail,password:fixture.roleLoginPasswords?.member?rolePasswords.member:credential.data.temporaryPassword,role:'member',batch:'main'
});
assert.equal(memberPlacementLogin.status,200,JSON.stringify(memberPlacementLogin.data));
const session={cookie:memberPlacementLogin.cookie};
const current=await req('/api/state',null,session);
assert.equal(current.data.staffPlacements.length,3);
const switchPlacement=memberId=>req('/api/member-auth/placement',{memberId},session);
assert.equal((await switchPlacement(placements.find(user=>user.role==='head').id)).status,403);
assert.equal((await switchPlacement(during.id)).status,200);
const duringView=(await req('/api/state',null,session)).data;
assert.equal(duringView.me.id,during.id);
assert(duringView.contacts.some(contact=>contact.id==='placement-during-contact'));
const mission=placements.find(user=>user.role==='member'&&user.team==='mission');
assert.equal((await switchPlacement(mission.id)).status,200);
const missionView=(await req('/api/state',null,session)).data;
assert.equal(missionView.me.id,mission.id);
assert(!missionView.contacts.some(contact=>contact.id==='placement-during-contact'));

const headPlacementLogin=await req('/api/member-auth/login',{
 username:multiEmail,password:fixture.roleLoginPasswords?.head?rolePasswords.head:credential.data.temporaryPassword,role:'head',batch:'main'
});
assert.equal(headPlacementLogin.status,200,JSON.stringify(headPlacementLogin.data));
const headPlacements=(await req('/api/state',null,{cookie:headPlacementLogin.cookie})).data.staffPlacements;
assert.deepEqual(headPlacements.map(placement=>placement.team).sort(),['during','mission']);
fixture=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
fixture.teamLocks.during=true;
db.prepare('UPDATE app_state SET value=? WHERE id=?').run(JSON.stringify(fixture),'main');
assert.equal((await switchPlacement(during.id)).status,403);
