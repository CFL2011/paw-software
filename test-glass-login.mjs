import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {teamUI} from './worker/team-ui.js';

test('unified login submits the selected role and sends failures to the form', async () => {
 const calls=[], redirects=[];
 const button={};
 const form={querySelector:()=>button};
 const message={};
 let markup='', succeed=true;
 const ctx=vm.createContext({
  URLSearchParams, lang:'en', shellLanguages:['en','hi'],
  at:(_gu,_hi,en)=>en,
  $:id=>id==='pawGlassForm'?form:message,
  FormData: class { constructor(fields){return Object.entries(fields.values)} },
  location:{pathname:'/member-login',search:'',replace:url=>redirects.push(url)},
  localStorage:{removeItem(){}},
  fetch:async (url,options)=>{
   calls.push([url, options.body && JSON.parse(options.body)]);
   const data=succeed?{ok:true}:{error:'Sign-in failed'};
   return {ok:succeed,status:succeed?200:401,json:async()=>data,text:async()=>JSON.stringify(data)};
  }
 });
 vm.runInContext('let D, liveData;'+teamUI,ctx);
 ctx.authShell=(_title,html)=>{markup=html};
 ctx.showLoginChooser();
 assert.match(markup, /<select required id="pawGlassRole"/);
 const email='test@example.test', password='synthetic-test-password';
 for(const role of ['member','head','leader','owner']){
  assert.match(markup,new RegExp('<option value="'+role+'"'));
  calls.length=0;
  form.values={role,email,password};
  await form.onsubmit({currentTarget:form,preventDefault(){}});
  if(role==='owner'){
   assert.deepEqual(calls,[['/api/owner-auth/login',{email,password}],['/api/member-auth/logout',undefined]]);
  }else{
   assert.deepEqual(calls,[['/api/member-auth/login',{username:email,password,role}]]);
  }
 }
 assert.deepEqual(redirects,['/','/','/','/']);
 succeed=false;
 await form.onsubmit({currentTarget:form,preventDefault(){}});
 assert.equal(message.textContent,'Sign-in failed');
 assert.equal(redirects.length,4);
 assert.equal(button.disabled,false);
 ctx.location.search='?batch=paw-30';
 await ctx.openTeamLogin();
 assert.match(markup, /<option value="owner">Owner Login/);
 assert.deepEqual(calls.at(-1),['/api/owner-auth/login',{email,password}]);
 succeed=true;
 for(const role of ['member','head','leader']){
  form.values={role,email,password};
  await form.onsubmit({currentTarget:form,preventDefault(){}});
  assert.deepEqual(calls.at(-1),['/api/member-auth/login',{username:email,password,role,batch:'paw-30'}]);
 }
 form.values={role:'owner',email,password};
 await form.onsubmit({currentTarget:form,preventDefault(){}});
 assert.deepEqual(calls.at(-2),['/api/owner-auth/login',{email,password}]);
 assert.deepEqual(calls.at(-1),['/api/member-auth/logout',undefined]);
});
