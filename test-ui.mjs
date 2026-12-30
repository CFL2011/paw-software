import vm from'node:vm';import assert from'node:assert/strict';import{page}from'./worker/page.js';import{initial,importScreenshotRoster}from'./worker/index.js';
for(const lang of ['hi','en']){
 const els=new Map();const el=id=>{if(!els.has(id))els.set(id,{innerHTML:'',textContent:'',style:{},close(){},showModal(){},querySelectorAll(){return []}});return els.get(id)};
 const context={document:{getElementById:el,documentElement:{},body:{},createTreeWalker(){return{nextNode(){return null}}}},NodeFilter:{SHOW_TEXT:4},localStorage:{getItem(){return lang}},URLSearchParams,location:{origin:'https://paw.test',reload(){}},setTimeout(){},clearTimeout(){},fetch:async()=>({ok:true,json:async()=>({...initial('owner','owner@test.in'),me:{id:'owner',name:'Owner',role:'owner',team:'both'},revision:0})}),console};vm.createContext(context);vm.runInContext(page.match(/<script>([\s\S]*?)<\/script>/)[1],context);await new Promise(r=>setImmediate(r));
 assert.equal(context.document.documentElement.lang,lang);vm.runInContext("D={...initialDummy,me:initialDummy.users[0],canManageLocks:true,revision:0};liveData=D;render()",Object.assign(context,{initialDummy:initial('owner','owner@test.in')}));
 vm.runInContext("view='contacts';team='mission';contacts()",context);
 const assertSharedAllocation=action=>{
  const html=el('app').innerHTML;
  const toolbar=html.split('<div class="allocation-workspace">')[0];
  assert.match(toolbar,/class="allocation-access-strip"[\s\S]*class="card data-actions"[\s\S]*selectCallingGroup/);
  assert.equal(html.split('selectCallingGroup(this.value)').length-1,1);
  const buttons=html.match(/onclick="(?:allocate|allocateMasterForm)\(\)"/g)||[];
  assert.equal(buttons.length,action?1:0);
  if(action)assert(toolbar.includes('onclick="'+action+'()"'));
  else assert.match(toolbar,/disabled aria-describedby="allocationLockHint"[\s\S]*id="allocationLockHint"/);
 };
 assertSharedAllocation(null);
 vm.runInContext('D.teamLocks.mission=false;contacts()',context);
 assertSharedAllocation('allocate');
 vm.runInContext('D.masterSummary={total:2};contacts()',context);
 assertSharedAllocation('allocateMasterForm');
 assert.match(el('app').innerHTML,/<section id="allocation-team-panel"[^>]*>\s*<div/);
 assert.match(el('app').innerHTML,/<section id="allocation-participant-panel"[^>]* hidden/);
 vm.runInContext("selectAllocationPanel('participants')",context);
 assert.match(el('app').innerHTML,/<section id="allocation-team-panel"[^>]* hidden/);
 assert.doesNotMatch(el('app').innerHTML,/<section id="allocation-participant-panel"[^>]* hidden/);
 assertSharedAllocation('allocateMasterForm');
 vm.runInContext("team='during';D.teamLocks.during=false;contacts()",context);
 assertSharedAllocation('allocate');
 vm.runInContext("team='mission';delete D.masterSummary;D.teamLocks={mission:true,during:true}",context);
 vm.runInContext("selectAllocationPanel('invalid')",context);assert.equal(vm.runInContext('allocationPanel',context),'participants');
 vm.runInContext("selectAllocationPanel('team')",context);
 assert.equal(el('headerLanguageSlot').innerHTML,el('navigationLanguage').innerHTML);
 assert.match(el('headerLanguageSlot').innerHTML,/cfl-lang-highlight[\s\S]*setLanguage/);
 assert.match(el('headerLanguageSlot').innerHTML,new RegExp('value="'+lang+'" selected'));
 vm.runInContext("D.auth={kind:'owner-password'};render()",context);
 assert.match(el('identity').innerHTML,/cfl-logout-btn[\s\S]*logoutOwner/);
 assert.match(el('identity').innerHTML,/class="session-avatar" aria-hidden="true"/);
 assert.match(el('sidebarSessionAction').innerHTML,/cfl-logout-btn[\s\S]*logoutOwner/);
 vm.runInContext("D.cflIntegration={connected:true,total:1,workshopId:'w',sourceBatchId:'b'};D.batchName='PAW CHECK';team='mission'",context);
 assert.equal(vm.runInContext('cflSyncPanel()',context),'');
 vm.runInContext("view='masterData';D.teamLocks={mission:false,during:false};openCallingUpload()",context);assert(!el('modal').innerHTML.includes('openCflConnection()'));
 vm.runInContext("team='during';openCallingUpload()",context);assert(el('modal').innerHTML.includes('openCflConnection()'));assert(vm.runInContext('cflSyncPanel()',context).includes('removeCflDataForm()'));
 vm.runInContext('removeCflDataForm()',context);assert(el('modal').innerHTML.includes('cflRemoveName'));assert(el('modal').innerHTML.includes('PAW CHECK'));assert(el('modal').innerHTML.includes('closeCflDataRemoval()'));
 vm.runInContext("D.cflIntegration=null;D.batchName='PAW 29';team='mission'",context);
 vm.runInContext('liveData.teamLocks={mission:false,during:false}',context);vm.runInContext("team='mission';allocateMasterForm()",context);assert(!el('modal').innerHTML.includes('name="kind"'));assert(!el('modal').innerHTML.includes('First time / Repeater'));vm.runInContext('addCallingParticipant()',context);assert(!el('modal').innerHTML.includes('name="kind"'));vm.runInContext("team='during';addCallingParticipant()",context);assert(el('modal').innerHTML.includes('name="kind"'));vm.runInContext("D.users.push({id:'ui-during-leader',name:'Test During Leader',role:'leader',team:'during',active:true},{id:'ui-during-test',name:'Test During Member',role:'member',leader:'ui-during-leader',team:'during',active:true});D.contacts.push({team:'during',region:callingDataGroup});allocate();chooseAllocationLeader('ui-during-leader');chooseAllocationMember('ui-during-test')",context);assert(el('modal').innerHTML.includes('name="kind"'));assert(el('modal').innerHTML.includes({en:'First-time',hi:'पहली बार',gu:'પહેલી વખત'}[lang]));assert(el('modal').innerHTML.includes('Repeater'));vm.runInContext("D.contacts.pop();D.users=D.users.filter(u=>!['ui-during-test','ui-during-leader'].includes(u.id))",context);vm.runInContext("team='mission'",context);assert(!el('navigationLanguage').innerHTML.includes('ગુજરાતી'));for(const role of ['owner','head','leader','member']){vm.runInContext("startPreview('"+role+"')",context);let nav=el('nav').innerHTML;if(role==='member'){assert.equal((nav.match(/<button/g)||[]).length,3);assert(nav.includes("go('desk')"))}else{assert(nav.includes('guide'));if(role==='owner'||role==='head')assert(nav.includes("go('events')"))}if(role==='member'){assert(!nav.includes("go('members')"));assert(!nav.includes("go('connections')"))}for(const view of ['overview','contacts','workshop','guide','events']){vm.runInContext("go('"+view+"')",context);if(view==='overview'&&role!=='owner'){const html=el('app').innerHTML;assert(html.includes('call-graphs'));assert.equal(html.includes('aria-label="Overview leader"'),role==='head');assert.equal(html.includes('aria-label="Overview member"'),role!=='member')}if(view==='guide'){const html=el('app').innerHTML;assert(html.includes('data-guide-role="'+role+'"'));for(const m of html.matchAll(/go\('([a-zA-Z]+)'\)/g))assert(nav.includes(m[0]),role+' '+m[0]);if(role!=='owner')assert(!html.includes('Allocate data'))}if(lang==='en'){let text=el('app').innerHTML.replace(/<[^>]*>/g,'');let remains=text.match(/[^.!?]*[\u0a80-\u0aff][^.!?]*/g);if(remains)console.log(role,view,remains)}}assert(el('app').innerHTML.length>100);vm.runInContext('exitPreview()',context)}
 if(lang==='en'){vm.runInContext("go('contacts')",context);assert.match(el('teams').innerHTML,/allocation-command-bar[\s\S]*owner-phase-switch/);assert.match(el('teams').innerHTML,/changeBatch/);assert.match(el('teams').innerHTML,/allocation-batch-actions[\s\S]*showBatchLoginLinks[\s\S]*newBatchForm[\s\S]*manageBatchesForm[\s\S]*owner-phase-switch/);assert.doesNotMatch(el('identity').innerHTML,/showBatchLoginLinks|manageBatchesForm/);assert.match(el('app').innerHTML,/allocation-access-strip[\s\S]*changeLock[\s\S]*allocation-workspace[\s\S]*savedTeamBoard[\s\S]*allocation-participants/);assert(!el('controls').innerHTML.includes('previewChooser()'));assert(!el('controls').innerHTML.includes('startOverviewExample()'));assert(!el('controls').innerHTML.includes('openTeamBuilder()'));assert(el('app').innerHTML.includes('openTeamBuilder()'));vm.runInContext("switchTeam('during');openTeamBuilder()",context);assert(el('app').innerHTML.includes('Create team · During PAW Calling Team'));assert(el('modal').innerHTML.includes('manualLeaderForm'));assert(!el('modal').innerHTML.includes('teamDraftRows'));vm.runInContext("manualLeader={name:'Demo Leader',phone:'7000000000',country:'India'};manualLeaderNext();setManualCount(2)",context);assert(el('modal').innerHTML.includes('Member 2 name'));vm.runInContext("manualMembers=[{name:'One Member',phone:'7000000001',country:'India'},{name:'Two Member',phone:'7000000002',country:'India'}];manualMembersNext()",context);assert(el('modal').innerHTML.includes('Confirm: create team'));assert(vm.runInContext('manualTeamRows().length===3',context));assert(vm.runInContext('manualTeamRows().every(r=>r.country==="India")',context));vm.runInContext("manualMembers[0].country='Canada';manualStep=2",context);assert.equal(vm.runInContext('manualMembersNext()',context),false);assert.equal(vm.runInContext('manualStep',context),2);vm.runInContext("manualMembers[0].country='India';manualMembersNext()",context);const previousSave=context.save;let manualPayload;context.save=async(action,payload)=>{manualPayload={action,...payload};return true};await vm.runInContext('confirmManualTeam()',context);assert.equal(manualPayload.action,'teamRoster');assert.equal(manualPayload.team,'during');assert.equal(manualPayload.rows.length,3);assert.equal(manualPayload.rows[1].leader,manualPayload.rows[0].ref);assert.equal(manualPayload.reviewed,true);context.save=previousSave;vm.runInContext("chooseTeamMode('photo')",context);assert(el('modal').innerHTML.includes('PAW 29 · During PAW Calling Team'));assert(el('modal').innerHTML.includes('readTeamImage(this.files[0])'));assert(el('modal').innerHTML.includes('Save whole team'));vm.runInContext("addTeamDraftRow('leader');addTeamDraftRow('member')",context);assert(el('teamDraftRows').innerHTML.includes('Name row 2'));assert(el('nav').innerHTML.includes("go('contacts')"));assert(!/[\u0a80-\u0aff]/.test(el('app').innerHTML.replace(/<[^>]*>/g,''))); }
 vm.runInContext("go('assignmentSetup')",context);for(const n of [1,2,3,4])assert(el('app').innerHTML.includes('batch=main&amp;assignment='+n));vm.runInContext("go('assignmentSetup');openAssignment(1);addAssignmentQuestion()",context);assert(el('app').innerHTML.includes('strength'));vm.runInContext('previewAssignment(1,true)',context);assert.equal((el('modal').innerHTML.match(/type="radio"/g)||[]).length,4);vm.runInContext('openAssignment(2);addAssignmentQuestion()',context);assert(!el('app').innerHTML.includes('options[0]'));vm.runInContext('previewAssignment(2,true)',context);assert(!el('modal').innerHTML.includes('type="radio"'));assert(el('modal').innerHTML.includes('textarea'));vm.runInContext("liveData.teamLocks={mission:true,during:true};startPreview('member')",context);assert.equal(el('teams').innerHTML,'');assert.equal(el('teams').hidden,true);assert.match(el('nav').innerHTML,/go\('guide'\)/);assert(!el('nav').innerHTML.includes("go('contacts')"));assert(!el('nav').innerHTML.includes("go('workshop')"));vm.runInContext('exitPreview();go(\'access\')',context);assert(el('app').innerHTML.includes('Mission PAW'));context.cflSample={today:'2026-11-18',checkedAt:'2026-11-18T00:00:00Z',nextPaw:{date:'2027-02-13',startTime:'20:25',endTime:'22:45',conflictingDates:true},reminders:[{title:'Test Workshop',startTime:'15:00'}],occurrences:[{key:'test|workshop|2026-11-18',id:'workshop',title:'Test Workshop',date:'2026-11-18',startTime:'15:00',endTime:'16:15',status:'opportunity',today:true,recurrenceInferred:true,detailsUrl:'https://coachforlife.in/upcoming-events/'}],undated:[],checks:{paw:{ok:true},events:{ok:true}}};vm.runInContext("D.events=cflSample;go('events')",context);assert(el('app').innerHTML.includes('Next PAW'));assert(el('app').innerHTML.includes('Test Workshop'));assert(!el('controls').innerHTML.includes('Test Workshop'));vm.runInContext("go('overview')",context);assert(el('controls').innerHTML.includes('Test Workshop'));vm.runInContext("go('events')",context);vm.runInContext("editAnnouncement(encodeURIComponent(cflSample.occurrences[0].key))",context);assert(el('modal').innerHTML.includes('announcementForm'));vm.runInContext("D.events=null;go('overview')",context);console.log(lang+': role previews, locked menus, owner controls, guide and rendering passed');
 const sampleBase=initial('owner','owner@test.in');importScreenshotRoster(sampleBase);sampleBase.me=sampleBase.users[0];sampleBase.accessibleTeams=['mission','during'];sampleBase.revision=1;context.sampleBase=sampleBase;
 vm.runInContext("D=sampleBase;liveData=D;overviewLeader='';overviewMember='';view='overview';render();startOverviewExample()",context);
 let chosen=vm.runInContext("D.users.find(u=>u.id===overviewMember).name",context);assert.equal(chosen,'Aarya');let facts=vm.runInContext("overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember)",context);assert.equal(facts.metrics.total,10);assert.equal(facts.metrics.attended,3);assert.equal(facts.metrics.attempts,6);assert.equal(facts.metrics.called,6);assert.equal(facts.metrics.uncalled,4);assert.equal(facts.metrics.callbacks,2);assert.equal(facts.metrics.noanswer,1);assert.equal(facts.groups.leaders.length,1);assert.equal(facts.groups.leaders[0].total,10);assert.equal(facts.groups.leaders[0].memberCount,1);assert.equal(facts.groups.members.length,1);assert.equal(facts.groups.leaders[0].rate,.6);
 assert(el('controls').innerHTML.includes('View-only demo')||lang!=='en');assert(el('app').innerHTML.includes('Aarya'));assert(el('app').innerHTML.includes('data-overview-card'));assert.equal(await vm.runInContext("save('teamLock',{team:'during',locked:false})",context),false);
 assert(el('nav').innerHTML.includes("go('contacts')"));vm.runInContext("go('contacts')",context);assert(el('app').innerHTML.includes('allocate()'));assert(!el('app').innerHTML.includes('openCallingUpload()'));assert(!el('app').innerHTML.includes('callingPeopleFile'));vm.runInContext("go('masterData')",context);assert(el('app').innerHTML.includes('openCallingUpload()'));assert(!el('app').innerHTML.includes('allocate()'));assert(!el('app').innerHTML.includes('allocateMasterForm()'));assert(!el('app').innerHTML.includes('addCallingParticipant()'));vm.runInContext("go('desk')",context);assert(el('nav').innerHTML.includes("go('contacts')"));assert(el('nav').innerHTML.includes("go('desk')"));assert.equal(vm.runInContext('myCallRows().length',context),10);assert(!el('app').innerHTML.includes('callingPeopleFile'));assert(el('app').innerHTML.includes('disabled'));vm.runInContext("go('members')",context);assert(el('app').innerHTML.includes('International'));vm.runInContext("go('assignmentSetup');previewAssignment(1)",context);assert(el('modal').innerHTML.includes('Demo'));vm.runInContext("go('overview');setOverviewScope('during');setOverviewFilter('leader',D.users.find(u=>u.role==='leader'&&u.team==='during'&&/International/.test(u.name)).id)",context);let internationalFacts=vm.runInContext('overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember)',context);assert(internationalFacts.selected.length>0);assert(internationalFacts.selected.every(c=>c.region==='international'&&c.country!=='India'));assert(internationalFacts.groups.members.every(m=>vm.runInContext('callingRegion',context)(m)==='international'));vm.runInContext("startPreview('member')",context);assert.equal(vm.runInContext('D.contacts.length',context),10);assert(vm.runInContext("D.contacts.every(c=>c.region==='international')",context));assert.equal(vm.runInContext('view',context),'desk');assert(el('nav').innerHTML.includes('ICL Calling Desk'));assert(el('app').innerHTML.includes('ICL Calling Desk'));assert.equal(vm.runInContext('myCallRows().length',context),10);vm.runInContext("statusFilter='called'",context);assert.equal(vm.runInContext('myCallRows().length',context),6);vm.runInContext("statusFilter='ફરી કૉલ'",context);assert.equal(vm.runInContext('myCallRows().length',context),2);vm.runInContext("statusFilter='uncalled'",context);assert.equal(vm.runInContext('myCallRows().length',context),4);vm.runInContext("statusFilter='';query='not-found'",context);assert.equal(vm.runInContext('myCallRows().length',context),0);vm.runInContext("query='';D.contacts.push({...D.contacts[0],id:'other-assigned',member:'other-member'})",context);assert.equal(vm.runInContext('myCallRows().length',context),10);
 assert.equal(sampleBase.contacts.length,0);vm.runInContext('exitPreview()',context);assert.equal(vm.runInContext('D.contacts.length',context),0);assert.equal(vm.runInContext('overviewExample',context),false);
 const ownerBar=el('teams').innerHTML;
 assert.match(ownerBar,/owner-command-bar/);
 assert.match(ownerBar,/changeBatch[\s\S]*owner-phase-switch[\s\S]*previewChooser/);
 assert.doesNotMatch(ownerBar,/startOverviewExample/);
 assert.match(el('app').innerHTML,/owner-filter-bar[\s\S]*owner-operations/);
 assert.equal((el('app').innerHTML.match(/oninput="updateOverviewSearch/g)||[]).length,1);
 vm.runInContext("go('dailyPosts')",context);
 assert.match(el('nav').innerHTML,/go\('dailyPosts'\)/);
 assert.doesNotMatch(el('app').innerHTML,/<canvas|<video/);
 assert.equal((el('app').innerHTML.match(/data-media=/g)||[]).length,2);
 vm.runInContext("selectDailyMedia('video')",context);
 assert.equal((el('app').innerHTML.match(/<video/g)||[]).length,2);
 assert.doesNotMatch(el('app').innerHTML,/<canvas/);
 vm.runInContext("selectDailyMedia('photo')",context);
 assert.doesNotMatch(el('app').innerHTML,/<video/);
 assert.equal((el('app').innerHTML.match(/<canvas/g)||[]).length,3);
 for (const language of ['en','hi','gu']) assert(el('app').innerHTML.includes('data-post-language="'+language+'"'));
 const initialPortraitSet=vm.runInContext('dailyPostPortraitState.set',context);
 vm.runInContext("setDailyPostLanguage('gu')",context);
 assert.equal(vm.runInContext('dailyPostPortraitState.set',context),initialPortraitSet);
 const quotesBeforeRefresh=Array.from(el('app').innerHTML.matchAll(/<h3>(.*?)<\/h3>/g),entry=>entry[1]);
 vm.runInContext("refreshApp()",context);
 assert.equal(vm.runInContext('dailyPostPortraitState.set',context),initialPortraitSet);
 const quotesAfterRefresh=Array.from(el('app').innerHTML.matchAll(/<h3>(.*?)<\/h3>/g),entry=>entry[1]);
 assert.equal(quotesAfterRefresh.length,3);
 assert(quotesAfterRefresh.every(quote=>quotesBeforeRefresh.includes(quote)));
 assert.match(el('app').innerHTML, /class="daily-posts" lang="gu"/);
 assert.match(el('app').innerHTML, /data-post-language="gu" aria-pressed="true"/);
 assert.match(el('app').innerHTML, /આજની પોસ્ટ/);
 assert(!el('app').innerHTML.includes('href="https://dashboard.coachforlife.in/register/r-07t8028"'));
 assert.equal((el('app').innerHTML.match(/data-download/g)||[]).length,3);
 assert.match(el('app').innerHTML, /<canvas width="1080" height="1350"/);
 assert.doesNotMatch(el('app').innerHTML, /data-share|data-copy|<select/);
 assert.match(el('app').innerHTML, /aria-label="[\u0a80-\u0aff]/);
 assert.equal(context.document.documentElement.lang,lang);
 assert.doesNotMatch(el('controls').innerHTML,/changeBatch|batch-access-toggle/);
 for(const tab of ['workshop','assignmentSetup','blessings']){
  vm.runInContext(`go('${tab}')`,context);
  assert.doesNotMatch(el('controls').innerHTML,/changeBatch|batch-access-toggle/);
 }
 for(const tab of ['assignmentSetup','guide','history']){
  vm.runInContext(`go('${tab}')`,context);
  assert.equal(el('teams').hidden,true);
  assert.equal(el('teams').innerHTML,'');
 }
 vm.runInContext("D.batches=[{id:'main',name:'PAW 29'}];manageBatchesForm();delete D.batches;",context);
 assert.match(el('modal').innerHTML,/showBatchLoginLinks[\s\S]*deleteListedBatch/);
 assert.doesNotMatch(el('modal').innerHTML,/setLiveMemberBatch|batch-switch|data-active/);
 el('modal').close();
 vm.runInContext("go('contacts')",context);
 assert.doesNotMatch(el('app').innerHTML,/trialMemberDesk/);
 vm.runInContext("go('masterData')",context);
 assert.doesNotMatch(el('identity').innerHTML,/previewChooser/);
 vm.runInContext("go('overview')",context);
 console.log(lang+': owner toolbar, example data, exact member-scoped cards, blocked sample writes and exit-to-live passed');
 
 assert(!el('teams').innerHTML.includes("setOverviewScope('all')"));assert(!el('app').innerHTML.includes('Leader team comparison'));assert(!el('app').innerHTML.includes('0 / 0'));
 vm.runInContext("setOverviewScope('mission');setOverviewFilter('leader',D.users.find(u=>u.role==='leader'&&u.team==='mission'&&u.name==='Prakash Patel').id)",context);
 let memberRows=vm.runInContext("overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember).groups.members",context);assert.equal(memberRows.length,5);let memberTable=vm.runInContext('memberOverviewTable(overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember).groups.members)',context);assert(memberTable.includes('Rudraksh Aswar'));assert(!memberTable.includes('Shubhangi Patil'));
 vm.runInContext("setOverviewFilter('member',D.users.find(u=>u.role==='member'&&u.team==='mission'&&u.name==='Ragini Patel').id)",context);assert.equal(vm.runInContext('overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember).groups.members.length',context),1);
 vm.runInContext("setOverviewScope('during');setOverviewFilter('leader',D.users.find(u=>u.role==='leader'&&u.team==='during'&&u.name==='Anjali Singh').id)",context);assert.equal(vm.runInContext('overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember).groups.members.length',context),3);assert(!el('app').innerHTML.includes('Leader team comparison'));if(lang==='en'){assert(el('app').innerHTML.includes('Welcome calls done'));assert(!el('app').innerHTML.includes('Registration status'))}vm.runInContext("setOverviewScope('all')",context);assert.equal(vm.runInContext('overviewScope',context),'during');vm.runInContext("setOverviewScope('mission')",context);
 console.log(lang+': no Both option, no leader ranking, simple counts and exact leader/member table filtering passed');
 vm.runInContext("setOverviewScope('during');setOverviewFilter('leader',D.users.find(u=>u.role==='leader'&&u.team==='during'&&u.name==='Anjali Singh').id);setOverviewFilter('member',D.users.find(u=>u.role==='member'&&u.team==='during'&&u.name==='Meena Khivesara').id);startOverviewExample()",context);assert(el('app').innerHTML.includes('Leader: Anjali Singh'));assert(el('app').innerHTML.includes('ICL Member: Meena Khivesara'));assert(el('app').innerHTML.includes('Assignment 1 Done'));assert(el('app').innerHTML.includes('Assignment 1 Not done'));assert.equal((el('app').innerHTML.match(/data-participant=/g)||[]).length,10);vm.runInContext('followupNotDoneOnly=true;overview()',context);assert.equal((el('app').innerHTML.match(/data-participant=/g)||[]).length,6);vm.runInContext('followupNotDoneOnly=false;exitPreview()',context);
 console.log(lang+': leader/member/participant hierarchy, Done badges and Not done-only filtering passed');
 
 assert(el('app').innerHTML.includes('tone-blue'));const member={id:'m-test',name:'Test member',role:'member',team:'mission',active:true};context.memberState={me:member,users:[member],contacts:[{id:'c-test',name:'Test participant',phone:'90000 00012',dialPhone:'+919000000012',team:'mission',member:'m-test',calls:1,status:'વાત થઈ',notes:'Old remark',next:'',welcome:false,assignments:[false,false,false,false]}],activeCall:{id:'s-test',contactId:'c-test',startedAt:'2026-11-18T00:00:00Z'},accessibleTeams:['mission'],teamLocks:{mission:false,during:true},revision:0};
 for(const staffRole of ['leader','head','incharge']){
  context.staffRole=staffRole;
  vm.runInContext("D={...memberState,me:{...memberState.me,role:staffRole}};liveData=D;previewRole='';go('dailyPosts')",context);
  assert.match(el('nav').innerHTML,/go\('dailyPosts'\)/);
  assert.equal((el('app').innerHTML.match(/data-media=/g)||[]).length,2);
  assert(!el('nav').innerHTML.includes("go('owners')"));
 }
 vm.runInContext("D=memberState;liveData=D;previewRole='';go('dailyPosts')",context);
 assert.doesNotMatch(el('app').innerHTML,/<canvas|<video/);
 assert.equal((el('app').innerHTML.match(/data-media=/g)||[]).length,2);
 vm.runInContext("selectDailyMedia('video')",context);
 assert.equal((el('app').innerHTML.match(/<video/g)||[]).length,2);
 assert.doesNotMatch(el('app').innerHTML,/<canvas/);
 vm.runInContext("selectDailyMedia('photo')",context);
 assert.doesNotMatch(el('app').innerHTML,/<video/);
 assert.equal((el('app').innerHTML.match(/<canvas/g)||[]).length,3);
 vm.runInContext("D.auth={kind:'member-password'};render()",context);
 assert.match(el('sidebarSessionAction').innerHTML,/cfl-logout-btn[\s\S]*logoutMember/);
 vm.runInContext("D=memberState;liveData=D;previewRole='';view='contacts';render();resumePendingCall()",context);assert(el('modal').innerHTML.includes('name="notes" required'));assert(el('modal').innerHTML.includes('name="status" required'));assert(!el('modal').innerHTML.includes('Old remark'));assert.match(el('app').innerHTML, /class="desk-dial-link" href="tel:\+919000000012"/);
 assert.match(el('modal').innerHTML, /href="tel:\+919000000012"/);
 vm.runInContext("D.contacts.push({...D.contacts[0],id:'another-contact',name:'Another participant',phone:'9000000013',dialPhone:'+919000000013'});$('modal').close();render()",context);
 assert.match(el('app').innerHTML, /type="button" disabled onclick="startMemberCall\(decodeURIComponent\('another-contact'\)/);if(lang==='en')assert(!/[\u0a80-\u0aff]/.test(el('modal').innerHTML.replace(/<[^>]*>/g,'')));let originalFetch=context.fetch;context.fetch=()=>{throw new Error('No next call may be sent')};await vm.runInContext("startMemberCall('another-contact')",context);context.fetch=originalFetch;
 assert.equal(context.location.href,undefined);
 await vm.runInContext("startMemberCall('c-test')",context);
 assert.equal(context.location.href,'tel:+919000000012');
 delete context.location.href;
 const priorFetch=context.fetch;
 context.navigator??={};
 context.fetch=async()=>({ok:true,json:async()=>({
  current:{id:'main',name:'PAW',url:'https://example.test/main-registration'},leaderboard:[],profiles:[],
 })});
 vm.runInContext("view='blessings'",context);
 await vm.runInContext('blessingsHome()',context);
 assert.match(el('app').innerHTML,/name="name"[\s\S]*name="phone"/);
 assert.doesNotMatch(el('app').innerHTML,/main-registration|blessing-url|blessing-credit|Invitation preview/);
 context.fetch=async()=>({ok:true,json:async()=>({
  current:{id:'main',name:'PAW'},leaderboard:[],
  personal:{link:'https://paw.test/referral/member',message:'Join https://paw.test/referral/member',points:10,count:1},
 })});
 await vm.runInContext('blessingsHome()',context);
 assert.match(el('app').innerHTML,/https:\/\/paw\.test\/referral\/member/);
 assert.match(el('app').innerHTML,/10 (?:points|पॉइंट)/);
 assert.doesNotMatch(el('app').innerHTML,/blessing-url|blessing-credit|blessings-self/);
 context.fetch=priorFetch;
 vm.runInContext("view='desk'",context);
 const oldSave=context.save;
 vm.runInContext("D.activeCall=null",context);
 context.save=async(action,{id})=>{
  assert.equal(action,'callStart');
  assert.equal(id,'c-test');
  assert.equal(context.location.href,undefined);
  vm.runInContext("D.activeCall={id:'second-call',contactId:'c-test'}",context);
  return true;
 };
 await vm.runInContext("startMemberCall('c-test')",context);
 assert.equal(context.location.href,'tel:+919000000012');
 context.save=oldSave;
 delete context.location.href;
 vm.runInContext("D.contacts.splice(1)",context);
 console.log(lang+': mandatory call form, no previous-remark autofill and blocked next-call controls passed');


 context.fetch=async()=>({ok:true,json:async()=>context.memberState});vm.runInContext("D=null;liveData=null;previewRole='';view='overview'",context);await vm.runInContext('load()',context);assert.equal(vm.runInContext('view',context),'desk');assert(el('app').innerHTML.includes('Test participant'));assert(!el('app').innerHTML.includes('allocate()'));console.log(lang+': authenticated member lands directly on assigned calls.');

 vm.runInContext("D=sampleBase;liveData=D;previewRole='';fullDemoSource=null;showMissionSheetDemo()",context);assert(el('app').innerHTML.includes('Dhara Panchal'));assert(el('app').innerHTML.includes('Komal Prakash Sathe'));assert(el('app').innerHTML.includes('Ankur Bharadwaj'));assert(el('app').innerHTML.includes('After Call Remark'));assert(el('app').innerHTML.includes('Registration Remark'));assert(el('app').innerHTML.includes('Alpesh Savsaiya'));assert(el('app').innerHTML.includes('00000 01000'));assert(el('app').innerHTML.includes('Calling desk member'));assert(vm.runInContext('myCallRows().every(c=>!c.phone)',context));vm.runInContext("startPreview('member')",context);assert(el('app').innerHTML.includes('Komal Prakash Sathe'));assert(!el('app').innerHTML.includes('Calling desk member'));assert.equal((el('nav').innerHTML.match(/<button/g)||[]).length,3);assert(el('nav').innerHTML.includes("go('guide')"));console.log(lang+': screenshot hierarchy, exact sheet columns, safe sample numbers and member-only view passed.');assert(vm.runInContext("D.contacts.every(c=>c.calls===0&&c.status==='બાકી'&&!c.notes&&!c.afterCallRemark&&!c.registrationRemark&&!c.callLog.length)",context));const trialId=vm.runInContext('D.contacts[0].id',context),secondId=vm.runInContext('D.contacts[1].id',context);const oldFetch=context.fetch;context.fetch=()=>{throw Error('Trial must not call a live API')};assert(el('app').innerHTML.includes('openDeskCallUpdate('));await vm.runInContext("openDeskCallUpdate('"+encodeURIComponent(trialId)+"')",context);assert(el('modal').innerHTML.includes('id="afterCallRemarkOptions"'));assert(el('modal').innerHTML.includes('id="registrationRemarkOptions"'));assert.equal(vm.runInContext("callRemarkOptions('જવાબ નથી','registrationRemark').length",context),1);assert(!vm.runInContext("callRemarkOptions('જવાબ નથી','afterCallRemark').some(value=>callRemarkOptions('વાત થઈ','afterCallRemark').includes(value))",context));assert.equal(vm.runInContext('D.activeCall.contactId',context),trialId);assert(el('modal').innerHTML.includes('name="status"'));assert(el('modal').innerHTML.includes('name="notes" required'));await vm.runInContext("startMemberCall('"+secondId+"')",context);assert.equal(vm.runInContext('D.activeCall.contactId',context),trialId);assert.equal(await vm.runInContext("save('call',{id:'"+trialId+"',status:'ફરી કૉલ',notes:''})",context),false);assert.equal(await vm.runInContext("save('call',{id:'"+trialId+"',status:'ફરી કૉલ',notes:'Trial callback',afterCallRemark:'Evening',registrationRemark:'Link not sent',next:'2027-02-13T17:30'})",context),true);assert.equal(vm.runInContext('D.contacts[0].calls',context),1);assert.equal(vm.runInContext('D.activeCall',context),null);assert.equal(vm.runInContext("D.contacts[0].next",context),'2027-02-13T17:30');assert.equal((el('app').innerHTML.match(/class="desk-next-call"/g)||[]).length,1);assert.equal(vm.runInContext("nextCallLabel('')",context),'');assert.equal(vm.runInContext('liveData.contacts.length',context),0);assert.equal(context.location.href,undefined);context.fetch=oldFetch;vm.runInContext('exitPreview()',context);assert.equal(vm.runInContext('interactiveCallingTrial',context),false);context.trialReply={trial:true,state:{me:{id:'trial-live-member',name:'Viral Trial',role:'member',team:'mission',active:true,leader:'trial-live-leader'},users:[{id:'trial-live-member',name:'Viral Trial',role:'member',team:'mission',active:true,leader:'trial-live-leader'},{id:'trial-live-leader',name:'Hemant Trial',role:'leader',team:'mission',active:true}],contacts:Array.from({length:30},(_,i)=>({id:'master-trial-'+i,name:'Assigned '+i,phone:'7000000000',team:'mission',member:'trial-live-member',status:'બાકી',calls:0,assignments:[false,false,false,false],notes:''})),batchId:'main',batchName:'PAW Trial',accessibleTeams:['mission'],teamLocks:{mission:true,during:true},trialLockBypassed:true,callingHeads:[{name:'Head Trial',team:'both'}],revision:1}};context.fetch=async()=>({ok:true,json:async()=>context.trialReply});assert.equal(await vm.runInContext("openAssignedMemberTrial('trial-live-member','main')",context),true);assert.equal(vm.runInContext('myCallRows().length',context),30);assert(el('app').innerHTML.includes('Viral Trial'));assert(el('app').innerHTML.includes('Hemant Trial'));assert.equal((el('nav').innerHTML.match(/<button/g)||[]).length,3);assert(!el('controls').innerHTML.includes('changeBatch'));context.fetch=()=>{throw Error('Assigned trial must never mutate the live API')};await vm.runInContext("startMemberCall('master-trial-0')",context);assert(vm.runInContext('D.activeCall.trial',context));await vm.runInContext("save('call',{id:'master-trial-0',status:'વાત થઈ',notes:'Local trial only'})",context);assert.equal(vm.runInContext('D.contacts[0].calls',context),1);assert.equal(context.location.href,undefined);vm.runInContext('exitPreview()',context);assert.equal(vm.runInContext('assignedMemberTrial',context),false);context.fetch=oldFetch;


}
// Large pool rendering stays paginated and preserves the English/native display choice.
{
 const context={at:(g,h,e)=>e,esc:x=>String(x??''),lang:'en',tr:x=>x};vm.createContext(context);const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];const line=script.split('\n').find(l=>l.startsWith('function renderMasterRows('));vm.runInContext(line,context);const html=context.renderMasterRows({total:23064,page:0,pageSize:50,imports:[],rows:[{id:'source:2',source_row:2,source_sr:'1',original_name:'પરીક્ષણ',name_en:'Test Person',phone_display:'7000000000',country:'India',name_review:1,phone_review:0}]});assert(html.includes('23064'));assert(html.includes('Test Person'));assert(!html.includes('પરીક્ષણ'));assert(html.includes('Verify English spelling'));assert(!html.includes('onclick="startMemberCall'));console.log('Passed: paginated owner master rendering, English-only default, review flags and no owner dialing action.');
}
// Reopening the workspace restores the owner's selected batch and tab after authentication.
{
 const els=new Map(), requests=[];
 const el=id=>{if(!els.has(id))els.set(id,{innerHTML:'',textContent:'',style:{},close(){},showModal(){}});return els.get(id)};
 const root=initial('owner','owner@test.in'), person=root.users[0], ownerKey='paw-workspace-v1:owner:owner';
 const storage=new Map([[ownerKey,JSON.stringify({view:'history',batch:'batch-two',team:'during',region:'international'})]]);
 const context=vm.createContext({
  document:{getElementById:el,documentElement:{},body:{},createTreeWalker(){return{nextNode(){return null}}}},
  NodeFilter:{SHOW_TEXT:4},location:{pathname:'/',origin:'https://paw.test'},setTimeout(){},URLSearchParams,
  localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
  fetch:async(_url,{headers})=>{
   const batchId=headers['X-Paw-Batch'];
   requests.push(batchId);
   return {ok:true,json:async()=>({...root,me:person,batchId,batches:[{id:'main'},{id:'batch-two'}],
    history:[],accessibleTeams:['mission','during'],contacts:[]})};
  },
 });
 const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];
 vm.runInContext(script.slice(0,script.indexOf("if(document.documentElement.dataset?.blessingsApp==='true')document.title")),context);
 await vm.runInContext('load()',context);
 assert.deepEqual(requests,['main','batch-two']);
 assert.equal(vm.runInContext('view',context),'history');
 assert.equal(vm.runInContext('team',context),'during');
 assert.equal(JSON.parse(storage.get(ownerKey)).batch,'batch-two');
}

// Batch creation is offered only on the owner's Calling Data page.
{
 const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];
 const context={D:{me:{role:'owner'},batches:[{id:'main',name:'PAW 29'}]},previewRole:'',view:'overview',owner:()=>true,teamCreationButton:()=>'',esc:String,at:(g,h,e)=>e};vm.createContext(context);vm.runInContext(script.match(/function batchToolbar\(part\)\{[\s\S]*?\n\}/)[0],context);
 assert(!context.batchToolbar().includes('newBatchForm()'));
 context.D.memberLiveBatch='main';
 assert.match(context.batchToolbar(),/batch-is-active[\s\S]*Turn off/);
 context.D.memberLiveBatch=null;
 assert.match(context.batchToolbar('selector'),/batch-is-off[\s\S]*Make active/);
 context.previewRole='owner';
 assert.doesNotMatch(context.batchToolbar(),/batch-access-toggle/);
 context.previewRole='';
 context.view='contacts';assert(context.batchToolbar().includes('newBatchForm()'));
 context.owner=()=>false;assert(!context.batchToolbar().includes('newBatchForm()'));
 context.owner=()=>true;context.view='members';assert(!context.batchToolbar().includes('newBatchForm()'));
}
// Member banner prefers the current server hierarchy over any stale roster copy.
{
const c={D:{me:{role:'member',id:'m'},users:[{id:'m',name:'Old Member',role:'member',active:true,leader:'old'},{id:'old',name:'Old Leader',role:'leader',team:'mission',active:true}],callingContext:{member:{id:'m',name:'Current Member'},leader:{id:'new',name:'Current Leader'},heads:[{id:'h',name:'Current Head'}],batchName:'PAW 30',team:'mission'}},team:'mission',deskMember:'m',esc:String,at:(_g,_h,e)=>e,tn:()=> 'Mission PAW Calling Team'};vm.createContext(c);vm.runInContext(page.match(/<script>([\s\S]*?)<\/script>/)[1].split('\n').find(l=>l.startsWith('function callingSheetHeader(')),c);const html=c.callingSheetHeader();assert(html.includes('Current Leader'));assert(html.includes('Current Member'));assert(html.includes('Current Head'));assert(html.includes('PAW 30'));assert(!html.includes('Old Leader'));
}

// No batch menu or duplicate batch label in the calling desk or member view.
{const c={D:{me:{role:'owner'},batchName:'PAW 30'},view:'desk',owner:()=>true};vm.createContext(c);vm.runInContext(page.match(/function batchToolbar\(part\)\{[\s\S]*?\n\}/)[0],c);assert.equal(c.batchToolbar(),'');c.view='overview';c.D.me.role='member';assert.equal(c.batchToolbar(),'');}

// The Head opens a sheet by choosing a leader and then one of that leader's members.
{
 const script=page.match(/<script>([\s\S]*?)<\/script>/)[1],app={};
 const users=[
  {id:'l1',name:'Leader One',role:'leader'},
  {id:'l2',name:'Leader Two',role:'leader'},
  {id:'m1',name:'Member One',role:'member',leader:'l1'},
  {id:'m2',name:'Member Two',role:'member',leader:'l2'},
 ].map(user=>({...user,active:true,team:'mission'}));
 const c=vm.createContext({D:{me:{id:'h',role:'head'},users},team:'mission',activeBatch:'main',
  $:()=>app,at:(_g,_h,e)=>e,esc:String,query:'',statusFilter:'',
  callingSheetHeader:()=>'<b>HEAD SHEET</b>',isInteractiveCallingTrial:()=>false,
  deskUnassignTools:()=>'',myCallRows:()=>[],memberCallTable:()=>''});
 vm.runInContext("let deskMember='',headDeskLeader='',headDeskScope='';"+script.slice(script.indexOf('function callingDesk(){'),script.indexOf('function refreshTable()')),c);
 c.callingDesk();
 assert.match(app.innerHTML,/Calling desk leader/);
 assert.doesNotMatch(app.innerHTML,/Calling desk member|HEAD SHEET/);
 vm.runInContext("headDeskLeader='l1';callingDesk()",c);
 assert.match(app.innerHTML,/Member One/);
 assert.doesNotMatch(app.innerHTML,/Member Two|HEAD SHEET/);
 vm.runInContext("deskMember='m1';callingDesk()",c);
 assert.match(app.innerHTML,/HEAD SHEET/);
 vm.runInContext("headDeskLeader='l2';callingDesk()",c);
 assert.match(app.innerHTML,/Member Two/);
 assert.doesNotMatch(app.innerHTML,/Member One|HEAD SHEET/);
 vm.runInContext("team='during';callingDesk()",c);
 assert.doesNotMatch(app.innerHTML,/Calling desk member|HEAD SHEET/);
}

// Team & roles presents the current phase and the correct hierarchy for each staff role.
{
 const script=page.match(/<script>([\s\S]*?)<\/script>/)[1],app={};
 const users=[
  {id:'h',name:'Current Head',role:'head',team:'both'},
  {id:'other-head',name:'Other Phase Head',role:'head',team:'during'},
  {id:'l1',name:'Leader One',role:'leader',team:'mission'},
  {id:'l2',name:'Leader Two',role:'leader',team:'mission'},
  {id:'m1',name:'Member One',role:'member',leader:'l1',team:'mission'},
  {id:'m2',name:'Member Two',role:'member',leader:'l2',team:'mission'},
 ].map(user=>({...user,active:true}));
 let openSheet;
 app.querySelectorAll=()=>[{dataset:{sheet:'m1'},addEventListener:(event,fn)=>{openSheet=fn}}];
 const c=vm.createContext({activeBatch:'b',go:page=>{app.page=page},D:{me:users[0],users,batchName:'PAW 30'},team:'mission',
  $:()=>app,at:(_g,_h,e)=>e,esc:String,tn:()=> 'Mission PAW Calling Team'});
 vm.runInContext(script.slice(script.indexOf('function teamFlowHome(){'),script.indexOf('function callingDataLockPanel()')),c);
 c.teamFlowHome();
 assert.match(app.innerHTML,/Current Head/);
 assert.match(app.innerHTML,/roles-you/);
 assert.match(app.innerHTML,/data-sheet="m2"/);
 openSheet();
 assert.equal(c.headDeskLeader,'l1');
 assert.equal(c.deskMember,'m1');
 assert.equal(app.page,'desk');
 assert.match(app.innerHTML,/Leader One/);
 assert.match(app.innerHTML,/Leader Two/);
 assert.match(app.innerHTML,/Member Two/);
 assert.doesNotMatch(app.innerHTML,/Other Phase Head/);
 c.D.me=users[2];
 c.teamFlowHome();
 assert.match(app.innerHTML,/My team/);
 assert.match(app.innerHTML,/Member One/);
 assert.doesNotMatch(app.innerHTML,/Leader Two|Member Two|Other Phase Head|onclick/);
}
