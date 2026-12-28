import {hydrateCallingRuntime,serializeCallingRoot} from './calling-runtime.js';
import {personalityScoreCard} from './personality-result.js';
import {personalityProfile} from './personality-profile.js';
const hindiAssignmentPrompts = {
  2: [
    'अपनी Personality को जानने के बाद आपने अपने और दूसरों के बारे में क्या नया समझा, जो पहले नहीं जानते थे?',
    'अब आप खुद को कहाँ Accept करेंगे, जहाँ पहले आपको खुद से शिकायत थी?',
    'अपनी Personality की ऐसी 3 Strengths लिखें, जिनकी वजह से आपको जीवन में सफलता मिली है। 💪',
    'अपनी Personality की ऐसी 3 Weaknesses लिखें, जिनकी वजह से आपको जीवन में संघर्ष करना पड़ा है। 🌱',
    'Workshop का अपना Experience और यह Assignment अपने 2 नज़दीकी लोगों के साथ Share करें। 🤝',
  ],
  3: [
    'अपनी एक महत्वपूर्ण Strength को बढ़ाने और एक महत्वपूर्ण Weakness को कम करने के लिए आपका Action Plan क्या होगा? 💪',
    'अपने करीबी रिश्तों में किन लोगों की कौन-सी Weakness को आप अब Accept करेंगे, जहाँ पहले आपको शिकायत थी? 🤝',
    'अपने जीवन के कम से कम 3 महत्वपूर्ण लोगों के साथ अपना Action Plan Share करें। 🌱',
    'आज के Session की मदद से हर Personality Type के 2-2 लोगों को पहचानें। 👥',
    'जिन लोगों ने आपको PAW करने के लिए प्रेरित किया, उनके साथ Workshop से मिली Learning, Freedom और Value का Experience Share करें और उन्हें धन्यवाद दें। 🙏❤️',
    'Anapana Meditation का दिन में 2 बार अभ्यास करें। 🧘‍♂️',
  ],
  4: [
    'अपने जीवन के 5 महत्वपूर्ण लोगों की List बनाएं। उनकी Personality और उनकी Emotional Needs को पूरा करने के लिए आप क्या कदम उठाएंगे, यह लिखें। 🤝',
    'आप किस रिश्ते को बेहतर बनाने के लिए 4 Golden Rules का उपयोग करेंगे? लिखें। 🌱',
    'आपकी कौन-सी Emotional Need अभी पूरी नहीं हुई है? उसे पूरा करने के लिए आप क्या Action लेंगे? 🤔',
    'अलग-अलग Personality Types के लोगों के साथ काम करते समय आप अपने व्यवहार में क्या बदलाव लाएंगे? ✨',
    'सभी Personality Types की Emotional Needs और 4 Golden Rules को याद करें। 📚',
    'PAW Workshop के प्रति अपना Honest Feedback दें, जिससे हम Workshop को और बेहतर बना सकें। 🙏',
  ],
};
const writtenAssignmentTranslations = {
  en: {
    2: [
      'After learning about your personality, what new things did you understand about yourself and others?',
      'What will you now accept about yourself that you used to complain about?',
      'List three strengths of your personality that helped you succeed in life.',
      'List three weaknesses of your personality that caused you to struggle in life.',
      'Share your workshop experience and this assignment with two people close to you.',
    ],
    3: [
      'What is your action plan to develop one important strength and reduce one important weakness?',
      'Whose weaknesses in your close relationships will you now accept where you previously complained?',
      'Share your action plan with at least three important people in your life.',
      'Using today’s session, identify two people for each personality type.',
      'Share your experience of the learning, freedom and value from the workshop with the people who inspired you to do PAW, and thank them.',
      'Practise Anapana meditation twice a day.',
    ],
    4: [
      'List five important people in your life. Write down their personalities and what you will do to meet their emotional needs.',
      'Which relationship will you improve by applying the four Golden Rules?',
      'What emotional need of yours is unmet? What will you do to meet it?',
      'How will you change your behaviour when working with people of different personality types?',
      'Recall the emotional needs of all personality types and the four Golden Rules.',
      'Give honest feedback about the PAW workshop so we can improve it.',
    ],
  },
  gu: {
    2: [
      'તમારી Personality જાણ્યા પછી તમારા અને બીજાઓ વિશે કઈ નવી વાત સમજાઈ?',
      'જ્યાં પહેલાં તમને પોતાની જાત વિશે ફરિયાદ હતી, ત્યાં હવે તમે તમારી જાતને કેવી રીતે સ્વીકારશો?',
      'જીવનમાં સફળતા મેળવવામાં મદદ કરનાર તમારી Personalityની ત્રણ શક્તિઓ લખો.',
      'જીવનમાં સંઘર્ષ કરવો પડ્યો હોય એવી તમારી Personalityની ત્રણ નબળાઈઓ લખો.',
      'Workshopનો અનુભવ અને આ Assignment તમારી નજીકની બે વ્યક્તિ સાથે શેર કરો.',
    ],
    3: [
      'એક મહત્વની શક્તિ વધારવા અને એક મહત્વની નબળાઈ ઘટાડવા તમારો Action Plan શું હશે?',
      'નજીકના સંબંધોમાં પહેલાં ફરિયાદ હતી એવી કઈ વ્યક્તિની કઈ નબળાઈ હવે સ્વીકારશો?',
      'જીવનની ઓછામાં ઓછી ત્રણ મહત્વની વ્યક્તિઓ સાથે તમારો Action Plan શેર કરો.',
      'આજના Sessionની મદદથી દરેક Personality Typeની બે વ્યક્તિ ઓળખો.',
      'જેમણે તમને PAW માટે પ્રેરણા આપી તેમની સાથે Workshopમાંથી મળેલા Learning, Freedom અને Valueનો અનુભવ શેર કરો અને તેમનો આભાર માનો.',
      'દિવસમાં બે વાર Anapana Meditationનો અભ્યાસ કરો.',
    ],
    4: [
      'જીવનની પાંચ મહત્વની વ્યક્તિઓની યાદી બનાવો. તેમની Personality અને Emotional Needs પૂરી કરવા તમે શું કરશો એ લખો.',
      'કયા સંબંધને સુધારવા તમે ચાર Golden Rulesનો ઉપયોગ કરશો?',
      'તમારી કઈ Emotional Need હજી પૂરી નથી થઈ? તેને પૂરી કરવા શું કરશો?',
      'અલગ Personality Typesના લોકો સાથે કામ કરતી વખતે તમારા વર્તનમાં શું બદલશો?',
      'બધા Personality Typesની Emotional Needs અને ચાર Golden Rules યાદ કરો.',
      'Workshopને વધુ સારી બનાવવા PAW Workshop વિશે તમારો નિખાલસ પ્રતિભાવ આપો.',
    ],
  },
};
const profileCategories=['popular','powerful','perfect','peaceful'];
// Assignment 1 is the multilingual personality profile. Written Assignments
// 2–4 intentionally stay limited to Hindi and English.
export function assignmentLanguageCodes(id){return Number(id)===1?['gu','en','hi','mr']:['hi','en']}
export function tallyPersonalityProfile(questions,answers){
 if(questions.length!==40||questions.filter(q=>q.section==='strength').length!==20||
  !questions.every(q=>['strength','weakness'].includes(q.section)&&
   profileCategories.every(key=>q.options.filter(o=>o.category===key).length===1)&&q.options[answers[q.id]]))return null;
 const scores=Object.fromEntries(profileCategories.map(category=>[category,{strength:0,weakness:0,total:0}]));
 for(const q of questions){
  const score=scores[q.options[answers[q.id]].category];
  score[q.section]++;
  score.total++;
 }
 return scores;
}
function unpackProfileAnswers(value){
 const {__personalityScore,...answers}=JSON.parse(value);
 return {answers,...(__personalityScore&&{profileScore:__personalityScore})};
}
// Earlier saves could copy the bundled questionnaire into a batch while editing another assignment.
function isBundledProfileCopy(saved,source){
  if(saved.questions.length!==source.questions.length||saved.instructions!==source.instructions)return false;
  const compact=value=>String(value??'').normalize('NFC').replace(/\s+/gu,'');
  const formerLabels={
    Naive:['Naïve'],
    'Lord over others':['Lord over'],
    'समय-सारिणी बनाने वाला (Schedule)':['समय - सारिणी बनाने वाला (Scheduled)'],
    'आसानी से घुलने-मिलने वाला (Mixes easily)':['आसानी से घुलने - मिलने वाला (Mixer easily)'],
    'दोहरावपूर्ण (Repetitious)':['दोहरावपूर्ण (Repetitions)'],
    'दूसरों पर रौब जमाने वाला (Lord over others)':['श्रेष्ठता जताने वाला (Lord over)'],
    'आलसी (Lazy)':['आलसी (Lazy'],
    'वेळापत्रक बनवणारा (Schedule)':['नियोजन (Scheduled)'],
    'तेच पुन्हा पुन्हा करणारा (Repetitious)':['पुनरावृत्ती (Repetitions)'],
    'आगाऊ (Nervy)':['बेचैन (Nervy)'],
    'इतरांवर हुकूम गाजवणारा (Lord over others)':['स्वामित्व गाजवणारा (Lord over)'],
  };
  return source.questions.every((question,i)=>{
    const prior=saved.questions[i];
    return prior?.id===question.id&&prior.section===question.section&&prior.options?.length===question.options.length&&
      question.options.every((option,j)=>{
        const old=prior.options[j];
        return old?.category===option.category&&compact(old.description)===compact(option.description)&&
          [option.text,...(formerLabels[option.text]||[])].map(compact).includes(compact(old.text));
      });
  });
}
export function assignmentTemplates(state){
  return [1,2,3,4].map(id=>{
    const saved=state.assignmentTemplates?.find(template=>template.id===id);
    const title=id===1?'Personality Profile':'Assignment '+id;
    const content=Object.fromEntries(assignmentLanguageCodes(id).map(language=>{
      const prior=saved?.content?.[language];
      const source=personalityProfile[language];
      const useBundled=id===1&&(!prior?.questions?.length||isBundledProfileCopy(prior,source));
      return [language,useBundled?source:prior||{title,instructions:'',questions:[]}];
    }));
    const draft=content.hi;
    if(hindiAssignmentPrompts[id]&&!draft.edited&&!draft.questions?.length&&!draft.instructions&&draft.title===title){
      content.hi={
        title,
        instructions:'सभी प्रश्न पढ़ें और अपने जवाब विस्तार से लिखें। आप जवाब यहाँ टाइप कर सकते हैं या अपनी डायरी में लिखे जवाबों की साफ़ तस्वीरें अपलोड कर सकते हैं। अंत में Submit दबाएँ। 📝',
        questions:hindiAssignmentPrompts[id].map((prompt,index)=>({id:'q'+(index+1),prompt})),
      };
    }
    if(id>1) for(const language of assignmentLanguageCodes(id)){
      const draft=content[language],prompts=writtenAssignmentTranslations[language]?.[id];
      if(prompts&&!draft.edited&&!draft.questions?.length&&!draft.instructions&&draft.title===title){
        content[language]={title,instructions:'Answer all questions or send notebook photos for review.',
          questions:prompts.map((prompt,index)=>({id:'q'+(index+1),prompt}))};
      }
    }
    return {id,type:id===1?'profile':'written',content,updatedAt:saved?.updatedAt||null};
  });
}
const wJson=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});const wFail=(m,status=400)=>{throw Object.assign(new Error(m),{status})};const wHash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');const wRandom=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function completeAssignmentContent(id,c){return !!c?.title&&!!c.questions?.length&&c.questions.every(q=>q.prompt&&String(q.prompt).trim()&&(id!==1||(q.options?.length===4&&q.options.every(o=>o.text&&String(o.text).trim()))))}
export function assignmentWindow(s,setting,now=Date.now()){if(!setting?.published)return{open:false,reason:'Not published'};if(!setting.opens_at||!setting.closes_at)return{open:false,reason:'Dates not set'};const end=setting.after_session?Date.parse(s.workshop?.sessionEnds?.[setting.after_session-1]+'+05:30'):0;if(setting.after_session&&(!Number.isFinite(end)||now<end))return{open:false,reason:'Opens after session '+setting.after_session};if(now<setting.opens_at)return{open:false,reason:'Not started'};if(now>setting.closes_at)return{open:false,reason:'Closed'};return{open:true,reason:'Open'}}
function participantAssignmentWindow(s,setting,contact,id){
  if(contact.publicEntry||!setting)return {open:true,reason:'Open'};
  const until=contact.assignmentReopenedUntil?.[id];
  if(setting?.published&&until&&Date.now()<=until)return {open:true,reason:'Open'};
  return assignmentWindow(s,setting);
}
async function wRoot(env){const row=await env.DB.prepare('SELECT value,revision FROM app_state WHERE id=?').bind('main').first();if(!row)wFail('Workshop not available',404);return{row,root:await hydrateCallingRuntime(env,JSON.parse(row.value))}}
const entryName=value=>String(value||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const entryEmail=value=>String(value||'').trim().toLowerCase();
function entryPhone(value,india){
 let digits=String(value||'').replace(/\D/g,'');
 if(india&&digits.length===12&&digits.startsWith('91'))digits=digits.slice(2);
 if(india&&digits.length===11&&digits.startsWith('0'))digits=digits.slice(1);
 return digits;
}
function entryIsIndia(contact){return contact.region!=='international'&&(!contact.country||/^(india|bharat|भारत|ભારત)$/i.test(contact.country.trim()))}
const registrationFingerprint=contact=>wHash(JSON.stringify([entryName(contact.name),entryPhone(contact.phone,entryIsIndia(contact)),entryEmail(contact.registrationEmail)]));
const publicGrant='public-assignment-v1';
function assignmentBatch(root,id){
 const batch=id==='main'?root:Object.hasOwn(root.batches||{},id)?root.batches[id]:null;
 return batch&&!batch.archivedAt?batch:null;
}
async function publicParticipant(env,batch,id){
 if(!/^public-[a-f0-9]{64}$/.test(id))return null;
 const row=await env.DB.prepare('SELECT * FROM public_assignment_participants WHERE batch_id=? AND contact_id=?').bind(batch,id).first();
 return row?{id,name:row.name,publicEntry:true,writeToken:row.write_token,assignmentPhotoReviews:JSON.parse(row.reviews_json)}:null;
}
async function publicParticipantList(env,batch){
 const rows=await env.DB.prepare(`SELECT p.contact_id,p.name,p.phone,p.email,p.reviews_json,group_concat(s.assignment) AS done
   FROM public_assignment_participants p LEFT JOIN assignment_submissions s
   ON s.batch_id=p.batch_id AND s.contact_id=p.contact_id
   WHERE p.batch_id=? AND p.write_token<>'' GROUP BY p.contact_id ORDER BY p.updated_at DESC`).bind(batch).all();
 return rows.results.map(row=>{
  const done=(row.done||'').split(',').map(Number);
  return {id:row.contact_id,name:row.name,phone:row.phone,email:row.email,publicEntry:true,
    assignments:[1,2,3,4].map(id=>done.includes(id)),assignmentPhotoReviews:JSON.parse(row.reviews_json)};
 });
}
// The same compare-and-swap protects photo reviews and final writes. Public
// entries never write to the batch roster or advance the calling revision.
function publicAssignmentUpdate(env,batch,contact,nonce){
 return env.DB.prepare(`UPDATE public_assignment_participants SET reviews_json=?,write_token=?,updated_at=?
   WHERE batch_id=? AND contact_id=? AND write_token=?`)
   .bind(JSON.stringify(contact.assignmentPhotoReviews||{}),nonce,Date.now(),batch,contact.id,contact.writeToken);
}
async function verifyAssignmentEntry(req,env){
 if(req.method!=='POST')wFail('Method not allowed',405);
 if(Number(req.headers.get('Content-Length'))>4096)wFail('Request too large.',413);
 const {batch,assignment,name,phone,email,resumeKey}=await req.json(),id=Number(assignment);
 const invalid='Enter your name and a valid mobile number or email address.';
 const validPhone=typeof phone==='string'&&phone.length<=35&&/^[+\d\s().-]+$/.test(phone)&&/^\d{7,15}$/.test(entryPhone(phone,false));
 const validEmail=typeof email==='string'&&email.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(entryEmail(email));
 if(typeof batch!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(batch)||![1,2,3,4].includes(id)||
  typeof name!=='string'||name.length>100||!entryName(name)||(!validPhone&&!validEmail))wFail(invalid,400);
 const now=Date.now(),windowMs=15*60*1000,ip=req.headers.get('CF-Connecting-IP');
 // Hostinger strips forwarding headers. Keep a separate aggregate limit there.
 const keys=[['ip',ip||'local']];
 if(validPhone)keys.push(['phone',batch+':'+entryPhone(phone,true)]);
 if(validEmail)keys.push(['email',batch+':'+entryEmail(email)]);
 const counters=await Promise.all(keys.map(async ([type,value])=>env.DB.prepare(`INSERT INTO member_auth_limits(key,attempts,window_start) VALUES(?,1,?)
   ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window_start<=? THEN 1 ELSE attempts+1 END,
   window_start=CASE WHEN window_start<=? THEN excluded.window_start ELSE window_start END RETURNING attempts`)
   .bind(type+':assignment:'+await wHash(value),now,now-windowMs,now-windowMs).first()));
 if(counters[0].attempts>(ip?120:2400)||counters.slice(1).some(counter=>counter.attempts>12))wFail('Too many attempts. Try again in 15 minutes.',429);
 const {root}=await wRoot(env);
 if(!assignmentBatch(root,batch))wFail('This assignment link is unavailable. Check the batch link.',403);
 // Matching a name/number must never give someone a workshop contact's answers.
 // The private browser key groups all four assignments for this person only.
 const secret=typeof resumeKey==='string'&&/^[\w-]{32,128}$/.test(resumeKey)?resumeKey:wRandom();
 const primary=validPhone?'tel:'+entryPhone(phone,true):'email:'+entryEmail(email);
 const cid='public-'+await wHash(JSON.stringify([publicGrant,secret,batch,entryName(name),primary]));
 const token=wRandom();
 await env.DB.batch([
  env.DB.prepare('DELETE FROM assignment_entry_sessions WHERE expires_at<=?').bind(now),
  env.DB.prepare(`DELETE FROM public_assignment_participants WHERE batch_id=? AND write_token='' AND updated_at<?
   AND NOT EXISTS (SELECT 1 FROM workshop_files WHERE batch_id=? AND contact_id=public_assignment_participants.contact_id)`)
   .bind(batch,now-24*60*60*1000,batch),
  env.DB.prepare(`INSERT INTO public_assignment_participants(batch_id,contact_id,name,phone,email,updated_at) VALUES(?,?,?,?,?,?)
    ON CONFLICT(batch_id,contact_id) DO UPDATE SET updated_at=excluded.updated_at WHERE write_token=''`)
   .bind(batch,cid,name.trim().replace(/\s+/g,' '),validPhone?phone.trim():'',validEmail?entryEmail(email):'',now),
  env.DB.prepare('INSERT INTO assignment_entry_sessions VALUES(?,?,?,?,?,?)')
   .bind(await wHash(token),batch,cid,id,publicGrant,now+8*60*60*1000),
 ]);
 return wJson({token,draftKey:await wHash('assignment-draft:'+batch+':'+cid+':'+id)});
}
async function participantAuth(req,env){
 const token=(req.headers.get('Authorization')||'').replace(/^Bearer /,'');
 if(!/^[\w-]{43}$/.test(token))wFail('Open your assignment link again.',401);
 const hash=await wHash(token);
 const shared=await env.DB.prepare('SELECT * FROM assignment_entry_sessions WHERE token_hash=? AND expires_at>?').bind(hash,Date.now()).first();
 const grant=shared||await env.DB.prepare('SELECT * FROM participant_links WHERE token_hash=?').bind(hash).first();
 if(!grant)wFail('This assignment session expired or its link was replaced. Open the link again.',401);
 const {root,row}=await wRoot(env),s=assignmentBatch(root,grant.batch_id);
 if(!s)wFail('Participant not found',404);
 const isPublic=shared?.registration_hash===publicGrant;
 const contact=isPublic?await publicParticipant(env,grant.batch_id,grant.contact_id):s.contacts?.find(c=>c.id===grant.contact_id&&c.team==='during');
 if(!contact)wFail('Participant not found',404);
 if(shared&&!isPublic&&shared.registration_hash!==await registrationFingerprint(contact))wFail('Registration details changed. Open the assignment link again.',401);
 return{root,row,s,contact,grant};
}
async function readSettings(env,batch){return(await env.DB.prepare('SELECT * FROM assignment_settings WHERE batch_id=? ORDER BY assignment').bind(batch).all()).results}
async function validPhoto(file){const b=new Uint8Array(await file.slice(0,16).arrayBuffer());return(file.type==='application/pdf'&&String.fromCharCode(...b.slice(0,5))==='%PDF-')||(b[0]===255&&b[1]===216&&b[2]===255&&file.type==='image/jpeg')||(b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&file.type==='image/png')||(String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP'&&file.type==='image/webp')}
function fileName(name){return String(name||'file').replace(/[^\p{L}\p{M}\p{N}._ -]/gu,'_').slice(0,140)}
const materialTypes = {
  pdf: 'application/pdf', ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
};
function materialMime(name, mime) {
  // Some Windows file pickers send no type for PowerPoint files.
  if (!mime || mime === 'application/octet-stream' || mime === 'application/zip') {
    const extension = String(name).split('.').pop().toLowerCase();
    mime = Object.hasOwn(materialTypes, extension) ? materialTypes[extension] : '';
  }
  if (!Object.values(materialTypes).includes(mime)) wFail('Use PDF, PPT/PPTX, JPG, PNG or WebP.');
  return mime;
}
async function storeFile(env,file,{batch,cid=null,assignment=null,kind}) {
  if(!env.FILES)wFail('File storage is not connected.',503);
  if(!file||typeof file.arrayBuffer!=='function')wFail('Choose a file.');
  const limit=kind==='material'?25*1024*1024:8*1024*1024;
  if(file.size<1||file.size>limit)wFail(kind==='material'?'File limit: 25 MB.':'Photo limit: 8 MB.');
  if(kind==='submission'&&!await validPhoto(file))wFail('Upload JPG, PNG, WebP notebook photos or a PDF of typed answers.');
  const mime=kind==='material'?materialMime(file.name,file.type):file.type;
  const id=crypto.randomUUID(),key=kind+'/'+batch+'/'+id,name=fileName(file.name),at=new Date().toISOString();
  await env.FILES.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:mime}});
  try{
    await env.DB.prepare('INSERT INTO workshop_files VALUES(?,?,?,?,?,?,?,?,?,?)').bind(id,batch,cid,assignment,kind,name,mime,key,file.size,at).run();
  }catch(e){await env.FILES.delete(key);throw e}
  return{id,name,size:file.size}
}
async function downloadFile(env,file){if(!file)wFail('File not found',404);const object=await env.FILES?.get(file.object_key);if(!object)wFail('File unavailable',404);return new Response(object.body,{headers:{'Content-Type':file.mime,'Content-Length':String(file.size),'Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(file.name),'X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store'}})}
export async function participantApi(req,env){try{const url=new URL(req.url);if(req.method!=='GET'&&req.headers.get('Origin')!==url.origin)wFail('Invalid origin',403);if(url.pathname==='/api/participant-verify')return await verifyAssignmentEntry(req,env);const ctx=await participantAuth(req,env),{root,row,s,contact,grant}=ctx,settings=contact.publicEntry?[]:await readSettings(env,grant.batch_id);if(url.pathname==='/api/participant-file'){const file=await env.DB.prepare('SELECT * FROM workshop_files WHERE id=? AND batch_id=? AND contact_id=? AND kind=? AND (? IS NULL OR assignment=?)').bind(url.searchParams.get('id'),grant.batch_id,contact.id,'submission',grant.assignment??null,grant.assignment??null).first();return await downloadFile(env,file)}
if(req.method==='GET'){const submissions=(await env.DB.prepare('SELECT assignment,language,answers_json,files_json,submitted_at FROM assignment_submissions WHERE batch_id=? AND contact_id=?').bind(grant.batch_id,contact.id).all()).results;return wJson({participant:{name:contact.name},batchName:s.batchName||'PAW 29',assignments:(grant.assignment?[grant.assignment]:[1,2,3,4]).map(id=>{const setting=settings.find(x=>x.assignment===id),template=assignmentTemplates(s)[id-1],submission=submissions.find(x=>x.assignment===id);return{id,type:id===1?'profile':'written',window:participantAssignmentWindow(s,setting,contact,id),opensAt:setting?.opens_at,closesAt:Math.max(setting?.closes_at||0,contact.assignmentReopenedUntil?.[id]||0),templateVersion:template?.updatedAt||null,content:(!setting||setting.published)?Object.fromEntries(Object.entries(template?.content||{}).filter(([language,content])=>completeAssignmentContent(id,content))):{},photoReview:contact.assignmentPhotoReviews?.[id]||null,done:!contact.assignmentReopenedUntil?.[id]&&(!!submission||!!contact.assignments?.[id-1]),submission:submission?{language:submission.language,...unpackProfileAnswers(submission.answers_json),files:JSON.parse(submission.files_json),at:submission.submitted_at}:null}})})}
if(req.method!=='POST')wFail('Method not allowed',405);if(url.pathname==='/api/participant-upload'){const action=url.searchParams.get('action');
const f=action?null:await req.formData(),id=Number(action?url.searchParams.get('assignment'):f.get('assignment')),setting=settings.find(x=>x.assignment===id);if((grant.assignment&&grant.assignment!==id)||![2,3,4].includes(id)||!participantAssignmentWindow(s,setting,contact,id).open)wFail('Assignment is not open.',403);const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM workshop_files WHERE batch_id=? AND contact_id=? AND assignment=?').bind(grant.batch_id,contact.id,id).first();if(count.n>=40&&(!action||action==='start'))wFail('Photo limit reached. Contact your ICL member.');if(action)return await workshopMultipart(req,env,grant.batch_id,url,action,{contactId:contact.id,assignment:id});return wJson(await storeFile(env,f.get('file'),{batch:grant.batch_id,cid:contact.id,assignment:id,kind:'submission'}))}
const b=await req.json(),id=Number(b.assignment),setting=settings.find(x=>x.assignment===id),window=participantAssignmentWindow(s,setting,contact,id);if(grant.assignment&&grant.assignment!==id)wFail('Open the link for this assignment.',403);if(![1,2,3,4].includes(id)||!window.open)wFail(window.reason||'Assignment is closed.',403);if(!assignmentLanguageCodes(id).includes(b.language))wFail('Choose a language.');const template=assignmentTemplates(s)[id-1];if(b.templateVersion!==undefined&&b.templateVersion!==(template?.updatedAt||null))wFail('Assignment questions changed. Reopen the assignment before submitting.',409);const content=template?.content?.[b.language];if(!completeAssignmentContent(id,content))wFail('Assignment content is not ready in this language.');const answers=b.answers&&typeof b.answers==='object'&&!Array.isArray(b.answers)?b.answers:{},files=Array.isArray(b.files)?[...new Set(b.files)]:[];if(files.length>8)wFail('Upload up to 8 photos per submission.');if(id===1&&files.length)wFail('Assignment 1 requires selecting the options.');for(const q of content.questions){if(id===1){if(!Number.isInteger(answers[q.id])||answers[q.id]<0||answers[q.id]>3)wFail('Choose one option for every question.')}else if((!String(answers[q.id]||'').trim()&&!files.length)||String(answers[q.id]||'').length>10000)wFail('Answer every question, or attach your notebook photos.')}const savedFiles=[];for(const fid of files){const f=await env.DB.prepare('SELECT id,name,size FROM workshop_files WHERE id=? AND batch_id=? AND contact_id=? AND assignment=? AND kind=?').bind(fid,grant.batch_id,contact.id,id,'submission').first();if(!f)wFail('A photo does not belong to this assignment.');savedFiles.push(f)}const review=contact.assignmentPhotoReviews?.[id];
if(files.length){
  if(b.requestReview===true){
    if(review?.status==='approved'&&review.version===(template?.updatedAt||null)&&review.language===b.language&&JSON.stringify(review.files.map(f=>f.id))===JSON.stringify(files))wFail('These files are approved. Submit the assignment.');
    contact.assignmentPhotoReviews={...contact.assignmentPhotoReviews,[id]:{status:'pending',language:b.language,version:template?.updatedAt||null,files:savedFiles}};
    const saved=contact.publicEntry?await publicAssignmentUpdate(env,grant.batch_id,contact,crypto.randomUUID()).run():
      await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision).run();
    if(!saved.meta.changes)wFail('Another update arrived. Retry sending for review.',409);
    return wJson({reviewPending:true});
  }
  if(review?.status!=='approved'||review.language!==b.language||review.version!==(template?.updatedAt||null)||
     JSON.stringify(review.files.map(f=>f.id))!==JSON.stringify(files))wFail('Notebook photos must be approved before submission.',409);
}else if(b.requestReview)wFail('Attach notebook photos for review.');
if(contact.assignmentPhotoReviews)delete contact.assignmentPhotoReviews[id];
const normalized=Object.fromEntries(content.questions.map(q=>[q.id,id===1?answers[q.id]:String(answers[q.id]||'').trim()]));
const at=new Date().toISOString(),nonce=crypto.randomUUID();
const profileScore=id===1?tallyPersonalityProfile(content.questions,normalized):null;
if(profileScore)normalized.__personalityScore=profileScore;
let update,guard,guardArgs;
if(contact.publicEntry){
 update=publicAssignmentUpdate(env,grant.batch_id,contact,nonce);
 guard='SELECT 1 FROM public_assignment_participants WHERE batch_id=? AND contact_id=? AND write_token=?';
 guardArgs=[grant.batch_id,contact.id,nonce];
}else{
 contact.assignments=contact.assignments||[false,false,false,false];contact.assignments[id-1]=true;
 if(contact.assignmentReopenedUntil)delete contact.assignmentReopenedUntil[id];
 contact.assignmentUpdatedAt=at;root.submissionWriteToken=nonce;
 update=env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(root),'main',row.revision);
 guard="SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.submissionWriteToken')=?";
 guardArgs=[row.revision+1,nonce];
}
const write=env.DB.prepare(`INSERT INTO assignment_submissions(batch_id,contact_id,assignment,language,answers_json,files_json,submitted_at,revision)
 SELECT ?,?,?,?,?,?,?,1 WHERE EXISTS(${guard})
 ON CONFLICT(batch_id,contact_id,assignment) DO UPDATE SET language=excluded.language,answers_json=excluded.answers_json,
 files_json=excluded.files_json,submitted_at=excluded.submitted_at,revision=assignment_submissions.revision+1`)
 .bind(grant.batch_id,contact.id,id,b.language,JSON.stringify(normalized),JSON.stringify(savedFiles),at,...guardArgs);
const result=await env.DB.batch([update,write]);
if(!result[0].meta.changes||!result[1].meta.changes)wFail('Another update arrived. Retry Submit. Your answers are still here.',409);
return wJson({ok:true,done:true,submittedAt:at,...(profileScore&&{profileScore})})
}catch(e){return wJson({error:e.status?e.message:'Could not complete the assignment request.'},e.status||500)}}
const workshopPartBytes = 8 * 1024 * 1024;
const workshopMaxBytes = 4 * 1024 * 1024 * 1024;
const assignmentPhotoMaxBytes = 500 * 1024 * 1024;
function workshopUploadLimits(env) {
  if (!env.FILES?.put) return {maxSize:0,chunkSize:0};
  const multipart=env.FILES.createMultipartUpload && env.FILES.resumeMultipartUpload && env.FILES.head;
  return multipart ? {maxSize:workshopMaxBytes,chunkSize:env.FILES.partSize || workshopPartBytes}
                   : {maxSize:25*1024**2,chunkSize:0};
}
async function workshopMultipart(req, env, batch, url, action, submission) {
  const maxBytes=submission?assignmentPhotoMaxBytes:workshopMaxBytes;
  const {chunkSize}=workshopUploadLimits(env);
  if (!chunkSize) wFail('Large-file storage is unavailable.', 503);
  const maxParts=Math.ceil(maxBytes/chunkSize);
  const prefix=submission?'submission/'+batch+'/'+submission.contactId+'/'+submission.assignment:'material/'+batch;
  if (action === 'start') {
    const {name, mime, size} = await req.json();
    if (!Number.isSafeInteger(size) || size < 1 || size > maxBytes) wFail(submission?'Choose a file up to 500 MB.':'Choose a file up to 4 GB.');
    if(submission&&!['image/png','image/jpeg','image/webp','application/pdf'].includes(mime))wFail('Use JPG, PNG, WebP or PDF.');
    const originalName = fileName(name);
    const contentType = submission ? mime : materialMime(name, mime);
    const id = crypto.randomUUID();
    const upload = await env.FILES.createMultipartUpload(prefix+'/'+id, {
      httpMetadata: {contentType},
      customMetadata: {name: originalName, size: String(size)},
    });
    return wJson({id, uploadId: upload.uploadId, chunkSize});
  }

  const id = url.searchParams.get('id') || '';
  const uploadId = url.searchParams.get('uploadId') || '';
  if (!/^[a-f0-9-]{36}$/.test(id) || !uploadId || uploadId.length > 1024) wFail('Invalid upload.');
  const key = prefix+'/'+id;
  const upload = env.FILES.resumeMultipartUpload(key, uploadId);
  if (action === 'part') {
    const number = Number(url.searchParams.get('part'));
    if (!Number.isInteger(number) || number < 1 || number > maxParts || !req.body) wFail('Invalid upload part.');
    // A proxy may stream the request without Content-Length. Always enforce
    // the part limit while reading, even when a length was supplied.
    const length = req.headers.get('Content-Length');
    if (length !== null && (!Number.isInteger(+length) || +length < 1 || +length > chunkSize)) wFail('Invalid upload part.');
    const reader = req.body.getReader(), chunks = [];
    let bytes = 0;
    for (;;) {
      const {value,done} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > chunkSize) {
        await reader.cancel();
        wFail('Invalid upload part.');
      }
      chunks.push(value);
    }
    if (!bytes || (length !== null && bytes !== +length)) wFail('Upload part is incomplete.');
    const data = await new Blob(chunks).arrayBuffer();
    return wJson(await upload.uploadPart(number, data));
  }
  if (action === 'abort') {
    await upload.abort();
    return wJson({aborted: true});
  }
  if (action !== 'complete') wFail('Unknown upload action.');
  const {parts} = await req.json();
  if (!Array.isArray(parts) || !parts.length || parts.length > maxParts ||
      parts.some((part, i) => part?.partNumber !== i+1 || typeof part.etag !== 'string' || !part.etag || part.etag.length > 128)) {
    wFail('Upload parts are incomplete.');
  }
  const object = await env.FILES.head(key) || await upload.complete(parts);
  const expected = Number(object.customMetadata?.size);
  if (object.size !== expected || expected < 1 || expected > maxBytes) {
    await env.FILES.delete(key);
    wFail('The upload is incomplete. Select the file and try again.');
  }
  const name = fileName(object.customMetadata?.name);
  const mime = object.httpMetadata?.contentType || 'application/octet-stream';
  if(submission){
    const firstBytes=await env.FILES.get(key,{range:{offset:0,length:16}});
    if(!firstBytes)wFail('Uploaded file is unavailable.',409);
    if(!await validPhoto(new Blob([await firstBytes.arrayBuffer()],{type:mime}))){
      await env.FILES.delete(key);
      wFail('The file contents do not match JPG, PNG, WebP or PDF.');
    }
  }
  await env.DB.prepare('INSERT OR IGNORE INTO workshop_files VALUES(?,?,?,?,?,?,?,?,?,?)')
    .bind(id,batch,submission?.contactId??null,submission?.assignment??null,submission?'submission':'material',name,mime,key,expected,new Date().toISOString()).run();
  return wJson({id,name,size:expected});
}
export async function workshopStaffApi(req,env,ctx){try{const{root,s,u,batchId,ownerAuthorized}=ctx,url=new URL(req.url);if(url.pathname==='/api/participant-link'){if(req.method!=='POST')wFail('Method not allowed',405);const b=await req.json(),c=ctx.visible.find(c=>c.id===b.contactId&&c.team==='during');if(!c)wFail('Participant not found',404);const token=wRandom(),hash=await wHash(token);await env.DB.prepare('INSERT INTO participant_links(token_hash,batch_id,contact_id,created_at) VALUES(?,?,?,?) ON CONFLICT(batch_id,contact_id) DO UPDATE SET token_hash=excluded.token_hash,created_at=excluded.created_at').bind(hash,batchId,c.id,new Date().toISOString()).run();return wJson({url:url.origin+'/assignments#key='+token,name:c.name})}
if(url.pathname==='/api/submissions'){
  const cid=url.searchParams.get('contact');
  const contact=ctx.visible.find(c=>c.id===cid&&c.team==='during')||
    (ownerAuthorized&&await publicParticipant(env,batchId,cid));
  if(!contact)wFail('Participant not found',404);
  const fields='assignment,language,answers_json,files_json,submitted_at,revision';
  const rows=(await env.DB.prepare('SELECT '+fields+' FROM assignment_submissions WHERE batch_id=? AND contact_id=? ORDER BY assignment').bind(batchId,cid).all()).results;
  const link=await env.DB.prepare('SELECT created_at FROM participant_links WHERE batch_id=? AND contact_id=?').bind(batchId,cid).first();
  const owner=ownerAuthorized;
  const history=owner?(await env.DB.prepare('SELECT '+fields+' FROM assignment_submission_history WHERE batch_id=? AND contact_id=? ORDER BY assignment, revision DESC').bind(batchId,cid).all()).results:[];
  const unpack=({answers_json,files_json,...row})=>({...row,...unpackProfileAnswers(answers_json),files:JSON.parse(files_json)});
  const photoReviews=owner?Object.entries(contact.assignmentPhotoReviews||{}).map(([assignment,review])=>({...review,assignment:Number(assignment),
    questions:assignmentTemplates(s)[Number(assignment)-1]?.content[review.language]?.questions||[]})):[];
  return wJson({submissions:rows.map(unpack),history:history.map(unpack),linkActive:!!link,reopenedUntil:contact.assignmentReopenedUntil||{},photoReviews});
}
if(url.pathname==='/api/assignment-photo-review'){
  if(req.method!=='POST')wFail('Method not allowed',405);
  if(!ownerAuthorized)wFail('Owner only',403);
  const {contactId,assignment,decision,checked,fileIds,language,version}=await req.json();
  if(![2,3,4].includes(assignment)||!['approved','changes'].includes(decision))wFail('Invalid review.');
  const fresh=await wRoot(env),batch=batchId==='main'?fresh.root:fresh.root.batches?.[batchId];
  if(!batch||batch.archivedAt)wFail('Batch unavailable.',404);
  const contact=batch.contacts.find(c=>c.id===contactId&&c.team==='during')||await publicParticipant(env,batchId,contactId);
  const review=contact?.assignmentPhotoReviews?.[assignment];
  if(!review||review.status!=='pending'||review.language!==language||review.version!==version||
     JSON.stringify(review.files.map(f=>f.id))!==JSON.stringify(fileIds))wFail('The review changed. Open the record again.',409);
  const template=assignmentTemplates(batch)[assignment-1],questions=template.content[review.language]?.questions||[];
  if(decision==='approved'&&((template.updatedAt||null)!==review.version||!questions.length||
      !Array.isArray(checked)||!questions.every(q=>checked.includes(q.id))))wFail('Check every current question before approving.');
  review.status=decision;
  const saved=contact.publicEntry?await publicAssignmentUpdate(env,batchId,contact,crypto.randomUUID()).run():
    await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(fresh.root),'main',fresh.row.revision).run();
  if(!saved.meta.changes)wFail('Another update arrived. Open the record and retry.',409);
  return wJson({ok:true});
}
if(url.pathname==='/api/assignment-reopen'){
  if(req.method!=='POST')wFail('Method not allowed',405);
  if(!ownerAuthorized)wFail('Owner only',403);
  const {contactId,assignment}=await req.json();
  if(![1,2,3,4].includes(assignment))wFail('Invalid assignment.');
  const fresh=await wRoot(env),batch=batchId==='main'?fresh.root:fresh.root.batches?.[batchId];
  const contact=batch?.contacts.find(c=>c.id===contactId&&c.team==='during');
  if(!contact||batch.archivedAt)wFail('Participant not found',404);
  const settings=await readSettings(env,batchId);
  if(!settings.some(s=>s.assignment===assignment&&s.published))wFail('Publish this assignment before reopening it.');
  const submission=await env.DB.prepare('SELECT revision FROM assignment_submissions WHERE batch_id=? AND contact_id=? AND assignment=?').bind(batchId,contactId,assignment).first();
  if(!submission)wFail('This assignment has no submission to reopen.');
  const until=Date.now()+24*60*60*1000,token=crypto.randomUUID();
  contact.assignmentReopenedUntil={...contact.assignmentReopenedUntil,[assignment]:until};
  contact.assignments=contact.assignments||[false,false,false,false];
  contact.assignments[assignment-1]=false;
  fresh.root.submissionWriteToken=token;
  const update=env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(fresh.root),'main',fresh.row.revision);
  const archive=env.DB.prepare("INSERT OR IGNORE INTO assignment_submission_history SELECT * FROM assignment_submissions WHERE batch_id=? AND contact_id=? AND assignment=? AND EXISTS(SELECT 1 FROM app_state WHERE id='main' AND revision=? AND json_extract(value,'$.submissionWriteToken')=?)").bind(batchId,contactId,assignment,fresh.row.revision+1,token);
  const result=await env.DB.batch([update,archive]);
  if(!result[0].meta.changes)wFail('Another update arrived. Retry reopening.',409);
  return wJson({until});
}
if(url.pathname==='/api/submission-file'){const f=await env.DB.prepare('SELECT * FROM workshop_files WHERE id=? AND batch_id=? AND kind=?').bind(url.searchParams.get('id'),batchId,'submission').first();if(!f||(!ctx.visible.some(c=>c.id===f.contact_id)&&!(ownerAuthorized&&await publicParticipant(env,batchId,f.contact_id))))wFail('File not found',404);return await downloadFile(env,f)}
if(!ownerAuthorized)wFail('Owner only',403);if(url.pathname==='/api/workshop-file')return await downloadFile(env,await env.DB.prepare('SELECT * FROM workshop_files WHERE id=? AND batch_id=? AND kind=?').bind(url.searchParams.get('id'),batchId,'material').first());if(url.pathname==='/api/workshop-upload'){if(req.method!=='POST')wFail('Method not allowed',405);const action=url.searchParams.get('action');if(action)return await workshopMultipart(req,env,batchId,url,action);const f=await req.formData();return wJson(await storeFile(env,f.get('file'),{batch:batchId,kind:'material'}))}
if(url.pathname==='/api/certificate-file')return await downloadFile(env,await env.DB.prepare('SELECT * FROM workshop_files WHERE id=? AND kind=?').bind(url.searchParams.get('id'),'certificate').first());
if(url.pathname==='/api/certificate-upload'){if(req.method!=='POST')wFail('Method not allowed',405);const f=await req.formData(),file=f.get('file');if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||!await validPhoto(file))wFail('Use a PNG, JPG or WebP image.');return wJson(await storeFile(env,file,{batch:batchId,kind:'certificate'}))}
if(url.pathname==='/api/certificate-setup'){
if(req.method==='GET')return wJson({facilitators:root.certificateFacilitators||[],setup:s.certificateSetup||{},workshopDates:s.workshop?.dates||[]});
if(req.method!=='POST')wFail('Method not allowed',405);const b=await req.json();if(!Array.isArray(b.facilitators)||b.facilitators.length>5)wFail('Add up to five facilitators.');const clean=x=>String(x||'').trim().slice(0,140),facilitators=b.facilitators.filter(x=>clean(x.name)).map(x=>({id:clean(x.id)||crypto.randomUUID(),name:clean(x.name),signature:clean(x.signature)}));if(new Set(facilitators.map(x=>x.id)).size!==facilitators.length)wFail('Duplicate facilitator.');const setup={templates:{},facilitatorIds:[],message:String(b.setup?.message||'').slice(0,4000)};for(const kind of ['participant','mission','during'])setup.templates[kind]=clean(b.setup?.templates?.[kind]);if(!Array.isArray(b.setup?.facilitatorIds)||b.setup.facilitatorIds.length>2)wFail('Select up to two signatories.');setup.facilitatorIds=[...new Set(b.setup.facilitatorIds.filter(Boolean).map(clean))];if(setup.facilitatorIds.some(id=>!facilitators.some(f=>f.id===id)))wFail('Selected facilitator was removed.');for(const id of [...facilitators.map(f=>f.signature),...Object.values(setup.templates)].filter(Boolean)){const file=await env.DB.prepare('SELECT id FROM workshop_files WHERE id=? AND kind=?').bind(id,'certificate').first();if(!file)wFail('Upload the certificate or signature again.');}const fresh=await wRoot(env);if(Number(b.revision)!==fresh.row.revision)wFail('Another update arrived. Refresh and retry.',409);const target=batchId==='main'?fresh.root:fresh.root.batches?.[batchId];if(!target)wFail('Batch not found',404);fresh.root.certificateFacilitators=facilitators;target.certificateSetup={...setup,updatedAt:new Date().toISOString()};const saved=await env.DB.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').bind(serializeCallingRoot(fresh.root),'main',fresh.row.revision).run();if(!saved.meta.changes)wFail('Another update arrived. Refresh and retry.',409);return wJson({ok:true});}
if(req.method==='GET'){const files=(await env.DB.prepare('SELECT id,name,size,created_at FROM workshop_files WHERE batch_id=? AND kind=? ORDER BY created_at DESC').bind(batchId,'material').all()).results;return wJson({settings:await readSettings(env,batchId),files,materialUpload:workshopUploadLimits(env),publicParticipants:await publicParticipantList(env,batchId)})}if(req.method!=='POST')wFail('Method not allowed',405);const b=await req.json(),id=Number(b.assignment);if(![1,2,3,4].includes(id)||!Number.isInteger(b.afterSession)||b.afterSession<0||b.afterSession>4)wFail('Select an assignment and session.');const opens=Number(b.opensAt),closes=Number(b.closesAt);if(!Number.isFinite(opens)||!Number.isFinite(closes)||opens<=0||closes<=opens)wFail('Set valid start and end dates.');if(b.published&&!Object.values(assignmentTemplates(s)[id-1]?.content||{}).some(c=>completeAssignmentContent(id,c)))wFail('Complete the assignment questions and options before publishing.');await env.DB.prepare('INSERT INTO assignment_settings(batch_id,assignment,published,opens_at,closes_at,after_session) VALUES(?,?,?,?,?,?) ON CONFLICT(batch_id,assignment) DO UPDATE SET published=excluded.published,opens_at=excluded.opens_at,closes_at=excluded.closes_at,after_session=excluded.after_session').bind(batchId,id,b.published?1:0,opens,closes,b.afterSession).run();return wJson({ok:true})
}catch(e){return wJson({error:e.status?e.message:'Workshop request failed.'},e.status||500)}}

