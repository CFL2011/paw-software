import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import {testD1} from './test-db.mjs';import worker,{initial,rosterImportKey} from './worker/index.js';import {assignmentWindow,assignmentTemplates,tallyPersonalityProfile} from './worker/workshop-system.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_state.sql','utf8'));const objects=new Map(),env={DB:testD1(db),FILES:{put:async(k,v)=>objects.set(k,v),delete:async k=>objects.delete(k),get:async k=>objects.has(k)?{body:objects.get(k)}:null}};const root=initial('owner','owner@test.in');root.rosterImports={[rosterImportKey]:{}};root.teamLocks={mission:true,during:false};root.workshop.sessionEnds=Array(4).fill(new Date(Date.now()-86400000+19800000).toISOString().slice(0,16));root.users.push({id:'head',name:'Head',role:'head',team:'both',active:true},{id:'leader',name:'Leader',role:'leader',team:'during',region:'india',active:true},{id:'member',name:'Member',role:'member',team:'during',leader:'leader',region:'india',active:true},{id:'other',name:'Other',role:'member',team:'during',leader:'leader',region:'india',active:true});root.contacts=[{id:'p',name:'Participant',phone:'7000000000',registrationEmail:'participant@example.com',team:'during',member:'member',region:'india',assignments:[false,false,false,false],status:'બાકી',calls:0},{id:'q',name:'Other Participant',phone:'7000000001',registrationEmail:'other@example.com',team:'during',member:'other',region:'india',assignments:[false,false,false,false],status:'બાકી',calls:0}];db.prepare('INSERT INTO app_state VALUES(?,?,0)').run('main',JSON.stringify(root));
async function call(path,{uid,token,body,form}={}){const revision=db.prepare('SELECT revision FROM app_state WHERE id=?').get('main').revision;const r=await worker.fetch(new Request('https://paw.test'+path,{method:body||form?'POST':'GET',headers:{Origin:'https://paw.test',...(form?{}:{'Content-Type':'application/json'}),...(uid?{'oai-authenticated-user-id':uid}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify({revision,...body})}:form?{body:form}:{})}),env);if(path.includes('-file'))return{status:r.status,headers:r.headers,data:await r.arrayBuffer()};return{status:r.status,data:await r.json()}}
let r=await call('/api/workshop-admin',{uid:'head'});assert.equal(r.status,403);const set=async(id,more={})=>call('/api/workshop-admin',{uid:'owner',body:{assignment:id,published:true,opensAt:Date.now()-10000,closesAt:Date.now()+3600000,afterSession:id-1,...more}});assert.equal((await set(1)).status,200);for(const id of [1,2,3,4]){const questions=id===1?[{section:'strength',prompt:'Choose',options:['A','B','C','D'].map(text=>({text}))}]:[{prompt:'Explain your learning'}];assert.equal((await call('/api/action',{uid:'owner',body:{action:'assignmentTemplate',id,language:'en',content:{title:'Assignment '+id,instructions:'Instructions',questions}}})).status,200);assert.equal((await set(id)).status,200)}
assert.equal((await call('/api/participant-link',{uid:'other',body:{contactId:'p'}})).status,404);
const updateParticipantRegistration=email=>{
  const state=JSON.parse(db.prepare('SELECT value FROM app_state WHERE id=?').get('main').value);
  state.contacts.find(c=>c.id==='p').registrationEmail=email;
  db.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=?').run(JSON.stringify(state),'main');
};
updateParticipantRegistration('');
assert.equal((await call('/api/participant-link',{uid:'member',body:{contactId:'p'}})).status,403);
updateParticipantRegistration('participant@example.com');
r=await call('/api/participant-link',{uid:'member',body:{contactId:'p'}});assert.equal(r.status,200);const token=new URL(r.data.url).hash.slice(5);assert.equal(token.length,43);
updateParticipantRegistration('');
assert.equal((await call('/api/participant-state',{token})).status,403);
assert.equal((await call('/api/participant-submit',{token,body:{assignment:1}})).status,403);
assert.equal((await call('/api/participant-upload?assignment=2&action=start',{token,body:{}})).status,403);
updateParticipantRegistration('participant@example.com');
assert.equal((await call('/api/participant-state')).status,401);r=await call('/api/participant-state',{token});assert.equal(r.status,200);assert.equal(r.data.participant.name,'Participant');assert(!JSON.stringify(r.data).includes('Other Participant'));assert.equal(r.data.assignments.length,4);
assert.equal((await call('/api/participant-submit',{token,body:{assignment:1,language:'en',answers:{}}})).status,400);assert.equal((await call('/api/participant-submit',{token,body:{assignment:1,language:'en',answers:{q1:2}}})).status,200);r=await call('/api/state',{uid:'member'});assert.equal(r.data.contacts[0].assignments[0],true);assert.equal((await call('/api/state',{uid:'other'})).data.contacts[0].assignments[0],false);assert.equal((await call('/api/participant-submit',{token,body:{assignment:1,language:'en',answers:{q1:1}}})).status,200);assert.equal(db.prepare('SELECT COUNT(*) n FROM assignment_submissions').get().n,1);
assert.equal((await call('/api/participant-submit',{token,body:{assignment:2,language:'en',answers:{q1:'My written answer'}}})).status,200);const invalid=new FormData();invalid.append('assignment','3');invalid.append('file',new File(['<html>'], 'bad.png',{type:'image/png'}));assert.equal((await call('/api/participant-upload',{token,form:invalid})).status,400);const upload=new FormData();upload.append('assignment','3');upload.append('file',new File([new Uint8Array([137,80,78,71,13,10,26,10,1,2,3])],'notebook.png',{type:'image/png'}));r=await call('/api/participant-upload',{token,form:upload});assert.equal(r.status,200,JSON.stringify(r.data));const photo=r.data.id;const photoPayload={assignment:3,language:'en',answers:{},files:[photo]};
assert.equal((await call('/api/participant-submit',{token,body:photoPayload})).status,409);
assert.equal((await call('/api/participant-submit',{token,body:{...photoPayload,requestReview:true}})).data.reviewPending,true);
assert.equal((await call('/api/state',{uid:'member'})).data.contacts[0].assignments[2],false);
const photoReview=(await call('/api/submissions?contact=p',{uid:'owner'})).data.photoReviews[0];
const reviewPayload={contactId:'p',assignment:3,decision:'approved',fileIds:[photo],language:'en',version:photoReview.version};
assert.equal((await call('/api/assignment-photo-review',{uid:'member',body:{...reviewPayload,checked:['q1']}})).status,403);
assert.equal((await call('/api/assignment-photo-review',{uid:'owner',body:{...reviewPayload,checked:[]}})).status,400);
assert.equal((await call('/api/assignment-photo-review',{uid:'owner',body:{...reviewPayload,checked:['q1']}})).status,200);
assert.equal((await call('/api/participant-submit',{token,body:photoPayload})).status,200);const qlink=await call('/api/participant-link',{uid:'other',body:{contactId:'q'}}),qtoken=new URL(qlink.data.url).hash.slice(5);assert.equal((await call('/api/participant-submit',{token:qtoken,body:{assignment:3,language:'en',answers:{},files:[photo]}})).status,400);assert.equal((await call('/api/participant-file?id='+photo,{token:qtoken})).status,404);assert.equal((await call('/api/submission-file?id='+photo,{uid:'member'})).status,200);assert.equal((await call('/api/submission-file?id='+photo,{uid:'other'})).status,404);
const material=new FormData();material.append('file',new File(['private pdf'],'સેશન.pdf',{type:'application/pdf'}));r=await call('/api/workshop-upload',{uid:'owner',form:material});assert.equal(r.status,200);const mid=r.data.id;assert.equal((await call('/api/workshop-file?id='+mid,{uid:'head'})).status,403);const materialDownload=await call('/api/workshop-file?id='+mid,{uid:'owner'});assert.equal(materialDownload.status,200);assert.equal(materialDownload.headers.get('Content-Disposition'),"attachment; filename*=UTF-8''"+encodeURIComponent('સેશન.pdf'));assert.equal(new TextDecoder().decode(materialDownload.data),'private pdf');
const hindi=await call('/api/participant-state',{token});
assert.deepEqual(hindi.data.assignments.slice(1).map(a=>a.content.hi.questions.length),[5,6,6]);
assert.equal((await call('/api/participant-submit',{token,body:{assignment:2,language:'hi',answers:{q1:'केवल एक जवाब'}}})).status,400);
for(const id of [2,3,4]){
  const assignment=hindi.data.assignments[id-1];
  const payload={answers:Object.fromEntries(assignment.content.hi.questions.map(q=>[q.id,'मेरा जवाब']))};
  assert.equal((await call('/api/participant-submit',{token,body:{assignment:id,language:'hi',templateVersion:assignment.templateVersion,...payload}})).status,200);
}
assert.deepEqual((await call('/api/state',{uid:'member'})).data.contacts[0].assignments,[true,true,true,true]);
assert.deepEqual((await call('/api/state',{uid:'other'})).data.contacts[0].assignments,[false,false,false,false]);
const editedHindi={...hindi.data.assignments[1].content.hi,title:'संपादित Assignment 2'};
assert.equal((await call('/api/action',{uid:'owner',body:{action:'assignmentTemplate',id:2,language:'hi',content:editedHindi}})).status,200);
assert.equal((await call('/api/participant-state',{token})).data.assignments[1].content.hi.title,editedHindi.title);
await set(4,{closesAt:Date.now()-1000,opensAt:Date.now()-3600000});assert.equal((await call('/api/participant-submit',{token,body:{assignment:4,language:'en',answers:{q1:'Late'}}})).status,403);assert.equal(assignmentWindow({workshop:{sessionEnds:[]}}, {published:1,opens_at:1,closes_at:Date.now()+10000,after_session:1}).open,false);const participantRecord=await call('/api/submissions?contact=p',{uid:'owner'});
assert.equal(participantRecord.data.linkActive,true);
assert.equal(participantRecord.data.submissions.find(a=>a.assignment===4).answers.q1,'मेरा जवाब');
assert.equal((await call('/api/assignment-reopen',{uid:'member',body:{contactId:'p',assignment:4}})).status,403);
assert.equal((await call('/api/assignment-reopen',{uid:'owner',body:{contactId:'p',assignment:4}})).status,200);
const reopened=(await call('/api/participant-state',{token})).data.assignments[3];
assert.equal(reopened.window.open,true);
assert.equal(reopened.done,false);
assert.equal((await call('/api/state',{uid:'member'})).data.contacts[0].assignments[3],false);
const revisedAnswers=Object.fromEntries(reopened.content.hi.questions.map(q=>[q.id,'नया जवाब']));
assert.equal((await call('/api/participant-submit',{token,body:{assignment:4,language:'hi',answers:revisedAnswers}})).status,200);
assert.equal((await call('/api/state',{uid:'member'})).data.contacts[0].assignments[3],true);
const revisedRecord=(await call('/api/submissions?contact=p',{uid:'owner'})).data;
assert.equal(revisedRecord.submissions.find(a=>a.assignment===4).answers.q1,'नया जवाब');
assert.equal(revisedRecord.history.find(a=>a.assignment===4).answers.q1,'मेरा जवाब');
await call('/api/participant-link',{uid:'member',body:{contactId:'p'}});assert.equal((await call('/api/participant-state',{token})).status,401);
console.log('Passed: private Workshop files, participant-only links, four assignment schedules/session gates, complete profile choices, typed/photo answers, wrong-participant denial and automatic Done in the assigned member sheet.');
// Certificate setup is owner-only; templates/signatures are private persisted files.
assert.equal((await call('/api/certificate-setup',{uid:'member'})).status,403);
assert.equal((await call('/api/certificate-setup',{uid:'head'})).status,403);
const certUpload=new FormData();certUpload.append('file',new File([new Uint8Array([137,80,78,71,13,10,26,10,1,2,3])],'blank-template.png',{type:'image/png'}));
r=await call('/api/certificate-upload',{uid:'owner',form:certUpload});assert.equal(r.status,200);const certId=r.data.id;
assert.equal((await call('/api/certificate-file?id='+certId,{uid:'member'})).status,403);
assert.equal((await call('/api/certificate-file?id='+certId,{uid:'owner'})).status,200);
const config={facilitators:[{id:'fac1',name:'Facilitator One',signature:certId}],setup:{templates:{participant:certId},facilitatorIds:['fac1'],message:'Congratulations {name} · {batch}'}};
assert.equal((await call('/api/certificate-setup',{uid:'owner',body:config})).status,200);
r=await call('/api/certificate-setup',{uid:'owner'});assert.equal(r.data.facilitators[0].signature,certId);assert.equal(r.data.setup.templates.participant,certId);assert.deepEqual(r.data.setup.facilitatorIds,['fac1']);
assert.equal((await call('/api/certificate-setup',{uid:'owner',body:{...config,setup:{...config.setup,facilitatorIds:['missing']}}})).status,400);
assert.equal((await call('/api/certificate-setup',{uid:'owner',body:{...config,facilitators:Array(6).fill(config.facilitators[0])}})).status,400);
assert.equal((await call('/api/certificate-setup',{uid:'owner',body:{...config,setup:{...config.setup,templates:{participant:mid}}}})).status,400);
console.log('Passed: certificate setup persistence, five-facilitator limit, signatory validation and owner-only image upload/download.');

