import vm from'node:vm';import assert from'node:assert/strict';import{page}from'./worker/page.js';
const js=page.match(/<script>([\s\S]*?)<\/script>/)[1];const snippet=js.slice(js.indexOf('function overviewReasons('),js.indexOf('function setOverviewScope('));const ctx=vm.createContext({Date});vm.runInContext(snippet,ctx);const metrics=items=>ctx.overviewMetrics(items),reasons=(c,now)=>Array.from(ctx.overviewReasons(c,now));
const c=(id,member,calls,status='બાકી',extra={})=>({id,member,calls,status,team:'mission',welcome:false,assignments:[false,false,false,false],next:'',...extra});
const rows=[c('a','m1',2,'Registered'),c('b','m1',0),c('c','m2',1,'ફરી કૉલ'),c('d','m2',1,'જવાબ નથી'),c('e','',0)];const result=metrics(rows);assert.equal(result.total,5);assert.equal(result.called,3);assert.equal(result.attempts,4);assert.equal(result.uncalled,2);assert.equal(result.callbacks,1);assert.equal(result.noanswer,1);assert.equal(result.unassigned,1);assert.equal(result.operationalPending,4);
const users=[{id:'l1',name:'Leader 1',role:'leader',team:'mission',active:true},{id:'l2',name:'Empty leader',role:'leader',team:'mission',active:true},{id:'m1',role:'member',team:'mission',leader:'l1',active:true},{id:'m2',role:'member',team:'mission',leader:'l1',active:true}];let g=ctx.overviewGroups(rows,users);assert.equal(g.leaders[0].total,4);assert.equal(g.leaders[0].done,3);assert.equal(g.leaders[0].rate,.75);assert.equal(g.leaders[0].operationalPending,3);assert.equal(g.leaders[1].rate,null);assert.equal(g.members[0].attempts,2);
let ds=[c('x','dm',3,'વાત થઈ',{team:'during',welcome:true,assignments:[true,false,false,false]}),c('y','dm',1,'વાત થઈ',{team:'during'})];g=ctx.overviewGroups(ds,[{id:'dl',role:'leader',team:'during',active:true},{id:'dm',role:'member',team:'during',leader:'dl',active:true}]);assert.equal(g.leaders[0].called,2);assert.equal(g.leaders[0].done,1);assert.equal(g.leaders[0].rate,.5);assert.equal(g.leaders[0].assignments[0],1);assert.equal(g.leaders[0].operationalPending,1);
const now=Date.parse('2026-11-18T04:00:00Z');assert(reasons(c('z','m',1,'ફરી કૉલ',{next:'2026-11-18T09:00'}),now).includes('overdue'));assert(!reasons(c('z','m',1,'Registered',{next:'2026-11-18T09:00'}),now).includes('overdue'));assert(!reasons(c('z','m',1,'ફરી કૉલ',{next:'2026-11-18T11:00'}),now).includes('overdue'));assert(!reasons(c('z','dm',1,'વાત થઈ',{team:'during',welcome:true}),now).includes('overdue'));assert.equal(reasons(c('z','dm',1,'વાત થઈ',{team:'during',welcome:true}),now).length,4);assert.equal(metrics([]).total,0);
console.log('Passed: distinct participants vs attempts, leader denominators, empty-group handling, welcome progress, assignment record counts and IST follow-up deadlines.');
const exact=ctx.overviewSelection(rows,users,['mission','during'],'all','l1','m1');assert.equal(exact.metrics.total,2);assert.equal(exact.metrics.called,1);assert.equal(exact.groups.leaders.length,1);assert.equal(exact.groups.leaders[0].total,2);assert.equal(exact.groups.leaders[0].memberCount,1);assert.equal(exact.groups.leaders[0].rate,.5);assert.equal(exact.groups.members.length,1);assert.equal(exact.effectiveScope,'mission');assert(exact.selected.every(c=>c.member==='m1'));
const wholeLeader=ctx.overviewSelection(rows,users,['mission'],'mission','l1','');assert.equal(wholeLeader.metrics.total,4);assert.equal(wholeLeader.groups.members.length,2);assert.equal(wholeLeader.groups.leaders.length,1);const locked=ctx.overviewSelection(rows,users,['during'],'all','','');assert.equal(locked.metrics.total,0);assert.equal(locked.leaders.length,0);
console.log('Passed: every leader/member group and metric uses the same exact selection; locked phases excluded.');
const partition=metrics([c('p1','m',1,'Registered'),c('p2','m',1,'Registered'),c('p3','m',1,'વાત થઈ'),c('p4','m',1,'ફરી કૉલ'),c('p5','m',1,'ફરી કૉલ'),c('p6','m',1,'જવાબ નથી')]);assert.equal(partition.called,6);assert.equal(partition.attended,3);assert.equal(partition.callbacks,2);assert.equal(partition.noanswer,1);assert.equal(partition.called,partition.attended+partition.callbacks+partition.noanswer+partition.outcomeMissing);assert.equal(metrics([c('legacy','m',1,'બાકી')]).outcomeMissing,1);assert.equal(metrics([c('pending','m',0,'બાકી',{remarkPending:true})]).remarksPending,1);assert(Array.from(ctx.overviewReasons(c('pending','m',0,'બાકી',{remarkPending:true}))).includes('remark'));
console.log('Passed: exact 6 = 3 attended + 2 callback + 1 no answer, legacy missing outcomes and pending remarks.');

// Simulate a stale filter from another team, including a participant with no member.
{
 const roster=[...users,{id:'m3',role:'member',team:'mission',leader:'l2',active:true}];
 const data=[...rows,c('outside','m3',1)];
 const scoped=(actor,l,m)=>ctx.overviewSelection(data,roster,['mission'],'mission',l,m,actor);
 const own=scoped(users[0],'l2','m3');
 assert.deepEqual(Array.from(own.selected,x=>x.id),['a','b','c','d']);
 assert.deepEqual(Array.from(own.members,x=>x.id),['m1','m2']);
 assert.equal(scoped(users[0],'','m2').metrics.total,2);
 const mine=scoped(users[2],'l2','m3');
 assert.deepEqual(Array.from(mine.selected,x=>x.id),['a','b']);
 assert.equal(mine.metrics.called,1);
 assert.equal(mine.metrics.attempts,2);
 assert.equal(scoped({role:'head'},'','').metrics.total,6);
 assert.equal(scoped({role:'head'},'l2','').metrics.total,1);
}
