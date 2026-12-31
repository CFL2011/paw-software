// Validate the complete draft before mutating a roster. Existing work is never replaced.
export function addTeamRoster(s, payload, uuid) {
 const bad=m=>{throw Object.assign(new Error(m),{status:400})};
 if(!['mission','during'].includes(payload.team)||!Array.isArray(payload.rows)||!payload.rows.length||payload.rows.length>300)bad('Choose a team and add 1–300 people.');
 if(payload.reviewed!==true)bad('Review the names, roles, leaders and calling groups first.');
 if(payload.expectedMembers!==undefined&&(!Number.isInteger(payload.expectedMembers)||payload.expectedMembers<1||payload.rows.filter(r=>r.role==='member').length!==payload.expectedMembers||payload.rows.filter(r=>r.role==='leader').length!==1))bad('Fill all selected members before creating the team.');
 if(payload.expectedGroups!==undefined){const groups=payload.expectedGroups;if(!Array.isArray(groups)||!groups.length||groups.some(g=>!g||typeof g!=='object')||groups.length!==payload.rows.filter(r=>r.role==='leader').length||new Set(groups.map(g=>g.leaderRef)).size!==groups.length||groups.some(g=>!Number.isInteger(g.members)||g.members<1||!payload.rows.some(r=>r.role==='leader'&&r.ref===g.leaderRef)||payload.rows.filter(r=>r.role==='member'&&r.leader===g.leaderRef).length!==g.members)||groups.reduce((n,g)=>n+g.members,0)!==payload.rows.filter(r=>r.role==='member').length)bad('Fill every leader and all selected members before saving.');}
 if(payload.headId&&!s.users.some(u=>u.id===payload.headId&&u.active&&u.role==='head'&&(u.team==='both'||u.team===payload.team)))bad('Select an active ICL Head for this team.');
 const norm=v=>String(v||'').trim().replace(/\s+/g,' '),key=v=>norm(v).toLowerCase();
 const pending=[],refs=new Map(),seen=new Set();
 for(const row of payload.rows){
  const name=norm(row.name),ref=norm(row.ref),email=norm(row.email).toLowerCase(),phone=norm(row.phone);
  if(!ref||refs.has(ref)||!name||name.length>100||!/[a-z]/i.test(name)||[...name].some(c=>/\p{L}/u.test(c)&&!/\p{Script=Latin}/u.test(c)))bad('Use a unique row and an English name for every person.');
  if((payload.expectedMembers!==undefined||payload.expectedGroups!==undefined)&&(!phone||!norm(row.country)))bad('Every selected member and leader needs a phone and country.');
  if(!['leader','member'].includes(row.role)||!['india','international'].includes(row.region))bad('Select Leader/Member and India/International for every person.');
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))bad('Check the Login Email.');
  if(phone&&!/^\+?[\d ()-]{7,25}$/.test(phone))bad('Check the phone number; leave uncertain numbers blank.');
  const sig=row.role+'|'+key(name);if(seen.has(sig))bad('Duplicate name and role in this draft: '+name);seen.add(sig);
  const matches=s.users.filter(u=>u.team===payload.team&&u.role===row.role&&key(u.name)===key(name));
  if(matches.length>1)bad('More than one saved person matches this name. Review Team & roles: '+name);if(matches.some(u=>!u.active))bad('This person was removed. Open Removed teams / members and Restore first: '+name);
  const country=norm(row.country);if(country.length>100||(country&&((country==='India')!==(row.region==='india'))))bad('Check country and calling group: '+name);
  const old=matches[0],person={id:old?.id||uuid(),name,email,phone,country,role:row.role,team:payload.team,region:row.region,leader:'',active:true};
  if(payload.headId&&person.role==='leader'){
   if(old?.headId&&old.headId!==payload.headId)bad('This leader already has another ICL Head.');
   person.headId=payload.headId;
  }
  refs.set(ref,person);pending.push({row,old,person});
 }
 const emailKeys=new Map();
 for(const {row,old,person} of pending){
  if(person.role==='member'){
   const leader=refs.get(norm(row.leader))||s.users.find(u=>u.id===row.leader&&u.active&&u.team===payload.team&&u.role==='leader');
   if(!leader||leader.role!=='leader')bad('Choose the correct Leader for '+person.name);
   if(leader.region!==person.region)bad('Leader and member calling groups must match: '+person.name);
   person.leader=leader.id;
  }
  if(old&&(old.leader!==person.leader&&person.role==='member'||old.region!==person.region))bad('This person already exists with another leader/group. Use Edit or Transfer: '+person.name);
  if(person.email){
   const sameName=key(person.name),draftName=emailKeys.get(person.email);
   const conflict=s.users.some(u=>u.active&&u.id!==old?.id&&key(u.email)===person.email&&
    (!['head','leader','member'].includes(u.role)||key(u.name)!==sameName));
   if(conflict||(draftName&&draftName!==sameName))bad('Check the name for this existing staff login: '+person.name);
   emailKeys.set(person.email,sameName);
  }
 }
 let added=0,linked=0;for(const {old,person} of pending)if(!old){s.users.push(person);added++}else if(person.headId&&!old.headId){old.headId=person.headId;linked++}
 return {added,...(linked?{linked}:{}),skipped:pending.length-added};
}