const multipartObjects = new Map();
const multipartUploads = new Map();
env.FILES.createMultipartUpload = async (key, metadata) => {
  const uploadId = crypto.randomUUID();
  multipartUploads.set(key, {uploadId, metadata, parts: []});
  return {uploadId};
};
env.FILES.resumeMultipartUpload = (key, uploadId) => {
  const getUpload = () => {
    const upload = multipartUploads.get(key);
    assert.equal(upload?.uploadId, uploadId);
    return upload;
  };
  return {
    uploadPart: async (partNumber, data) => {
      const etag = 'part-' + partNumber;
      if(partNumber===1)getUpload().prefix=data.slice(0,16);
      getUpload().parts[partNumber - 1] = {partNumber, etag, size:data.byteLength};
      return {partNumber,etag};
    },
    complete: async parts => {
      const upload = getUpload();
      assert.deepEqual(parts, upload.parts.map(({partNumber,etag})=>({partNumber,etag})));
      const object = {...upload.metadata,prefix:upload.prefix,size:upload.parts.reduce((sum,part)=>sum+part.size,0)};
      multipartObjects.set(key,object);
      multipartUploads.delete(key);
      return object;
    },
    abort: async () => { getUpload(); multipartUploads.delete(key); },
  };
};
env.FILES.head = async key => multipartObjects.get(key);
const postUpload = (query,body,uid='owner') => worker.fetch(new Request('https://paw.test/api/workshop-upload?'+new URLSearchParams(query), {
  method:'POST',
  headers:{Origin:'https://paw.test','oai-authenticated-user-id':uid,
    ...(body instanceof Uint8Array?{'Content-Length':String(body.byteLength)}:{'Content-Type':'application/json'})},
  body:body instanceof Uint8Array?body:JSON.stringify(body),
}),env);
const bigFile = {name:'Workshop.pptx',mime:'application/vnd.openxmlformats-officedocument.presentationml.presentation',size:32*1024*1024+1};
assert.equal((await postUpload({action:'start'},bigFile,'head')).status,403);
assert.equal((await postUpload({action:'start'},{...bigFile,size:4*1024**3+1})).status,400);
const started = await postUpload({action:'start'},bigFile);
assert.equal(started.status,200);
const {id:bigId,uploadId,chunkSize} = await started.json();
const parts = [];
for (let offset=0;offset<bigFile.size;offset+=chunkSize) {
  const result = await postUpload({action:'part',id:bigId,uploadId,part:parts.length+1},
    new Uint8Array(Math.min(chunkSize,bigFile.size-offset)));
  assert.equal(result.status,200);
  parts.push(await result.json());
}
for (let attempt=0;attempt<2;attempt++) {
  const complete = await postUpload({action:'complete',id:bigId,uploadId},{parts});
  assert.equal(complete.status,200);
  assert.deepEqual(await complete.json(),{id:bigId,name:bigFile.name,size:bigFile.size});
}
assert.deepEqual({...db.prepare('SELECT name,size FROM workshop_files WHERE id=?').get(bigId)},
  {name:bigFile.name,size:bigFile.size});
