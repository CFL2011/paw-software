import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawn} from 'node:child_process';
import {request} from 'node:http';
import {once} from 'node:events';
import {DatabaseSync} from 'node:sqlite';
import {issueOwnerReset} from './scripts/owner-reset.mjs';
test('hosted runtime strips spoofed identity; owner setup is scoped and one-time; login persists',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'paw-hosted-test-')),origin='https://paw.example.test',port=4198,token='synthetic-setup-token-0123456789abcdef';
 const server=spawn(process.execPath,['scripts/hosted.mjs'],{env:{...process.env,PORT:String(port),PAW_DATA_DIR:dir,PAW_OWNER_EMAIL:'owner@example.test',PAW_PUBLIC_ORIGIN:origin,PAW_SETUP_TOKEN:token,CFL_PAW_API_KEY:''},stdio:['ignore','pipe','pipe']});
 const stop=async()=>{if(server.exitCode===null){server.kill();await once(server,'exit')}rmSync(dir,{recursive:true,force:true})};
 const call=(path,method='GET',body,headers={})=>new Promise((resolve,reject)=>{const req=request({hostname:'127.0.0.1',port,path,method,headers:{host:'paw.example.test',...(body?{'Content-Type':'application/json',Origin:origin}:{}),...headers}},res=>{let data='';res.on('data',chunk=>data+=chunk);res.on('end',()=>resolve({status:res.statusCode,body:data,cookie:res.headers['set-cookie']}))});req.on('error',reject);req.end(body?JSON.stringify(body):undefined)});
 try{
  await Promise.race([once(server.stdout,'data'),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('Hosted startup timed out')),20000);t.unref()})]);
  assert.equal((await call('/health')).status,200);
  assert.equal((await call('/setup','GET',null,{'Sec-Fetch-Site':'cross-site'})).status,200);
  assert.equal((await call('/api/state','POST',{}, {'Sec-Fetch-Site':'cross-site'})).status,403);
  assert.equal((await call('/api/state','GET',null,{'oai-authenticated-user-id':'hosted-owner'})).status,401);
  const password='Synthetic owner password only 123';
  assert.equal((await call('/api/hosted-owner-setup','POST',{email:'wrong@example.test',password},{'X-PAW-Setup-Token':token})).status,403);
  assert.equal((await call('/api/hosted-owner-setup','POST',{email:'owner@example.test',password},{'X-PAW-Setup-Token':token})).status,200);
  assert.equal((await call('/api/hosted-owner-setup','POST',{email:'owner@example.test',password},{'X-PAW-Setup-Token':token})).status,404);
  const login=await call('/api/owner-auth/login','POST',{email:'owner@example.test',password});assert.equal(login.status,200);
  const cookie=login.cookie[0].split(';')[0];assert.equal((await call('/api/state','GET',null,{Cookie:cookie})).status,200);
  const resetDb=new DatabaseSync(join(dir,'paw.sqlite'));
  const grant=issueOwnerReset(resetDb,'owner@example.test');resetDb.close();
  const nextPassword='Synthetic replacement owner password 456';
  const reset=await call('/api/hosted-owner-reset','POST',{email:'owner@example.test',token:grant.token,password:nextPassword,confirmPassword:nextPassword});assert.equal(reset.status,200);
  assert.equal((await call('/api/state','GET',null,{Cookie:cookie})).status,401);
  assert.equal((await call('/api/owner-auth/login','POST',{email:'owner@example.test',password})).status,401);
  assert.equal((await call('/api/owner-auth/login','POST',{email:'owner@example.test',password:nextPassword})).status,200);
  assert.equal((await call('/api/hosted-owner-reset','POST',{email:'owner@example.test',token:grant.token,password:nextPassword,confirmPassword:nextPassword})).status,400);
 }finally{await stop()}
});
