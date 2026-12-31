import assert from'node:assert/strict';import vm from'node:vm';import{initial,normalizeDefaultStaffNames}from'./worker/index.js';import{page}from'./worker/page.js';
const root=initial('owner','owner@test.in');assert.equal(root.users.find(u=>u.id==='ankur').name,'Ankur Bharadwaj');assert.equal(root.users.find(u=>u.id==='roopa').name,'Roopa Ben');root.users.find(u=>u.id==='ankur').name='અંકુરભાઈ';root.users.find(u=>u.id==='roopa').name='રૂપાબેન';root.users.push({id:'custom',name:'Ankur Shah',role:'head'});root.batches={b:{users:[{id:'copy',name:'અંકુરભાઈ',role:'head'}]}};assert.equal(normalizeDefaultStaffNames(root),true);assert.equal(root.users.find(u=>u.id==='ankur').name,'Ankur Bharadwaj');assert.equal(root.users.find(u=>u.id==='custom').name,'Ankur Shah');assert.equal(root.batches.b.users[0].name,'Ankur Bharadwaj');assert.equal(normalizeDefaultStaffNames(root),false);
const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];
const start=script.indexOf('const assignmentDemoPage=');
const end=script.indexOf('document.documentElement.lang=lang;',start)+'document.documentElement.lang=lang;'.length;
const init=script.slice(start,end);
for(const [saved,expected] of [[null,'en'],['invalid','en'],['gu','gu'],['hi','hi'],['en','en']]){
  const context={localStorage:{getItem(){return saved}},document:{documentElement:{}}};
  vm.runInNewContext(init,context);
  assert.equal(context.document.documentElement.lang,expected);
}
for(const [demoLanguage,expected] of [[null,'gu'],['hi','hi'],['gu','gu']]){
  const context={URLSearchParams,location:{search:'?assignmentDemo=1'},document:{documentElement:{}},
    localStorage:{getItem(key){return key==='paw-language'?'gu':demoLanguage}}};
  vm.runInNewContext(init,context);
  assert.equal(context.document.documentElement.lang,expected);
  assert.equal(vm.runInNewContext('shellLanguages.join(",")',context),'hi,en,gu');
}
console.log('Passed: language preferences, assignment demo fallback, and canonical staff names.');