console.log('Passed: 32 MB multipart Workshop file, owner-only entry, size limit and idempotent completion.');

const smallObjectGet=env.FILES.get;
env.FILES.get=async (key,...args)=>{
  const object=multipartObjects.get(key);
  return object?{arrayBuffer:async()=>object.prefix}:smallObjectGet(key,...args);
};
const participantFile=(params,body)=>worker.fetch(new Request('https://paw.test/api/participant-upload?'+new URLSearchParams({assignment:3,...params}),{
  method:'POST',headers:{Origin:'https://paw.test',Authorization:'Bearer '+qtoken,
    ...(body instanceof Uint8Array?{'Content-Length':String(body.byteLength)}:{'Content-Type':'application/json'})},
  body:body instanceof Uint8Array?body:JSON.stringify(body),
}),env);
const notebook={name:'notebook.pdf',mime:'application/pdf',size:9*1024*1024};
assert.equal((await participantFile({action:'start'},{...notebook,size:500*1024**2+1})).status,400);
const maximum=await participantFile({action:'start'},{...notebook,size:500*1024**2});
assert.equal(maximum.status,200);
const maxUpload=await maximum.json();
assert.equal((await participantFile({action:'abort',id:maxUpload.id,uploadId:maxUpload.uploadId},{})).status,200);
const notebookStart=await participantFile({action:'start'},notebook);
assert.equal(notebookStart.status,200);
const grant=await notebookStart.json();
const notebookParts=[];
for(let offset=0;offset<notebook.size;offset+=grant.chunkSize){
  const bytes=new Uint8Array(Math.min(grant.chunkSize,notebook.size-offset));
  if(!offset)bytes.set(new TextEncoder().encode('%PDF-'));
  const result=await participantFile({action:'part',id:grant.id,uploadId:grant.uploadId,part:notebookParts.length+1},bytes);
  assert.equal(result.status,200);
  notebookParts.push(await result.json());
}
assert.equal((await participantFile({action:'complete',id:grant.id,uploadId:grant.uploadId},{parts:notebookParts})).status,200);
const storedNotebook=db.prepare('SELECT contact_id,assignment,size,kind FROM workshop_files WHERE id=?').get(grant.id);
assert.deepEqual({...storedNotebook},{contact_id:'q',assignment:3,size:notebook.size,kind:'submission'});
assert.equal((await call('/api/participant-submit',{token:qtoken,body:{assignment:3,language:'hi',files:[grant.id]}})).status,409);
console.log('Passed: 9 MB notebook multipart upload, 500 MB boundary, participant scoping and photo review requirement.');