export async function assignmentOneDemo(req,url){
 const path='/assignment-1-demo';
 if(!['GET','POST'].includes(req.method))return new Response(null,{status:405,headers:{Allow:'GET, POST'}});
 const languages={en:'English',hi:'हिन्दी'};
 if(req.method==='POST'&&!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return new Response('Expected form data',{status:415});
 const form=req.method==='POST'?new URLSearchParams(await req.text()):new URLSearchParams();
 const name=(form.get('name')||'').trim().slice(0,100);
 const requested=form.get('lang');
 const language=Object.hasOwn(languages,requested)?requested:'en';
 const step=url.searchParams.get('step');
 const {title,instructions,questions}=personalityProfile[language];
 const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const identity='<input type="hidden" name="name" value="'+safe(name)+'">';
 const questionsStep=name&&Object.hasOwn(languages,requested)&&['questions','score'].includes(step);
 const answers=Object.fromEntries(questions.map(q=>[q.id,form.get(q.id)]));
 const phone=(form.get('phone')||'').trim().slice(0,35);
 const scores=questionsStep&&step==='score'?tallyPersonalityProfile(questions,answers):null;
 let content='<h1>Participant details</h1><p>Enter sample details to try Assignment 1.</p><form method="post" action="'+path+'?step=language"><label>Full name <input name="name" maxlength="100" required></label><label>Mobile number <input type="tel" maxlength="35" required></label><button>Continue</button></form>';
 if(name&&step==='language'){
  content='<h1>Choose your language</h1><form method="post" action="'+path+'?step=questions">'+identity+'<input type="hidden" name="phone" value="'+safe(phone)+'"><label>Select language <select name="lang" required><option value="">Choose a language</option>'+Object.entries(languages).map(([code,label])=>'<option value="'+code+'">'+label+'</option>').join('')+'</select></label><button>Continue</button></form>';
 }
 if(questionsStep){
  const rows=questions.map(q=>'<fieldset><legend>'+safe(q.prompt)+'</legend>'+q.options.map((o,i)=>
   '<label><input type="radio" name="'+safe(q.id)+'" value="'+i+'" required '+(answers[q.id]===String(i)?'checked':'')+'><span><strong>'+safe(o.text)+'</strong><small>'+safe(o.description)+'</small></span></label>'
  ).join('')+'</fieldset>').join('');
  content=scores?personalityScoreCard(scores,name,language,phone)+'<a class="restart" href="'+path+'">Start a new demo</a>':
   '<div class="question-intro"><h1>'+safe(title)+'</h1><p>'+safe(instructions)+'</p></div>'+(step==='score'?'<p role="alert">Choose one option in all 40 rows to see your score.</p>':'')+
   '<form method="post" action="'+path+'?step=score">'+identity+'<input type="hidden" name="phone" value="'+safe(phone)+'"><input type="hidden" name="lang" value="'+language+'">'+rows+'<button>Calculate demo score</button></form>';
 }

 return new Response(`<!doctype html><html lang="${language}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>PAW Team · Assignment 1 Demo</title>
 <style>
 *{box-sizing:border-box}
 body{margin:0;background:#f0f4f8;color:#142136;font:16px/1.55 system-ui,sans-serif}
 header{background:#111d33;color:#fff;padding:14px 0}
 .bar{width:min(calc(100% - 32px),760px);margin:auto;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:12px}
 .bar span{color:#d4e0f2;font-size:.85rem}
 .bar img{display:block;width:150px;max-width:46%;height:auto;padding:4px 6px;border-radius:6px;background:#fff}
 main{width:min(calc(100% - 32px),460px);margin:clamp(20px,5vw,52px) auto;padding:clamp(20px,4vw,32px);border:1px solid #d2deec;border-radius:16px;background:#fff}
 main.compact{margin-block:auto}
 body{min-height:100dvh;display:flex;flex-direction:column;gap:24px;padding-bottom:24px}
 main.compact h1,main.compact section>h2,main.compact section>p{text-align:center}
 main.questions{width:min(calc(100% - 32px),760px);background:transparent;border:0;padding:0}
 h1{font-size:clamp(1.45rem,5vw,1.9rem);line-height:1.25;margin:0 0 8px}
 p{margin:0 0 20px;color:#475873}
 form>label{display:grid;gap:6px;margin:16px 0;color:#253754;font-size:.92rem;font-weight:600}
 input:not([type=radio]),select{width:100%;min-height:46px;padding:10px 12px;font:inherit;color:#142136;background:#fff;border:1px solid #aebed3;border-radius:8px}
 :focus-visible{outline:3px solid #446fd1;outline-offset:2px}
 button{width:100%;min-height:46px;padding:10px 16px;border:0;border-radius:8px;background:#1d4ed8;color:white;font:inherit;font-weight:700;cursor:pointer}
 .question-intro{text-align:center;padding:20px;border:1px solid #d2deec;border-radius:14px;background:#fff}
 .question-intro p{margin:0}
 fieldset{min-width:0;margin:18px 0;padding:10px 14px 14px;border:1px solid #d2deec;border-radius:12px;background:#fff}
 legend{padding:0 6px;font-weight:700;color:#233b67}
 fieldset label{display:grid;grid-template-columns:18px minmax(0,1fr);gap:10px;padding:10px;border:1px solid transparent;border-radius:8px;cursor:pointer}
 fieldset label:has(input:checked){background:#eaf1fe;border-color:#a9c0f5}
 input[type=radio]{margin:5px 0 0;align-self:start;accent-color:#1d4ed8}
 small{display:block;color:#475873;font-size:.88rem;overflow-wrap:anywhere}
 .score-actions button{width:auto;min-width:150px}
 .restart{display:inline-block;margin-top:18px;color:#1946ab}
 </style><header><div class="bar"><img src="/coach-for-life-logo.png" alt="Coach For Life" width="512" height="140"><span>Assignment 1 · Demo</span></div></header>
 <main class="${questionsStep&&!scores?'questions':'compact'}">${content}</main><script>function scorePhone(v){const d=String(v||'').replace(/\\D/g,'');return d.length===10?'91'+d:(d.length>=8&&d.length<=15?d:'')}function downloadPersonalityScore(b){const s=b.closest('.score-report');if(!s)return;const c=s.cloneNode(true);c.querySelector('.score-actions')?.remove();const blob=new Blob(['<!doctype html><meta charset="utf-8"><title>PAW Personality Score</title><style>body{font:16px system-ui;padding:24px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #dce4ee;padding:9px;text-align:left}</style>'+c.outerHTML],{type:'text/html'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='PAW-Personality-Score.html';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}function sharePersonalityScore(b){const n=scorePhone(b.dataset.phone),s=b.closest('.score-report');if(!n||!s)return;window.open('https://wa.me/'+n+'?text='+encodeURIComponent(s.innerText),'_blank')}</script></html>`,{
  status:questionsStep&&step==='score'&&!scores?422:200,
  headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'"},
 });
}
