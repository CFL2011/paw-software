import assert from 'node:assert/strict';import vm from 'node:vm';import {teamUI} from './worker/team-ui.js';
let count=0;const context={setTimeout:f=>f(),fetch:async()=>{if(++count===1)throw Error('temporary disconnect');return new Response(JSON.stringify({ok:true,onboarding:true}),{status:200})}};vm.createContext(context);vm.runInContext(teamUI,context);let result=await context.teamAuthFetch('/api/member-auth/login',{});assert.equal(count,2);assert.equal(result.data.onboarding,true);
count=0;context.fetch=async()=>{count++;return new Response(JSON.stringify({error:'Wrong password'}),{status:401})};result=await context.teamAuthFetch('/api/member-auth/login',{});assert.equal(count,1);assert.equal(result.response.status,401);
console.log('Passed: transient login retry and no retries for invalid credentials.');

const {page}=await import('./worker/page.js');assert(page.trim().endsWith('</html>'));const end=page.indexOf('</script></html>');assert(end>page.indexOf('function manageBatchesForm()'));assert(!page.slice(end).includes('function '));console.log('Passed: batch management code stays inside the page script, with no source text after HTML.');