assert.equal((await set(4)).status,200);
const credentials={batch:'main',assignment:4,name:'  OTHER   participant ',phone:'+91 (70000) 00001',email:'OTHER@example.com'};
const verify=fields=>call('/api/participant-verify',{body:{...credentials,...fields}});
assert.equal((await verify({email:'wrong@example.com'})).status,200);
assert.equal((await verify({email:''})).status,200);
assert.equal((await verify({phone:'',email:''})).status,400);
assert.equal((await verify({name:'Someone Else'})).status,403);
assert.equal((await verify({phone:'7000000000'})).status,200);
assert.equal((await verify({phone:''})).status,200);
assert.equal((await verify({phone:'7000000000',email:'wrong@example.com'})).status,403);
updateParticipantRegistration('');
assert.equal((await verify({name:'Participant',phone:'7000000000',email:''})).status,403);
updateParticipantRegistration('participant@example.com');
assert.equal((await verify({batch:'wrong-batch'})).status,403);
const shared=await verify();
assert.equal(shared.status,200);
assert.match(shared.data.token,/^[\w-]{43}$/);
const session=shared.data.token;
const sharedState=await call('/api/participant-state',{token:session});
assert.equal(sharedState.data.participant.name,'Other Participant');
assert.deepEqual(sharedState.data.assignments.map(a=>a.id),[4]);
assert(!JSON.stringify(sharedState.data).includes('other@example.com'));
assert.equal((await call('/api/participant-submit',{token:session,body:{assignment:2,language:'en',answers:{q1:'Wrong assignment'}}})).status,403);
assert.equal((await call('/api/participant-upload?assignment=3&action=start',{token:session,body:{}})).status,403);
assert.equal((await call('/api/participant-file?id='+grant.id,{token:session})).status,404);
assert.equal((await call('/api/state',{uid:'other'})).data.contacts[0].assignments[3],false);
const originalSubmission=db.prepare('SELECT revision FROM assignment_submissions WHERE contact_id=? AND assignment=4').get('p').revision;
const receipt=await call('/api/participant-submit',{token:session,body:{assignment:4,language:'en',answers:{q1:'Submitted through the shared link'}}});
assert.equal(receipt.status,200,JSON.stringify(receipt.data));
assert.equal((await call('/api/state',{uid:'other'})).data.contacts[0].assignments[3],true);
assert.equal(db.prepare('SELECT revision FROM assignment_submissions WHERE contact_id=? AND assignment=4').get('p').revision,originalSubmission);
assert.equal((await call('/api/participant-state',{token:session})).data.assignments[0].done,true);
const again=await verify();
assert.equal(again.status,200);
assert.equal(again.data.draftKey,shared.data.draftKey);
assert.notEqual(again.data.token,session);
db.prepare('UPDATE assignment_entry_sessions SET expires_at=1').run();
assert.equal((await call('/api/participant-state',{token:session})).status,401);
assert.equal((await verify()).status,200);

