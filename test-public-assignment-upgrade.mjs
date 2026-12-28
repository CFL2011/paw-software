import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {request} from 'node:http';
import {initial} from './worker/index.js';

test('Hostinger upgrades existing PAW data and serves public assignments without owner or workshop login',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'paw-public-upgrade-'));
 const origin='https://paw.example.test',port=4196;
 const db=new DatabaseSync(join(dir,'paw.sqlite'));
 let server;
 try{
  for(const file of readdirSync('drizzle').filter(f=>/^00(?:0\d|1[0-3])_.*\.sql$/.test(f)).sort()){
   db.exec(readFileSync(join('drizzle',file),'utf8'));
  }
  const root=initial('owner','owner@example.test');
  root.batchMemberAccess={};
  root.contacts.push({id:'original',name:'Existing participant',team:'during',assignments:[true,false,false,false]});
  db.prepare('INSERT INTO app_state VALUES(?,?,?)').run('main',JSON.stringify(root),7);
  db.prepare('INSERT INTO assignment_submissions VALUES(?,?,?,?,?,?,?,?)').run('main','original',1,'en','{"q1":1}','[]',new Date().toISOString(),1);
  const call=(path,body,token)=>new Promise((resolve,reject)=>{
   const req=request({hostname:'127.0.0.1',port,path,method:body?'POST':'GET',headers:{host:'paw.example.test',
    ...(body?{'Content-Type':'application/json',Origin:origin}:{}),...(token?{Authorization:'Bearer '+token}:{})}},
    res=>{let data='';res.on('data',chunk=>data+=chunk);res.on('end',()=>resolve({status:res.statusCode,data:JSON.parse(data)}))});
   req.on('error',reject);req.end(body?JSON.stringify(body):undefined);
  });
  server=spawn(process.execPath,['scripts/hosted.mjs'],{env:{...process.env,PORT:String(port),PAW_DATA_DIR:dir,PAW_PUBLIC_ORIGIN:origin,
    PAW_OWNER_EMAIL:'owner@example.test',PAW_OWNER_PASSWORD:'',CFL_PAW_API_KEY:''},stdio:['ignore','pipe','pipe']});
  await Promise.race([once(server.stdout,'data'),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('Hosted startup timed out')),20000);t.unref()})]);
  const resumeKey=crypto.randomUUID();
  for(const id of [1,2,3,4]){
   const result=await call('/api/participant-verify',{name:'Visitor',phone:'9000000000',assignment:id,batch:'main',resumeKey});
   assert.equal(result.status,200);
   const response=await call('/api/participant-state',null,result.data.token);
   assert.equal(response.status,200);
   const [assignment]=response.data.assignments;
   assert.equal(assignment.id,id);
   assert.equal(assignment.window.open,true);
   const questions=assignment.content.en.questions;
   assert.ok(questions.length>0);
   const answers=Object.fromEntries(questions.map(q=>[q.id,id===1?0:'My answer']));
   const saved=await call('/api/participant-submit',{assignment:id,language:'en',answers},result.data.token);
   assert.equal(saved.status,200);
   assert.equal(saved.data.done,true);
  }
  assert.equal(db.prepare("SELECT COUNT(*) n FROM public_assignment_participants").get().n,1);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM assignment_submissions").get().n,5);
  assert.equal(db.prepare("SELECT answers_json FROM assignment_submissions WHERE contact_id='original'").get().answers_json,'{"q1":1}');
  assert.equal(db.prepare("SELECT value FROM app_state WHERE id='main'").get().value,JSON.stringify(root));
 }finally{
  if(server&&server.exitCode===null){server.kill();await once(server,'exit')}
  db.close();
  rmSync(dir,{recursive:true,force:true});
 }
});
