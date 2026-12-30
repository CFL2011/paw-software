import {personalityScoreCard} from './personality-result.js';
export const teamUI=String.raw`${personalityScoreCard.toString()}
// Validate imported login rows without creating accounts or granting permissions.
function rosterEmailRows(rows,users,phase){
 const key=value=>String(value??'').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
 const seen=new Map();
 return rows.map(row=>{
  const name=key(row.name),email=key(row.email),role=key(row.role).replace(/^icl /,'');
  const team=key(row.team||phase);
  const invalid=error=>({...row,email,memberId:'',error});
  if(!name||!['head','leader','member'].includes(role)||!['mission','during','both'].includes(team))return invalid('Check name, role and team');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return invalid('Invalid email');
  const matches=users.filter(u=>u.active&&key(u.name)===name&&u.role===role&&(u.team==='both'||u.team===team));
  if(matches.length!==1)return invalid('Expected one matching team member');
  const user=matches[0];
  if((user.email&&key(user.email)!==email)||users.some(u=>key(u.email)===email&&key(u.name)!==name))return invalid('Check the existing account');
  if(seen.has(email)&&seen.get(email)!==name)return invalid('Email belongs to another person');
  seen.set(email,name);
  return {...row,email,role,team,memberId:user.id,error:''};
 });
}
function easyHindi(value){
 let text=String(value??'');
 const replacements=[
  ['अपनी Personality को जानने के बाद आपने अपने और दूसरों के बारे में क्या नया समझा','Personality समझने के बाद अपने और दूसरों के बारे में क्या नया जाना'],
  ['अपनी Personality को जानने के बाद अपने और दूसरों के बारे में क्या नया समझा','Personality समझने के बाद अपने और दूसरों के बारे में क्या नया जाना'],
  ['जिन लोगों ने आपको PAW करने के लिए प्रेरित किया','जिन लोगों ने आपको PAW करने के लिए हिम्मत दी'],
  ['आवंटित','दिया गया'],['आवंटन','बांटना'],['जिम्मेदारी','भूमिका'],['प्रगति','काम की स्थिति'],
  ['सारांश','जानकारी'],['विवरण','जानकारी'],['परिणाम','नतीजा'],['स्थिति','हालत'],['आवश्यक','ज़रूरी'],
  ['महत्वपूर्ण','ज़रूरी'],['कमज़ोरियाँ','कमियाँ'],['कमज़ोरी','कमी'],['स्वीकार','मानना'],
  ['पंजीकृत','Registered'],['संपर्क','Contact'],['अनुमति','इजाज़त'],['सत्यापित','जाँचा हुआ'],
  ['पुष्टि','पक्का'],['निर्धारित','तय'],['चयन','चुनना'],['निष्क्रिय','बंद'],['सक्रिय','चालू'],
  ['प्रस्तुत','भेजें'],['प्रक्रिया','तरीका'],['मार्गदर्शन','मदद'],['वैकल्पिक','जरूरत हो तो'],
  ['सौंपा गया','दिया गया'],['सौंपे गए','दिए गए'],['सिर्फ','केवल'],['दोबारा','फिर'],['तुरंत','अभी']
 ];
 for(const [from,to] of replacements)text=text.split(from).join(to);
 return text;
}
function simplifyHindiPage(){
 if(typeof document==='undefined'||typeof easyHindi!=='function')return;
 let isHindi=typeof lang!=='undefined'&&lang==='hi';
 try{isHindi=isHindi||(typeof participantLanguage!=='undefined'&&participantLanguage==='hi')}catch{}
 if(!isHindi)return;
 const root=document.getElementById('app');
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;while(node=walker.nextNode())node.nodeValue=easyHindi(node.nodeValue);
}
function scoreReportText(section){return section?.innerText?.trim()||''}
function scoreWhatsAppNumber(value){const digits=String(value||'').replace(/\D/g,'');if(digits.length===10)return '91'+digits;if(digits.length>=8&&digits.length<=15)return digits;return ''}
function downloadPersonalityScore(button){const section=button?.closest('.score-report');if(!section)return;const copy=section.cloneNode(true);copy.querySelector('.score-actions')?.remove();const html='<!doctype html><html><meta charset="utf-8"><title>PAW Personality Score</title><style>body{font:16px system-ui;color:#142136;padding:24px}table{border-collapse:collapse;width:100%;max-width:700px}th,td{border:1px solid #dce4ee;padding:9px;text-align:left}tfoot{background:#142136;color:#fff}</style>'+copy.outerHTML+'</html>';const blob=new Blob([html],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download='PAW-Personality-Score.html';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function sharePersonalityScore(button){const section=button?.closest('.score-report'),number=scoreWhatsAppNumber(button?.dataset.phone);if(!section||!number){toast(at('WhatsApp માટે મોબાઇલ નંબર જરૂરી છે.','WhatsApp के लिए मोबाइल नंबर चाहिए।','A mobile number is needed for WhatsApp.'));return}const message=scoreReportText(section),url='https://wa.me/'+number+'?text='+encodeURIComponent(message);window.open(url,'_blank','noopener,noreferrer')}
let manualTeams=[];
let teamBuildMode='manual',manualStep=1,manualLeader={name:'',phone:'',country:'India'},manualMembers=[],manualCount=1;
const teamCountryCodes='AF AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BR BN BG BF BI KH CM CA CV KY CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PL PT PR QA RE RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA SS ES LK SD SR SZ SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TC TV UG UA AE GB US UY UZ VU VE VN VG VI YE ZM ZW'.split(' ');
function teamCountries(){const display=new Intl.DisplayNames(['en'],{type:'region'});return [...new Set(teamCountryCodes.map(c=>display.of(c)))].sort((a,b)=>a.localeCompare(b))}
function teamCountrySelect(value,change,label){return '<select required aria-label="'+esc(label)+'" onchange="'+change+'">'+teamCountries().map(c=>'<option '+(c===value?'selected':'')+' value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select>'}
function teamManualRegion(country){return country==='India'?'india':'international'}
function chooseTeamMode(mode){if(teamOcrBusy)return;teamBuildMode=mode;teamBuilder()}
function teamModeButtons(){return '<div class="toolbar"><button class="'+(teamBuildMode==='manual'?'':'ghost')+'" onclick="chooseTeamMode(\'manual\')">'+at('હાથેથી ટીમ બનાવો','खुद टीम बनाएं','Create manually')+'</button><button class="'+(teamBuildMode==='photo'?'':'ghost')+'" onclick="chooseTeamMode(\'photo\')">'+at('ફોટોમાંથી ટીમ બનાવો','फोटो से टीम बनाएं','Create from image')+'</button></div>'}
function teamBuilder(){if(!teamDraftIsCurrent())return;if(teamBuildMode==='photo'){photoTeamBuilder();return}manualTeamBuilder()}
function manualTeamBuilder(){
 let body='<h2>'+at('નવી ટીમ બનાવો','नई टीम बनाएं','Create a team')+'</h2>'+teamDraftDestination()+teamModeButtons()+'<p class="notice">'+[at('૧. Leaderની વિગતો','१. Leader की जानकारी','1. Leader details'),at('૨. Members ઉમેરો','२. Members जोड़ें','2. Add members'),at('૩. ટીમ Confirm કરો','३. टीम Confirm करें','3. Confirm team')].map((s,i)=>i+1===manualStep?'<b>'+s+'</b>':s).join(' → ')+'</p>';
 if(manualTeams.length)body+='<p role="status">'+manualTeams.length+' '+at('Leaders તૈયાર છે · હજી Save નથી થયા','Leaders तैयार हैं · अभी Save नहीं हुए','leaders prepared · not saved yet')+'</p>';
 if(manualStep===1){body+='<form id="manualLeaderForm"><label>'+at('Leaderનું નામ (English)','Leader का नाम (English)','Leader name (English)')+'<input name="name" required maxlength="100" value="'+esc(manualLeader.name)+'" oninput="manualLeader.name=this.value"></label><label>'+at('Leaderનો ફોન નંબર','Leader का फोन नंबर','Leader phone number')+'<input name="phone" type="tel" required maxlength="25" value="'+esc(manualLeader.phone)+'" oninput="manualLeader.phone=this.value"></label><label>Country'+teamCountrySelect(manualLeader.country,'manualLeader.country=this.value','Leader country')+'</label><button>'+at('આગળ: Members ઉમેરો','आगे: Members जोड़ें','Next: add members')+' →</button></form>'}
 else if(manualStep===2){body+='<h3>'+at('Leader','Leader','Leader')+': '+esc(manualLeader.name)+'</h3><form id="manualCountForm"><label>'+at('આ Leaderની ટીમમાં કેટલા ICL Members રાખવા છે?','इस Leader की टीम में कितने ICL Members रखने हैं?','How many ICL members will this leader have?')+'<input name="count" type="number" min="1" max="299" required oninput="manualCount=Number(this.value)" onchange="setManualCount(Number(this.value))" value="'+manualCount+'"></label><button class="ghost">'+at('વિગતો ભરવાના ખાના ખોલો','जानकारी के खाने खोलें','Show member fields')+'</button></form><form id="manualMembersForm">'+manualMembers.map((m,i)=>'<section class="card" style="margin:14px 0;padding:16px"><h3>ICL Member '+(i+1)+'</h3><label>'+at('નામ (English)','नाम (English)','Name (English)')+'<input required maxlength="100" aria-label="Member '+(i+1)+' name" value="'+esc(m.name)+'" oninput="manualMembers['+i+'].name=this.value"></label><label>'+at('ફોન નંબર','फोन नंबर','Phone number')+'<input required type="tel" maxlength="25" aria-label="Member '+(i+1)+' phone" value="'+esc(m.phone)+'" oninput="manualMembers['+i+'].phone=this.value"></label><label>Country'+teamCountrySelect(m.country,'manualMembers['+i+'].country=this.value','Member '+(i+1)+' country')+'</label></section>').join('')+'<div class="toolbar"><button type="button" class="ghost" onclick="manualStep=1;teamBuilder()">← '+at('પાછળ','पीछे','Back')+'</button>'+(manualMembers.length?'<button>'+at('આગળ: ટીમ ચકાસો','आगे: टीम जांचें','Next: review team')+' →</button>':'')+'</div></form>'}
 else{body+=manualQueuedTeams()+'<h3>'+at('Leader','Leader','Leader')+': '+esc(manualLeader.name)+'</h3><p>'+esc(manualLeader.phone)+' · '+esc(manualLeader.country)+'</p><h3>'+manualMembers.length+' ICL Members</h3>'+manualMembers.map((m,i)=>'<p style="padding:12px;background:#f1f5f9;border-radius:8px"><b>'+(i+1)+'. '+esc(m.name)+'</b><br>'+esc(m.phone)+' · '+esc(m.country)+'</p>').join('')+'<p class="small">'+at('બધા Members આપમેળે ઉપરના Leaderની ટીમમાં રહેશે.','सभी Members ऊपर दिए Leader की टीम में रहेंगे।','All members will be linked to the leader shown above.')+'</p><div class="toolbar"><button class="ghost" onclick="manualStep=2;teamBuilder()">← '+at('વિગતો સુધારો','जानकारी सुधारें','Edit details')+'</button><button class="ghost" onclick="queueManualTeam()">＋ '+at('બીજો Leader અને Members ઉમેરો','दूसरे Leader और Members जोड़ें','Add another Leader and Members')+'</button><button id="confirmManualTeam" onclick="confirmManualTeam()">'+at('Confirm: ટીમ બનાવો','Confirm: टीम बनाएं','Confirm: create team')+'</button></div>'}
 body+='<p id="teamSaveError" role="alert" hidden style="color:#a32424"></p>';modal(body);$('modal').style.maxWidth='720px';
 if(manualStep===1)$('manualLeaderForm').onsubmit=e=>{e.preventDefault();manualLeaderNext()};
 if(manualStep===2){$('manualCountForm').onsubmit=e=>{e.preventDefault();setManualCount(Number(new FormData(e.target).get('count')))};$('manualMembersForm').onsubmit=e=>{e.preventDefault();manualMembersNext()}}
}
function manualPersonError(p){if(!String(p.name||'').trim()||!/[a-z]/i.test(p.name)||[...p.name].some(c=>/\p{L}/u.test(c)&&!/\p{Script=Latin}/u.test(c)))return at('નામ Englishમાં ભરો.','नाम English में भरें।','Enter the name in English.');if(!/^\+?[\d ()-]{7,25}$/.test(String(p.phone||'').trim()))return at('સાચો ફોન નંબર ભરો.','सही फोन नंबर भरें।','Enter a valid phone number.');if(!teamCountries().includes(p.country))return at('Country પસંદ કરો.','Country चुनें।','Choose a country.');return ''}
function manualLeaderNext(){const error=manualPersonError(manualLeader);if(error){toast(error);return false}manualStep=2;if(!manualMembers.length)setManualCount(manualCount);else teamBuilder();return true}
function setManualCount(count){if(!Number.isInteger(count)||count<1||count>299){toast(at('૧ થી ૨૯૯ Members પસંદ કરો.','१ से २९९ Members चुनें।','Choose 1–299 members.'));return false}if(count<manualMembers.length&&manualMembers.slice(count).some(m=>m.name||m.phone)&&!confirm(at('વધારાના ભરેલા Membersના ખાના કાઢવા છે?','अतिरिक्त भरे हुए Member हटाएं?','Remove the extra filled member fields?')))return false;manualCount=count;manualMembers=Array.from({length:count},(_,i)=>manualMembers[i]||{name:'',phone:'',country:manualLeader.country});teamBuilder();return true}
function manualMembersNext(){if(!Number.isInteger(manualCount)||manualCount<1||manualMembers.length!==manualCount){toast(at('પસંદ કરેલા બધા Membersના ખાના ખોલીને વિગતો ભરો.','चुने हुए सभी Members की जानकारी भरें।','Fill all selected member details.'));return false}if(manualPersonError(manualLeader)){toast(manualPersonError(manualLeader));return false}if(!manualMembers.length)return false;for(let i=0;i<manualMembers.length;i++){const error=manualPersonError(manualMembers[i]);if(error){toast('Member '+(i+1)+': '+error);return false}if(teamManualRegion(manualMembers[i].country)!==teamManualRegion(manualLeader.country)){toast(at('India અને International માટે અલગ Leaderની ટીમ બનાવો.','India और International के लिए अलग Leader की टीम बनाएं।','Create separate leader teams for India and International members.'));return false}}const names=manualMembers.map(m=>m.name.trim().toLowerCase());if(new Set(names).size!==names.length){toast(at('એક જ Memberનું નામ બે વખત છે.','एक Member का नाम दो बार है।','A member name is repeated.'));return false}manualStep=3;teamBuilder();return true}
function manualGroups(){return [...manualTeams,{leader:{...manualLeader},members:manualMembers.map(m=>({...m}))}]}
function manualQueuedTeams(){return manualTeams.length?'<h3>'+at('હજુ Save નથી થયા · તૈયાર Leaders','अभी Save नहीं हुए · तैयार Leaders','Not saved yet · prepared leaders')+'</h3>'+manualTeams.map((g,i)=>'<details><summary>'+esc(g.leader.name)+' · '+g.members.length+' Members</summary><p>'+g.members.map(m=>esc(m.name)).join(', ')+'</p><button class="ghost" onclick="editQueuedManualTeam('+i+')">Edit</button><button class="ghost" onclick="manualTeams.splice('+i+',1);teamBuilder()">Remove</button></details>').join(''):''}
function queueManualTeam(){
 if(!teamDraftIsCurrent()||!manualMembersNext())return false;
 if(manualGroups().reduce((n,g)=>n+1+g.members.length,0)>=300){toast('Save this draft before adding more people. Maximum 300 per save.');return false}
 manualTeams.push({leader:{...manualLeader},members:manualMembers.map(m=>({...m}))});manualLeader={name:'',phone:'',country:'India'};manualMembers=[];manualCount=1;manualStep=1;teamBuilder();return true;
}
function editQueuedManualTeam(index){if(!manualTeams[index]||!manualMembersNext())return;const current={leader:{...manualLeader},members:manualMembers.map(m=>({...m}))},selected=manualTeams.splice(index,1)[0];manualTeams.push(current);manualLeader={...selected.leader};manualMembers=selected.members.map(m=>({...m}));manualCount=manualMembers.length;manualStep=1;teamBuilder()}
function manualTeamRows(){return manualGroups().flatMap(g=>{const leaderRef=teamRef();return [{...g.leader,ref:leaderRef,role:'leader',region:teamManualRegion(g.leader.country),leader:''},...g.members.map(m=>({...m,ref:teamRef(),role:'member',region:teamManualRegion(m.country),leader:leaderRef}))]})}
async function confirmManualTeam(){
 if(!teamDraftIsCurrent()||manualStep!==3||teamOcrBusy||!manualMembersNext())return false;
 const button=$('confirmManualTeam');if(button?.disabled)return false;if(button)button.disabled=true;
 const rows=manualTeamRows(),groups=rows.filter(r=>r.role==='leader').map(l=>({leaderRef:l.ref,members:rows.filter(r=>r.role==='member'&&r.leader===l.ref).length}));
 try{const ok=await save('teamRoster',{team:teamDraftTeam,rows,reviewed:true,expectedGroups:groups,...(groups.length===1?{expectedMembers:manualCount}:{})});if(ok){manualTeams=[];manualStep=1;manualLeader={name:'',phone:'',country:'India'};manualMembers=[];manualCount=1;if(teamDraftIsCurrent())modal('<h2>'+at('ટીમ સાચવાઈ ગઈ','टीम Save हो गई','Team saved')+'</h2>'+teamDraftDestination()+'<p>'+groups.length+' Leaders · '+rows.filter(r=>r.role==='member').length+' Members</p><button onclick="openTeamBuilder()">＋ '+at('બીજો Leader અને Members ઉમેરો','दूसरे Leader और Members जोड़ें','Add another Leader and Members')+'</button> <button class="ghost" onclick="document.getElementById(\'modal\').close()">'+at('સાચવેલી ટીમ જુઓ','Save की हुई टीम देखें','View saved team')+'</button>')}return ok}finally{if(button)button.disabled=false}
}

let teamDraft=[],teamDraftBatch='main',teamDraftTeam='mission',teamPhotoURL='',teamOcrBusy=false,teamDraftSeq=0,teamOcrPromise=null;
function teamRef(){return 'draft-'+(++teamDraftSeq)}
let teamCreationBatch=null;
function canCreateTeam(){return owner()&&!previewRole&&view==='contacts'&&['mission','during'].includes(team)}
function teamCreationButton(){
 if(!owner()||previewRole||view!=='contacts')return '';
 if(!canCreateTeam())return '<p class="team-create-row small">'+at('ટીમ બનાવવા ઉપર Mission અથવા During પસંદ કરો.','टीम बनाने के लिए ऊपर Mission या During चुनें।','Select Mission or During above to create a team.')+'</p>';
 return '<div class="team-create-row"><button class="ghost" onclick="openTeamBuilder()">＋ '+at('ટીમ બનાવો','टीम बनाएं','Create team')+' · '+tn(team)+'</button></div>';
}
function teamDraftDestination(){
 return '<p class="notice">'+at('આ બૅચ અને ટીમમાં સેવ થશે','इस बैच और टीम में सेव होगा','Save to')+' <strong>'+esc(D.batchName||'PAW 29')+' · '+tn(teamDraftTeam)+'</strong></p>';
}
function teamDraftIsCurrent(){return canCreateTeam()&&activeBatch===teamDraftBatch&&team===teamDraftTeam}
function openTeamBuilder(){if(!canCreateTeam()||teamOcrBusy)return;manualTeams=[];teamDraft=[];teamBuildMode='manual';manualStep=1;manualLeader={name:'',phone:'',country:'India'};manualMembers=[];manualCount=1;teamDraftBatch=activeBatch;teamDraftTeam=team;if(teamPhotoURL)URL.revokeObjectURL(teamPhotoURL);teamPhotoURL='';teamBuilder()}
function photoTeamBuilder(){
 if(!teamDraftIsCurrent())return;
 modal('<h2>'+at('ફોટોમાંથી ટીમ બનાવો','फोटो से टीम बनाएं','Create team from image')+'</h2>'+teamDraftDestination()+teamModeButtons()+'<p>'+at('ફોટો નાખો, યાદી ચકાસો અને ટીમ સાચવો.','फोटो डालें, सूची जांचें और टीम सेव करें।','Upload a team screenshot and review the draft before saving.')+'</p><label>'+at('ટીમનો Screenshot','टीम का Screenshot','Team screenshot')+'<input type="file" accept="image/png,image/jpeg,image/webp" onchange="readTeamImage(this.files[0])" '+(teamOcrBusy?'disabled':'')+'></label><p class="small">'+at('English નામવાળો સ્પષ્ટ ફોટો નાખો. ફોટો તમારા Browserમાં જ વાંચાય છે; સાચવાતો નથી.','English नाम वाला साफ फोटो डालें। फोटो Browser में पढ़ा जाता है; सेव नहीं होता।','Use a clear screenshot with English names. The image is read in your browser and is not stored.')+'</p><p id="teamSaveError" role="alert" hidden style="color:#a32424"></p><p id="teamOcrStatus" role="status" aria-live="polite"></p>'+(teamPhotoURL?'<details><summary>'+at('અપલોડ કરેલો ફોટો જુઓ','अपलोड किया फोटो देखें','View uploaded image')+'</summary><img style="max-width:100%" alt="Uploaded team screenshot" src="'+esc(teamPhotoURL)+'"></details>':'')+'<div id="teamDraftRows"></div><label><input type="checkbox" id="teamReviewed"> '+at('બૅચ, ટીમ, નામ, Leader–Member અને કૉલિંગ ગ્રુપ ચકાસ્યાં છે.','बैच, टीम, नाम, Leader–Member और कॉलिंग ग्रुप जांच लिए हैं।','I checked the batch, phase, names, leader/member links and calling groups.')+'</label><button id="saveTeamDraft" '+(teamOcrBusy||!teamDraft.length?'disabled':'')+' onclick="saveTeamDraft()">'+at('આખી ટીમ સાચવો','पूरी टीम सेव करें','Save whole team')+'</button><p class="small">'+at('આ પસંદ કરેલી Batchની ટીમ છે. જૂની ટીમ કે Calls કાઢી નહીં નાખે. Login access આપમેળે શરૂ નહીં થાય.','यह चुने हुए Batch की टीम है। पुराने Calls या टीम नहीं हटेंगे। Login access अपने आप शुरू नहीं होगा।','For the selected batch only. Existing people and calls stay intact. This does not activate login access.')+'</p><details><summary>'+at('હાલની ટીમમાં ફેરફાર','वर्तमान टीम में बदलाव','Edit the existing team')+'</summary>'+D.users.filter(u=>u.active&&u.team===teamDraftTeam&&['leader','member'].includes(u.role)).map(u=>'<p>'+esc(u.name)+' · '+role[u.role]+' <button class="ghost" onclick="editUser(\''+esc(u.id)+'\')">Edit</button></p>').join('')+'</details>');
 renderTeamDraft();
}
function addTeamDraftRow(role){if(teamOcrBusy)return;if($('teamReviewed'))$('teamReviewed').checked=false;const leader=teamDraft.find(x=>x.role==='leader');teamDraft.push({ref:teamRef(),role,name:'',phone:'',email:'',region:leader?.region||'india',leader:role==='member'?leader?.ref||'':''});renderTeamDraft()}
function setTeamDraft(i,key,value){if(!teamDraft[i])return;teamDraft[i][key]=value;if(key==='leader'){const l=teamDraft.find(x=>x.ref===value)||D.users.find(x=>x.id===value);if(l)teamDraft[i].region=l.region||'india'}if(key==='region'&&teamDraft[i].role==='leader')teamDraft.filter(x=>x.leader===teamDraft[i].ref).forEach(x=>x.region=value);if($('teamReviewed'))$('teamReviewed').checked=false;if(key==='role'&&value==='leader')teamDraft[i].leader='';if(['role','name','region','leader'].includes(key))renderTeamDraft()}
function removeTeamDraft(i){teamDraft.splice(i,1);if($('teamReviewed'))$('teamReviewed').checked=false;renderTeamDraft()}
function renderTeamDraft(){
 const saveButton=$('saveTeamDraft');
 if(saveButton)saveButton.disabled=teamOcrBusy||!teamDraft.length;
 const leaders=[...teamDraft.filter(x=>x.role==='leader').map(x=>({id:x.ref,name:x.name||'New Leader'})),...D.users.filter(u=>u.active&&u.team===teamDraftTeam&&u.role==='leader')];
 $('teamDraftRows').innerHTML='<p><b>'+teamDraft.filter(x=>x.role==='leader').length+' Leaders · '+teamDraft.filter(x=>x.role==='member').length+' Members · '+teamDraft.length+' total rows</b></p><div class="row"><button type="button" class="ghost" onclick="addTeamDraftRow(\'leader\')" '+(teamOcrBusy?'disabled':'')+'>＋ '+at('Leader ઉમેરો','Leader जोड़ें','Add Leader')+'</button><button type="button" class="ghost" onclick="addTeamDraftRow(\'member\')" '+(teamOcrBusy?'disabled':'')+'>＋ '+at('Member ઉમેરો','Member जोड़ें','Add Member')+'</button></div><p class="small">'+at('બધી વાંચાયેલી rows નીચે છે. શંકાસ્પદ વિગતો ચકાસો; ખૂટતાં નામ ઉમેરો.','सभी पढ़ी गई rows नीचे हैं। चिन्हित जानकारी जांचें और छूटे नाम जोड़ें।','All recognized rows are shown below. Check flagged details and add any names the image reader missed.')+'</p>'+(teamDraft.length?'<div class="tablewrap" style="max-height:none"><table><thead><tr><th>Sr. No.</th><th>Name (English)</th><th>Role</th><th>Leader</th><th>Calling group</th><th>Phone (optional)</th><th></th></tr></thead><tbody>'+teamDraft.map((r,i)=>'<tr><td>'+(i+1)+'</td><td><input aria-label="Name row '+(i+1)+'" maxlength="100" value="'+esc(r.name)+'" onchange="setTeamDraft('+i+',\'name\',this.value)">'+(r.ocrReview?'<p class="small" role="note">⚠ '+esc(r.ocrReview)+'</p>':'')+'</td><td><select aria-label="Role row '+(i+1)+'" onchange="setTeamDraft('+i+',\'role\',this.value)">'+['leader','member'].map(v=>'<option value="'+v+'" '+(r.role===v?'selected':'')+'>'+role[v]+'</option>').join('')+'</select></td><td>'+(r.role==='member'?'<select aria-label="Leader row '+(i+1)+'" onchange="setTeamDraft('+i+',\'leader\',this.value)"><option value="">Choose Leader</option>'+leaders.map(l=>'<option value="'+esc(l.id)+'" '+(r.leader===l.id?'selected':'')+'>'+esc(l.name)+'</option>').join('')+'</select>':'—')+'</td><td><select aria-label="Calling group row '+(i+1)+'" onchange="setTeamDraft('+i+',\'region\',this.value)">'+['india','international'].map(v=>'<option value="'+v+'" '+(r.region===v?'selected':'')+'>'+regionName(v)+'</option>').join('')+'</select></td><td><input aria-label="Phone row '+(i+1)+'" value="'+esc(r.phone)+'" onchange="setTeamDraft('+i+',\'phone\',this.value)"></td><td><button class="ghost" aria-label="Remove row '+(i+1)+'" onclick="removeTeamDraft('+i+')">×</button></td></tr>').join('')+'</tbody></table></div>':'<p>'+at('ટીમનો ફોટો ઉમેરો.','टीम का फोटो डालें।','Upload a team screenshot.')+'</p>');
}
function ocrTeamName(text){
 const name=text.replace(/^\d+[.)]\s+/,'').replace(/^[\s|\[\]]+|[\s|\[\]]+$/g,'');
 return /^[\p{Script=Latin}][\p{Script=Latin}.'’ -]*$/u.test(name)&&
  name.replace(/[^\p{Script=Latin}]/gu,'').length>=3&&!/^([a-z])\1{2,}$/i.test(name)?name:'';
}
function rosterFromOcr(tsv){
 const words=String(tsv||'').split('\n').slice(1).map(l=>l.split('\t')).filter(a=>a[0]==='5'&&a[11]?.trim()).map(a=>({x:+a[6],y:+a[7],w:+a[8],h:+a[9],confidence:+a[10],text:a.slice(11).join('\t').trim()}));
 const xs=words.filter(w=>/^name$/i.test(w.text)).map(w=>w.x+w.w/2).sort((a,b)=>a-b),centres=[];
 for(const x of xs)if(!centres.some(c=>Math.abs(c-x)<60))centres.push(x);
 const cuts=centres.slice(0,-1).map((c,i)=>c+.68*(centres[i+1]-c)),columns=Array.from({length:cuts.length+1},()=>[]);
 for(const w of words){let col=0;while(col<cuts.length&&w.x+w.w/2>cuts[col])col++;columns[col].push(w)}
 // OCR may wrap a group label onto its own line or read capital I as l/1.
 const internationalPattern=/\b[il1]nternat[i1l]ona[l1i]\b/ig;
 const stripGroup=text=>String(text||'').replace(internationalPattern,'').replace(/[()]/g,'').trim();
 const groupLabel=text=>{const value=String(text||'').replace(/[()|:—-]/g,' ').trim();return /^[il1]nternat[i1l]ona[l1i]$/i.test(value)?'international':/^india$/i.test(value)?'india':null};
 const rows=[],header=text=>/^name(?:\s+(?:mobile|phone)(?:\s+(?:number|no\.?))?)?$/i.test(stripGroup(text));
 for(const column of columns){
  const lines=[];
  for(const word of column.sort((a,b)=>a.y-b.y||a.x-b.x)){
   let line=lines.find(x=>Math.abs(x.y-(word.y+word.h/2))<Math.max(5,word.h*.45));
   if(!line){line={y:word.y+word.h/2,words:[]};lines.push(line)}
   line.words.push(word);
  }
  const text=lines.sort((a,b)=>a.y-b.y).map(line=>line.words.sort((a,b)=>a.x-b.x).map(w=>w.text).join(' '));
  let leader=null,hasPhoneColumn=false,pendingGroup=null,memberCount=0;
  for(let i=0;i<text.length;i++){
   const line=text[i];
   if(header(line))continue;
   const label=groupLabel(line);
   if(label){
    // A label immediately below the table header describes this empty team.
    if(leader&&memberCount===0&&header(text[i-1]||'')){leader.region=label;pendingGroup=null}
    else pendingGroup=label;
    continue;
   }
   const wrappedGroup=groupLabel(text[i+1]),headerIndex=i+(wrappedGroup?2:1);
   if(header(text[headerIndex]||'')){
    leader=null;
    if(/^PAW\b|calling team|session team/i.test(line))continue;
    const international=/\b[il1]nternat[i1l]ona[l1i]\b/i.test(line)||wrappedGroup==='international'||(!wrappedGroup&&pendingGroup==='international');
    const name=ocrTeamName(stripGroup(line).replace(/\+?\d[\d ()-]{6,}/g,''));
    if(!name)continue;
    hasPhoneColumn=/\b(?:phone|mobile)\b/i.test(text[headerIndex]);
    pendingGroup=null;memberCount=0;
    leader={ref:teamRef(),name,phone:'',email:'',role:'leader',region:international?'international':'india',leader:''};
    rows.push(leader);
    i=headerIndex;
    continue;
   }
   if(!leader)continue;
   const match=line.match(/\+?\d[\d ()-]{6,}\s*$/);
   const phone=match?match[0].replace(/[^\d+]/g,''):'';
   const name=ocrTeamName(match?line.slice(0,match.index):line);
   const validPhone=leader.region==='india'?/^(?:\+?91)?\d{10}$/.test(phone):/^\+?\d{8,15}$/.test(phone);
   if(!name)continue;
   const review=[];
   if(hasPhoneColumn&&!phone)review.push('Phone was not read; add it if available.');
   if(phone&&!validPhone)review.push('Phone needs checking: '+phone);
   if(lines[i].words.some(word=>word.confidence<75))review.push('Check this name against the image.');
   rows.push({ref:teamRef(),name,phone:validPhone?phone:'',email:'',role:'member',region:leader.region,leader:leader.ref,ocrReview:review.join(' '),ocrSource:line});
   memberCount++;
  }
 }
 return rows;
}
function removeOcrGrid(canvas,context){
 const {width,height}=canvas,frame=context.getImageData(0,0,width,height),pixels=frame.data;
 const ink=new Uint8Array(width*height);
 for(let pixel=0;pixel<ink.length;pixel++){
  const at=pixel*4;
  ink[pixel]=pixels[at]+pixels[at+1]+pixels[at+2]<405?1:0;
 }
 const cleanRuns=(lines,length,outerStep,innerStep,minRun)=>{
  for(let line=0;line<lines;line++){
   let start=0;
   for(let pos=0;pos<=length;pos++){
    if(pos<length&&ink[line*outerStep+pos*innerStep])continue;
    if(pos-start>=minRun)for(let n=start;n<pos;n++){
     const i=(line*outerStep+n*innerStep)*4;
     pixels[i]=pixels[i+1]=pixels[i+2]=255;
    }
    start=pos+1;
   }
  }
 };
 cleanRuns(height,width,width,1,Math.max(48,Math.round(width*.035)));
 cleanRuns(width,height,1,width,Math.max(36,Math.round(height*.035)));
 context.putImageData(frame,0,0);
}
const teamOcrPath='/ocr/v2';
function loadTeamOcr(){
 if(typeof globalThis.Tesseract?.createWorker==='function')return Promise.resolve(globalThis.Tesseract);
 if(!teamOcrPromise)teamOcrPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=teamOcrPath+'/tesseract.min.js';
  const fail=()=>{
   script.remove();
   reject(Error(at('ફોટો વાંચવાનું સાધન ખુલ્યું નથી. ફરી ફોટો પસંદ કરો અથવા Create manually વાપરો.','फोटो पढ़ने का टूल नहीं खुला। फोटो फिर चुनें या Create manually इस्तेमाल करें।','The image reader could not load. Choose the image again or use Create manually.')));
  };
  script.onload=()=>typeof globalThis.Tesseract?.createWorker==='function'?resolve(globalThis.Tesseract):fail();
  script.onerror=fail;
  document.head.appendChild(script);
 }).catch(error=>{teamOcrPromise=null;throw error});
 return teamOcrPromise;
}
async function readTeamImage(file){
 if(!teamDraftIsCurrent()||teamOcrBusy||!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){toast(at('PNG/JPG/WebP ફોટો 10 MB સુધીનો નાખો.','PNG/JPG/WebP फोटो 10 MB तक डालें।','Choose a PNG/JPG/WebP image up to 10 MB.'));return}
 if(teamDraft.length&&!confirm(at('હાલનો ન સાચવેલો Draft ફોટામાંથી ફરી બનાવવો છે?','मौजूदा बिना सेव Draft को फोटो से फिर बनाएं?','Replace the unsaved draft with this image?')))return;
 if(teamPhotoURL)URL.revokeObjectURL(teamPhotoURL);teamPhotoURL=URL.createObjectURL(file);teamOcrBusy=true;teamBuilder();let worker;
 try{const ocr=await loadTeamOcr();const status=m=>{if($('teamOcrStatus'))$('teamOcrStatus').textContent=m};status(at('ફોટો વાંચી રહ્યા છીએ… પહેલી વાર થોડો સમય લાગશે.','फोटो पढ़ रहे हैं… पहली बार थोड़ा समय लगेगा।','Reading image… the first load may take a moment.'));worker=await ocr.createWorker('eng',1,{workerPath:teamOcrPath+'/worker.min.js',corePath:teamOcrPath+'/tesseract-core-lstm.wasm.js',langPath:teamOcrPath,workerBlobURL:false,logger:m=>{if(m.status==='recognizing text')status(at('ફોટો વાંચી રહ્યા છીએ','फोटो पढ़ रहे हैं','Reading image')+' '+Math.round((m.progress||0)*100)+'%')}});let image=file;if(typeof createImageBitmap==='function'){const bitmap=await createImageBitmap(file);try{const scale=Math.min(3,Math.max(1,2100/bitmap.width),Math.max(1,Math.sqrt(16000000/(bitmap.width*bitmap.height))));const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);const context=canvas.getContext('2d');context.drawImage(bitmap,0,0,canvas.width,canvas.height);removeOcrGrid(canvas,context);image=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))||file}finally{bitmap.close()}}const result=await worker.recognize(image,{}, {tsv:true,text:true});if(!teamDraftIsCurrent())return;const rows=rosterFromOcr(result.data.tsv);if(!rows.length)throw Error(at('ટીમની ગોઠવણ વાંચી શકાઈ નથી. સ્પષ્ટ ફોટો નાખો અથવા જાતે ઉમેરો.','टीम नहीं पढ़ पाए। साफ फोटो डालें या खुद जोड़ें।','No team tables were recognized. Use a clearer screenshot or add people manually.'));teamDraft=rows;teamOcrBusy=false;teamBuilder();$('teamOcrStatus').textContent=at('Draft તૈયાર છે. ફોટા સાથે નામ અને ગોઠવણ ચકાસીને જ સાચવો.','Draft तैयार है। फोटो से नाम और टीम जांचकर सेव करें।','Draft ready. Check names, phone numbers and leader/member links against the image. Add any missing rows before saving.');
 }catch(e){teamOcrBusy=false;teamBuilder();if($('teamOcrStatus'))$('teamOcrStatus').textContent=e.message||'Image reading failed. Please retry or add people manually.'}finally{teamOcrBusy=false;if(worker)await worker.terminate()}
}
async function saveTeamDraft(){if(!teamDraftIsCurrent()||teamOcrBusy||!teamDraft.length)return;if(!$('teamReviewed').checked){toast(at('પહેલાં યાદી ચકાસીને ટિક કરો.','पहले सूची जांचकर टिक करें।','Check the draft and tick the review box first.'));return}const ok=await save('teamRoster',{team:teamDraftTeam,rows:teamDraft,reviewed:true});if(ok){teamDraft=[];if(teamPhotoURL)URL.revokeObjectURL(teamPhotoURL);teamPhotoURL=''}}
function editCallingHead(id){
 if(!owner())return;
 const head=id?D.users.find(u=>u.id===id&&u.role==='head'&&u.active):null;
 if(id&&!head)return;
 const scope=head?.team||team;
 modal('<h2>'+(head?at('ICL Head સુધારો','ICL Head बदलें','Edit ICL Head'):at('ICL Head ઉમેરો','ICL Head जोड़ें','Add ICL Head'))+'</h2><form id="callingHeadForm">'+
  '<label>'+at('નામ (English)','नाम (English)','Name (English)')+'<input name="name" required maxlength="100" value="'+esc(head?.name||'')+'"></label>'+
  '<label>'+at('લૉગિન ઈમેલ','लॉगिन ईमेल','Login email')+'<input name="email" type="email" maxlength="254" value="'+esc(head?.email||'')+'"></label>'+
  '<label>'+tr('ટીમ')+'<select name="team">'+[team,team==='mission'?'during':'mission','both'].map(t=>'<option value="'+t+'" '+(t===scope?'selected':'')+'>'+tn(t)+'</option>').join('')+'</select></label>'+
  '<button>'+tr('સાચવો')+'</button></form>');
 $('callingHeadForm').onsubmit=e=>{
  e.preventDefault();
  save('user',{user:{id:head?.id,role:'head',phone:head?.phone||'',...Object.fromEntries(new FormData(e.target))}});
 };
}

function staffLoginShareButton(id){
 if(!D.sharedLoginPublic||previewRole)return '';
 const target=encodeURIComponent(id).replace(/'/g,'%27');
 return ' <button class="ghost staff-share" type="button" onclick="openMemberAccount(decodeURIComponent(\''+target+'\'),false,true)">'+
  at('શેર કરો','शेयर करें','Share')+'</button>';
}
let teamRosterQuery='';
const expandedTeamIds=new Set();
function rememberTeamExpansion(element){if(!element.isConnected)return;const id=element.dataset.leaderId;if(element.open)expandedTeamIds.add(id);else expandedTeamIds.delete(id)}
function refreshSavedTeams(){const board=$('savedTeamBoard');if(board)board.outerHTML=savedTeamBoard()}
function teamActionsMenu(content){return '<details class="action-menu"><summary>'+at('વધુ','और','More')+'</summary><div class="action-menu-items">'+content+'</div></details>'}
function callingHeadControls(){
 const heads=D.users.filter(u=>u.active&&u.role==='head'&&(u.team===team||u.team==='both'));
 return '<div class="toolbar allocation-head-heading"><strong>ICL Heads ('+heads.length+')</strong><button class="ghost" onclick="editCallingHead()">＋ '+at('ICL Head ઉમેરો','ICL Head जोड़ें','Add ICL Head')+'</button></div>'+
  heads.map(head=>'<article class="allocation-head-row"><div class="allocation-person-info"><b>'+esc(head.name)+
   '</b><span class="allocation-team-badge">'+(head.team==='both'?at('બંને ટીમ','दोनों टीमें','Both teams'):tn(head.team))+'</span></div>'+
   '<div class="allocation-person-actions"><button class="ghost" onclick="editCallingHead(\''+esc(head.id)+'\')">Edit</button>'+
   teamActionsMenu('<button class="ghost" onclick="openMemberAccount(\''+esc(head.id)+'\')">Login</button>'+staffLoginShareButton(head.id))+'</div></article>').join('');
}

function savedTeamBoard(){
 if(!owner())return '';
 const people=D.users.filter(u=>u.active&&u.team===team),allLeaders=people.filter(u=>u.role==='leader'),allMembers=people.filter(u=>u.role==='member'),search=teamRosterQuery.trim().toLowerCase(),matches=p=>p.name.toLowerCase().includes(search),leaders=allLeaders.filter(l=>!search||matches(l)||allMembers.some(m=>m.leader===l.id&&matches(m))),members=allMembers.filter(m=>!search||matches(m)||allLeaders.some(l=>l.id===m.leader&&matches(l))),leaderIds=new Set(allLeaders.map(u=>u.id)),unlinked=members.filter(u=>!leaderIds.has(u.leader));
 const memberCards=list=>'<ul class="allocation-member-list">'+list.map(member=>{
  const id=esc(member.id);
  const region=regionName(callingRegion(member));
  const country=member.country&&!(callingRegion(member)==='india'&&/^india$/i.test(member.country.trim()))?member.country:'';
  const location=[region,country].filter(Boolean);
  const review=member.staffReview?.country?at('Country ચકાસવાનો બાકી','Country जांचना बाकी','Country review pending'):'';
  const capacity=member.declaredCallCapacity!=null?at('Form calls','फ़ॉर्म कॉल','Form calls')+' '+Number(member.declaredCallCapacity):'';
  return '<li class="allocation-member-card"><div class="allocation-person-info"><b>'+esc(member.name)+'</b>'+
   '<span class="allocation-member-phone" aria-label="'+at('ફોન નંબર','फोन नंबर','Phone number')+'">'+esc(member.phone||'—')+'</span></div>'+
   '<div class="allocation-member-meta"><span class="pill tone-blue">'+esc([...new Set(location)].join(' · '))+'</span>'+
   (review?'<span class="small">'+esc(review)+'</span>':'')+(capacity?'<span class="small">'+esc(capacity)+'</span>':'')+'</div>'+
   '<div class="allocation-person-actions"><button class="ghost" onclick="editSavedTeamPerson(\''+id+'\')">Edit</button>'+
   teamActionsMenu('<button class="ghost" onclick="openMemberAccount(\''+id+'\')">Login</button>'+staffLoginShareButton(member.id)+'<button class="ghost allocation-remove" onclick="removeSavedTeamMember(\''+id+'\')">'+at('દૂર કરો','हटाएं','Remove')+'</button>')+'</div></li>';
 }).join('')+'</ul>';
 return '<section class="card" id="savedTeamBoard"><h2>'+at('તમારી ટીમ · Leader અને તેમના ICL Members','आपकी टीम · Leader और उनके ICL Members','Your team · Leaders and their ICL members')+'</h2><p class="small">'+esc(D.batchName||'PAW 29')+' · '+tn(team)+' · '+allLeaders.length+' Leaders · '+allMembers.length+' ICL Members</p>'+callingHeadControls()+(search&&!leaders.length&&!unlinked.length?'<p role="status">'+at('આ નામ મળ્યું નથી.','यह नाम नहीं मिला।','No matching team or member.')+'</p>':leaders.length?'<div>'+leaders.map(l=>{const own=members.filter(m=>m.leader===l.id);return '<details class="saved-team" data-leader-id="'+esc(l.id)+'" '+(search||expandedTeamIds.has(l.id)?'open ':'')+'ontoggle="rememberTeamExpansion(this)"><summary><b>'+esc(l.name)+'</b><span class="allocation-leader-meta"><span>'+own.length+' '+(own.length===1?'ICL Member':'ICL Members')+'</span> <span class="pill tone-blue">'+esc(regionName(callingRegion(l)))+'</span></span></summary><div class="allocation-person-actions allocation-leader-actions"><button class="ghost" onclick="editSavedTeamPerson(\''+esc(l.id)+'\')">'+at('Leader સુધારો','Leader सुधारें','Edit leader')+'</button><button class="ghost" onclick="editSavedTeamPerson(null,\''+esc(l.id)+'\')">＋ Member</button>'+teamActionsMenu('<button class="ghost" onclick="openMemberAccount(\''+esc(l.id)+'\')">Login</button>'+staffLoginShareButton(l.id)+'<button class="ghost allocation-remove" onclick="removeSavedTeam(\''+esc(l.id)+'\')">'+at('આખી ટીમ દૂર કરો','पूरी टीम हटाएं','Remove team')+'</button>')+'</div>'+ (own.length?memberCards(own):'<p style="padding:12px">'+at('આ Leaderની ટીમમાં હજી Member ઉમેર્યા નથી.','इस Leader की टीम में अभी Member नहीं हैं।','No members added under this leader yet.')+'</p>')+'</details>'}).join('')+'</div>':'<p>'+at('હજી ટીમ બનાવી નથી. ઉપર “ટીમ બનાવો / ફોટો ઉમેરો”થી શરૂ કરો.','अभी टीम नहीं बनी है। ऊपर “टीम बनाएं / फोटो जोड़ें” से शुरू करें।','No team created yet. Start with “Create team” above.')+'</p>')+(unlinked.length?'<section class="allocation-unlinked"><h3>'+at('આ Members માટે Leader નક્કી કરવાના બાકી છે','इन Members के Leader चुनना बाकी है','These members still need a leader')+'</h3>'+memberCards(unlinked)+'</section>':'')+
  D.users.filter(u=>u.active&&u.role==='incharge'&&(u.team===team||u.team==='both')).map(u=>'<div class="toolbar allocation-incharge"><b>PAW Incharge · '+esc(u.name)+'</b><button class="ghost" onclick="editUser(\''+esc(u.id)+'\')">Edit</button></div>').join('')+
  removedTeamBoard()+'</section>';
}
function editSavedTeamPerson(id,leaderId){if(!owner())return;const person=D.users.find(x=>x.id===id),parent=D.users.find(x=>x.id===(person?.leader||leaderId));const p=person||{name:'',phone:'',country:parent?.country||'',role:'member',team,leader:leaderId||'',email:'',region:parent?callingRegion(parent):'india'};const leaders=D.users.filter(x=>x.active&&x.role==='leader'&&x.team===p.team);modal('<h2>'+at('ટીમમાં ફેરફાર','टीम में बदलाव','Edit team')+'</h2><form id="savedTeamEdit"><label>'+at('નામ (English)','नाम (English)','Name (English)')+'<input name="name" required maxlength="100" value="'+esc(p.name)+'"></label><label>'+at('ફોન નંબર','फोन नंबर','Phone number')+'<input name="phone" type="tel" maxlength="25" value="'+esc(p.phone||'')+'"></label>'+(p.role==='member'?'<label>'+at('લૉગિન ઈમેલ','लॉगिन ईमेल','Login email')+'<input name="email" type="email" maxlength="254" value="'+esc(p.email||'')+'"></label>':'')+'<label>Country<select name="country"><option value="">'+at('Country પસંદ કરો','Country चुनें','Choose country')+'</option>'+teamCountries().map(c=>'<option value="'+esc(c)+'" '+(c===p.country?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>'+(p.staffReview?.country?'<p class="notice">'+at('દેશ શહેર પરથી સૂચવેલો છે; ફાળવણી પહેલાં ખાતરી જરૂરી છે.','देश शहर से सुझाया है; आवंटन से पहले पुष्टि जरूरी है।','Country was proposed from the city and must be confirmed before allocation.')+' '+esc(p.city||'')+' · '+esc(p.phoneOriginal||p.phone||'')+'</p><label><input name="confirmCountry" type="checkbox" required> '+at('Country અને ફોન ચકાસ્યાં છે','Country और फोन जांच लिए हैं','I verified the country and phone')+'</label>':'')+(p.role==='member'?'<label>Leader<select name="leader"><option value="">'+at('હજી નક્કી નથી','अभी तय नहीं','Not assigned yet')+'</option>'+leaders.map(l=>'<option value="'+esc(l.id)+'" '+(l.id===p.leader?'selected':'')+'>'+esc(l.name)+' · '+regionName(callingRegion(l))+'</option>').join('')+'</select></label>':'')+'<p class="small">'+at('Leader બદલશો તો આ Memberનું કામ અને Participants નવી Leaderની ટીમમાં દેખાશે. Calls અને Remarks સચવાશે.','Leader बदलने पर Member का काम नई टीम में दिखेगा। Calls और Remarks सुरक्षित रहेंगे।','Changing the leader moves this member’s work into the new leader’s view. Calls and remarks stay intact.')+'</p><button>'+at('ફેરફાર સાચવો','बदलाव सेव करें','Save changes')+'</button></form>');$('modal').style.maxWidth='720px';$('savedTeamEdit').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),region=f.country?teamManualRegion(f.country):callingRegion(p);save('user',{user:{id:person?.id,name:f.name,phone:f.phone,country:f.country,confirmCountry:f.confirmCountry==='on',email:f.email??p.email??'',role:p.role,team:p.team,region,leader:p.role==='member'?f.leader:''}})}}
function removeSavedTeamMember(id){if(!owner())return;const m=D.users.find(x=>x.id===id&&['member','leader','head'].includes(x.role)&&x.active);if(!m)return;const assigned=D.contacts.filter(c=>c.member===id),others=D.users.filter(x=>x.active&&x.id!==id&&x.role==='member'&&x.team===m.team&&callingRegion(x)===callingRegion(m));modal('<h2>'+at('ટીમમાંથી Member દૂર કરો','टीम से Member हटाएं','Remove member from team')+'</h2><p><b>'+esc(m.name)+'</b></p>'+(assigned.length?'<p>'+assigned.length+' '+at('Participants છે. તેમનું કામ બીજા Memberને આપવું જરૂરી છે.','Participants हैं। उनका काम दूसरे Member को देना जरूरी है।','participants are assigned. Transfer their work to another member first.')+'</p>'+(others.length?'<form id="removeSavedMember"><label>'+at('કામ કોને આપવું?','काम किसे देना है?','Who should take over?')+'<select name="to" required><option value="">'+at('Member પસંદ કરો','Member चुनें','Choose member')+'</option>'+others.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('')+'</select></label><button>'+at('કામ Transfer કરીને દૂર કરો','काम Transfer करके हटाएं','Transfer work and remove')+'</button></form>':'<p>'+at('પહેલાં આ જ Calling groupમાં નવો Member ઉમેરો.','पहले इसी Calling group में नया Member जोड़ें।','Add another member in the same calling group first.')+'</p>'):'<p>'+at('આ Memberનો ટીમનો પ્રવેશ બંધ થશે. જૂની નોંધો સચવાશે.','इस Member का टीम प्रवेश बंद होगा। पुराने रिकॉर्ड रहेंगे।','This member will be inactive. Existing records are retained.')+'</p><button onclick="save(\'teamMemberRemove\',{id:\''+esc(id)+'\'})">'+at('Confirm: દૂર કરો','Confirm: हटाएं','Confirm: remove')+'</button>'));if(assigned.length&&others.length)$('removeSavedMember').onsubmit=e=>{e.preventDefault();save('transfer',{from:id,to:new FormData(e.target).get('to')})}}
let allocationDraft={mode:'master',team:'mission',leader:'',member:''};
function allocationLockMessage(phase){
 return at('ડેટા ફાળવવા પહેલાં આ ટીમ Unlock કરો.','डेटा बाँटने से पहले इस टीम को Unlock करें।','Unlock this calling team before allocating data.')+' · '+tn(phase);
}
function openLeaderAllocation(mode){if(!owner()||previewRole)return;const phase=mode==='master'?'mission':team;if(D.teamLocks?.[phase]!==false){toast(allocationLockMessage(phase));return}allocationDraft={mode,team:phase,group:callingDataGroup,leader:'',member:''};renderLeaderAllocation()}
function chooseAllocationLeader(id){allocationDraft.leader=id;allocationDraft.member='';renderLeaderAllocation()}
function chooseAllocationMember(id){allocationDraft.member=id;renderLeaderAllocation()}
function participantKindLabel(kind){
 if(kind==='first')return at('પહેલી વખત','पहली बार','First-time');
 if(kind==='repeater')return 'Repeater';
 return at('પ્રકાર નોંધાયો નથી','प्रकार दर्ज नहीं है','Type not recorded');
}
function duringKindCounts(rows){
 const counts={first:0,repeater:0,unknown:0};
 for(const row of rows)counts[row.kind==='first'||row.kind==='repeater'?row.kind:'unknown']++;
 return counts;
}
function duringKindSummary(counts){
 return ['first','repeater',...(counts.unknown?['unknown']:[])].map(kind=>participantKindLabel(kind)+' '+Number(counts[kind]||0)).join(' · ');
}
function duringAllocationBreakdown(report){
 return '<b>'+regionName(report.region)+'</b><br>'+at('આ ફાળવણીમાં','इस आवंटन में','Allocated')+' · '+duringKindSummary(report.allocated)+
  '<br>'+at('ફાળવવાનું બાકી','आवंटन बाकी','Remaining')+' · '+duringKindSummary(report.remaining);
}
function duringAllocationOptions(group){
 const counts=duringKindCounts(D.contacts.filter(c=>c.team==='during'&&!c.member&&c.region===group));
 const options=[['first',participantKindLabel('first'),counts.first],['repeater',participantKindLabel('repeater'),counts.repeater],
  ['both',at('બંને (પહેલી વખતના પહેલાં)','दोनों (पहली बार वाले पहले)','Both (first-time first)'),counts.first+counts.repeater],
  ['unknown',participantKindLabel('unknown'),counts.unknown]];
 return '<div class="notice">'+regionName(group)+' · '+at('ફાળવવાનું બાકી','आवंटन बाकी','Available to allocate')+'<br>'+duringKindSummary(counts)+'</div>'+
  '<label>'+at('Participantનો પ્રકાર','प्रतिभागी का प्रकार','Participant type')+'<select name="kind" required><option value="">'+at('પ્રકાર પસંદ કરો','प्रकार चुनें','Choose a type')+'</option>'+
  options.map(([value,label,count])=>'<option value="'+value+'" '+(count?'':'disabled')+'>'+label+' ('+count+')</option>').join('')+'</select></label>';
}
function missionPoolCount(group){
 const m=D.masterSummary;
 if(m?.availableIndia==null)return m?.available;
 return group==='india'?m.availableIndia:m.available-m.availableIndia;
}
function renderLeaderAllocation(){
 const a=allocationDraft,leaders=D.users.filter(x=>x.active&&x.role==='leader'&&x.team===a.team&&(!a.group||callingRegion(x)===a.group)),members=D.users.filter(x=>x.active&&x.role==='member'&&x.team===a.team&&x.leader===a.leader&&callingRegion(x)===a.group),selected=members.find(x=>x.id===a.member);
 const rows=(D.contacts||[]).filter(c=>c.team===a.team);
 const assigned=selected?rows.filter(c=>c.member===selected.id).length:0;
 const available=a.mode==='master'?missionPoolCount(a.group):rows.filter(c=>!c.member&&c.region===a.group).length;
 const summary='<p class="notice">'+esc(D.batchName||'PAW')+' · '+regionName(a.group)+' · Available: '+(available??'—')+
  (selected?'<br>'+esc(selected.name)+' · Already assigned: '+assigned:'')+'</p>';
 const empty=available===0?'<p>No matching unassigned records. Check the region or upload calling data first.</p><button type="button" id="allocationUpload">Master Data · Upload file</button>':'';
 modal('<h2>'+at('Calling Data ફાળવો','Calling Data आवंटित करें','Assign calling data')+'</h2><p>'+at('Leader → ICL Member → Callsની સંખ્યા','Leader → ICL Member → Calls की संख्या','Leader → ICL Member → number of calls')+'</p><label>1. '+at('Leader પસંદ કરો','Leader चुनें','Choose leader')+'<select id="allocationLeader" required onchange="chooseAllocationLeader(this.value)"><option value="">'+at('Leader પસંદ કરો','Leader चुनें','Choose leader')+'</option>'+leaders.map(l=>'<option value="'+esc(l.id)+'" '+(a.leader===l.id?'selected':'')+'>'+esc(l.name)+'</option>').join('')+'</select></label>'+(!leaders.length?'<p>'+at('પહેલાં Leader અને તેમની ટીમ બનાવો.','पहले Leader और उनकी टीम बनाएं।','Create a leader and their team first.')+'</p>':'')+(a.leader?'<label>2. '+at('આ Leaderના ICL Member પસંદ કરો','इस Leader के ICL Member चुनें','Choose this leader’s ICL member')+'<select id="allocationMember" required onchange="chooseAllocationMember(this.value)"><option value="">'+at('Member પસંદ કરો','Member चुनें','Choose member')+'</option>'+members.map(m=>'<option value="'+esc(m.id)+'" '+(m.id===a.member?'selected':'')+'>'+esc(m.name)+' · '+regionName(callingRegion(m))+'</option>').join('')+'</select></label>'+(!members.length?'<p>'+at('આ Leaderની ટીમમાં Member નથી. પહેલાં Member ઉમેરો.','इस Leader की टीम में Member नहीं हैं। पहले Member जोड़ें।','This leader has no members. Add a member first.')+'</p>':''):'')+summary+(empty||(selected?'<form id="'+(a.mode==='master'?'masterAllocation':'af')+'"><p><b>'+esc(D.users.find(l=>l.id===a.leader)?.name)+' → '+esc(selected.name)+'</b></p><label>3. '+at('કેટલા Calls આપવા છે?','कितने Calls देने हैं?','How many calls should this member receive?')+'<input name="count" type="number" min="1" max="'+Math.min(1000,available??1000)+'" required></label>'+(a.team==='during'?duringAllocationOptions(a.group):'')+'<p class="small">'+at('ફક્ત આ Memberના India/International groupનો હજી ન ફાળવેલો ડેટા મળશે.','सिर्फ इस Member के India/International group का अनावंटित डेटा मिलेगा।','Only unassigned data matching this member’s India/International group will be allocated.')+'</p><button>'+at('આ Memberને ડેટા આપો','इस Member को डेटा दें','Assign data to this member')+'</button></form>':'')) );
 if(empty){$('allocationUpload').onclick=()=>{$('modal').close();go('masterData');openCallingUpload()};return}
 const form=selected?$(a.mode==='master'?'masterAllocation':'af'):null;if(form)form.onsubmit=e=>{e.preventDefault();if(D.teamLocks?.[a.team]!==false){toast(allocationLockMessage(a.team));return}const f=new FormData(e.target),count=Number(f.get('count'));if(a.mode==='master')masterAction({action:'allocate',member:a.member,leader:a.leader,count,phase:a.team,region:a.group,revision:D.revision});else save('allocate',{member:a.member,leader:a.leader,count,phase:a.team,region:a.group,...(a.team==='during'?{kind:f.get('kind')}:{})},result=>{
  if(result.allocationReport)modal('<h2>'+at('ફાળવણી રિપોર્ટ','आवंटन रिपोर्ट','Allocation report')+'</h2><p>'+esc(selected.name)+'</p><p>'+duringAllocationBreakdown(result.allocationReport)+'</p>');
 })};
}
let assignedMemberTrial=false,assignedTrialAutoOpened=false;
async function maybeOpenAssignedMemberTrial(){if(assignedTrialAutoOpened||D?.me.role!=='owner')return false;let p;try{p=new URLSearchParams(location.search||'')}catch{return false}const id=p.get('trialMember');if(!id)return false;assignedTrialAutoOpened=true;await openAssignedMemberTrial(id,p.get('trialBatch')||activeBatch);return true}
async function openAssignedMemberTrial(id,batch=activeBatch){if((liveData||D)?.me.role!=='owner')return false;try{const r=await fetch('/api/member-trial?member='+encodeURIComponent(id)+'&batch='+encodeURIComponent(batch),{headers:{'X-Paw-Batch':activeBatch}}),x=await r.json();if(!r.ok){toast(x.error);return false}if(!x.trial||x.state?.me.role!=='member')return false;assignedMemberTrial=true;interactiveCallingTrial=false;overviewExample=false;fullDemoSource=null;previewRole='member';D=JSON.parse(JSON.stringify(x.state));activeBatch=D.batchId;team=D.me.team;deskMember=D.me.id;view='desk';query='';statusFilter='';$('modal').close();render();return true}catch{toast(at('Member Trial ખૂલી શક્યો નથી. ફરી પ્રયત્ન કરો.','Member Trial नहीं खुला। फिर कोशिश करें।','Could not open the member trial. Please retry.'));return false}}
let accountLoginSecret='';
function pawLoginDestination(){
 return location.pathname==='/blessings'||new URLSearchParams(location.search||'').get('return_to')==='/blessings'?'/blessings':'/';
}
function authShell(title,html){$('title').textContent=title;$('identity').innerHTML='';$('nav').innerHTML='';$('mobileOwnerNav').innerHTML='';$('controls').innerHTML='';$('teams').innerHTML='';$('app').innerHTML='<section class="card auth-card"><h2>'+title+'</h2>'+html+'</section>'}
function memberLoginScope(){
 const role=new URLSearchParams(location.search||'').get('role'),batch=memberLoginBatch();
 return batch&&['head','leader','member'].includes(role)?{role,batch}:null;
}
function memberLoginBatch(){
 const batch=new URLSearchParams(location.search||'').get('batch');
 return batch&&/^[-a-zA-Z0-9_]{1,100}$/.test(batch)?batch:null;
}
function rememberMemberLoginScope(scope=memberLoginScope()){
 if(!scope)return;
 try{localStorage.setItem('paw-login-scope',JSON.stringify(scope))}catch{}
}
function storedMemberLoginScope(){
 try{const scope=JSON.parse(localStorage.getItem('paw-login-scope')||'null');return scope&&['head','leader','member'].includes(scope.role)&&typeof scope.batch==='string'&&/^[-a-zA-Z0-9_]{1,100}$/.test(scope.batch)?scope:null}catch{return null}
}
function enforceMemberLinkScope(data){
 const scope=storedMemberLoginScope();
 if(!scope||location.pathname==='/member-login'||location.pathname==='/owner-login'||location.pathname==='/blessings')return false;
 if(data?.me?.role==='owner'){
  try{localStorage.removeItem('paw-login-scope')}catch{}
  return false;
 }
 if(data?.me?.role!==scope.role){location.replace('/member-login?'+new URLSearchParams(scope).toString());return true}
 return false;
}
function showDirectMemberLogin(){
 const scope=memberLoginScope();
 rememberMemberLoginScope(scope);
 const title={head:'ICL Head Login',leader:'ICL Leader Login',member:'ICL Member Login'}[scope?.role]||'ICL Member Login';
 authShell(title,
  '<form id="directMemberLogin"><label>Email<input name="email" type="email" required maxlength="254" autocomplete="username" autocapitalize="none"></label>'+
  '<label>'+at('પાસવર્ડ','पासवर्ड','Password')+'<input id="directLoginPassword" name="password" type="password" required maxlength="128" autocomplete="current-password"><button type="button" class="ghost password-eye" aria-label="Show password" aria-controls="directLoginPassword" onclick="togglePasswordVisibility(\'directLoginPassword\',this)">👁</button></label>'+
  '<p id="memberAuthError" role="alert"></p><button>'+at('મારી શીટ ખોલો','मेरी शीट खोलें','Open my sheet')+'</button></form>');
 $('directMemberLogin').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,fields=new FormData(form),button=form.querySelector('button');
  button.disabled=true;
  try{
   const {response,data}=await teamAuthFetch('/api/member-auth/login',{username:fields.get('email'),password:fields.get('password'),...(scope||{})});
   if(response.ok){location.replace(pawLoginDestination());return}
   $('memberAuthError').textContent=data.error;
  }catch{
   $('memberAuthError').textContent=at('જોડાણમાં તકલીફ છે. ફરી પ્રયત્ન કરો.','कनेक्शन में समस्या है। फिर कोशिश करें।','Connection interrupted. Try again.');
  }finally{button.disabled=false}
 };
}
function showMemberLogin(){D=null;liveData=null;previewRole='';assignedMemberTrial=false;if(document.documentElement.dataset?.directLogin==='true'){showDirectMemberLogin();return}authShell(at('ICL Team Login','ICL Team Login','ICL Team Login'),'<p>'+at('Ownerએ આપેલી Email અને Password નાખો. Login પછી સીધી તમારી Sheet ખુલશે.','Owner द्वारा दी गई Email और Password डालें। Login के बाद आपकी Sheet सीधे खुलेगी।','Enter the email and password given by the Owner. Your assigned sheet opens after login.')+'</p><form id="memberLoginForm"><label>Email / Login ID<input name="username" required maxlength="254" autocomplete="username" autocapitalize="none" spellcheck="false"></label><label>Password<input id="memberLoginPassword" name="password" type="password" required maxlength="128" autocomplete="current-password"><button type="button" class="ghost password-eye" aria-label="Show password" aria-controls="memberLoginPassword" onclick="togglePasswordVisibility(\'memberLoginPassword\',this)">👁</button></label><p id="memberAuthError" role="alert"></p><button>'+at('Login કરો','Login करें','Log in')+'</button></form><p class="small">'+at('Password ભૂલાયો હોય તો Owner પાસે Reset કરાવો.','Password भूल गए हों तो Owner से Reset करवाएं।','Ask the Owner to reset a forgotten password.')+'</p>');$('memberLoginForm').onsubmit=async e=>{e.preventDefault();const form=e.target,f=new FormData(form),button=form.querySelector('button[type="submit"]');button.disabled=true;try{const {response:r,data:x}=await teamAuthFetch('/api/member-auth/login',{username:f.get('username'),password:f.get('password')});if(!r.ok){if(r.status===401&&String(f.get('password'))==='PAW 30'){const {response:entry,data:joined}=await teamAuthFetch('/api/member-auth/join-entry',{email:f.get('username'),password:f.get('password')});if(entry.ok){if(joined.pending)showSheetNotAllotted();else showTeamJoinProfile(String(f.get('username')));return}$('memberAuthError').textContent=joined.error;return}$('memberAuthError').textContent=x.error;return}if(x.onboarding){if(x.pending)showSheetNotAllotted();else showTeamJoinProfile(String(f.get('username')));return}location.assign('/')}catch(error){$('memberAuthError').textContent=at('જોડાણમાં તકલીફ છે. તમારી વિગતો અહીં છે; ફરી Login દબાવો.','जोड़ने में समस्या है। आपकी जानकारी यहीं है; फिर Login दबाएं।','Connection interrupted. Your entries are preserved; please press Log in again.')}finally{button.disabled=false}}}
function showMemberPassword(){authShell(at('તમારો નવો Password બનાવો','अपना नया Password बनाएं','Create your own password'),'<p>'+at('પહેલી વખત તમારો પોતાનો Password બનાવવો જરૂરી છે. ઓછામાં ઓછા ૧૨ અક્ષર રાખો.','पहली बार अपना Password बनाना जरूरी है। कम से कम १२ अक्षर रखें।','On first login, choose your own password of at least 12 characters.')+'</p><form id="memberPasswordForm"><label>'+at('હાલનો / શરૂઆતનો Password','वर्तमान / शुरुआती Password','Current / temporary password')+'<input name="current" type="password" required autocomplete="current-password" value="'+esc(accountLoginSecret)+'"></label><label>'+at('નવો Password','नया Password','New password')+'<input name="password" type="password" required minlength="12" maxlength="128" autocomplete="new-password"></label><label>'+at('નવો Password ફરી લખો','नया Password दोबारा लिखें','Repeat new password')+'<input name="repeat" type="password" required minlength="12" maxlength="128" autocomplete="new-password"></label><p id="memberAuthError" role="alert"></p><button>'+at('Password સાચવીને Sheet ખોલો','Password सेव करके Sheet खोलें','Save password and open my sheet')+'</button></form>');accountLoginSecret='';$('memberPasswordForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);if(f.get('password')!==f.get('repeat')){$('memberAuthError').textContent=at('બંને Password સરખા હોવા જોઈએ.','दोनों Password समान होने चाहिए।','The new passwords must match.');return}const button=e.target.querySelector('button');button.disabled=true;try{const r=await fetch('/api/member-auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword:f.get('current'),newPassword:f.get('password')})}),x=await r.json();if(!r.ok){$('memberAuthError').textContent=x.error;return}location.assign('/')}catch{$('memberAuthError').textContent='Connection failed. Please retry.'}finally{button.disabled=false}}}
async function logoutMember(){await fetch('/api/member-auth/logout',{method:'POST',headers:{'Content-Type':'application/json'}});location.assign(pawLoginDestination()==='/blessings'?'/blessings':'/member-login')}
function memberWhatsAppNumber(member){
 const raw=String(member.phone||'').trim();
 if(!/^\+?[\d ()-]+$/.test(raw)||member.staffReview?.country)return '';
 let number=raw.replace(/\D/g,'');
 if(raw.startsWith('00'))number=number.slice(2);
 if(callingRegion(member)==='india'){
  if(/^0[6-9]\d{9}$/.test(number))number=number.slice(1);
  if(/^[6-9]\d{9}$/.test(number))number='91'+number;
  return /^91[6-9]\d{9}$/.test(number)?number:'';
 }
 return (raw.startsWith('+')||raw.startsWith('00'))&&/^[1-9]\d{7,14}$/.test(number)?number:'';
}
function memberResetDelivery(member){
 const number=memberWhatsAppNumber(member);
 return '<div class="toolbar"><button class="ghost" id="copyMemberReset">'+at('લૉગિન વિગતો કૉપી કરો','लॉगिन जानकारी कॉपी करें','Copy login details')+'</button>'+
  (number?'<a class="file-download" href="https://wa.me/'+number+'" target="_blank" rel="noopener noreferrer">WhatsApp · +'+number+'</a>':'')+'</div>'+
  '<p id="memberResetCopyStatus" class="small" role="status">'+(number?
   at('વિગતો કૉપી કરો, WhatsApp ખોલો, પછી ચેટમાં Paste કરીને Send કરો.','जानकारी कॉपी करें, WhatsApp खोलें, फिर चैट में पेस्ट करके भेजें।','Copy the details, open WhatsApp, then paste and send them in the chat.'):
   at('WhatsApp ખોલવા Memberનો દેશના કોડ સાથેનો નંબર સેવ કરો. વિગતો કૉપી કરીને પણ મોકલી શકો.','WhatsApp खोलने के लिए Member का नंबर देश कोड के साथ सेव करें। जानकारी कॉपी करके भी भेज सकते हैं।','Save the member’s number with a country code to open WhatsApp directly. You can still copy the details.'))+'</p><textarea id="memberResetManualCopy" readonly hidden aria-label="Login details"></textarea>';
}
function bindMemberResetCopy(result,loginUrl,directLogin){
 const message=[
  'PAW Team Hub Pro · Login details',
  'Login: '+loginUrl,
  'Email: '+result.email,
  (result.batchSetupCode?'Batch setup code: ':directLogin?'Password: ':'Owner password: ')+(result.batchSetupCode||result.temporaryPassword),
  directLogin?'Use this password to open your assigned sheet.':'Use the Owner-provided password to open your assigned sheet.',
 ].join('\n');
 $('copyMemberReset').onclick=()=>copyStaffLoginText(message);
}
async function copyStaffLoginText(message){
 const status=$('memberResetCopyStatus'),field=$('memberResetManualCopy');
 try{
  await navigator.clipboard.writeText(message);
  if(field){field.value='';field.hidden=true}
  status.textContent=at('વિગતો કૉપી થઈ. ચેટમાં Paste કરો.','जानकारी कॉपी हुई। चैट में पेस्ट करें।','Details copied. Paste them in the chat.');
  return true;
 }catch{
  field.hidden=false;
  field.value=message;
  field.focus();
  field.select();
  status.textContent=at('પસંદ કરેલું લખાણ કૉપી કરો.','चुना हुआ संदेश कॉपी करें।','Copy the selected message.');
  return false;
 }
}
function bindBatchLoginShare(member,email,batch,loginUrl){
 const button=$('shareBatchLogin');
 if(!button)return;
 button.onclick=()=>prepareBatchLoginShare(member,email,batch,loginUrl);
}
async function prepareBatchLoginShare(member,email,batch,loginUrl){
 if(!owner()||previewRole||activeBatch!==batch)return;
 try{
  const response=await fetch('/api/member-accounts',{method:'POST',
   headers:{'X-Paw-Batch':batch,'Content-Type':'application/json'},
   body:JSON.stringify({action:'share-password',memberId:member.id,role:member.role,email})});
  const data=await response.json();
  if(!owner()||previewRole||activeBatch!==batch)return;
  if(!response.ok){toast(data.error);return}
  openBatchLoginShare(member,email,batch,loginUrl,data);
 }catch{toast(at('લૉગિન વિગતો મળી નથી. ફરી પ્રયત્ન કરો.','लॉगिन जानकारी नहीं मिली। फिर कोशिश करें।','Could not load login details. Please retry.'))}
}
function openBatchLoginShare(member,email,batch,loginUrl,{password,configured,canStore}){
 const number=memberWhatsAppNumber(member),roleLabel=role[member.role];
 const label=esc(roleLabel),batchName=esc(D.batchName||batch);
 const manual=at('પાસવર્ડ વગર ફક્ત લિંક, રોલ અને ઈમેલ શેર થશે.','केवल लिंक, भूमिका और ईमेल साझा होंगे। पासवर्ड शामिल नहीं है।','Only the link, role and email will be shared. No password is included.');
 const setup=(!password&&canStore)?
  '<details><summary>'+ (configured?
   at('હાલનો પાસવર્ડ સામેલ કરો','मौजूदा पासवर्ड शामिल करें','Include current password'):
   at('રોલનો લૉગિન પાસવર્ડ સેટ કરો','भूमिका का लॉगिन पासवर्ड सेट करें','Set role login password'))+'</summary>'+
  '<form id="shareRoleForm"><p class="small">'+(configured?
   at('આ રોલનો હાલનો પાસવર્ડ એક વાર ચકાસો. પાસવર્ડ બદલાશે નહીં.','इस भूमिका का मौजूदा पासवर्ड एक बार जाँचें। पासवर्ड नहीं बदलेगा।','Verify this role’s current password once. It will stay the same.'):
   at('આ બૅચમાં આ રોલ માટે લૉગિન પાસવર્ડ સેટ નથી. સેટઅપ વખતે આપેલો પાસવર્ડ અહીં વાપરી શકો છો.','इस भूमिका का लॉगिन पासवर्ड सेट नहीं है। आप पहले वाला सेटअप पासवर्ड यहाँ इस्तेमाल कर सकते हैं।','This role has no batch login password. You can enter the original setup password here.'))+'</p>'+
  '<label>'+label+' · '+at('પાસવર્ડ (12–128 અક્ષર)','पासवर्ड (12–128 अक्षर)','Password (12–128 characters)')+
  '<input type="password" name="password" required minlength="12" maxlength="128" autocomplete="off"></label>'+
  (configured?'':'<label><input type="checkbox" name="confirm" required> '+
   at('આ બૅચમાં આ રોલના બધા લોકો હવે વ્યક્તિગત પાસવર્ડની જગ્યાએ આ પાસવર્ડ વાપરશે.','इस बैच में इस भूमिका के सभी लोग अब व्यक्तिगत पासवर्ड की जगह यह पासवर्ड इस्तेमाल करेंगे।','Everyone in this role in this batch will sign in with this password instead of individual passwords.')+'</label>')+
  '<button type="submit">'+(configured?at('ચકાસો અને સામેલ કરો','जाँचें और शामिल करें','Verify and include'):at('સાચવો અને સામેલ કરો','सेव करें और शामिल करें','Save and include'))+'</button></form></details>':'';
 modal('<h2>'+at('લૉગિન વિગતો શેર કરો','लॉगिन जानकारी शेयर करें','Share login details')+'</h2>'+
  '<p><b>'+esc(member.name)+'</b> · '+label+' · '+batchName+'<br>'+esc(email)+'</p>'+
  '<p class="small">'+(password?at('રોલનો પાસવર્ડ સામેલ છે.','भूमिका का पासवर्ड शामिल है।','Role password included.'):manual)+'</p>'+setup+
  '<form id="batchLoginShareForm"><div class="toolbar">'+
  '<button type="submit" value="whatsapp">'+at('WhatsApp પર શેર કરો','WhatsApp पर शेयर करें','Share on WhatsApp')+'</button>'+
  '<button class="ghost" type="submit" value="copy">'+at('વિગતો કૉપી કરો','जानकारी कॉपी करें','Copy details')+'</button>'+
  '</div></form><p id="batchLoginShareStatus" class="small" role="status" hidden></p>'+
  '<textarea id="batchLoginManualCopy" aria-label="Login details" rows="5" readonly hidden></textarea>'+
  (number?'<a id="batchLoginChat" href="https://wa.me/'+number+'" target="_blank" rel="noopener noreferrer" hidden>'+at('WhatsApp ખોલો','WhatsApp खोलें','Open WhatsApp')+'</a>':''));
 const form=$('batchLoginShareForm'),status=$('batchLoginShareStatus'),field=$('batchLoginManualCopy');
 const valid=()=>owner()&&!previewRole&&activeBatch===batch&&$('batchLoginShareForm')===form&&$('modal').open!==false;
 const feedback=message=>{status.textContent=message;status.hidden=false};
 const settings=setup&&$('shareRoleForm');
 if(settings)settings.onsubmit=async event=>{
  event.preventDefault();
  if(!valid())return;
  const fields=new FormData(settings),button=settings.querySelector('button');
  button.disabled=true;
  try{
   const response=await fetch('/api/member-accounts',{method:'POST',headers:{'X-Paw-Batch':batch,'Content-Type':'application/json'},
    body:JSON.stringify({action:'enable-role-sharing',mode:configured?'verify':'set',memberId:member.id,email,role:member.role,
     password:fields.get('password'),confirmRoleChange:fields.has('confirm')})});
   const result=await response.json();
   if(!valid())return;
   if(!response.ok){feedback(result.error);return}
   settings.reset();
   await load(batch);
   if(valid())await prepareBatchLoginShare(member,email,batch,loginUrl);
  }catch{if(valid())feedback('Connection failed. Open Share again.')}
  finally{button.disabled=false}
 };
 $('modal').addEventListener?.('close',()=>{
  field.value='';
  settings?.reset?.();
  form.onsubmit=null;
  password=null;
 },{once:true});
 form.onsubmit=async event=>{
  event.preventDefault();
  if(!valid())return;
  const whatsapp=event.submitter?.value==='whatsapp';
  if(whatsapp&&!number){
   feedback(at('WhatsApp માટે સાચો મોબાઇલ નંબર સેવ કરો અથવા Copy details વાપરો.','WhatsApp के लिए सही मोबाइल नंबर सेव करें या Copy details इस्तेमाल करें।','Save a valid mobile number for WhatsApp or use Copy details.'));
   return;
  }
  const message=['PAW Team Hub Pro · Login details','Login: '+loginUrl,'Role: '+roleLabel,'Email: '+email,
   ...(password?['Password: '+password]:['Use the password provided separately by your PAW Owner.'])].join('\n');
  if(number)$('batchLoginChat').hidden=!whatsapp;
  try{
   await navigator.clipboard.writeText(message);
  }catch{
   if(!valid())return;
   field.hidden=false;field.value=message;field.focus();field.select();
   feedback(at('પસંદ કરેલું લખાણ કૉપી કરો.','चुना हुआ संदेश कॉपी करें।','Copy the selected message.'));
   return;
  }
  if(!valid())return;
  field.value='';field.hidden=true;
  feedback(whatsapp?
   at('વિગતો કૉપી થઈ. WhatsApp ચેટમાં પેસ્ટ કરીને મોકલો.','जानकारी कॉपी हुई। WhatsApp चैट में पेस्ट करके भेजें।','Details copied. Paste and send them in WhatsApp.'):
   at('વિગતો કૉપી થઈ.','जानकारी कॉपी हुई।','Details copied.'));
  if(whatsapp)window.open('https://wa.me/'+number,'_blank','noopener,noreferrer');
 };
}
async function openMemberAccount(id,changeLogin=false,shareNow=false){
 if(!owner()||previewRole)return;
 const member=D.users.find(x=>x.id===id&&['member','leader','head'].includes(x.role)&&x.active);
 if(!member)return;
 const batch=activeBatch,headers={'X-Paw-Batch':batch};
 const directLogin=D.sharedLoginPublic;
 const loginUrl=location.origin+'/member-login?'+new URLSearchParams({role:member.role,batch});
 try{
  const response=await fetch('/api/member-accounts',{headers}),data=await response.json();
  if(!response.ok){toast(data.error);return}
  if(!owner()||previewRole||activeBatch!==batch)return;
  const account=data.accounts.find(x=>x.member_id===id);
  const email=account?.email||member.email||'';
  if(shareNow&&directLogin&&account?.email&&!account.disabled)
   return await prepareBatchLoginShare(member,account.email,batch,loginUrl);
  const shareButton='<button id="shareBatchLogin" type="button" class="ghost">'+
   at('લૉગિન વિગતો શેર કરો','लॉगिन जानकारी शेयर करें','Share login details')+'</button>';
  const saveAndShareButton='<button type="submit" value="share" class="ghost">'+
   at('સાચવો અને લૉગિન શેર કરો','सेव करें और लॉगिन शेयर करें','Save &amp; share login details')+'</button>';
  const sharedPasswordInfo=directLogin?
   '<p class="small"><b>'+esc(role[member.role])+' · '+(data.rolePasswordsConfigured?.[member.role]?
    at('બૅચ પાસવર્ડ સેટ છે','बैच पासवर्ड सेट है','Batch password configured'):
    at('બૅચ પાસવર્ડ સેટ કરવાનું બાકી છે','बैच पासवर्ड सेट करना बाकी है','Batch password needs to be set'))+'</b></p>'+
   '<p class="small">'+at('Login માટે આ બૅચનો રોલ પાસવર્ડ વાપરો.','लॉगिन के लिए इस बैच की भूमिका का पासवर्ड इस्तेमाल करें।','Use the password for this role and batch to sign in.')+'</p>'+
   '<button type="button" class="ghost" onclick="showBatchLoginLinks(\''+encodeURIComponent(batch)+'\')">'+
   at('બૅચના પાસવર્ડ ખોલો','बैच के पासवर्ड खोलें','Open batch password settings')+'</button>':'';
  modal('<h2>'+role[member.role]+' Login · '+esc(member.name)+'</h2><p>'+esc(D.batchName||'PAW 29')+(member.leader?' · '+esc(user(member.leader)):'')+'</p>'+
   (shareNow?'<p>'+at('શેર કરતાં પહેલાં લૉગિન ઈમેલ સાચવો.','शेयर करने से पहले लॉगिन ईमेल सेव करें।','Save the login email before sharing.')+'</p>':'')+
   '<form id="memberAccountForm"><label>Email <input name="email" type="email" required maxlength="254" autocomplete="off" value="'+esc(email)+'" '+(account&&!changeLogin?'readonly':'')+'></label>'+
   '<label>'+at('મોબાઇલ નંબર','मोबाइल नंबर','Mobile number')+
   ' <input name="phone" type="tel" maxlength="25" autocomplete="tel" value="'+esc(member.phone||'')+'"></label>'+
   '<p class="small">'+at('વિદેશી નંબર માટે દેશનો કોડ ઉમેરો.','अंतरराष्ट्रीय नंबर के लिए देश का कोड जोड़ें।','Include the country code for international numbers.')+'</p>'+
   sharedPasswordInfo+
   '<div class="toolbar"><button type="submit">'+at('સાચવો','सेव करें','Save')+'</button>'+
   (directLogin?saveAndShareButton:'')+
   (account&&!changeLogin?'<button type="button" class="ghost" onclick="openMemberAccount(\''+esc(id)+'\',true)">'+at('Login ID બદલો','लॉगिन आईडी बदलें','Change login ID')+'</button>':'')+'</div></form>'+
   (changeLogin&&member.role==='member'?'<p><button class="ghost" onclick="transfer(\''+esc(id)+'\')">'+at('બીજા ICL Memberને શીટ આપો','दूसरे ICL Member को शीट दें','Transfer sheet to another ICL Member')+'</button></p>':''));
  $('memberAccountForm').onsubmit=async e=>{
   e.preventDefault();
   const fields=new FormData(e.target),email=fields.get('email').trim().toLowerCase();
   const phone=fields.get('phone').trim(),phoneChanged=phone!==String(member.phone||'').trim();
   const sharing=directLogin&&e.submitter?.value==='share';
   const buttons=e.target.querySelectorAll('button[type="submit"]');
   buttons.forEach(button=>{button.disabled=true});
   try{
    const response=await fetch('/api/member-accounts',{method:'POST',headers:{...headers,'Content-Type':'application/json'},
     body:JSON.stringify({action:'save',memberId:id,email,...(phoneChanged?{phone}:{})})}),result=await response.json();
    if(!response.ok){toast(result.error);return}
    if(phoneChanged)member.phone=phone;
    if(sharing){await prepareBatchLoginShare(member,result.email,batch,loginUrl);return}
    if(result.unchanged){$('modal').close();toast(at('સાચવ્યું','सेव हो गया','Saved'));return}
    const details='<p>'+esc(result.memberName)+'</p><p>Email: <b>'+esc(result.email)+'</b></p><p><a href="'+esc(loginUrl)+'">'+at('લૉગિન લિંક','लॉगिन लिंक','Login link')+'</a></p>';
    if(directLogin){
     modal('<h2>'+at('લૉગિન વિગતો સાચવી','लॉगिन जानकारी सेव हुई','Login details saved')+'</h2>'+details+sharedPasswordInfo+'<div class="toolbar">'+shareButton+'</div>');
     bindBatchLoginShare(member,result.email,batch,loginUrl);
     return;
    }
    if(result.linkedExisting){
     modal('<h2>'+at('Email આ રોલ સાથે જોડાઈ','ईमेल इस भूमिका से जुड़ गई','Email linked to this role')+'</h2>'+details+
      '<p>'+at('હાલનો પાસવર્ડ કામ કરશે.','मौजूदा पासवर्ड काम करेगा।','The current password works.')+'</p>');return;
    }
    const passwordLabel=directLogin?at('પાસવર્ડ','पासवर्ड','Password'):at('Owner password','Owner password','Owner password');
    modal('<h2>'+at('Login તૈયાર','लॉगिन तैयार','Login is ready')+'</h2>'+details+
     '<p>'+passwordLabel+': <b>'+esc(result.batchSetupCode||result.temporaryPassword)+'</b></p>'+
     '<p class="small">'+at('આ Owner password અહીં એક જ વાર દેખાશે.','यह Owner password यहां एक बार दिखेगा।','This Owner password is shown once.')+'</p>'+memberResetDelivery(member));
    bindMemberResetCopy(result,loginUrl,directLogin);
   }catch{toast('Connection failed. Please retry.')}finally{buttons.forEach(button=>{button.disabled=false})}
  };
 }catch{toast('Connection failed. Please retry.')}
}
function navPurpose(v){const map={overview:[role[D.me.role],role[D.me.role],role[D.me.role]],masterData:['ફાઇલ અપલોડ','फ़ाइल अपलोड','Upload files'],contacts:['ટીમને ફાળવણી','टीम को आवंटन','Assign to team'],desk:['Member: Calls · Head/Leader: View','Member: Calls · Head/Leader: View','Member calls · Head/Leader view'],members:['Head → Leader → Member','Head → Leader → Member','Head → Leader → Member'],workshop:['ફક્ત Owner · Files અને Assignment Setup','सिर्फ Owner · Files और Assignment Setup','Owner only · Files and assignment setup'],assignmentSetup:['દરેક Assignmentની કાયમી લિંક','हर Assignment की स्थायी लिंक','Permanent assignment links'],guide:['તમારી જવાબદારી મુજબ મદદ','आपकी भूमिका अनुसार मदद','Help for your role'],events:['Owner / ICL Head · PAW પહેલાં ૧ મહિનો','Owner / ICL Head · PAW से १ माह पहले','Owner / ICL Head · one month before PAW'],history:['ફક્ત Owner · જૂની નોંધો','सिर्फ Owner · पुराने रिकॉर्ड','Owner only · audit history']};return map[v]?at(...map[v]):''}
function teamFlowHome(){
 const you=u=>u.id===D.me.id?' <span class="roles-you">'+at('તમે','आप','You')+'</span>':'';
 const openLabel=at('કૉલ શીટ જુઓ','कॉल शीट देखें','View calling sheet');
 const visible=D.users.filter(u=>u.active&&(u.team===team||u.team==='both'));
 const isLeader=D.me.role==='leader';
 const heads=(D.callingHeads||visible.filter(u=>u.role==='head')).filter(u=>u.team===team||u.team==='both');
 const leaders=visible.filter(u=>u.role==='leader'&&(!isLeader||u.id===D.me.id));
 const members=visible.filter(u=>u.role==='member'&&(!isLeader||u.leader===D.me.id));
 const leaderIds=new Set(leaders.map(u=>u.id));
 const unassigned=members.filter(u=>!leaderIds.has(u.leader));
 const renderMembers=people=>people.length?'<ul class="roles-member-list">'+people.map(member=>{
  const initials=esc(member.name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase());
  return '<li><span class="roles-avatar" aria-hidden="true">'+initials+'</span><strong><small>ICL Member</small>'+esc(member.name)+'</strong>'+
   (leaderIds.has(member.leader)&&member.team===team?'<button type="button" class="ghost" data-sheet="'+esc(member.id)+'" aria-label="'+openLabel+' · '+esc(member.name)+'">'+openLabel+' →</button>':'')+'</li>';
 }).join('')+'</ul>':'<p class="roles-empty">'+at('હજુ કોઈ Member ઉમેરાયો નથી.','अभी कोई Member नहीं जोड़ा गया है।','No members added yet.')+'</p>';
 $('app').innerHTML='<section class="roles-page">'+
  '<div class="roles-hero"><div><h2>'+esc(D.batchName||'PAW')+' · '+esc(tn(team))+'</h2><p>'+
  (isLeader?at('તમારી ટીમના મેમ્બર અહીં છે. કૉલ અને નોંધ જોવા નામની બાજુમાં કૉલ શીટ ખોલો.','यहाँ आपकी टीम के सदस्य हैं। कॉल और नोट देखने के लिए नाम के पास कॉल शीट खोलें।','My team lists the members you lead. Open a calling sheet to review calls and remarks.'):
   at('દરેક લીડર નીચે તેમના મેમ્બર છે. કૉલ અને નોંધ જોવા મેમ્બરની કૉલ શીટ ખોલો.','हर लीडर के नीचे उनके सदस्य हैं। कॉल और नोट देखने के लिए सदस्य की कॉल शीट खोलें।','Each leader’s members are listed below their name. Open a member’s calling sheet to review calls and remarks.'))+'</p></div>'+
  '<div class="roles-counts"><span><strong>'+leaders.length+'</strong> ICL '+(leaders.length===1?'Leader':'Leaders')+'</span><span><strong>'+members.length+'</strong> ICL '+(members.length===1?'Member':'Members')+'</span></div></div>'+
  '<section class="roles-heads"><h3>'+('ICL '+(heads.length===1?'Head':'Heads'))+'</h3>'+
  (heads.length?'<ul>'+heads.map(head=>'<li>'+esc(head.name)+you(head)+'</li>').join('')+'</ul>':'<p>'+at('હજુ Head નક્કી નથી.','अभी Head तय नहीं है।','No head assigned yet.')+'</p>')+'</section>'+
  '<div class="roles-leaders">'+leaders.map(leader=>{
   const own=members.filter(member=>member.leader===leader.id);
   return '<section class="roles-leader"><div class="roles-leader-title"><div><p>ICL Leader</p><h3>'+esc(leader.name)+you(leader)+'</h3></div><span>'+own.length+' '+(own.length===1?'Member':'Members')+'</span></div>'+
    renderMembers(own)+'</section>';
  }).join('')+
  (unassigned.length?'<section class="roles-leader roles-unassigned"><div class="roles-leader-title"><h3>'+at('Leader નક્કી કરવાના બાકી','Leader तय करना बाकी','Leader not assigned')+'</h3></div>'+renderMembers(unassigned)+'</section>':'')+
  '</div>'+
  (!leaders.length&&!members.length?'<p class="roles-empty">'+at('આ ટીમમાં હજી કોઈ લીડર કે મેમ્બર નથી.','इस टीम में अभी कोई लीडर या सदस्य नहीं है।','No leaders or members in this team yet.')+'</p>':'')+
  '<p class="small">'+at('ટીમની પ્રગતિ માટે Overview જુઓ. નામ કે લીડર બદલવા Ownerને જણાવો.','प्रगति के लिए Overview देखें। नाम या लीडर बदलने के लिए Owner से कहें।','For progress charts, open Overview. Ask the Owner to correct names or change a leader.')+'</p></section>';
 for(const btn of $('app').querySelectorAll?.('[data-sheet]')||[]){
  btn.addEventListener('click',()=>{
   const person=members.find(m=>m.id===btn.dataset.sheet&&m.team===team);
   if(!person||!leaderIds.has(person.leader))return;
   if(D.me.role==='head'){
    headDeskScope=JSON.stringify([D.me.id,activeBatch,team]);
    headDeskLeader=person.leader;
   }
   deskMember=person.id;
   go('desk');
  });
 }
}

function callingDataLockPanel(){
 if(!owner())return '';
 return '<section class="card phase-access"><h3>'+at('ટીમ ઍક્સેસ','टीम का एक्सेस','Team access')+'</h3>'+
  ['mission','during'].map(t=>{
   const locked=!!D.teamLocks?.[t];
   return '<div class="phase-access-item"><b>'+tn(t)+'</b> · '+lockLabel(locked)+
    (D.canManageLocks&&!previewRole?'<button class="ghost" onclick="changeLock(\''+t+'\','+!locked+')">'+
     (locked?'Unlock':'Lock')+'</button>':'')+'</div>';
  }).join('')+'</section>';
}
function sharedAssignmentLinks(){
 const batch=activeBatch;
 return '<section class="card"><h2>'+at('કાયમી Assignment લિંક્સ','स्थायी Assignment लिंक','Permanent assignment links')+'</h2><p class="small">'+
  esc(D.batchName||'PAW 29')+' · '+at('આ ચારેય લિંક બધા માટે હંમેશાં ખુલ્લી છે. વર્કશોપમાં અગાઉથી નોંધણી કરાવવી જરૂરી નથી.','ये चारों लिंक सभी के लिए हमेशा खुले हैं। पहले से वर्कशॉप में रजिस्ट्रेशन जरूरी नहीं है।','Anyone can use these four links at any time. No workshop registration is required.')+'</p>'+
  [1,2,3,4].map(id=>{
   const field='sharedAssignmentLink'+id,url=location.origin+'/assignments?'+new URLSearchParams({batch,assignment:id});
   return '<div class="toolbar"><label>Assignment '+id+'<input id="'+field+'" type="url" readonly value="'+esc(url)+'"></label>'+
    '<button type="button" class="ghost" onclick="copySharedAssignmentLink('+id+')">'+at('લિંક કૉપી કરો','लिंक कॉपी करें','Copy link')+'</button></div>';
  }).join('')+'</section>';
}
async function copySharedAssignmentLink(id){
 const field=$('sharedAssignmentLink'+id);
 try{await navigator.clipboard.writeText(field.value);toast(at('લિંક કૉપી થઈ.','लिंक कॉपी हुई।','Link copied.'))}
 catch{field.focus();field.select();toast(at('પસંદ કરેલી લિંક કૉપી કરો.','चुनी हुई लिंक कॉपी करें।','Copy the selected link.'))}
}
// Keep public submissions scoped to the current owner panel, outside all calling and registration lists.
const publicAssignmentRosters=new WeakMap();
function publicAssignmentParticipants(){
  if(D?.me?.role!=='owner'||previewRole||view!=='assignmentSetup')return [];
  const roster=publicAssignmentRosters.get($('assignmentParticipants'));
  return roster?.batch===activeBatch?roster.people:[];
}
function participantAssignmentLanding(){
  $('app').innerHTML=(owner()&&!previewRole?sharedAssignmentLinks():'')+
    '<section class="card"><h2>'+at('Assignmentના પ્રશ્નો અને વ્યક્તિગત લિંકનો સમય','Assignment के सवाल और निजी लिंक का समय','Assignment questions and personal link schedules')+'</h2>'+
    '<p class="small">'+at('તારીખ, સેશન અને Publishની સેટિંગ્સ ફક્ત વ્યક્તિગત લિંક માટે છે. જાહેર લિંક હંમેશાં ખુલ્લી રહેશે.','तारीख, सेशन और Publish की सेटिंग केवल निजी लिंक पर लागू होती हैं। सार्वजनिक लिंक हमेशा खुले रहेंगे।','Dates, session limits and publishing apply only to personal links. Public links stay open.')+'</p>'+
    '<div id="workshopAssignments"></div></section>'+
    '<section class="card"><h2>'+at('સહભાગીઓનાં Assignment','प्रतिभागियों के Assignment','Participant assignments')+'</h2>'+
    '<p class="muted">'+at('જાહેર લિંકના જવાબો અહીં દેખાય છે. એન્ટ્રી During PAWની કૉલિંગ યાદીમાં ઉમેરાતી નથી.','सार्वजनिक लिंक से आए जवाब यहाँ दिखेंगे। ये नाम During PAW की कॉलिंग सूची में नहीं जुड़ेंगे।','Public link entries appear here and stay separate from the During PAW calling list.')+'</p>'+
    '<label>'+at('સહભાગી શોધો','प्रतिभागी खोजें','Find participant')+'<input id="assignmentParticipantSearch" type="search" placeholder="'+at('નામ, ફોન કે ઈમેલ','नाम, फोन या ईमेल','Name, phone or email')+'" oninput="renderAssignmentParticipants()"></label>'+
    '<div id="assignmentParticipants"></div></section>';
  loadWorkshopConfiguration();
}
function renderAssignmentParticipants(query=$('assignmentParticipantSearch')?.value||'',page=0){
  const host=$('assignmentParticipants');
  if(!host||view!=='assignmentSetup'||D?.me?.role!=='owner')return;
  const search=query.trim().toLowerCase(),size=30;
  const hasPending=c=>Object.values(c.assignmentPhotoReviews||{}).some(review=>review.status==='pending');
  const people=[...publicAssignmentParticipants(),...D.contacts.filter(c=>c.team==='during')];
  const matches=people.filter(c=>[c.name,c.phone,c.email].join(' ').toLowerCase().includes(search)).sort((a,b)=>Number(hasPending(b))-Number(hasPending(a)));
  const start=page*size;
  host.innerHTML=matches.length?'<div class="tablewrap"><table><thead><tr><th>Participant</th><th>'+at('સ્ત્રોત','स्रोत','Source')+'</th><th>A1</th><th>A2</th><th>A3</th><th>A4</th><th></th></tr></thead><tbody>'+
    matches.slice(start,start+size).map(c=>'<tr><td>'+esc(c.name)+
      (c.publicEntry?'<br><span class="small">'+esc([c.phone,c.email].filter(Boolean).join(' · '))+'</span>':'')+
      (hasPending(c)?'<br><span class="pill tone-amber">Photos to review</span>':'')+'</td><td>'+
      (c.publicEntry?'<span class="pill tone-blue">'+at('જાહેર લિંક','सार्वजनिक लिंक','Public link')+'</span>':'During PAW')+'</td>'+
      [1,2,3,4].map(n=>'<td>'+assignmentBadge(c,n)+'</td>').join('')+
      '<td><button class="ghost" onclick="participantTools(decodeURIComponent(\''+encodeURIComponent(c.id).replace(/'/g,'%27')+'\'))">'+at('રેકૉર્ડ ખોલો','रिकॉर्ड खोलें','Open record')+'</button></td></tr>').join('')+
    '</tbody></table></div>'+(matches.length>size?'<div class="toolbar"><button class="ghost" '+(!page?'disabled':'')+' onclick="renderAssignmentParticipants(undefined,'+(page-1)+')">←</button><span>'+(start+1)+'–'+Math.min(start+size,matches.length)+' / '+matches.length+'</span><button class="ghost" '+(start+size>=matches.length?'disabled':'')+' onclick="renderAssignmentParticipants(undefined,'+(page+1)+')">→</button></div>':''):
    '<p class="muted">'+at('કોઈ સહભાગી મળ્યા નથી.','कोई प्रतिभागी नहीं मिला।','No matching participants.')+'</p>';
}
let assignmentDemo=false, assignmentDemoLinkOpened=false;
function maybeOpenAssignmentDemo(){
  if(assignmentDemoLinkOpened||!owner()||previewRole||
     new URLSearchParams(window.location.search).get('assignmentDemo')!=='1')return false;
  assignmentDemoLinkOpened=true;
  view='assignmentSetup';
  authShell('Assignment 2 · Test link',
    '<p>'+at('અગાઉથી નોંધણી જરૂરી નથી. ડેમો માટે નમૂનાની વિગતો ભરો.','पहले से रजिस्ट्रेशन जरूरी नहीं है। डेमो के लिए नमूना जानकारी भरें।','No registration required. Enter sample details to try the assignment.')+'</p>'+
    '<form id="assignmentDemoIdentity">'+sharedAssignmentFields()+
    '<p id="assignmentDemoError" role="alert"></p><button>'+at('આગળ વધો','आगे बढ़ें','Continue')+'</button></form>');
  $('assignmentDemoIdentity').onsubmit=e=>{
    e.preventDefault();
    if(sharedAssignmentDetails(e.currentTarget,$('assignmentDemoError')))startAssignmentDemo();
  };
  return true;
}
function startAssignmentDemo(){
  if(!owner()||previewRole)return;
  assignmentDemo=true;
  const sample=templates().find(a=>a.id===2).content;
  participantData={participant:{name:'Sample Participant'},batchName:'PAW Demo',assignments:[1,2,3,4].map(id=>({
    id,done:id===1,window:{open:id===2,reason:id===2?'Open':'Not started'},content:id===2?sample:{},
  }))};
  renderParticipantPortal();
}
function exitAssignmentDemo(){assignmentDemo=false;participantData=null;render()}
function showAssignmentDemoResult(){
  const done=participantData.assignments[1].done;
  const contact={assignments:participantData.assignments.map(a=>a.done)};
  authShell('Assignment demo', '<p>Sample data only.</p><h3>ICL Calling Desk · During PAW</h3>'+
    '<table><thead><tr><th>Participant</th><th>A1</th><th>A2</th><th>A3</th><th>A4</th></tr></thead><tbody><tr><td>Sample Participant</td>'+
    [1,2,3,4].map(n=>'<td>'+assignmentBadge(contact,n)+'</td>').join('')+'</tr></tbody></table>'+
    '<h3>Owner · Participant record</h3><p>Link status: Active (sample)</p><p>Assignment 2: '+(done?'Done':'Not done')+'</p>'+
    (done?'<p>Submitted '+esc(new Date(participantData.assignments[1].submission.at).toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p><details><summary>View submission</summary><p>'+esc(participantData.assignments[1].submission.answers.q1||'Notebook photo attached')+'</p></details><button class="ghost" onclick="participantData.assignments[1].done=false;renderParticipantPortal()">Reopen demo assignment</button>':'')+
    (participantData.assignments[1].photoReview?.status==='pending'?
      '<p>Photo review pending. In the live app, Owner checks every answer before approval.</p><button class="ghost" onclick="participantData.assignments[1].photoReview.status=\'approved\';renderParticipantForm()">Simulate Owner approval</button>':'')+
    '<p><button onclick="exitAssignmentDemo()">Back to Assignments</button></p>');
}

let workshopSettings=[],participantKey='',participantData=null,participantAssignment=0,participantLanguage='en',participantAnswers={},participantPhotos=[],participantCacheKey='';
function localIst(ts){return ts?new Date(ts+19800000).toISOString().slice(0,16):''}
async function workshopManager(){if(!owner()){lockedScreen();return}$('app').innerHTML='<section class="card"><h2>'+at('ખાનગી PPT / Workshop Files','निजी PPT / Workshop Files','Private PPT / workshop files')+'</h2><p>'+at('ફક્ત Owner જોઈ અને Download કરી શકે છે.','सिर्फ Owner देख और Download कर सकता है।','Only the Owner can view and download these files.')+'</p><div class="material-upload"><input id="workshopMaterial" type="file" accept=".pdf,.ppt,.pptx,.jpg,.jpeg,.png,.webp"><button id="workshopUploadButton" disabled onclick="uploadWorkshopMaterial()">Upload</button></div><p id="workshopUploadLimit" class="small"></p><p id="workshopUploadProgress" role="status"></p><div id="workshopFiles"></div></section>';await loadWorkshopConfiguration().catch(()=>{if($('workshopUploadProgress'))$('workshopUploadProgress').textContent='Could not load Materials. Refresh to try again.'})}
function showMaterialUploadLimit(limits){
  const button=$('workshopUploadButton'),hint=$('workshopUploadLimit');
  if(!button||!hint)return;
  const {maxSize=0,chunkSize=0}=limits||{};
  button.dataset.maxSize=String(maxSize);
  button.dataset.chunkSize=String(chunkSize);
  button.disabled=!maxSize;
  hint.textContent=!maxSize?'Storage unavailable. Refresh to check again.':
    chunkSize?at('ફાઇલ દીઠ 4 GB સુધી. મોટી ફાઇલ અપલોડ થાય ત્યાં સુધી આ પેજ ખુલ્લું રાખો.','हर फ़ाइल 4 GB तक। अपलोड पूरा होने तक यह पेज खुला रखें।','Up to 4 GB per file. Keep this page open during large uploads.'):
    'Up to 25 MB per file. Large uploads are currently unavailable.';
}
async function loadWorkshopConfiguration(){
  const batch=activeBatch,section=view,files=$('workshopFiles'),assignments=$('workshopAssignments');
  const panel=section==='assignmentSetup'?$('assignmentParticipants'):null;
  const roster={batch,people:[]};
  if(panel){
    publicAssignmentRosters.set(panel,roster);
    renderAssignmentParticipants();
  }
  if(previewRole||D?.me?.role!=='owner'){workshopSettings=[];renderWorkshopAssignments();return}
  const host=files||assignments;
  const r=await fetch('/api/workshop-admin',{headers:{'X-Paw-Batch':batch}}),x=await r.json();
  if(batch!==activeBatch||view!==section||!host?.isConnected||previewRole||D?.me?.role!=='owner')return;
  if(panel&&publicAssignmentRosters.get(panel)!==roster)return;
  if(!r.ok){toast(x.error);return}
  if(panel){
    roster.people=(x.publicParticipants||[]).filter(c=>c.publicEntry===true);
    renderAssignmentParticipants();
  }
  workshopSettings=x.settings||[];
  if(files)showMaterialUploadLimit(x.materialUpload);
  if(files)files.innerHTML=x.files.length?'<ul class="workshop-downloads">'+x.files.map(file=>
    '<li><span>'+esc(file.name)+'</span><a class="file-download" href="/api/workshop-file?id='+encodeURIComponent(file.id)+'&amp;batch='+encodeURIComponent(batch)+
    '">'+at('ડાઉનલોડ કરો','डाउनलोड करें','Download')+'</a></li>'
  ).join('')+'</ul>':'<p class="muted">'+at('હજુ કોઈ ફાઇલ અપલોડ થઈ નથી.','अभी कोई फ़ाइल अपलोड नहीं हुई।','No files uploaded yet.')+'</p>';
  renderWorkshopAssignments();
}
function renderWorkshopAssignments(){const host=$('workshopAssignments');if(!host)return;host.innerHTML=[1,2,3,4].map(id=>{const cfg=workshopSettings.find(x=>x.assignment===id)||{},content=templates().find(x=>x.id===id).content;return '<article class="assignment-settings"><h3>Assignment '+id+' · '+(id===1?'Personality Profile':'Written answers / notebook photos')+'</h3><p>'+Object.values(content).reduce((n,c)=>Math.max(n,c.questions?.length||0),0)+' '+at('પ્રશ્નો ઉમેર્યા','प्रश्न जोड़े','questions added')+'</p><button class="ghost" onclick="openAssignment('+id+')">'+at('પ્રશ્નો ઉમેરો / Edit','प्रश्न जोड़ें / Edit','Add / edit questions')+'</button> <button class="ghost" onclick="previewAssignment('+id+')">Preview</button><form id="assignmentSchedule'+id+'"><label>Starting date / time (IST)<input type="datetime-local" name="open" required value="'+localIst(cfg.opens_at)+'"></label><label>Ending date / time (IST)<input type="datetime-local" name="close" required value="'+localIst(cfg.closes_at||(Date.parse((D.workshop?.sessionEnds?.[3]||(D.workshop?.dates?.[3]?D.workshop.dates[3]+'T23:59':''))+'+05:30')+4*86400000))+'"></label><label>'+at('કયા Session પછી ખોલવું?','किस Session के बाद खोलें?','Open after which session?')+'<select name="after">'+[0,1,2,3,4].map(n=>'<option value="'+n+'" '+(n===(cfg.after_session??(id-1))?'selected':'')+'>'+(n?'Session '+n+' completed':at('Sessionની મર્યાદા વગર','Session की सीमा नहीं','No session gate'))+'</option>').join('')+'</select></label><label><input type="checkbox" name="published" '+(cfg.published?'checked':'')+'> '+at('વ્યક્તિગત લિંક માટે Publish કરો','निजी लिंक के लिए Publish करें','Publish for personal links')+'</label><button>'+at('Assignmentનો સમય સાચવો','Assignment का समय सेव करें','Save assignment schedule')+'</button></form></article>'}).join('');[1,2,3,4].forEach(id=>$('assignmentSchedule'+id).onsubmit=async e=>{e.preventDefault();if(previewRole){toast('Preview does not save changes.');return}const f=new FormData(e.target),r=await fetch('/api/workshop-admin',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({assignment:id,opensAt:Date.parse(f.get('open')+'+05:30'),closesAt:Date.parse(f.get('close')+'+05:30'),afterSession:Number(f.get('after')),published:f.get('published')==='on'})}),x=await r.json();toast(r.ok?at('સમય સાચવ્યો','समय सेव किया','Schedule saved'):x.error);if(r.ok)loadWorkshopConfiguration()})}
async function uploadFileInParts(file,endpoint,requestHeaders,scope,onProgress){
  let upload;
  async function send(action,body,part,retry=false){
    const query=new URLSearchParams({...scope,action});
    if(upload){query.set('id',upload.id);query.set('uploadId',upload.uploadId)}
    if(part)query.set('part',String(part));
    const headers={...requestHeaders};
    if(body&&!(body instanceof Blob))headers['Content-Type']='application/json';
    for(let attempt=1;;attempt++){
      let response;
      try{response=await fetch(endpoint+'?'+query,{method:'POST',headers,
        body:body instanceof Blob?body:body?JSON.stringify(body):undefined})}
      catch(error){if(!retry||attempt===3)throw error}
      if(response?.ok)return response.json();
      if(response&&(!retry||attempt===3||response.status<500)){
        const error=await response.json().catch(()=>({}));
        throw Error(error.error||'Upload failed (HTTP '+response.status+').');
      }
      await new Promise(resolve=>setTimeout(resolve,attempt*750));
    }
  }
  try{
      upload=await send('start',{name:file.name,mime:file.type,size:file.size});
      if(!Number.isSafeInteger(upload.chunkSize)||upload.chunkSize<=0)throw Error('Invalid upload settings. Refresh and try again.');
      const parts=[];
      for(let offset=0;offset<file.size;offset+=upload.chunkSize){
        const end=Math.min(offset+upload.chunkSize,file.size);
        parts.push(await send('part',file.slice(offset,end),parts.length+1,true));
        onProgress(Math.floor(end/file.size*100));
      }
      return await send('complete',{parts},null,true);
  }catch(error){
    if(upload)await send('abort').catch(()=>{});
    throw error;
  }
}
async function uploadWorkshopMaterial(){
  if(!owner()||previewRole)return;
  const input=$('workshopMaterial'),button=$('workshopUploadButton'),progress=$('workshopUploadProgress');
  if(button.disabled)return;
  const file=input.files[0],batch=activeBatch,limit=Number(button.dataset.maxSize);
  const chunkSize=Number(button.dataset.chunkSize);
  if(!file||!file.size){progress.textContent='Choose a non-empty file.';return}
  if(file.size>limit){progress.textContent=chunkSize?'Choose a file up to 4 GB.':'Choose a file up to 25 MB.';return}
  button.disabled=input.disabled=true;
  try{
    progress.textContent='Starting upload…';
    if(!chunkSize||file.size<=chunkSize){
      const form=new FormData();form.append('file',file);
      const response=await fetch('/api/workshop-upload',{method:'POST',headers:{'X-Paw-Batch':batch},body:form});
      if(!response.ok){
        const error=await response.json().catch(()=>({}));
        throw Error(error.error||'Upload failed (HTTP '+response.status+').');
      }
    }else{
      await uploadFileInParts(file,'/api/workshop-upload',{'X-Paw-Batch':batch},{},percent=>{
        progress.textContent=percent===100?'Finishing upload…':'Uploaded '+percent+'%';
      });
    }
    progress.textContent='Upload complete.';
    input.value='';
    toast('Upload complete.');
    if(batch===activeBatch&&view==='workshop'&&input.isConnected){
      try{await loadWorkshopConfiguration()}
      catch{progress.textContent='Upload complete. Refresh to see the file.'}
    }
  }catch(error){
    progress.textContent=error.message||'Upload failed. Keep the file and retry.';
    toast(progress.textContent);
  }finally{button.disabled=!Number(button.dataset.maxSize);input.disabled=false}
}
async function downloadStaffFile(event,url){
  event.preventDefault();
  try{
    const response=await fetch(url,{headers:{'X-Paw-Batch':activeBatch}});
    if(!response.ok)throw Error('File unavailable or access denied.');
    const encoded=response.headers.get('Content-Disposition')?.split("filename*=UTF-8''")[1];
    const fileName=encoded?decodeURIComponent(encoded):'PAW-file';
    const objectUrl=URL.createObjectURL(await response.blob());
    const link=document.createElement('a');
    link.href=objectUrl;
    link.download=fileName;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(objectUrl),10000);
  }catch(error){toast(error.message||'Download failed. Please try again.')}
}
async function participantTools(id){
  if(previewRole)return;
  const contact=publicAssignmentParticipants().find(c=>c.id===id)||D.contacts.find(c=>c.id===id&&c.team==='during');
  if(!contact)return;
  const encodedId=encodeURIComponent(id).replace(/'/g,'%27');
  modal('<h2>'+esc(contact.name)+' · Assignments</h2>'+
    (contact.publicEntry?'<p>'+at('જાહેર લિંક','सार्वजनिक लिंक','Public link')+' · '+esc([contact.phone,contact.email].filter(Boolean).join(' · '))+'</p>':'')+'<p>'+
    [1,2,3,4].map(n=>'A'+n+': '+(assignmentIsDone(contact,n)?'Done':'Not done')).join(' · ')+
    '</p><div id="participantLinkResult" role="status"></div><div id="submissionReview">Loading submissions…</div>');
  const host=$('submissionReview'),batch=activeBatch;
  try{
    const response=await fetch('/api/submissions?contact='+encodedId,{headers:{'X-Paw-Batch':batch}}),data=await response.json();
    if(batch!==activeBatch||$('submissionReview')!==host||previewRole)return;
    if(contact.publicEntry&&!publicAssignmentParticipants().includes(contact))return;
    if(!response.ok)throw Error(data.error);
    const buttonText=data.linkActive?'Create new link':'Create personal assignment link';
    if(!contact.publicEntry)$('participantLinkResult').innerHTML='<p>Link status: <b>'+(data.linkActive?'Active':'Not created')+
      '</b></p><button onclick="makeParticipantLink(decodeURIComponent(\''+encodedId+'\'))">'+buttonText+'</button>'+
      (data.linkActive?'<p class="small">Creating a new link replaces the previous link.</p>':'');
    host.innerHTML=data.submissions.map(submission=>{
      const until=!contact.publicEntry&&data.reopenedUntil?.[submission.assignment];
      return '<details><summary>Assignment '+submission.assignment+' · '+(until?'Reopened':'Done')+
        '</summary><p>Submitted '+esc(new Date(submission.submitted_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p>'+
        personalityResult(submission.profileScore,submission.language)+Object.entries(submission.answers).map(([q,a])=>'<p>'+esc(q)+': '+esc(String(a))+'</p>').join('')+
        submission.files.map(file=>'<p><a href="/api/submission-file?id='+encodeURIComponent(file.id)+
          '" onclick="downloadStaffFile(event,this.href)">'+esc(file.name)+'</a></p>').join('')+
        (owner()&&!contact.publicEntry&&(!until||until<Date.now())?'<button class="ghost" onclick="reopenParticipantAssignment(decodeURIComponent(\''+encodedId+'\'),'+submission.assignment+')">Reopen for 24 hours</button>':'')+
        (until?'<p class="small">Reopened until '+esc(new Date(until).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p>':'')+
        '</details>';
    }).join('')||'<p class="muted">No submissions yet.</p>';
    for(const review of data.photoReviews||[]){
      if(review.status!=='pending')continue;
      const key='photoReview'+review.assignment;
      host.insertAdjacentHTML('afterbegin','<form id="'+key+'" class="card"><h3>Review Assignment '+review.assignment+' photos</h3>'+
        '<p>Open the files and tick each question only if the answer is present and readable.</p>'+
        review.files.map(file=>'<p><a href="/api/submission-file?id='+encodeURIComponent(file.id)+'" onclick="downloadStaffFile(event,this.href)">'+esc(file.name)+'</a></p>').join('')+
        review.questions.map(q=>'<label><input type="checkbox" name="question" value="'+esc(q.id)+'"> '+esc(q.prompt)+'</label>').join('')+
        '<button type="submit" name="decision" value="approved">Approve all answers</button> <button type="submit" class="ghost" name="decision" value="changes">Request new photos</button></form>');
      $(key).onsubmit=async event=>{
        event.preventDefault();
        const decision=event.submitter.value,checked=new FormData(event.currentTarget).getAll('question');
        if(decision==='approved'&&checked.length!==review.questions.length){toast('Check every answer before approving.');return}
        try{
          const r=await fetch('/api/assignment-photo-review',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':batch},
            body:JSON.stringify({contactId:id,assignment:review.assignment,decision,checked,fileIds:review.files.map(f=>f.id),language:review.language,version:review.version})});
          const result=await r.json();if(!r.ok)throw Error(result.error);
          if(batch!==activeBatch||$('submissionReview')!==host||previewRole)return;
          if(contact.publicEntry){
            if(!publicAssignmentParticipants().includes(contact))return;
            const pending=contact.assignmentPhotoReviews?.[review.assignment];
            if(pending)pending.status=decision;
            renderAssignmentParticipants();
          }
          await participantTools(id);
        }catch(error){toast(error.message)}
      };
    }
    const previous=data.history.filter(old=>!data.submissions.some(current=>current.assignment===old.assignment&&current.revision===old.revision));
    if(previous.length)host.insertAdjacentHTML('beforeend','<details><summary>Previous submissions</summary>'+previous.map(old=>
      '<h3>Assignment '+old.assignment+'</h3><p>'+esc(new Date(old.submitted_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p>'+
      Object.entries(old.answers).map(([q,a])=>'<p>'+esc(q)+': '+esc(String(a))+'</p>').join('')+
      old.files.map(file=>'<p><a href="/api/submission-file?id='+encodeURIComponent(file.id)+'" onclick="downloadStaffFile(event,this.href)">'+esc(file.name)+'</a></p>').join('')
    ).join('')+'</details>');
  }catch(error){if($('submissionReview')===host)host.textContent=error.message||'Could not load submissions.'}
}
async function makeParticipantLink(id){
  if(previewRole||!D.contacts.some(c=>c.id===id&&c.team==='during'))return;
  const host=$('participantLinkResult'),batch=activeBatch;
  const response=await fetch('/api/participant-link',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':batch},body:JSON.stringify({contactId:id})}),data=await response.json();
  if(batch!==activeBatch||$('participantLinkResult')!==host)return;
  if(!response.ok){toast(data.error);return}
  host.innerHTML='<p>Link status: <b>Active</b></p><label>Personal assignment link<input readonly value="'+esc(data.url)+'" onclick="this.select()"></label><button id="copyParticipantLink">Copy link</button>';
  $('copyParticipantLink').onclick=async()=>{
    try{await navigator.clipboard.writeText(data.url);toast('Link copied.')}
    catch{host.querySelector('input').select();toast('Select and copy the link.')}
  };
}
async function reopenParticipantAssignment(id,assignment){
  if(!owner()||previewRole||!D.contacts.some(c=>c.id===id&&c.team==='during'))return;
  try{
    const response=await fetch('/api/assignment-reopen',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({contactId:id,assignment})});
    const data=await response.json();
    if(!response.ok)throw Error(data.error);
    await load();
    await participantTools(id);
    toast('Assignment reopened for 24 hours.');
  }catch(error){toast(error.message||'Could not reopen assignment.')}
}
async function draftDb(op,key,value){return new Promise(resolve=>{if(!globalThis.indexedDB){resolve(null);return}const open=indexedDB.open('paw-participant-drafts',1);open.onupgradeneeded=()=>open.result.createObjectStore('drafts');open.onerror=()=>resolve(null);open.onsuccess=()=>{const db=open.result,tx=db.transaction('drafts',op==='get'?'readonly':'readwrite'),store=tx.objectStore('drafts'),r=op==='get'?store.get(key):op==='delete'?store.delete(key):store.put(value,key);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null);tx.oncomplete=()=>db.close()}})}
let sharedEntrySession=null;
const assignmentDeviceKeys=new Map();
function assignmentResumeKey(batch){
 const storageKey='paw-assignment-device:'+batch;
 if(assignmentDeviceKeys.has(batch))return assignmentDeviceKeys.get(batch);
 let key;
 try{key=localStorage.getItem(storageKey)}catch{}
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)){
  key=crypto.randomUUID();
  try{localStorage.setItem(storageKey,key)}catch{}
 }
 assignmentDeviceKeys.set(batch,key);
 return key;
}
function sharedAssignmentFields(){
 return '<label>'+at('પૂરું નામ','पूरा नाम','Full name')+'<input name="name" autocomplete="name" required maxlength="100"></label>'+
  '<label>'+at('મોબાઇલ નંબર','मोबाइल नंबर','Mobile number')+'<input type="tel" name="phone" autocomplete="tel" maxlength="35"></label>'+
  '<label>'+at('અથવા ઈમેલ','या ईमेल','Or email')+'<input type="text" inputmode="email" name="email" autocomplete="email" maxlength="254"></label>';
}
function sharedAssignmentDetails(form,status){
 const fields=new FormData(form);
 const name=String(fields.get('name')||'').trim(),phone=String(fields.get('phone')||'').trim(),email=String(fields.get('email')||'').trim();
 const validPhone=/^[+\d\s().-]+$/.test(phone)&&/^\d{7,15}$/.test(phone.replace(/\D/g,''));
 const validEmail=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
 if(!name||(!validPhone&&!validEmail)){
  status.textContent=at('પૂરું નામ અને માન્ય મોબાઇલ નંબર અથવા ઈમેલ લખો.','पूरा नाम और सही मोबाइल नंबर या ईमेल भरें।','Enter your full name and a valid mobile number or email.');
  return null;
 }
 return {name,phone:validPhone?phone:'',email:validEmail?email:''};
}
function showSharedAssignmentEntry(batch,id,message=''){
 authShell('Assignment '+id,
  '<p>'+at('વર્કશોપમાં નોંધણી જરૂરી નથી. શરૂ કરવા માટે તમારું નામ અને મોબાઇલ નંબર અથવા ઈમેલ લખો.','वर्कशॉप में रजिस्ट्रेशन जरूरी नहीं है। शुरू करने के लिए अपना नाम और मोबाइल नंबर या ईमेल भरें।','No workshop registration required. Enter your name and either a mobile number or an email address.')+'</p>'+
  '<form id="sharedEntryForm">'+sharedAssignmentFields()+
  '<p class="small">'+at('પછીથી તમારું કામ ચાલુ રાખવા આ જ ડિવાઇસ અને બ્રાઉઝરમાં એ જ વિગતો ભરો.','बाद में अपना काम जारी रखने के लिए इसी डिवाइस और ब्राउज़र में वही जानकारी भरें।','To resume your work, use the same details in this browser on this device.')+'</p>'+
  '<p id="sharedEntryMessage" role="alert">'+esc(message)+'</p><button type="submit">'+at('આગળ વધો','आगे बढ़ें','Continue')+'</button></form>');
 $('sharedEntryForm').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,button=form.querySelector('button'),status=$('sharedEntryMessage');
  const entered=sharedAssignmentDetails(form,status);
  if(!entered||button.disabled)return;
  button.disabled=true;status.textContent='';
  try{
   const response=await fetch('/api/participant-verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({batch,assignment:id,...entered,resumeKey:assignmentResumeKey(batch)})});
   const result=await response.json();
   if(!response.ok){status.textContent=result.error;return}
   sharedEntrySession={batch,id,token:result.token,draftKey:result.draftKey,phone:entered.phone};
   await participantPortal(true);
  }catch{status.textContent=at('કનેક્શન મળ્યું નથી. ફરી પ્રયત્ન કરો.','कनेक्शन नहीं मिला। फिर कोशिश करें।','Connection failed. Please try again.')}
  finally{button.disabled=false}
 };
}
async function participantPortal(openAfter=false){
 const hash=new URLSearchParams((location.hash||'').replace(/^#/,'')),params=new URLSearchParams(location.search||'');
 const batch=params.get('batch'),id=Number(params.get('assignment')),sharedLink=!hash.get('key')&&!!batch&&[1,2,3,4].includes(id);
 participantKey=hash.get('key')||'';
 if(!participantKey&&sharedLink){
  if(sharedEntrySession?.batch!==batch||sharedEntrySession.id!==id){showSharedAssignmentEntry(batch,id);return}
  participantKey=sharedEntrySession.token;
 }
 authShell(at('તમારા PAW Assignments','आपके PAW Assignments','Your PAW assignments'),'<p id="participantMessage"></p>');
 if(!participantKey){
  $('participantMessage').textContent=at('Assignment 1થી 4માંથી કોઈ એકની લિંક ખોલો.','Assignment 1 से 4 में से किसी एक का लिंक खोलें।','Open a link for Assignment 1, 2, 3 or 4.');
  return;
 }
 participantCacheKey=sharedLink?sharedEntrySession?.draftKey: null;
 if(!participantCacheKey)participantCacheKey=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(participantKey)))).map(x=>x.toString(16).padStart(2,'0')).join('');
 try{
  const response=await fetch('/api/participant-state',{headers:{Authorization:'Bearer '+participantKey}}),result=await response.json();
  if(!response.ok){
   if(sharedLink&&[401,403,404].includes(response.status)){sharedEntrySession=null;showSharedAssignmentEntry(batch,id,result.error);return}
   $('participantMessage').textContent=result.error;return;
  }
  participantData=result;
  if(sharedLink&&sharedEntrySession?.phone)participantData.participant.phone=sharedEntrySession.phone;
  if(!sharedLink)await draftDb('put',participantCacheKey+':state',result);
  if(openAfter&&result.assignments[0]?.window.open&&!result.assignments[0].done)await openParticipantAssignment(id);
  else if(openAfter&&id===1&&result.assignments[0]?.submission?.profileScore){const {profileScore,language}=result.assignments[0].submission;showParticipantScore(profileScore,language)}
  else renderParticipantPortal();
 }catch{
  participantData=sharedLink?null:await draftDb('get',participantCacheKey+':state');
  if(participantData){renderParticipantPortal();toast(at('Network નથી. સાચવેલો Draft જોઈ શકો છો.','Network नहीं है। Draft देख सकते हैं।','Offline: your draft is available.'))}
  else if(sharedLink){sharedEntrySession=null;showSharedAssignmentEntry(batch,id,at('કનેક્શન મળ્યું નથી. ફરી પ્રયત્ન કરો.','कनेक्शन नहीं मिला। फिर कोशिश करें।','Connection failed. Please try again.'))}
  else $('participantMessage').textContent='Connection failed. Please retry when online.';
 }
}
function personalityResult(score,language){
 if(!score)return '';
 const labels={en:['Personality scores','Category','Strengths','Weaknesses','Total'],hi:['व्यक्तित्व स्कोर','श्रेणी','शक्ति','कमज़ोरी','कुल']}[language]||['Personality scores','Category','Strengths','Weaknesses','Total'];
 const names={popular:'Popular (Sanguine)',powerful:'Powerful (Choleric)',perfect:'Perfect (Melancholy)',peaceful:'Peaceful (Phlegmatic)'};
 return '<h4>'+labels[0]+'</h4><div class="tablewrap"><table><thead><tr>'+labels.slice(1).map(label=>'<th>'+label+'</th>').join('')+'</tr></thead><tbody>'+
 Object.entries(names).map(([key,label])=>'<tr><th>'+label+'</th><td>'+esc(score[key].strength)+'</td><td>'+esc(score[key].weakness)+'</td><td>'+esc(score[key].total)+'</td></tr>').join('')+'</tbody></table></div>';
}
function renderParticipantPortal(){if(participantSending)return;authShell(at('તમારા PAW Assignments','आपके PAW Assignments','Your PAW assignments'),(assignmentDemo?'<p>Demo · Sample data only</p><button class="ghost" onclick="exitAssignmentDemo()">Exit demo</button> <button class="ghost" onclick="showAssignmentDemoResult()">See staff views</button>':'')+'<p><b>'+esc(participantData.participant.name)+'</b> · '+esc(participantData.batchName)+'</p>'+participantData.assignments.map(a=>'<section class="card" style="margin:14px 0"><h3>Assignment '+a.id+' · '+(a.done?'Done':'Not done')+'</h3>'+(a.done&&a.submission?.profileScore?'<p><button class="ghost" onclick="showSavedParticipantScore()">View personality score</button></p>':'')+'<p>'+esc(assignmentWindowLabel(a.window.reason))+'</p>'+(a.closesAt?'<p class="small">End: '+esc(new Date(a.closesAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p>':'')+'<button '+(!a.window.open?'disabled':'')+' onclick="openParticipantAssignment('+a.id+')">'+at('Assignment ખોલો','Assignment खोलें','Open assignment')+'</button></section>').join(''))}
let participantAnswerMode='type',participantSending=false;
function showParticipantScore(score,language){
  const displayLanguage=language==='hi'?'hi':'en';
  authShell('Assignment 1',personalityScoreCard(score,participantData.participant.name,displayLanguage,participantData.participant.phone)+'<p><button class="ghost" onclick="renderParticipantPortal()">Back to assignments</button></p>');
 window.scrollTo(0,0);
}
function showSavedParticipantScore(){
 const {profileScore,language}=participantData.assignments.find(a=>a.id===1).submission;
 showParticipantScore(profileScore,language);
}
function showParticipantLanguage(languages){
  authShell('Assignment 1','<form id="participantLanguageForm"><label>Select language<select name="language" required><option value="">Choose a language</option>'+languages.map(code=>'<option value="'+code+'">'+({en:'English',hi:'हिन्दी',gu:'ગુજરાતી',mr:'मराठी'}[code]||code)+'</option>').join('')+'</select></label><button>Continue</button></form>');
 $('participantLanguageForm').onsubmit=event=>{
  event.preventDefault();
  const selected=new FormData(event.currentTarget).get('language');
  if(!languages.includes(selected))return;
  if(selected===participantLanguage)renderParticipantForm();
  else changeParticipantLanguage(selected);
  window.scrollTo(0,0);
 };
 window.scrollTo(0,0);
}
function participantLanguages(assignment){return assignmentLanguages(assignment.id).filter(language=>assignment.content[language]?.questions?.length)}
async function openParticipantAssignment(id){const a=participantData.assignments.find(x=>x.id===id);if(!a?.window.open)return;participantAssignment=id;const draft=assignmentDemo?null:await draftDb('get',participantCacheKey+':'+id);const languages=participantLanguages(a);participantLanguage=[draft?.language,a.photoReview?.language,lang].find(l=>languages.includes(l))||languages[0]||'en';participantAnswers=draft?.answers||a.submission?.answers||{};participantPhotos=draft?.photos||(a.photoReview?.files||a.submission?.files)?.map(x=>({remote:x}))||[];participantAnswerMode=draft?.mode||(participantPhotos.length?'photo':'type');if(id===1)showParticipantLanguage(languages);else renderParticipantForm()}
 function renderParticipantForm(){const a=participantData.assignments.find(x=>x.id===participantAssignment),c=a.content[participantLanguage];authShell('Assignment '+a.id,'<button class="ghost" onclick="renderParticipantPortal()">'+at('પાછળ','पीछे','Back')+'</button>'+(a.id===1?'':'<label>Language<select onchange="changeParticipantLanguage(this.value)">'+participantLanguages(a).map(l=>'<option value="'+l+'" '+(l===participantLanguage?'selected':'')+'>'+({en:'English',hi:'हिन्दी',gu:'ગુજરાતી',mr:'मराठी'}[l]||l)+'</option>').join('')+'</select></label>')+'<h3>'+esc(c.title)+'</h3><p style="white-space:pre-wrap">'+esc(c.instructions||'')+'</p><form id="participantAnswerForm">'+(a.id>1?'<div class="row" aria-label="Answer method">'+
    '<button type="button" class="'+(participantAnswerMode==='type'?'':'ghost')+'" aria-pressed="'+(participantAnswerMode==='type')+'" onclick="setParticipantAnswerMode(\'type\')">'+at('જવાબ ટાઇપ કરો','जवाब टाइप करें','Type answers')+'</button>'+
    '<button type="button" class="'+(participantAnswerMode==='photo'?'':'ghost')+'" aria-pressed="'+(participantAnswerMode==='photo')+'" onclick="setParticipantAnswerMode(\'photo\')">'+at('નોટબુકના ફોટા અપલોડ કરો','नोटबुक के फोटो अपलोड करें','Upload notebook photos')+'</button></div>':'')+
    (a.id>1&&participantAnswerMode==='photo'?'<p class="small">JPG, PNG, WebP or PDF · up to 500 MB per file, up to 8 files. Keep this page open while large files upload.</p>'+
    '<label>'+at('ફોટા કે PDF પસંદ કરો','फोटो या PDF चुनें','Choose photos or PDF')+'<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple onchange="addParticipantPhotos(this.files)"></label><div id="participantPhotos"></div>'+
    '<details><summary>'+at('બધા પ્રશ્નો જુઓ','सभी प्रश्न देखें','View all questions')+'</summary><ol>'+c.questions.map(q=>'<li>'+esc(q.prompt)+'</li>').join('')+'</ol></details>':c.questions.map((q,i)=>'<fieldset style="margin:16px 0;padding:14px;border:1px solid #dce4ee;border-radius:8px"><legend>'+(i+1)+'. '+esc(q.prompt)+'</legend>'+(a.id===1?q.options.map((o,n)=>'<label style="padding:8px"><input type="radio" name="'+esc(q.id)+'" value="'+n+'" required '+(participantAnswers[q.id]===n?'checked':'')+' onchange="participantAnswers[\''+q.id+'\']='+n+';saveParticipantDraft()"> '+esc(o.text)+(o.description?'<span class="small"> · '+esc(o.description)+'</span>':'')+'</label>').join(''):'<textarea rows="5" maxlength="10000" aria-label="Answer '+(i+1)+'" oninput="participantAnswers[\''+q.id+'\']=this.value;saveParticipantDraft();renderParticipantSubmitState()">'+esc(participantAnswers[q.id]||'')+'</textarea>')+'</fieldset>').join(''))+'<p id="participantSaveMessage" role="status">'+at('Draft આ Deviceમાં સાચવાય છે. Submit પછી જ Done થશે.','Draft इस Device में सेव होता है। Submit के बाद ही Done होगा।','Drafts are saved on this device. Done appears only after Submit succeeds.')+'</p><p id="participantReviewStatus" role="status"></p><button type="button" id="participantReviewButton" hidden onclick="submitParticipantAssignment(true)">Send photos for review</button> <button id="participantSubmitButton">'+at('Assignment Submit કરો','Assignment Submit करें','Submit assignment')+'</button></form>');renderParticipantPhotos();$('participantAnswerForm').onsubmit=e=>{e.preventDefault();submitParticipantAssignment()}}
function setParticipantAnswerMode(mode){
  if(participantSending||!['type','photo'].includes(mode))return;
  participantAnswerMode=mode;
  renderParticipantForm();
  saveParticipantDraft();
}
async function changeParticipantLanguage(l){if(participantSending)return;if(assignmentDemo){participantLanguage=l;participantAnswers={};participantPhotos=[];renderParticipantForm();return}await draftDb('put',participantCacheKey+':'+participantAssignment+':lang:'+participantLanguage,{answers:participantAnswers,photos:participantPhotos});const prior=await draftDb('get',participantCacheKey+':'+participantAssignment+':lang:'+l);participantLanguage=l;participantAnswers=prior?.answers||{};participantPhotos=prior?.photos||[];renderParticipantForm();await saveParticipantDraft()}
async function saveParticipantDraft(){if(assignmentDemo)return;await draftDb('put',participantCacheKey+':'+participantAssignment,{language:participantLanguage,mode:participantAnswerMode,answers:participantAnswers,photos:participantPhotos.filter(photo=>photo.remote||photo.file.size<=8*1024*1024)})}
async function addParticipantPhotos(files){if(participantSending)return;for(const file of Array.from(files)){if(participantPhotos.length>=8||file.size>500*1024*1024||!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type)){toast('Up to 8 JPG/PNG/WebP/PDF files, each up to 500 MB.');break}participantPhotos.push({file})}await saveParticipantDraft();renderParticipantPhotos()}
function participantPhotoMatch(assignment){
  const review=assignment.photoReview;
  return !!review&&review.language===participantLanguage&&review.version===(assignment.templateVersion||null)&&
    JSON.stringify(review.files.map(f=>f.id))===JSON.stringify(participantPhotos.map(p=>p.remote?.id));
}
function renderParticipantSubmitState(){
  if(participantAssignment===1)return;
  const assignment=participantData.assignments.find(a=>a.id===participantAssignment);
  const questions=assignment.content[participantLanguage].questions;
  const complete=questions.every(q=>String(participantAnswers[q.id]||'').trim());
  const photoMode=participantAnswerMode==='photo',hasPhotos=photoMode&&participantPhotos.length>0,match=hasPhotos&&participantPhotoMatch(assignment);
  const status=match?assignment.photoReview.status:null;
  $('participantSubmitButton') .hidden=photoMode&&status!=='approved';
  $('participantSubmitButton').disabled=photoMode?status!=='approved':!complete;
  $('participantReviewButton').hidden=!hasPhotos||status==='approved'||status==='pending';
  $('participantReviewStatus').textContent=status==='approved'?'Photos approved. You can now submit.':
    status==='pending'?'Photos are awaiting Owner review. Reopen your link to check.':
    status==='changes'?'Some answers could not be verified. Replace or add clear photos and send them again.':
    photoMode?(hasPhotos?'Send your photos for review before submitting.':'Choose photos or a PDF with all answers.'):'Answer all '+questions.length+' questions to submit.';
}
function renderParticipantPhotos(){const host=$('participantPhotos');if(host)host.innerHTML=participantPhotos.map((p,i)=>'<p>'+esc(p.file?.name||p.remote?.name)+' <button type="button" class="ghost" onclick="participantPhotos.splice('+i+',1);saveParticipantDraft();renderParticipantPhotos()">×</button></p>').join('');renderParticipantSubmitState()}
async function submitParticipantAssignment(requestReview=false){
  const assignment=participantData.assignments.find(a=>a.id===participantAssignment);
  if(assignmentDemo){
    if(requestReview){
      const photos=participantPhotos.map((photo,index)=>({id:'demo-photo-'+index,name:photo.file?.name||photo.remote.name}));
      participantPhotos=photos.map(remote=>({remote}));
      assignment.photoReview={status:'pending',language:participantLanguage,version:null,files:photos};
      showAssignmentDemoResult();
      return;
    }
    if(participantAnswerMode==='photo'?
      !(participantPhotoMatch(assignment)&&assignment.photoReview.status==='approved'):
      !assignment.content[participantLanguage].questions.every(q=>String(participantAnswers[q.id]||'').trim())){
      $('participantSaveMessage').textContent='Answer every question or get the photos approved.';
      return;
    }
    assignment.done=true;
    assignment.submission={answers:{...participantAnswers},at:new Date().toISOString()};
    showAssignmentDemoResult();
    return;
  }
  const button=$(requestReview?'participantReviewButton':'participantSubmitButton');if(button.disabled||participantSending)return;button.disabled=true;participantSending=true;$('participantAnswerForm').inert=true;try{await saveParticipantDraft();const files=participantAnswerMode==='photo'?participantPhotos:[];for(const p of files){if(p.remote)continue;$('participantSaveMessage').textContent=at('ફાઇલ Upload થઈ રહી છે: ','फाइल Upload हो रही है: ','Uploading file: ')+(participantPhotos.indexOf(p)+1)+' / '+participantPhotos.length;const authorization={Authorization:'Bearer '+participantKey};
if(p.file.size>8*1024*1024){
  p.remote=await uploadFileInParts(p.file,'/api/participant-upload',authorization,{assignment:String(participantAssignment)},percent=>{
    $('participantSaveMessage').textContent='Uploading '+p.file.name+' · '+percent+'%';
  });
}else{
  const f=new FormData();f.append('file',p.file);f.append('assignment',String(participantAssignment));
  const response=await fetch('/api/participant-upload',{method:'POST',headers:authorization,body:f}),data=await response.json();
  if(!response.ok)throw Error(data.error);
  p.remote=data;
}delete p.file;await saveParticipantDraft()}const r=await fetch('/api/participant-submit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+participantKey},body:JSON.stringify({assignment:participantAssignment,language:participantLanguage,requestReview,answers:participantAnswers,files:files.map(p=>p.remote.id),templateVersion:participantData.assignments.find(a=>a.id===participantAssignment).templateVersion})}),x=await r.json();if(!r.ok)throw Error(x.error);await draftDb('delete',participantCacheKey+':'+participantAssignment);participantSending=false;if(x.profileScore){const language=participantLanguage;const finished=participantData.assignments.find(a=>a.id===1);finished.done=true;finished.submission={profileScore:x.profileScore,language};showParticipantScore(x.profileScore,language);return}await participantPortal();if(x.reviewPending){toast('Photos sent for Owner review.');return}toast(at('Assignment Submit થયું · Done','Assignment Submit हुआ · Done','Assignment submitted · Done'))}catch(e){$('participantSaveMessage').textContent=(e.message||'Connection failed.')+' '+at('Draft સચવાયેલો છે. ફરી Submit કરો.','Draft सुरक्षित है। फिर Submit करें।','Your draft is retained. Please retry Submit.')}finally{participantSending=false;const form=$('participantAnswerForm');if(form){form.inert=false;renderParticipantSubmitState()}if(participantAssignment===1)button.disabled=false}}
let callingDataGroup='india';
function selectCallingGroup(group){callingDataGroup=group;masterPage=0;query='';statusFilter='';rememberWorkspace();if(view==='masterData')masterData();else contacts()}
function callingRegionControl(){
  return '<label>'+
    at('વિસ્તાર','क्षेत्र','Region')+'<span class="region-control">'+
    (callingDataGroup==='india'?'<span aria-hidden="true">IN</span>':'<span aria-hidden="true">INTL</span>')+
    '<select onchange="selectCallingGroup(this.value)">'+
    ['india','international'].map(region=>'<option value="'+region+'" '+(callingDataGroup===region?'selected':'')+'>'+ (region==='india'?'India':'International')+'</option>').join('')+
    '</select></span></label>';
}
function callingDataActions(upload){
  if(!owner())return '';
  const locked=D.teamLocks?.[team]!==false;
  const action=upload?'openCallingUpload()':team==='mission'&&D.masterSummary?.total>0&&(missionPoolCount(callingDataGroup)!==0||!D.contacts.some(c=>c.team==='mission'&&!c.member&&c.region===callingDataGroup))?'allocateMasterForm()':'allocate()';
  const label=upload?at('ફાઇલ અપલોડ કરો','फ़ाइल अपलोड करें','Upload file'):at('ડેટા ફાળવો','डेटा आवंटित करें','Allocate data');
  const lockMessage=upload?
   at('અપલોડ પહેલાં આ ટીમ Unlock કરો.','अपलोड से पहले टीम अनलॉक करें।','Unlock this team to upload data.'):
   allocationLockMessage(team);
  return '<section class="card data-actions" aria-label="Calling data actions">'+callingRegionControl()+
   (locked&&upload?'':'<button type="button" '+(locked?'disabled aria-describedby="allocationLockHint"':'onclick="'+action+'"')+'>'+label+'</button>')+
   (locked?'<p class="small" id="allocationLockHint">'+lockMessage+'</p>':'')+'</section>';
}
function callingUploadFormat(phase,group){
 const international=group==='international',during=phase==='during';
 const columns=international?['Sr. NO','Full Name','Mobile No.','State','Country','Call Remark','After Call Remark','Registration Remark','Remark',...(during?['Gender','email','kind']:[])]:
  during?['Sr. NO','Full Name','WhatsApp No.','Gender','Welcome Call Status','Join In WhatsApp','email','kind']:
   ['Sr No','Name','Mo. number'];
 const example=international?['1','Sample Participant','07800 900123','Derbyshire','UK','','','','',...(during?['Female','participant@example.com','first']:[])]:
  during?['1','Sample Participant','9000000000','Female','Done','Yes','participant@example.com','first']:
   ['1','Sample Participant','9000000000'];
 return '<section class="notice" aria-label="'+at('ફાઇલનું ફોર્મેટ','फ़ाइल का फ़ॉर्मैट','File format')+'"><strong>'+
  at('કૉલમનાં નામ આ રીતે રાખો','कॉलम के नाम ऐसे रखें','Use these column headers')+'</strong>'+
  '<div class="tablewrap"><table><thead><tr>'+columns.map(value=>'<th scope="col">'+esc(value)+'</th>').join('')+
  '</tr></thead><tbody><tr>'+example.map(value=>'<td>'+esc(value)+'</td>').join('')+'</tr></tbody></table></div>'+
  '<p class="small">'+at('ઉપરની પંક્તિ ઉદાહરણ છે. Excel હોય તો ડેટા પહેલી worksheetમાં રાખો. Sr No વૈકલ્પિક છે.','ऊपर की पंक्ति उदाहरण है। Excel में डेटा पहली worksheet में रखें। Sr No वैकल्पिक है।','The row above is an example. For Excel, put the data on the first worksheet. Sr No is optional.')+'</p>'+
  '<p class="small">'+(international?
   at('દરેક રેકોર્ડમાં Country આપો. UK અને Canadaના સ્થાનિક નંબર ચાલશે. બીજા દેશ માટે country code આપો. શીટનું શીર્ષક અને ટીમની વિગતો ઉપર રહી શકે.','हर रिकॉर्ड में Country दें। UK और Canada के स्थानीय नंबर चलेंगे। दूसरे देशों के लिए country code दें। शीर्षक और टीम की जानकारी ऊपर रख सकते हैं।','Include Country for each record. Local UK and Canadian numbers are accepted. For other countries, include the dialing code. The title and team details may appear above the headers.'):
   at('India માટે 10 અંકનો મોબાઇલ નંબર આપો.','India के लिए 10 अंकों का मोबाइल नंबर दें।','For India, use a 10-digit mobile number.'))+'</p>'+
  (during?'<p class="small"><strong>Gender</strong> · '+at('Male અથવા Female લખો. જૂની શીટમાં M કે F પણ ચાલશે.','Male या Female लिखें। पुरानी शीट में M या F भी चलेगा।','Enter Male or Female. M and F in older sheets are also accepted.')+'</p>':'')+
  (during?'<p class="small">'+at('જૂની During શીટમાં email અને kind ન હોય તો પણ upload થઈ શકે. kind ખાલી હોય તો પ્રકાર નોંધાયો નથી દેખાશે. જાહેર Assignment લિંક માટે નોંધણી જરૂરી નથી. જૂની Assignment કૉલમ અહીંથી import થતી નથી.','पुरानी During शीट email और kind के बिना भी अपलोड हो सकती है। kind खाली हो तो प्रकार दर्ज नहीं है दिखेगा। सार्वजनिक Assignment लिंक के लिए रजिस्ट्रेशन जरूरी नहीं है। पुरानी Assignment कॉलम इंपोर्ट नहीं होंगी।','Older During sheets can be uploaded without email or kind. A blank kind appears as Type not recorded. Public assignment links need no registration. Old Assignment columns are ignored.')+'</p>':'')+'</section>';
}
function openCallingUpload(){
 if(!owner()||previewRole||view!=='masterData')return;
 if(team!=='during')return openCallingFileUpload();
 modal('<h2>'+at('ડેટા ક્યાંથી લાવવો?','डेटा कहाँ से लाना है?','Choose data source')+'</h2><div class="toolbar"><button onclick="openCflConnection()">CFL Dashboard · '+at('બૅચ જોડો','बैच जोड़ें','Connect batch')+'</button><button class="ghost" '+(D.teamLocks?.[team]!==false?'disabled':'')+' onclick="openCallingFileUpload()">Excel / CSV · '+at('ફાઇલ અપલોડ','फ़ाइल अपलोड','Upload file')+'</button></div><p>'+at('Dashboardનું registration data During ટીમમાં આવશે.','Dashboard का registration data During टीम में आएगा।','Dashboard registrations enter the During team.')+'</p>');
}
let cflSources=[];
async function openCflConnection(){
 if(!owner()||previewRole||team!=='during')return;
 modal('<h2>CFL Dashboard · '+at('બૅચ જોડો','बैच जोड़ें','Connect batch')+'</h2><p role="status">'+at('બૅચની યાદી લાવી રહ્યા છીએ…','बैच की सूची ला रहे हैं…','Loading available batches…')+'</p>');
 const destination=activeBatch;
 try{
  const response=await fetch('/api/cfl-sources'),data=await response.json();if(!response.ok)throw Error(data.error||'Could not load batches');
  cflSources=data.workshops;
  modal('<h2>CFL Dashboard · '+at('બૅચ જોડો','बैच जोड़ें','Connect batch')+'</h2><p>'+at('પસંદ કરેલા બૅચના જૂના અને નવા registrations આપમેળે During ટીમમાં આવશે.','चुने हुए बैच के पुराने और नए registrations अपने आप During टीम में आएंगे।','Existing and future registrations from this source sync automatically into the During team.')+'</p><form id="cflConnectForm"><label>'+at('Dashboard workshop / બૅચ','Dashboard workshop / बैच','Dashboard workshop / batch')+'<select id="cflSourceChoice" required><option value="">'+at('પસંદ કરો','चुनें','Select a source')+'</option>'+cflSources.map((w,i)=>'<optgroup label="'+esc(w.title)+'"><option value="'+i+':all">'+esc(w.title)+' · '+at('બધા બૅચ','सभी बैच','All batches')+' · '+w.registrationCount+'</option>'+(w.batches||[]).map((b,j)=>'<option value="'+i+':'+j+'">'+esc(b.name)+' · '+esc(b.status)+' · '+b.registrationCount+'</option>').join('')+'</optgroup>').join('')+'</select></label><label>'+at('PAW માં કયા બૅચમાં લાવવું?','PAW में किस बैच में लाना है?','Destination PAW batch')+'<select id="cflTargetChoice">'+D.batches.map(b=>'<option value="'+esc(b.id)+'" '+(b.id===destination?'selected':'')+'>'+esc(b.name)+'</option>').join('')+'</select></label><p class="notice">'+at('એક જ Dashboard બૅચ ઘણા PAW બૅચ સાથે જોડી શકો છો. દરેક PAW બૅચમાં calling notes અને assignments અલગ રહેશે.','एक Dashboard बैच कई PAW बैच से जोड़ सकते हैं। हर PAW बैच में calling notes और assignments अलग रहेंगे।','Connect the same Dashboard batch to multiple PAW batches. Each PAW batch keeps its own calling notes and assignment progress.')+'</p><p id="cflConnectStatus" role="status"></p><button id="cflConnectButton">'+at('જોડો અને ડેટા લાવો','जोड़ें और डेटा लाएं','Connect and import')+'</button></form>');
  $('cflConnectForm').onsubmit=async event=>{
   event.preventDefault();const [wi,bi]=$('cflSourceChoice').value.split(':'),workshop=cflSources[Number(wi)];if(!workshop)return;
   const target=$('cflTargetChoice').value,button=$('cflConnectButton');button.disabled=true;$('cflConnectStatus').textContent=at('જોડાઈ રહ્યું છે…','जुड़ रहा है…','Connecting…');
   try{const response=await fetch('/api/cfl-connect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({workshopId:workshop.id,sourceBatchId:bi==='all'?'':workshop.batches[Number(bi)].id,targetBatchId:target})}),result=await response.json();if(!response.ok)throw Error(result.error||'Connection failed');$('modal').close();team='during';await load(result.targetBatchId);toast(at('Dashboard જોડાઈ ગયું. નવા registrations આપમેળે આવશે.','Dashboard जुड़ गया। नए registrations अपने आप आएंगे।','Dashboard connected. New registrations sync automatically.'))}catch(error){$('cflConnectStatus').textContent=error.message;button.disabled=false}
  };
 }catch(error){modal('<h2>CFL Dashboard</h2><p role="alert">'+esc(error.message)+'</p><button onclick="openCflConnection()">'+at('ફરી પ્રયાસ કરો','फिर कोशिश करें','Try again')+'</button>')}
}
function cflSyncPanel(){
 if(!owner()||previewRole||team!=='during')return '';
 return '<section class="card cfl-sync-compact" aria-label="CFL registration sync"><details><summary><strong>CFL Dashboard · Registration sync</strong><span>'+ (D.cflIntegration?.connected?esc(D.cflIntegration.workshopTitle||'CFL')+' · '+D.cflIntegration.total+' linked · '+D.cflIntegration.registeredToday+' today':at('બૅચ જોડો','बैच जोड़ें','Connect a batch'))+'</span></summary><div class="sync-body"><div id="cflSyncSummary">'+cflSyncSummary(D.cflIntegration)+'</div><div class="toolbar"><button onclick="openCflConnection()">'+at('બૅચ જોડો / જુઓ','बैच जोड़ें / देखें','Connect / view batches')+'</button><button class="ghost" onclick="refreshCflStatus(true)">'+at('આવેલો ડેટા જુઓ','आया हुआ डेटा देखें','View received data')+'</button><button class="ghost" onclick="runCflSync(this)">'+at('હમણાં Sync કરો','अभी Sync करें','Sync now')+'</button>'+(D.cflIntegration?.connected?'<button class="ghost danger" onclick="removeCflDataForm()">'+at('Dashboard ડેટા કાઢો','Dashboard डेटा हटाएं','Remove Dashboard data')+'</button>':'')+'</div><div id="cflSyncRecords"></div></div></details></section>';
}
function removeCflDataForm(){
 if(!owner()||previewRole||team!=='during'||!D.cflIntegration?.connected)return;
 const source={...D.cflIntegration},destination=activeBatch,batchName=D.batchName;
 modal('<h2>'+at('Dashboard ડેટા કાઢો','Dashboard डेटा हटाएं','Remove Dashboard data')+'</h2><p><strong>'+esc(batchName)+'</strong> · '+source.total+' '+at('રેકોર્ડ','रिकॉर्ड','records')+'</p><p>'+at('ફક્ત આ PAW બૅચના Dashboardથી આવેલા During records, તેમની calling notes અને assignments કાયમ માટે દૂર થશે. આ બૅચની automatic sync બંધ થશે. Dashboard અને બીજા PAW બૅચનો ડેટા જળવાશે.','सिर्फ इस PAW बैच के Dashboard से आए During records, उनके calling notes और assignments हमेशा के लिए हटेंगे। इस बैच की automatic sync बंद होगी। Dashboard और दूसरे PAW बैच का डेटा सुरक्षित रहेगा।','Permanently removes this PAW batch’s Dashboard-imported During records, their calling notes and assignments, and disconnects its automatic sync. The Dashboard and other PAW batches are unchanged.')+'</p><form id="cflRemoveForm"><label>'+at('ખાતરી માટે આ PAW બૅચનું નામ લખો','पुष्टि के लिए इस PAW बैच का नाम लिखें','Type this PAW batch name to confirm')+'<input id="cflRemoveName" autocomplete="off" required></label><p id="cflRemoveStatus" role="status"></p><button class="danger" type="submit" id="cflRemoveButton" disabled>'+at('ડેટા કાઢો અને sync બંધ કરો','डेटा हटाएं और sync बंद करें','Remove data and disconnect')+'</button><button class="ghost" type="button" onclick="closeCflDataRemoval()">'+at('રદ કરો','रद्द करें','Cancel')+'</button></form>');
 $('cflRemoveName').oninput=()=>{$('cflRemoveButton').disabled=$('cflRemoveName').value!==batchName};
 $('cflRemoveForm').onsubmit=async event=>{
  event.preventDefault();const button=$('cflRemoveButton');button.disabled=true;
  try{const response=await fetch('/api/cfl-remove-data',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({targetBatchId:destination,team:'during',workshopId:source.workshopId,sourceBatchId:source.sourceBatchId,expectedCount:source.total,confirmBatchName:$('cflRemoveName').value})}),result=await response.json();if(!response.ok)throw Error(result.error||'Removal failed');$('modal').close();await load(destination);toast(at('આ PAW બૅચનો Dashboard ડેટા દૂર કર્યો અને sync બંધ કરી.','इस PAW बैच का Dashboard डेटा हटाया और sync बंद की।','Dashboard data removed and sync disconnected for this PAW batch.'))}catch(error){$('cflRemoveStatus').textContent=error.message;button.disabled=false}
 };
}
function closeCflDataRemoval(){$('modal').close()}
function cflSyncSummary(s){
 if(!s?.connected)return '<p>'+at('આ PAW બૅચ Dashboard સાથે જોડાયેલો નથી.','यह PAW बैच Dashboard से जुड़ा नहीं है।','This PAW batch is not connected to the Dashboard.')+'</p>';
 const stamp=s.lastSuccess?new Date(s.lastSuccess).toLocaleString(lang==='gu'?'gu-IN':lang==='hi'?'hi-IN':'en-IN',{timeZone:'Asia/Kolkata'}):'—';
 const stale=!s.lastSuccess||Date.now()-Date.parse(s.lastSuccess)>300000;
 return '<p><b>'+esc(s.workshopTitle||'CFL')+'</b> · '+esc(s.sourceBatchName||at('બધા બૅચ','सभी बैच','All batches'))+'</p><div class="toolbar"><span class="pill">'+at('આજે નોંધાયેલા','आज पंजीकृत','Registered today')+': '+s.registeredToday+'</span><span class="pill">'+at('આજે PAW માં આવ્યા','आज PAW में आए','Imported today')+': '+s.importedToday+'</span><span class="pill">'+at('કુલ જોડાયેલા','कुल जुड़े','Total linked')+': '+s.total+'</span></div><p class="small">'+at('છેલ્લી સફળ sync','आखिरी सफल sync','Last successful sync')+': '+esc(stamp)+' IST · '+at('દર મિનિટે તપાસ','हर मिनट जाँच','Checked every minute')+'</p>'+(stale?'<p role="status">'+at('છેલ્લા 5 મિનિટમાં સફળ sync નથી. Sync now વડે તપાસો.','पिछले 5 मिनट में सफल sync नहीं हुई। Sync now से जाँचें।','No successful sync in the last 5 minutes. Use Sync now to check.')+'</p>':'')+(s.missing||s.unresolved?'<p role="status">'+at('ચકાસવાના રેકોર્ડ','जाँचने वाले रिकॉर्ड','Records needing review')+': '+(s.missing+s.unresolved)+'</p>':'');
}
async function refreshCflStatus(showRecords=false){
 if(!D||!owner()||previewRole||team!=='during'||!['contacts','masterData'].includes(view))return;
 const batch=activeBatch;
 try{const r=await fetch('/api/cfl-sync?batch='+encodeURIComponent(batch)),x=await r.json();if(batch!==activeBatch)return;if(!r.ok)throw Error(x.error||'Sync status unavailable');D.cflIntegration=x.summary;const host=$('cflSyncSummary');if(host)host.innerHTML=cflSyncSummary(x.summary);
 if(showRecords&&$('cflSyncRecords'))$('cflSyncRecords').innerHTML='<p>'+at('છેલ્લા 100 રેકોર્ડ · સમય IST પ્રમાણે. Allocation ની list તાજી કરવા Refresh દબાવો.','आखिरी 100 रिकॉर्ड · समय IST में। Allocation की सूची ताज़ा करने के लिए Refresh दबाएं।','Latest 100 records · Times in IST. Refresh to update the allocation list.')+'</p><button class="ghost" onclick="load()">'+at('Allocation Refresh','Allocation Refresh','Refresh allocation')+'</button><div class="tablewrap"><table><thead><tr><th>'+at('નામ','नाम','Name')+'</th><th>Mobile</th><th>'+at('નોંધણી','पंजीकरण','Registered')+'</th><th>'+at('PAW માં આવ્યા','PAW में आए','Imported')+'</th><th>Status</th></tr></thead><tbody>'+x.records.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.phone)+'</td><td>'+esc(c.registeredAt?new Date(c.registeredAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'—')+'</td><td>'+esc(c.importedAt?new Date(c.importedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):at('અગાઉ sync થયેલ','पहले sync हुआ','Previously synced'))+'</td><td>'+esc(c.missing?'Removed at source · review':c.unresolved?'Batch unresolved · review':c.status)+'</td></tr>').join('')+'</tbody></table></div>';
 }catch(error){if(showRecords)toast(error.message)}
}
async function runCflSync(button){
 if(!owner()||previewRole||team!=='during')return;
 button.disabled=true;try{const r=await fetch('/api/cfl-sync',{method:'POST'}),x=await r.json();if(!r.ok)throw Error(x.error||'Sync failed');await load();await refreshCflStatus(true);toast(at('Sync પૂર્ણ','Sync पूरी','Sync completed'))}catch(error){toast(error.message)}finally{button.disabled=false}
}
if(typeof setInterval==='function')setInterval(()=>{if(!$('modal')?.open)refreshCflStatus(false)},30000);
function openCallingFileUpload(){
 if(!owner()||previewRole||view!=='masterData'||D.teamLocks?.[team]!==false)return;
 modal('<h2>'+at('ફાઇલ અપલોડ કરો','फ़ाइल अपलोड करें','Upload file')+'</h2><p>'+esc(D.batchName||'PAW 29')+' · '+tn(team)+' · '+(callingDataGroup==='india'?'India':'International')+'</p>'+
  callingUploadFormat(team,callingDataGroup)+
  '<label>Excel (.xlsx) / CSV<input id="callingGroupFile" type="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label>'+
  '<p id="callingUploadStatus" role="status"></p><button id="callingUploadButton" onclick="uploadCallingGroup()">'+at('અપલોડ કરો','अपलोड करें','Upload')+'</button>');
}
function validateCallingUploadRow(row,phase,group){
 const country=String(row.country||'').trim();
 const isIndia=['india','in','bharat','भारत','ભારત'].includes(country.toLowerCase());
 if(!row.name||!row.phone)return 'Missing name or phone';
 if((group==='india'&&country&&!isIndia)||(group==='international'&&(!country||isIndia)))return 'Country does not match the selected region';
 if(phase==='during'){
  const digits=row.phone.replace(/\D/g,'');
  if(digits.length<7||digits.length>15)return 'Invalid phone number';
  row.kind=(row.kind||'').trim().toLowerCase();
  if(row.kind&&!['first','repeater'].includes(row.kind))return 'Expected first or repeater';
  const email=(row.email||row['email id']||row['email address']||'').trim();
  if(email&&(email.length>254||!/^([^@\s]+)@[^@\s]+\.[^@\s]+$/.test(email)))return 'Invalid registration email';
 }
 row.region=group;
 row.country=group==='india'?'India':country;
 return '';
}
async function uploadCallingGroup(){if(!owner()||previewRole||D.teamLocks?.[team]!==false)return;const input=$('callingGroupFile'),button=$('callingUploadButton'),file=input?.files[0];if(!file||file.size>8*1024*1024){toast('Choose an Excel (.xlsx) or CSV file up to 8 MB.');return}if(!button||button.disabled)return;button.disabled=true;input.disabled=true;const batch=activeBatch,phase=team,group=callingDataGroup;const sameScope=()=>batch===activeBatch&&phase===team&&group===callingDataGroup;try{const extension=file.name.split('.').pop().toLowerCase();if(!['xlsx','csv'].includes(extension))throw Error('Choose an Excel (.xlsx) or CSV file.');const reader=await import('/spreadsheet-reader.js');const rows=extension==='xlsx'?await reader.readCallingWorkbook(file):reader.readCallingRows(parseCSV(await file.text(),true));if(!sameScope())throw Error('The selected batch, team or region changed. Reopen Upload file.');if(!rows.length||rows.length>50000)throw Error('Use a file with 1 to 50,000 rows.');
const rejected=[],accepted=[];
rows.forEach((row,index)=>{
 const issue=validateCallingUploadRow(row,phase,group);
 if(issue){rejected.push({serial:row.sr_no||row.sourceRow||index+1,issue});return}
 const phone=group==='international'?reader.internationalCallingPhone(row.phone,row.country):row.phone;
 if(!phone){rejected.push({serial:row.sr_no||row.sourceRow||index+1,issue:'Check country and mobile number'});return}
 accepted.push({...row,phone,phoneOriginal:row.phone,sourceRow:row.sourceRow||index+2,sourceSr:row.sr_no||index+1});
});
if(!accepted.length)throw Error('No valid rows. Sr No '+rejected[0].serial+': '+rejected[0].issue);
let receipt;
const importId='owner-'+crypto.randomUUID();
if(phase==='mission'){const request=async b=>{const r=await fetch('/api/master/action',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':batch},body:JSON.stringify({action:'upload',importId,fileName:file.name,...b})}),x=await r.json();if(!r.ok)throw Error(x.error);return x};await request({uploadAction:'init',expectedRows:accepted.length});for(let i=0;i<accepted.length;i+=500){await request({uploadAction:'chunk',chunkIndex:i/500,rows:accepted.slice(i,i+500).map(r=>({sourceRow:r.sourceRow,sourceSr:r.sourceSr,originalName:r.name,nameEn:r.name,phone:r.phone,phoneOriginal:r.phoneOriginal,country:r.country,region:r.region,state:r.state,sourceCallRemark:r['call remark'],sourceAfterCallRemark:r['after call remark'],sourceRegistrationRemark:r['registration remark'],sourceRemark:r.remark}))});if($('callingUploadStatus'))$('callingUploadStatus').textContent=Math.min(i+500,accepted.length)+' / '+accepted.length}receipt=(await request({uploadAction:'complete'})).import}else{for(let i=0;i<accepted.length;i+=1000){if(!sameScope())throw Error('The selection changed during upload. Review the rows already saved.');if(!await save('import',{team:'during',importId,fileName:file.name,rows:accepted.slice(i,i+1000),allowNoChanges:true}))return}}if($('callingGroupFile')===input)$('modal').close();await load();
const duplicates=receipt?receipt.received-receipt.stored:0;
if(duplicates||rejected.length||receipt?.nameReview||receipt?.phoneReview){
 const details=rejected.length?'<details><summary>'+rejected.length+' '+at('રો છોડવામાં આવી','पंक्तियां छोड़ी गईं','rows skipped')+'</summary><ul>'+rejected.slice(0,50).map(row=>'<li>Sr No '+esc(row.serial)+' · '+esc(row.issue)+'</li>').join('')+'</ul>'+(rejected.length>50?'<p>Showing the first 50 skipped rows.</p>':'')+'</details>':'';
 modal('<h2>'+at('અપલોડનો રિપોર્ટ','अपलोड रिपोर्ट','Upload report')+'</h2>'+
  (receipt?'<p>'+receipt.stored+' '+at('રો સાચવાઈ','पंक्तियां सेव हुईं','rows saved')+'</p><p>'+at('નામની ચકાસણી','नाम की जांच','Name review')+' · '+receipt.nameReview+'<br>'+at('ફોનની ચકાસણી','फ़ोन की जांच','Phone review')+' · '+receipt.phoneReview+'</p>':'')+(duplicates?'<p>'+duplicates+' '+at('ડુપ્લિકેટ ફોન નંબર છોડ્યા','डुप्लिकेट फोन नंबर छोड़े गए','duplicate phone rows skipped')+'</p>':'')+details);
}else toast(at('ડેટા Upload થયો. હજી કોઈને ફાળવ્યો નથી.','डेटा Upload हुआ। अभी किसी को आवंटित नहीं हुआ।','Uploaded. Data has not been automatically assigned.'))}catch(e){toast(e.message)}finally{button.disabled=false;input.disabled=false}}
function connections(){if(!owner())return;$('app').innerHTML='<section class="card"><h2>'+at('ડેટા અને જોડાણો · ફક્ત Owner','डेटा और कनेक्शन · सिर्फ Owner','Data and connections · Owner only')+'</h2><p>'+at('CSV અપલોડ Master Dataમાં અને ફાળવણી Data Allocationમાં કરો. આ વિભાગ બહારના Registration Dashboardનું જોડાણ અને Export માટે છે.','CSV Master Data में अपलोड करें और Data Allocation में बाँटें। यह भाग Registration Dashboard कनेक्शन और Export के लिए है।','Upload files in Master Data and assign records in Data Allocation. This section is for the external registration connection and exports.')+'</p><h3>Registration Dashboard</h3><p>'+at('સીધું Auto-sync હજી જોડાયું નથી. હાલમાં CSV Uploadથી ડેટા લો.','सीधा Auto-sync अभी नहीं जुड़ा। फिलहाल CSV Upload करें।','Direct automatic sync is not connected yet. Use CSV uploads for now.')+'</p><a href="https://dashboard.coachforlife.in/register/r-07t8028" target="_blank" rel="noopener">Registration Dashboard</a><p><button class="ghost" onclick="exportData()">CSV Download</button></p><p>'+at('Assignment Submit આ સોફ્ટવેરમાં જ થશે; અલગ Google Form જરૂરી નહીં પડે.','Assignment इसी सॉफ्टवेयर में Submit होंगे; अलग Google Form की जरूरत नहीं।','Assignments are submitted in this app; no separate Google Form is needed.')+'</p></section>'}
function guide(){
 const r=D.me.role, steps=[];
 const add=(page,title,gu,hi,en)=>steps.push({page,title,text:at(gu,hi,en)});
 const overviewLabel=at('કામનો સારાંશ','काम का सारांश','Overview');
 const teamLabel=at('મારી ICL ટીમ','मेरी ICL टीम','My ICL team');
 const desk='ICL Calling Desk';
 if(r==='member'){
  add('overview',overviewLabel,'તમારા કરેલા અને બાકી કૉલનો ચાર્ટ જુઓ.','अपने किए और बाकी कॉल का चार्ट देखें।','Check your calling progress, callbacks and pending calls.');
  add('desk',desk,'તમારું નામ અને ટીમ તપાસો. નામ કે ફોનથી વ્યક્તિ શોધો. લિસ્ટ ખાલી હોય તો શોધ સાફ કરો, All calls પસંદ કરો અને Refresh કરો. હજી 0 હોય તો તમારા લીડરને બેચનું નામ જણાવો.','अपना नाम और टीम देखें। नाम या फ़ोन से खोजें। सूची खाली हो तो खोज हटाएँ, All calls चुनें और Refresh करें। फिर भी 0 हो तो लीडर को बैच का नाम बताएँ।','Check your name and team. Search by name or phone. If the list is empty, clear search, select All calls and refresh. If still empty, tell your leader the batch name.');
  add('desk',at('કૉલ અને નોંધ','कॉल और नोट','Make a call and save the result'),'વ્યક્તિ પાસે Start call દબાવો. કૉલ પછી પરિણામ પસંદ કરો, Remarkમાં આગળ શું કરવાનું છે તે લખો અને Save કરો. પછી જ બીજો કૉલ શરૂ કરો.','नाम के पास Start call दबाएँ। कॉल के बाद परिणाम चुनें, Remark में अगला कदम लिखें और Save करें। फिर अगली कॉल करें।','Choose Start call beside a participant. After the call, select the outcome, write the next step in Remark and save before starting another call.');
 }else if(r==='leader'){
  add('members',teamLabel,'તમારા નામ નીચે બધા મેમ્બર છે કે નહીં જુઓ. નામ ખૂટે તો બેચ અને મેમ્બરનું નામ Headને જણાવો.','अपने नाम के नीचे सभी सदस्य जाँचें। कोई नाम छूटे तो बैच और सदस्य का नाम Head को बताएँ।','Check the members under your name. Report missing names to your Head with the batch name.');
  add('overview',overviewLabel,'આજે કોના કૉલ બાકી છે તે જુઓ અને તે મેમ્બર સાથે આગળનું કામ નક્કી કરો.','देखें किसके कॉल बाकी हैं और उस सदस्य के साथ अगला काम तय करें।','Check who has calls left today. Agree on the next follow-up with that member.');
  add('desk',desk,'ICL Member પસંદ કરો. બાકી કૉલ અને છેલ્લી નોંધ જુઓ. ફાળવણી 0 હોય તો Headને જાણ કરો.','ICL Member चुनें। बचे कॉल और पिछला नोट देखें। आवंटन 0 हो तो Head को बताएँ।','Select an ICL Member. Check pending calls and the latest remarks. Flag zero allocations to your Head.');
 }else if(r==='head'){
  add('overview',overviewLabel,'બેચ અને ખુલ્લી ટીમ પસંદ કરો. લીડર પ્રમાણે કૉલની પ્રગતિ તપાસો અને બાકી કામની સમીક્ષા કરો.','बैच और खुली टीम चुनें। हर लीडर की कॉल प्रगति और बाकी काम जाँचें।','Select the batch and open team. Compare calling progress across leaders and review unfinished work.');
  add('members',teamLabel,'દરેક લીડર નીચે મેમ્બરો તપાસો. ખોટું જોડાણ હોય તો Ownerને સાચી જોડી જણાવો.','हर लीडर के सदस्य जाँचें। गलत जोड़ी हो तो Owner को सही नाम बताएँ।','Check each leader’s roster. Send any corrections to the Owner with the correct leader and member names.');
  add('desk',desk,'પહેલાં Leader અને પછી Member પસંદ કરો. નોંધો તપાસો અને બાકી કૉલ માટે લીડર સાથે સમય નક્કી કરો.','पहले Leader फिर Member चुनें। नोट देखें और बाकी कॉल के लिए लीडर से समय तय करें।','Choose a leader first, then a member. Review the remarks and agree on a follow-up time with the leader.');
 }else if(r==='incharge'){
  add('overview',overviewLabel,'બેચ પ્રમાણે રજીસ્ટ્રેશન અને કૉલનો સારાંશ તપાસો. બાકી કામ Head સાથે ચર્ચો.','बैच के रजिस्ट्रेशन और कॉल देखें। बाकी काम Head से साझा करें।','Review registrations and calls by batch. Discuss pending work with the Head.');
  add('members',teamLabel,'ટીમમાં જવાબદાર લીડર શોધો અને પ્રગતિ તપાસો.','टीम में संबंधित लीडर खोजें और प्रगति जाँचें।','Find the responsible leader and check progress with them.');
 }else if(r==='owner'){
  add('contacts','Data Allocation','બેચ અને ટીમ પસંદ કરો. Create teamથી લીડર અને મેમ્બર ઉમેરો. Team access તપાસો.','बैच और टीम चुनें। Create team से लीडर और सदस्य जोड़ें। Team access जाँचें।','Select a batch and team. Use Create team to add leaders and members. Check Team access.');
  add('masterData','Master Data','Region પસંદ કરો. Upload fileથી Excel અથવા CSV ઉમેરો. During માટે Dashboard બેચ પણ જોડી શકાય.','Region चुनें। Upload file से Excel या CSV जोड़ें। During में Dashboard बैच भी जोड़ सकते हैं।','Choose a region and upload Excel or CSV. For During, you can also connect a Dashboard batch.');
  add('contacts','Allocate data','Region અને Allocate data પસંદ કરો. લીડર, મેમ્બર અને સંખ્યા પસંદ કરીને ફાળવો.','Region और Allocate data चुनें। लीडर, सदस्य और संख्या चुनकर आवंटित करें।','Choose a region and Allocate data. Select a leader and member, check availability, enter the count and confirm.');
  add('overview',overviewLabel,'કૉલ અને અસાઇનમેન્ટની પ્રગતિ તપાસો.','कॉल और असाइनमेंट की प्रगति देखें।','Review call progress and assignment completion.');
  add('assignmentSetup','Assignment Management','અસાઇનમેન્ટ પસંદ કરો, પ્રશ્નો તપાસો અને પ્રકાશિત કરો.','असाइनमेंट चुनें, प्रश्न जाँचें और प्रकाशित करें।','Choose an assignment, review its questions and publish it.');
  add('desk',desk,'મેમ્બર પસંદ કરીને ફાળવેલા કૉલ તપાસો.','सदस्य चुनकर आवंटित कॉल देखें।','Select a member to check assigned calls.');
  add('owners','Owner access','Ownerની ઍક્સેસ તપાસો.','Owner की पहुँच जाँचें।','Review who has Owner access.');
  add('history','Activity history','બેચમાં થયેલા ફેરફાર તપાસો.','बैच में हुए बदलाव देखें।','Check recent changes to the batch.');
  add('workshop','Materials','ખાનગી ફાઇલ પસંદ કરીને Upload કરો.','निजी फ़ाइल चुनें और Upload करें।','Choose a private workshop file and select Upload.');
 }
 if(cflRecipient())add('events','Next PAW & reminders','આગામી તારીખ અને રિમાઇન્ડર તપાસો.','अगली तारीख और रिमाइंडर देखें।','Review upcoming dates and reminders.');
 if(!previewRole){
  if(r==='owner')add('blessings','Blessings','બેચ તપાસો. Registration URL નાખીને Save and make this batch active દબાવો.','बैच जाँचें। Registration URL डालें और Save and make this batch active दबाएँ।','Check the batch, enter its registration URL and choose Save and make this batch active.');
  else if(r==='member')add('blessings','Blessings','રજીસ્ટ્રેશન ખૂલે ત્યારે તમારી લિંક કૉપી કરીને શેર કરો. અહીં પોઇન્ટ તપાસો.','रजिस्ट्रेशन खुलने पर अपना लिंक कॉपी करके साझा करें। यहाँ अंक देखें।','Once registration opens, copy and share your personal link. Check verified registrations and points here.');
  else add('blessings','Blessings','લીડરબોર્ડ જુઓ. રજીસ્ટ્રેશન પછી તમારી લિંક બનાવો.','लीडरबोर्ड देखें। रजिस्ट्रेशन के बाद अपना लिंक बनाएँ।','Review the leaderboard. After registering, create your own link.');
  add('dailyPosts','Daily Posts','આજની પોસ્ટ ખોલીને વાંચો.','आज की पोस्ट खोलकर पढ़ें।','Open today’s post and read it.');
 }
 $('app').innerHTML='<section class="card" data-guide-role="'+esc(r)+'"><h2>'+esc(role[r])+' · '+at('તમારું કામ','आपका काम','Your tasks')+'</h2><div class="paw-guide-grid">'+steps.map(({page,title,text},i)=>'<article class="paw-guide-item"><h3>'+(i+1)+'. '+esc(title)+'</h3><p>'+esc(text)+'</p><button type="button" class="secondary" onclick="go(\''+page+'\')">'+at('ખોલો','खोलें','Open')+' →</button></article>').join('')+'</div></section>';
}
const restoredCallDrafts=new Set();
function persistCallDraft(){if(previewRole||!D?.me.id||!callFormSession)return;draftDb('put','call:'+D.me.id+':'+callFormSession,callDraft[callFormSession])}
function clearStoredCallDraft(id){if(D?.me.id&&!previewRole)draftDb('delete','call:'+D.me.id+':'+id)}
async function restoreStoredCallDraft(id){if(previewRole||restoredCallDrafts.has(id))return;restoredCallDrafts.add(id);const old=JSON.stringify(callDraft[id]),saved=await draftDb('get','call:'+D.me.id+':'+id);if(saved&&D?.activeCall?.id===id&&JSON.stringify(callDraft[id])===old){callDraft[id]=saved;callFormSession='';if($('modal').open)$('modal').close();resumePendingCall()}}
if(typeof addEventListener==='function'){addEventListener('offline',()=>toast(at('Network નથી. ભરેલી Remark / Assignment Draft રાખો; જોડાણ આવે પછી Save કરો.','Network नहीं है। Remark / Assignment Draft सुरक्षित रखें; कनेक्शन आने पर Save करें।','Offline. Keep your remark/assignment draft and retry Save when connected.')));addEventListener('online',()=>toast(at('Network પાછું આવ્યું. બાકી Save ફરી કરો.','Network वापस आया। लंबित Save फिर करें।','Connection restored. Retry any pending Save.')))}

function assignmentWindowLabel(reason){const labels={'Not published':['હજી Publish નથી','अभी Publish नहीं','Not published'],'Dates not set':['તારીખો નક્કી થવાની બાકી','तारीखें तय होनी बाकी','Dates not set'],'Not started':['હજી શરૂ નથી થયું','अभी शुरू नहीं हुआ','Not started'],'Closed':['સમય પૂરો થયો','समय समाप्त','Closed'],'Open':['ખુલ્લું છે','खुला है','Open']};if(labels[reason])return at(...labels[reason]);const m=reason.match(/session (\d)/);return m?at('Session '+m[1]+' પૂરો થયા પછી ખૂલશે','Session '+m[1]+' पूरा होने के बाद खुलेगा','Opens after session '+m[1]):reason}
function eventsHome(){legacyEventsHome();if(D.events?.promotionActive===false)$('app').innerHTML='<div class="notice">'+at('Announcement Reminders શરૂ થશે: ','Announcement Reminders शुरू होंगे: ','Announcement reminders start: ')+esc(D.events.announcementStarts||'PAW date pending')+'</div>'+$('app').innerHTML}


function showLoginChooser(){
 D=null;liveData=null;
 const roles=[
  ['member',at('ICL મેમ્બર લૉગિન','ICL मेंबर लॉगिन','ICL Member Login')],
  ['head',at('ICL હેડ લૉગિન','ICL हेड लॉगिन','ICL Head Login')],
  ['leader',at('લીડર લૉગિન','लीडर लॉगिन','Leader Login')],
  ['owner',at('Owner લૉગિન','ओनर लॉगिन','Owner Login')]
 ];
 authShell('PAW Login',
  '<div class="paw-glass-login" lang="'+lang+'">'+
  '<div class="paw-glass-bar"><div class="paw-glass-brands"><img src="/paw-login-logo.webp" alt="PAW Personality Awareness Workshop">'+
  '<img src="/coach-for-life-logo.png" alt="Coach For Life"></div>'+
  '<div class="paw-glass-actions"><label class="paw-login-language">'+at('ભાષા','भाषा','Language')+'<select onchange="setLanguage(this.value)">'+
  shellLanguages.map(language=>'<option value="'+language+'" '+(lang===language?'selected':'')+'>'+({en:'English',hi:'हिन्दी',gu:'ગુજરાતી',mr:'मराठी'}[language])+'</option>').join('')+
  '</select></label><button type="button" onclick="refreshApp()">'+at('રિફ્રેશ','रिफ्रेश','Refresh')+'</button></div></div>'+
  '<section class="paw-glass-panel" aria-labelledby="pawLoginHeading"><h1 id="pawLoginHeading">'+at('PAW લૉગિન','PAW लॉगिन','PAW Login')+'</h1>'+
  '<form id="pawGlassForm"><label for="pawGlassRole">'+at('તમારી ભૂમિકા','अपनी भूमिका','Section / Role')+'</label>'+
  '<select required id="pawGlassRole" name="role"><option value="" selected disabled>'+at('ભૂમિકા પસંદ કરો','भूमिका चुनें','Select your role')+'</option>'+
  roles.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('')+'</select>'+
  '<label for="pawGlassEmail">'+at('ઈમેલ','ईमेल','Email')+'</label><input id="pawGlassEmail" name="email" type="email" autocomplete="username" maxlength="254" required>'+
  '<label for="pawGlassPassword">'+at('પાસવર્ડ','पासवर्ड','Password')+'</label>'+
  '<div class="paw-glass-password"><input id="pawGlassPassword" type="password" name="password" autocomplete="current-password" maxlength="128" required>'+
  '<button type="button" aria-controls="pawGlassPassword" onclick="togglePasswordVisibility(\'pawGlassPassword\',this)">'+at('બતાવો','दिखाएँ','Show')+'</button></div>'+
  '<p id="pawGlassError" role="alert"></p><button type="submit">'+at('લૉગિન કરો','लॉगिन करें','Sign in')+'</button></form></section></div>');
 $('pawGlassForm').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const {role,email,password}=Object.fromEntries(new FormData(form));
  const button=form.querySelector('button[type="submit"]'),message=$('pawGlassError');
  button.disabled=true;message.textContent='';
  try{
   if(role==='owner'){
    const error=await signInOwner({email,password});
    if(error){message.textContent=error;return}
   }else{
    const {response,data}=await teamAuthFetch('/api/member-auth/login',{username:email,password,role});
    if(!response.ok){message.textContent=data.error;return}
    if(data.onboarding){
     location.replace('/member-login'+(pawLoginDestination()==='/blessings'?'?return_to=%2Fblessings':''));
     return;
    }
   }
   try{localStorage.removeItem('paw-login-scope')}catch{}
   location.replace(pawLoginDestination());
  }catch{
   message.textContent=at('લૉગિન થઈ શક્યું નથી. ફરી પ્રયત્ન કરો.','लॉगिन नहीं हो पाया। फिर कोशिश करें।','Could not sign in. Please try again.');
  }finally{button.disabled=false}
 };
}
async function openTeamLogin(){
 if(memberLoginScope()){showMemberLogin();return}
 if(memberLoginBatch()){showLoginChooser();return}
 if(await resumeTeamJoin())return;
 try{
  const r=await fetch('/api/member-auth/session'),x=await r.json();
  if(r.ok&&x.ok){location.replace(pawLoginDestination());return}
 }catch{}
 showLoginChooser();
}
;

function removedTeamBoard(){
 const removed=D.users.filter(x=>!x.active&&x.team===team&&['leader','member'].includes(x.role));
 const leaders=removed.filter(x=>x.role==='leader'),leaderIds=new Set(leaders.map(x=>x.id));
 const entries=[...leaders,...removed.filter(x=>x.role==='member'&&!leaderIds.has(x.leader))];
 if(!entries.length)return '';
 return '<details class="allocation-unlinked"><summary>'+at('દૂર કરેલી ટીમ / Members','हटाई गई टीम / Members','Removed teams / members')+' · '+removed.length+'</summary>'+entries.map(x=>{const children=x.role==='leader'?removed.filter(m=>m.role==='member'&&m.leader===x.id):[];return '<p><b>'+esc(x.name)+'</b> · '+role[x.role]+(children.length?' · '+children.length+' Members: '+children.map(m=>esc(m.name)).join(', '):'')+' <button class="ghost" onclick="restoreSavedTeam(\''+esc(x.id)+'\')">'+at('પાછા લાવો','वापस लाएं','Restore')+'</button></p>'}).join('')+'</details>';
}
function restoreSavedTeam(id){
 if(!owner()||previewRole)return;const person=D.users.find(x=>x.id===id&&!x.active);if(!person)return;
 const count=1+(person.role==='leader'?D.users.filter(x=>!x.active&&x.role==='member'&&x.team===person.team&&x.leader===id).length:0);
 if(confirm(at('આ લોકોનો ટીમ પ્રવેશ ફરી ચાલુ કરવો છે?','इन लोगों का टीम प्रवेश फिर चालू करें?','Restore these people’s team access?')+' '+person.name+' · '+count))return save('teamRestore',{id});
}
function removeSavedTeam(id){if(!owner())return;const leader=D.users.find(x=>x.id===id&&x.active&&x.role==='leader');if(!leader)return;const members=D.users.filter(x=>x.active&&x.role==='member'&&x.leader===id&&x.team===leader.team),ids=new Set([id,...members.map(x=>x.id)]),assigned=D.contacts.filter(c=>ids.has(c.member));modal('<h2>'+at('આખી ટીમ દૂર કરો','पूरी टीम हटाएं','Remove team')+'</h2><p><b>'+esc(leader.name)+'</b> · '+members.length+' ICL Members</p>'+(assigned.length?'<p>'+at('આ ટીમને Participants ફાળવેલા છે. પહેલાં તેમનું કામ બીજી ટીમમાં Transfer કરો.','इस टीम को Participants आवंटित हैं। पहले उनका काम दूसरी टीम में Transfer करें।','This team has assigned participants. Transfer their work to another team first.')+'</p>':'<p>'+at('આ Leader અને તેમના Members આ ટીમમાંથી દૂર થશે. સાચવેલી જૂની નોંધો રહેશે. ફક્ત હાલની Batch અને Calling teamમાં ફેરફાર થશે.','इस Leader और उनके Members को इस टीम से हटाया जाएगा। पुराने रिकॉर्ड रहेंगे। केवल वर्तमान Batch और Calling team बदलेगी।','This leader and their members will be made inactive. Records are retained. Only the current batch and calling team are affected.')+'</p><button onclick="save(\'teamRemove\',{id:\''+esc(id)+'\'})">'+at('ખાતરી કરો: આખી ટીમ દૂર કરો','पुष्टि करें: पूरी टीम हटाएं','Confirm: remove team')+'</button>'))}

let certificateDraft=null, savedCertificateSetup=null;
async function loadCertificateSetup(){if(!owner())return;let host=$('certificateSetup');if(!host){host=document.createElement('section');host.id='certificateSetup';host.className='card';$('app').append(host)}if(previewRole){host.innerHTML='<h2>Certificates · Owner only</h2><p>Exit preview to configure certificates.</p>';return}const batch=activeBatch;try{const r=await fetch('/api/certificate-setup',{headers:{'X-Paw-Batch':batch}}),x=await r.json();if(activeBatch!==batch||!host.isConnected)return;if(!r.ok)throw Error(x.error);savedCertificateSetup=x;certificateDraft=structuredClone(x);while(certificateDraft.facilitators.length<5)certificateDraft.facilitators.push({id:crypto.randomUUID(),name:'',signature:''});renderCertificateSetup()}catch(e){host.textContent=e.message}}
function renderCertificateSetup(){const x=certificateDraft,c=x.setup||{},templates=c.templates||{};$('certificateSetup').innerHTML='<h2>'+at('Certificates અને Facilitators','Certificates और Facilitators','Certificates and facilitators')+'</h2><p>'+at('ફક્ત Owner · પાંચ Facilitators સાચવો અને દરેક Batch માટે Signatories પસંદ કરો.','सिर्फ Owner · पांच Facilitators सेव करें और हर Batch के Signatories चुनें।','Owner only · Save five facilitators and choose this batch’s signatories.')+'</p><p>'+at('Workshopની તારીખો ઉપર સાચવેલી Session 1 અને Session 4માંથી લેવાશે.','Workshop की तारीखें ऊपर सेव किए Session 1 और Session 4 से आएंगी।','Workshop dates come from the saved Session 1 and Session 4 dates.')+' <b>'+esc(x.workshopDates?.[0]||'Not set')+' — '+esc(x.workshopDates?.[3]||'Not set')+'</b></p><form id="certificateForm">'+x.facilitators.map((f,i)=>'<article style="padding:12px;border:1px solid #dce4ee;margin:12px 0;border-radius:8px"><label>Facilitator '+(i+1)+' · Name (English)<input maxlength="140" value="'+esc(f.name)+'" oninput="certificateDraft.facilitators['+i+'].name=this.value"></label><label>Signature · PNG / JPG / WebP, up to 8 MB<input type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadCertificateAsset(this,\'signature\','+i+')"></label>'+(f.signature?'<p>Signature saved <button type="button" class="ghost" onclick="downloadCertificateAsset(\''+esc(f.signature)+'\')">Download signature</button></p>':'')+'</article>').join('')+'<h3>'+at('આ Batchની Certificate Designs','इस Batch के Certificate Designs','Certificate designs for this batch')+'</h3><p>'+at('નામ, તારીખ અને સહી વગરની મૂળ Design Image Upload કરો. ભરેલું Certificate હોય તો તેને પહેલા Blank Template બનાવવું પડશે.','नाम, तारीख और हस्ताक्षर के बिना मूल Design Image Upload करें। भरे Certificate को पहले Blank Template बनाना होगा।','Upload the original design image without a participant name, dates or signatures. A completed sample must first be prepared as a blank template.')+'</p>'+['participant','mission','during'].map(k=>'<label>'+({participant:'Participant',mission:'Mission ICL Member',during:'During ICL Member'}[k])+' template · PNG / JPG / WebP<input type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadCertificateAsset(this,\''+k+'\')"></label>'+(templates[k]?'<p>Template saved <button type="button" class="ghost" onclick="downloadCertificateAsset(\''+esc(templates[k])+'\')">Download template</button></p>':'')).join('')+'<div class="row">'+[0,1].map(i=>'<label>Signatory '+(i+1)+'<select id="certificateSign'+i+'"><option value="">Not selected</option>'+x.facilitators.filter(f=>f.name).map(f=>'<option value="'+esc(f.id)+'" '+(c.facilitatorIds?.[i]===f.id?'selected':'')+'>'+esc(f.name)+'</option>').join('')+'</select></label>').join('')+'</div><label>Participant message · {name}, {batch}, {startDate}, {endDate}<textarea id="certificateMessage" maxlength="4000">'+esc(c.message||'Congratulations {name} on completing all four assignments of {batch}!\nWorkshop: {startDate} to {endDate}\nWarm regards, Team Coach For Life')+'</textarea></label><p>'+at('Participant certificate નીચે ડાઉનલોડ કરી શકો છો.','Participant certificate नीचे डाउनलोड करें।','Download participant certificates below.')+'</p><button>Save certificate setup</button> <button type="button" class="ghost" onclick="refreshCertificateNames()">Refresh signatory names</button></form><section id="certificateDownload"></section>';$('certificateForm').onsubmit=saveCertificateSetup;renderParticipantCertificateDownload()}
function renderParticipantCertificateDownload() {
  const panel = $('certificateDownload');
  const saved = savedCertificateSetup;
  if (!panel || !saved) return;
  const eligible = D.contacts.filter(contact =>
    contact.team === 'during' && [0, 1, 2, 3].every(index => contact.assignments?.[index] === true));
  panel.innerHTML = '<h3>Participant certificates</h3>';
  if (!eligible.length || !saved.setup?.templates?.participant || !saved.workshopDates?.[0] || !saved.workshopDates?.[3]) {
    panel.innerHTML += '<p>' + [
      !eligible.length && 'Eligible participants appear here after all four assignments are marked Done.',
      !saved.setup?.templates?.participant && 'Save a participant template above.',
      (!saved.workshopDates?.[0] || !saved.workshopDates?.[3]) && 'Save the first and last workshop dates.',
    ].filter(Boolean).join(' ') + '</p>';
    return;
  }
  panel.innerHTML += '<label>Participant<select id="certificateParticipant">' +
    eligible.map((contact, index) => '<option value="' + index + '">' + esc(contact.name) + '</option>').join('') +
    '</select></label><button id="downloadParticipantCertificate">Download certificate (PNG)</button>' +
    '<p>Check the downloaded image before sharing. Leave the center and lower part of the template free for the name, dates and signatures.</p>';
  $('downloadParticipantCertificate').onclick = event => {
    const selected = eligible[Number($('certificateParticipant').value)];
    if (selected) return downloadParticipantCertificate(selected, saved, activeBatch, event.currentTarget);
  };
}

async function downloadParticipantCertificate(contact, saved, batch, button) {
  if (!owner() || previewRole) return;
  button.disabled = true;
  const images = [];
  async function loadImage(id) {
    const result = await fetch('/api/certificate-file?id=' + encodeURIComponent(id), {
      headers: {'X-Paw-Batch': batch},
    });
    if (!result.ok) throw Error('A certificate template or signature could not be loaded.');
    const bitmap = await createImageBitmap(await result.blob());
    images.push(bitmap);
    return bitmap;
  }
  try {
    const template = await loadImage(saved.setup.templates.participant);
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 3000 / Math.max(template.width, template.height));
    canvas.width = Math.max(1, Math.round(template.width * scale));
    canvas.height = Math.max(1, Math.round(template.height * scale));
    const context = canvas.getContext('2d');
    const {width, height} = canvas;
    context.drawImage(template, 0, 0, width, height);
    context.fillStyle = '#142642';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = 'bold ' + Math.round(height * 0.065) + 'px sans-serif';
    context.fillText(contact.name, width / 2, height * 0.48, width * 0.78);
    context.font = Math.round(height * 0.028) + 'px sans-serif';
    const format = date => new Intl.DateTimeFormat('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
    }).format(new Date(date + 'T00:00:00Z'));
    const [start, , , end] = saved.workshopDates;
    context.fillText(format(start) + ' – ' + format(end), width / 2, height * 0.58, width * 0.75);

    const signatories = (saved.setup.facilitatorIds || [])
      .map(id => saved.facilitators.find(person => person.id === id)).filter(Boolean);
    for (const [index, person] of signatories.entries()) {
      const center = width * (signatories.length === 1 ? 0.5 : index === 0 ? 0.33 : 0.67);
      if (person.signature) {
        const signature = await loadImage(person.signature);
        const size = Math.min(width * 0.19 / signature.width, height * 0.1 / signature.height);
        context.drawImage(signature, center - signature.width * size / 2,
          height * 0.73, signature.width * size, signature.height * size);
      }
      context.fillText(person.name, center, height * 0.85, width * 0.28);
    }
    if (activeBatch !== batch || !button.isConnected) return;
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw Error('Could not create the certificate image.');
    if (activeBatch !== batch || !button.isConnected) return;
    const link = document.createElement('a');
    const objectUrl = URL.createObjectURL(png);
    link.href = objectUrl;
    link.download = 'PAW-certificate-' + contact.name.replace(/[^\p{L}\p{M}\p{N}-]+/gu, '-').slice(0, 80) + '.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
  } catch (error) {
    if (activeBatch === batch && button.isConnected) toast(error.message);
  } finally {
    images.forEach(image => image.close());
    button.disabled = false;
  }
}
function refreshCertificateNames(){captureCertificateFields();renderCertificateSetup()}
function captureCertificateFields(){if(!certificateDraft)return;certificateDraft.setup.facilitatorIds=[0,1].map(i=>$('certificateSign'+i)?.value||'');certificateDraft.setup.message=$('certificateMessage')?.value||''}
async function uploadCertificateAsset(input,kind,index){if(!owner()||previewRole)return;const file=input.files[0];if(!file)return;if(file.size>8*1024*1024){toast('Choose an image up to 8 MB.');return}captureCertificateFields();const batch=activeBatch;input.disabled=true;try{const data=new FormData();data.append('file',file);const r=await fetch('/api/certificate-upload',{method:'POST',headers:{'X-Paw-Batch':batch},body:data}),x=await r.json();if(!r.ok)throw Error(x.error);if(batch!==activeBatch)return;if(kind==='signature')certificateDraft.facilitators[index].signature=x.id;else{certificateDraft.setup.templates=certificateDraft.setup.templates||{};certificateDraft.setup.templates[kind]=x.id}renderCertificateSetup();toast('Uploaded. Save certificate setup to keep your selections.')}catch(e){toast(e.message);input.disabled=false}}
async function saveCertificateSetup(e){e.preventDefault();if(!owner()||previewRole)return;captureCertificateFields();try{const r=await fetch('/api/certificate-setup',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({...certificateDraft,revision:D.revision})}),x=await r.json();if(!r.ok)throw Error(x.error);await load();toast('Certificate setup saved.')}catch(e){toast(e.message)}}
async function downloadCertificateAsset(id){return downloadStaffFile({preventDefault(){}},'/api/certificate-file?id='+encodeURIComponent(id))}

function showTeamJoinProfile(email){authShell(at('Account બનાવો','Account बनाएं','Create account'),'<p>'+esc(email)+'</p><form id="teamJoinForm"><label>'+at('નામ (English)','नाम (English)','Name (English)')+'<input name="name" required maxlength="100" autocomplete="name"></label><label>'+at('ફોન નંબર','फोन नंबर','Phone number')+'<input name="phone" type="tel" required maxlength="25" autocomplete="tel"></label><label>'+at('તમારી જવાબદારી','आपकी भूमिका','Your role')+'<select name="role" required><option value="">Choose</option><option value="member">ICL Member</option><option value="leader">Leader</option></select></label><p class="small">'+at('Team સાથે જોડાયા પછી તમારી Calling Sheet મળશે.','Team से जुड़ने के बाद आपकी Calling Sheet मिलेगी।','Your calling sheet will be available after you are linked to the team.')+'</p><p id="joinError" role="alert"></p><button>'+at('Account બનાવો','Account बनाएं','Create account')+'</button></form>');$('teamJoinForm').onsubmit=async e=>{e.preventDefault();const button=e.target.querySelector('button');button.disabled=true;try{const f=Object.fromEntries(new FormData(e.target)),r=await fetch('/api/member-auth/join-profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)}),x=await r.json();if(!r.ok)throw Error(x.error);showSheetNotAllotted()}catch(e){$('joinError').textContent=e.message;button.disabled=false}}}

async function teamAuthFetch(url,body){for(let attempt=0;attempt<2;attempt++){try{const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),text=await response.text();let data;try{data=JSON.parse(text)}catch{if(attempt===0&&response.status>=500){await new Promise(resolve=>setTimeout(resolve,700));continue}throw Error('Login service is temporarily unavailable. Please retry.')}if(attempt===0&&[502,503,504].includes(response.status)){await new Promise(resolve=>setTimeout(resolve,700));continue}return{response,data}}catch(error){if(attempt===0){await new Promise(resolve=>setTimeout(resolve,700));continue}throw error}}}

function showSheetNotAllotted(){D=null;authShell(at('હજી Sheet ફાળવાઈ નથી','अभी Sheet आवंटित नहीं हुई है','Sheet not allotted yet'),'<p>'+at('તમારું Account બની ગયું છે. Owner Sheet ફાળવે પછી અહીં તમારી પોતાની Sheet ખુલશે. ફરી Account બનાવવાની જરૂર નથી.','आपका Account बन गया है। Owner के Sheet देने के बाद आपकी अपनी Sheet यहां खुलेगी। दोबारा Account बनाने की जरूरत नहीं है।','Your account details are saved. Your own sheet will appear here once the Owner assigns it. You do not need to create your account again.')+'</p><button onclick="checkAssignedSheet()">'+at('Sheet ફરી તપાસો','Sheet फिर जांचें','Check for my sheet')+'</button> <button class="ghost" onclick="showMemberLogin()">Back to login</button>')}
async function resumeTeamJoin(){try{const r=await fetch('/api/member-auth/join-status'),x=await r.json();if(!r.ok)return false;if(x.linked){location.replace(pawLoginDestination());return true}if(x.pending)showSheetNotAllotted();else showTeamJoinProfile(x.email);return true}catch{return false}}
async function checkAssignedSheet(){if(!await resumeTeamJoin())showMemberLogin()}

async function signInOwner(credentials){
 const response=await fetch('/api/owner-auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(credentials)});
 const result=await response.json();
 if(!response.ok)return result.error||'Could not sign in. Please try again.';
 if(!result.ok)throw Error('Owner sign-in was not confirmed');
 const logout=await fetch('/api/member-auth/logout',{method:'POST'});
 if(!logout.ok)throw Error('Unable to clear the staff session');
 return '';
}
function showOwnerLogin(){
 authShell('Owner Login','<button class="ghost" type="button" style="display:block;margin:0 0 14px auto" onclick="location.assign(\'/member-login\')">← '+at('પાછા Login options પર','Login options पर वापस','Back to login options')+'</button><form id="ownerLoginForm"><label>Email<input type="email" name="email" autocomplete="username" required maxlength="254"></label>'+ 
  '<label>'+at('પાસવર્ડ','पासवर्ड','Password')+'<input id="ownerSignInPassword" type="password" name="password" autocomplete="current-password" required maxlength="128"><button class="ghost password-eye" type="button" aria-label="Show password" aria-controls="ownerSignInPassword" onclick="togglePasswordVisibility(\'ownerSignInPassword\',this)">👁</button></label>'+
  '<p id="ownerLoginError" role="alert"></p><button type="submit">'+at('લૉગિન કરો','लॉगिन करें','Sign in')+'</button></form>');
 $('identity').innerHTML='';
 $('ownerLoginForm').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,fields=new FormData(form),button=form.querySelector('button[type="submit"]'),message=$('ownerLoginError');
  button.disabled=true;message.textContent='';
  try{
   const error=await signInOwner(Object.fromEntries(fields));
   if(error){message.textContent=error;return}
   location.replace(pawLoginDestination());
  }catch{message.textContent='Could not sign in. Please try again.'}finally{button.disabled=false}
 };
}
async function logoutOwner(){
 try{
  const response=await fetch('/api/owner-auth/logout',{method:'POST'});
  if(!response.ok)throw Error('Logout failed');
  location.replace(pawLoginDestination()==='/blessings'?'/owner-login?return_to=%2Fblessings':'/owner-login');
 }catch{toast('Could not sign out. Please try again.')}
}
function setOwnerLoginPassword(encoded){
 if(!owner()||previewRole)return;
 const email=decodeURIComponent(encoded);
 modal('<h2>'+at('Owner પાસવર્ડ સેટ કરો','Owner पासवर्ड सेट करें','Set owner password')+'</h2><p>'+esc(email)+'</p>'+
  '<form id="ownerPasswordSetup"><label>'+at('નવો પાસવર્ડ','नया पासवर्ड','New password')+'<input id="ownerNewPassword" name="password" type="password" required minlength="16" maxlength="128" autocomplete="new-password"></label>'+
  '<div class="toolbar"><button class="ghost" type="button" aria-controls="ownerNewPassword" onclick="togglePasswordVisibility(\'ownerNewPassword\',this)">'+at('બતાવો','दिखाएँ','Show')+'</button><button class="ghost" type="button" aria-controls="ownerNewPassword" onclick="copyPasswordField(\'ownerNewPassword\')">'+at('કૉપી કરો','कॉपी करें','Copy')+'</button></div>'+
  '<label>'+at('નવો પાસવર્ડ ફરી લખો','नया पासवर्ड फिर दर्ज करें','Confirm new password')+'<input name="confirmation" type="password" required minlength="16" maxlength="128" autocomplete="new-password"></label>'+
  '<p class="small">'+at('ઓછામાં ઓછા 16 અક્ષર. Save કરવાથી આ ઈમેલનાં ચાલુ Owner sessions બંધ થશે.','कम से कम 16 अक्षर। सेव करने पर इस ईमेल के सक्रिय Owner sessions बंद होंगे।','Use at least 16 characters. Saving signs out active password sessions for this email.')+'</p><button type="submit">Save password</button></form>');
 $('ownerPasswordSetup').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,fields=new FormData(form),password=fields.get('password'),button=form.querySelector('button[type="submit"]');
  if(password!==fields.get('confirmation')){toast('The two passwords must match.');return}
  button.disabled=true;
  try{
   const response=await fetch('/api/owner-auth/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
   const result=await response.json();
   if(!response.ok){toast(result.error);return}
   $('modal').close();
   toast('Owner password saved.');
   if(D.auth?.kind==='owner-password'&&D.me.email===email)location.replace('/owner-login');
  }catch{toast('Could not save the password. Please try again.')}finally{button.disabled=false}
 };
}
function ownerAccessSettings(){
 if(!owner()||previewRole)return;
 const owners=D.ownerEmails||[];
 $('app').innerHTML='<section class="card"><h2>'+at('Owner ઈમેલ','Owner ईमेल','Owner emails')+'</h2><ul>'+
  owners.map(account=>'<li><b>'+esc(account.name)+'</b> · '+esc(account.email)+(account.primary?' · '+at('મુખ્ય Owner','मुख्य Owner','Primary owner'):'')+
   ((D.canManageOwners||D.me.email?.toLowerCase()===account.email)&&account.email?' <button type="button" class="ghost" onclick="setOwnerLoginPassword(\''+encodeURIComponent(account.email).replace(/'/g,'%27')+'\')">'+
    at('પાસવર્ડ સેટ કરો','पासवर्ड सेट करें','Set password')+'</button>':'')+'</li>').join('')+
  '</ul><p><a href="/owner-login" target="_blank" rel="noopener">'+at('Owner Login લિંક ખોલો','Owner Login लिंक खोलें','Open Owner Login')+'</a></p>'+(D.canManageOwners?'<form id="addOwnerForm"><label>'+at('નામ','नाम','Name')+'<input required name="name" maxlength="100"></label><label>'+at('Owner ઈમેલ','Owner ईमेल','Owner email')+'<input type="email" required name="email" maxlength="254"></label><button>'+at('Owner ઉમેરો','Owner जोड़ें','Add owner')+'</button></form>':'')+'</section>';
 if(D.canManageOwners)$('addOwnerForm').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,fields=new FormData(form),button=form.querySelector('button');
  button.disabled=true;
  try{await save('addOwner',{name:fields.get('name'),email:fields.get('email')})}finally{button.disabled=false}
 };
}
`;