const profileBank=assignmentTemplates({})[0].content;
for(const language of ['en','gu','hi','mr']){
 const questions=profileBank[language].questions;
 assert.equal(questions.length,40);
 const answers=Object.fromEntries(questions.map((question,index)=>[question.id,question.options.findIndex(option=>option.category===(index<20?'popular':'peaceful'))]));
 assert.deepEqual(tallyPersonalityProfile(questions,answers),{
  popular:{strength:20,weakness:0,total:20},powerful:{strength:0,weakness:0,total:0},
  perfect:{strength:0,weakness:0,total:0},peaceful:{strength:0,weakness:20,total:20}
 });
}
const profileCredentials={...credentials,assignment:1};
const mrProfile=await call('/api/participant-verify',{body:profileCredentials});
assert.equal(mrProfile.status,200);
const marathi=profileBank.mr.questions;
const marathiAnswers=Object.fromEntries(marathi.map(q=>[q.id,q.options.findIndex(o=>o.category==='powerful')]));
assert.equal((await call('/api/participant-submit',{token:mrProfile.data.token,body:{assignment:1,language:'mr',answers:marathiAnswers}})).status,200);
const scored=await call('/api/participant-state',{token:mrProfile.data.token});
assert.deepEqual(scored.data.assignments[0].submission.profileScore.powerful,{strength:20,weakness:20,total:40});
assert.equal(Object.hasOwn(scored.data.assignments[0].submission.answers,'__personalityScore'),false);
