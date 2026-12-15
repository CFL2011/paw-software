import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {teamUI} from './worker/team-ui.js';

test('staff login details target the saved WhatsApp number and keep the password out of the URL',async()=>{
 const fields=new Map();
 const field=id=>{if(!fields.has(id))fields.set(id,{});return fields.get(id)};
 const copied=[],opened=[];
 let savedPassword='synthetic-test-password';
 const ctx=vm.createContext({
  owner:()=>true,previewRole:'',activeBatch:'main',role:{member:'ICL Member'},
  $:field,at:(_gu,_hi,en)=>en,esc:String,callingRegion:()=> 'india',
  navigator:{clipboard:{writeText:async text=>{copied.push(text)}}},
  window:{open:url=>opened.push(url)},
  D:{sharedLoginPublic:true,users:[]},location:{origin:'https://paw.test'},
  fetch:async(_path,options)=>options.body?
   {ok:true,json:async()=>({password:savedPassword})}:
   {ok:true,json:async()=>({accounts:[{member_id:'member-id',email:'test@example.test'}],rolePasswordsConfigured:{member:true}})},
 });
 vm.runInContext(teamUI,ctx);
 let markup;
 ctx.modal=html=>{markup=html};
 const member={id:'member-id',active:true,name:'Test member',role:'member',phone:'9000000012'};
 ctx.D.users=[member];
 assert.match(ctx.staffLoginShareButton(member.id),/openMemberAccount[^<>]*false,true/);
 await ctx.openMemberAccount(member.id,false,true);
 assert.match(markup,/>Share on WhatsApp<.*>Copy details</);
 assert.equal((markup.match(/<button /g)||[]).length,2);
 assert.doesNotMatch(markup,/<input|<textarea|<a |synthetic-test-password/);
 await field('batchLoginShareForm').onsubmit({preventDefault(){},submitter:{value:'whatsapp'}});
 assert.match(copied[0],/Login: https:\/\/paw\.test\/member-login\n/);
 assert.match(copied[0],/Select: ICL Member\nEmail: test@example\.test\nPassword: synthetic-test-password/);
 assert.deepEqual(opened,['https://wa.me/919000000012']);
 await field('batchLoginShareForm').onsubmit({preventDefault(){},submitter:{value:'copy'}});
 assert.equal(copied.length,2);
 assert.equal(opened.length,1);
 savedPassword=null;
 await ctx.openMemberAccount(member.id,false,true);
 assert.equal((markup.match(/<button /g)||[]).length,2);
 assert.doesNotMatch(markup,/<input|<textarea/);
 await field('batchLoginShareForm').onsubmit({preventDefault(){},submitter:{value:'copy'}});
 assert.match(field('batchLoginShareStatus').textContent,/Save the existing role passwords once/);
 assert.equal(copied.length,2);
});

test('a roster member without a login can save contact details and open sharing',async()=>{
 const form={querySelectorAll:()=>[]};
 const calls=[];
 let markup='';
 const ctx=vm.createContext({
  URLSearchParams,owner:()=>true,previewRole:'',activeBatch:'main',role:{member:'ICL Member'},
  $:()=>form,at:(_gu,_hi,en)=>en,esc:String,callingRegion:()=> 'india',
  D:{sharedLoginPublic:true,users:[{id:'m1',role:'member',active:true,name:'Test member',phone:'9000000012'}]},
  location:{origin:'https://paw.test'},
  FormData:class{get(field){return {email:'test@example.test',phone:'9000000013'}[field]}},
  fetch:async(_url,options)=>{
   if(options.body)calls.push(JSON.parse(options.body));
   return {ok:true,json:async()=>options.body?{email:'test@example.test'}:{accounts:[]}};
  },
  toast:message=>assert.fail(message),
 });
 vm.runInContext(teamUI,ctx);
 ctx.modal=html=>{markup=html};
 await ctx.openMemberAccount('m1',true);
 assert.match(markup,/name="phone" type="tel"[^>]*value="9000000012"/);
 assert.match(markup,/Save &amp; share login details/);
 await form.onsubmit({target:form,preventDefault(){},submitter:{value:'share'}});
 assert.deepEqual(calls,[{action:'save',memberId:'m1',email:'test@example.test',phone:'9000000013'}]);
 assert.match(markup,/>Share on WhatsApp<.*>Copy details</);
 assert.doesNotMatch(markup,/<input|<textarea/);
});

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
  assert.deepEqual(calls.at(-1),['/api/member-auth/login',{username:email,password,role}]);
 }
 form.values={role:'owner',email,password};
 await form.onsubmit({currentTarget:form,preventDefault(){}});
 assert.deepEqual(calls.at(-2),['/api/owner-auth/login',{email,password}]);
 assert.deepEqual(calls.at(-1),['/api/member-auth/logout',undefined]);
});
