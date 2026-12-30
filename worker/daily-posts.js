export const dailyPostsUI = String.raw`
const dailyPostSettings = {
  startDay: Date.UTC(2026, 0, 1) / 86400000,
  timeZone: 'Asia/Kolkata',
};

// Each topic owns its headlines, practical steps and example replies.
const postTopics = [
  { heading: ["Saying no", "ना कहना", "ના કહેવી"],
    titles: [
      ["You can say no kindly.", "प्यार से भी ना कह सकते हैं।", "પ્રેમથી પણ ના કહી શકાય."],
      ["Do you say yes just to be polite?", "मन नहीं है, फिर भी हाँ कहते हैं?", "મન નથી છતાં હા કહો છો?"],
      ["Your time matters too.", "आपका समय भी कीमती है।", "તમારો સમય પણ કિંમતી છે."],
      ["It’s okay to turn down a request.", "हर काम के लिए हाँ ज़रूरी नहीं।", "દરેક કામ માટે હા જરૂરી નથી."],
      ["Do you feel guilty saying no?", "ना कहने पर बुरा लगता है?", "ના કહ્યા પછી ખરાબ લાગે છે?"],
      ["You can’t do it all today.", "आज सब कुछ करना ज़रूरी नहीं।", "આજે બધું કરવું જરૂરી નથી."],
      ["Is your day already full?", "आज और काम की जगह है?", "આજે વધુ કામ માટે સમય છે?"],
      ["One more favour? Check your plans.", "एक और काम? पहले समय देखिए।", "બીજું કામ? પહેલાં સમય જુઓ."],
    ],
    steps: [
      ["Check your plans before you agree.", "हाँ कहने से पहले अपना समय देखें।", "હા કહેતાં પહેલાં તમારો સમય જુઓ."],
      ["Give a short, honest answer.", "अपनी बात सीधे और प्यार से कहें।", "સીધી અને પ્રેમથી વાત કરો."],
      ["You can keep your reason private.", "हर वजह बताना ज़रूरी नहीं है।", "દરેક કારણ જણાવવું જરૂરી નથી."],
      ["Say what you can manage today.", "आज जितना कर सकते हैं, उतना ही कहें।", "આજે જેટલું કરી શકો એટલું જ કહો."],
      ["Take a moment before you answer.", "जवाब देने से पहले थोड़ा सोचें।", "જવાબ આપતાં પહેલાં થોડું વિચારો."],
      ["Keep time for your own work.", "अपने काम के लिए भी समय रखें।", "તમારા કામ માટે પણ સમય રાખો."],
      ["Be clear about your answer.", "अपना जवाब साफ़ रखें।", "તમારો જવાબ સ્પષ્ટ રાખો."],
      ["You can be firm and kind.", "अपनी बात पर कायम रहें, लहजा नरम रखें।", "મક્કમ રહો, પણ અવાજ નરમ રાખો."],
      ["Give yourself time to rest.", "आराम के लिए भी समय बचाएँ।", "આરામ માટે પણ સમય બચાવો."],
      ["Only promise what you can do.", "उतना ही वादा करें जितना निभा सकें।", "પાળી શકો એટલું જ વચન આપો."],
      ["Listen to the request first.", "पहले अनुरोध पूरा सुनें।", "પહેલાં આખી વાત સાંભળો."],
      ["If you mean no, say it clearly.", "अगर जवाब ना है तो साफ़ कहें।", "જવાબ ના હોય તો સ્પષ્ટ કહો."],
    ],
    examples: [
      ["I can’t do that today.", "आज मुझसे यह नहीं हो पाएगा।", "આજે મારાથી એ નહીં થાય."],
      ["I can’t take on more work today.", "आज और काम लेना मुश्किल है।", "આજે વધુ કામ લઈ શકું એમ નથી."],
      ["I’m busy this evening.", "आज शाम मैं व्यस्त हूँ।", "આજે સાંજે હું વ્યસ્ત છું."],
      ["I’ll have to say no this time.", "इस बार मेरा जवाब ना है।", "આ વખતે મારો જવાબ ના છે."],
      ["I don’t have time for this today.", "आज मेरे पास इसके लिए समय नहीं है।", "આજે મારી પાસે એ માટે સમય નથી."],
      ["I can’t help with this one.", "इस काम में मदद करना मेरे लिए मुश्किल है।", "આ કામમાં મદદ કરવી મારા માટે મુશ્કેલ છે."],
      ["I need this evening to myself.", "आज शाम मुझे अपने लिए वक़्त चाहिए।", "આજની સાંજ મારે મારા માટે રાખવી છે."],
      ["I already have plans today.", "आज मेरा एक और काम तय है।", "આજે મારું બીજું કામ નક્કી છે."],
      ["I can’t stay late today.", "आज देर तक रुकना मुमकिन नहीं है।", "આજે મોડે સુધી રોકાઈ શકું એમ નથી."],
      ["I have to finish my own work first.", "पहले मुझे अपना काम पूरा करना है।", "પહેલાં મારે મારું કામ પૂરું કરવું છે."],
      ["Count me out for today.", "आज मेरा आना मुमकिन नहीं है।", "આજે મારાથી આવી નહીં શકાય."],
      ["I can’t promise that right now.", "अभी यह वादा करना मुश्किल है।", "હમણાં એ વચન આપી શકું એમ નથી."],
    ],
  },
  { heading: ["A little pause", "थोड़ा ठहरें", "થોડું થોભો"],
    titles: [
      ["Angry? Pause before you reply.", "गुस्सा आया? थोड़ा रुकिए।", "ગુસ્સો આવ્યો? થોડું થોભો."],
      ["Is your voice getting louder?", "आवाज़ ऊँची हो रही है?", "અવાજ ઊંચો થઈ રહ્યો છે?"],
      ["Give yourself a minute.", "खुद को एक मिनट दीजिए।", "પોતાને એક મિનિટ આપો."],
      ["Do you regret what you say in anger?", "गुस्से में कुछ ज़्यादा बोल जाते हैं?", "ગુસ્સામાં વધારે બોલાઈ જાય છે?"],
      ["When a small talk turns into a fight", "छोटी सी बात पर झगड़ा होने लगा?", "નાની વાતમાં ઝઘડો થવા લાગ્યો?"],
      ["Wait before you hit send.", "गुस्से में मैसेज भेजने की जल्दी है?", "ગુસ્સામાં મેસેજ મોકલવાની ઉતાવળ છે?"],
      ["Not every reply has to be instant.", "हर जवाब तुरंत देना ज़रूरी नहीं।", "દરેક જવાબ તરત આપવો જરૂરી નથી."],
      ["Is the argument going in circles?", "एक ही बात पर बहस हो रही है?", "એક જ વાત પર દલીલ ચાલે છે?"],
    ],
    steps: [
      ["Take one slow breath.", "एक लंबी साँस लें।", "એક ઊંડો શ્વાસ લો."],
      ["Notice your tone.", "अपनी आवाज़ पर ध्यान दें।", "તમારા અવાજ પર ધ્યાન આપો."],
      ["Let your shoulders relax.", "अपने कंधे ढीले छोड़ें।", "ખભા ઢીલા છોડો."],
      ["Count slowly to five.", "धीरे से पाँच तक गिनें।", "ધીમે ધીમે પાંચ સુધી ગણો."],
      ["Give the conversation a break.", "बातचीत को थोड़ा विराम दें।", "વાતચીતમાં થોડો વિરામ લો."],
      ["Choose your next words carefully.", "अगले शब्द सोचकर चुनें।", "આગળ શું બોલવું એ વિચારો."],
      ["Notice what upset you.", "सोचें, किस बात का बुरा लगा।", "વિચારો, કઈ વાતનું ખોટું લાગ્યું?"],
      ["Leave the blame out of it.", "दोष देने के बजाय अपनी बात कहें।", "દોષ આપ્યા વિના તમારી વાત કહો."],
      ["Slow down when you feel rushed.", "जल्दी महसूस हो तो रुक जाएँ।", "ઉતાવળ લાગે ત્યારે થોભો."],
      ["Take a sip of water.", "एक घूँट पानी पिएँ।", "એક ઘૂંટ પાણી પીઓ."],
      ["Notice if your jaw feels tight.", "देखें, कहीं दाँत तो नहीं भींच रहे।", "તમે દાંત ભીંસી રહ્યા છો કે નહીં એ જુઓ."],
      ["Think about what will help right now.", "सोचें, अभी किससे बात सँभलेगी।", "વિચારો, અત્યારે વાત કેવી રીતે સુધરે?"],
    ],
    examples: [
      ["I need a minute.", "मुझे एक मिनट चाहिए।", "મને એક મિનિટ આપો."],
      ["Let’s talk in ten minutes.", "दस मिनट बाद बात करें?", "દસ મિનિટ પછી વાત કરીએ?"],
      ["I need a moment to think.", "मुझे थोड़ा सोचने दें।", "મને થોડું વિચારવા દો."],
      ["Let’s talk when we’re calmer.", "थोड़ा शांत होकर बात करते हैं।", "થોડા શાંત થઈને વાત કરીએ."],
      ["I’m upset. Can we pause?", "मुझे बुरा लगा है। थोड़ा रुकें?", "મને ખોટું લાગ્યું છે. થોડું થોભીએ?"],
      ["Can I reply a little later?", "थोड़ी देर बाद जवाब दूँ?", "થોડી વાર પછી જવાબ આપું?"],
      ["I need a short break.", "मुझे थोड़ा वक़्त चाहिए।", "મને થોડો સમય જોઈએ છે."],
      ["Let’s start again in a minute.", "एक मिनट बाद फिर शुरू करें?", "એક મિનિટ પછી ફરી વાત કરીએ?"],
      ["Can we take five minutes?", "पाँच मिनट का विराम लें?", "પાંચ મિનિટનો વિરામ લઈએ?"],
      ["Let me calm down first.", "पहले मुझे शांत होने दें।", "પહેલાં મને શાંત થવા દો."],
      ["I want to think this through.", "मुझे इस पर सोचना है।", "મારે આ વિશે વિચારવું છે."],
      ["Let’s put this on hold for a moment.", "इस बात को थोड़ी देर यहीं रोकें।", "આ વાત થોડી વાર અહીં અટકાવીએ."],
    ],
  },
  { heading: ["Listening", "ध्यान से सुनें", "ધ્યાનથી સાંભળો"],
    titles: [
      ["Do you listen or wait to speak?", "सुनते हैं या बोलने की बारी का इंतज़ार करते हैं?", "સાંભળો છો કે બોલવાનો વારો જુઓ છો?"],
      ["Sometimes a friend just needs an ear.", "कभी दोस्त को बस कोई सुनने वाला चाहिए।", "ક્યારેક મિત્રને બસ કોઈ સાંભળનાર જોઈએ."],
      ["Let them finish their story.", "पहले उनकी बात पूरी होने दें।", "પહેલાં એમને વાત પૂરી કરવા દો."],
      ["Do you jump in with advice?", "झट से सलाह दे देते हैं?", "તરત જ સલાહ આપી દો છો?"],
      ["Your attention is a gift.", "किसी को पूरा ध्यान देकर सुनिए।", "કોઈની વાત પૂરા ધ્યાનથી સાંભળો."],
      ["How well did you listen today?", "आज आपने किसकी बात ध्यान से सुनी?", "આજે કોની વાત ધ્યાનથી સાંભળી?"],
      ["There may be more to the story.", "शायद कुछ कहना अभी बाकी है।", "કદાચ કંઈક કહેવાનું બાકી છે."],
      ["Can you listen without interrupting?", "क्या आप बीच में बोल पड़ते हैं?", "વાતની વચ્ચે બોલી પડો છો?"],
    ],
    steps: [
      ["Put your phone aside.", "फ़ोन एक तरफ़ रखें।", "ફોન બાજુ પર મૂકો."],
      ["Let them speak at their own pace.", "उन्हें आराम से बोलने दें।", "એમને આરામથી બોલવા દો."],
      ["Wait for them to finish.", "उनकी बात पूरी होने दें।", "એમને વાત પૂરી કરવા દો."],
      ["Ask one question before giving advice.", "सलाह से पहले एक सवाल पूछें।", "સલાહ આપતાં પહેલાં એક સવાલ પૂછો."],
      ["Make room for a little silence.", "कुछ पल की चुप्पी रहने दें।", "થોડી ક્ષણ મૌન રહેવા દો."],
      ["Listen for what matters to them.", "सुनें कि उनके लिए क्या ज़रूरी है।", "એમના માટે શું અગત્યનું છે એ સાંભળો."],
      ["Turn away from the screen.", "स्क्रीन से नज़र हटाएँ।", "સ્ક્રીન પરથી નજર હટાવો."],
      ["Set your own story aside for a moment.", "अपना किस्सा बाद में सुनाएँ।", "તમારી વાત પછી કરજો."],
      ["Be curious about their day.", "उनके दिन के बारे में जानें।", "એમનો દિવસ કેવો ગયો એ જાણો."],
      ["Give them your full attention.", "अपना पूरा ध्यान उन्हें दें।", "તમારું પૂરું ધ્યાન એમને આપો."],
      ["Notice the feeling behind the words.", "शब्दों के पीछे की भावना समझें।", "શબ્દો પાછળની લાગણી સમજો."],
      ["Listen without judging.", "सही या गलत तय करने की जल्दी न करें।", "સાચું કે ખોટું નક્કી કરવાની ઉતાવળ ન કરો."],
    ],
    examples: [
      ["What happened next?", "फिर क्या हुआ?", "પછી શું થયું?"],
      ["How did that feel?", "आपको कैसा लगा?", "તમને કેવું લાગ્યું?"],
      ["What was that like for you?", "आपका अनुभव कैसा रहा?", "તમારો અનુભવ કેવો રહ્યો?"],
      ["What mattered most to you?", "आपके लिए सबसे ज़रूरी क्या था?", "તમારા માટે સૌથી અગત્યનું શું હતું?"],
      ["Would you like to tell me more?", "कुछ और बताना चाहेंगे?", "બીજું કંઈ કહેવું છે?"],
      ["What was on your mind then?", "उस वक़्त मन में क्या चल रहा था?", "એ વખતે મનમાં શું ચાલતું હતું?"],
      ["How are you feeling now?", "अब आप कैसा महसूस कर रहे हैं?", "હવે તમને કેવું લાગે છે?"],
      ["What would help you now?", "अभी किस चीज़ से मदद मिलेगी?", "હમણાં તમને શેનાથી મદદ મળશે?"],
      ["What do you think about it?", "इस बारे में आप क्या सोचते हैं?", "એ વિશે તમે શું વિચારો છો?"],
      ["What would you like me to know?", "आप मुझे क्या बताना चाहेंगे?", "તમે મને શું કહેવા માગો છો?"],
      ["How can I support you?", "मैं आपका साथ कैसे दूँ?", "હું તમને કેવી રીતે સાથ આપું?"],
      ["Where would you like to start?", "आप कहाँ से शुरू करना चाहेंगे?", "તમે ક્યાંથી શરૂઆત કરવા માગો છો?"],
    ],
  },
  { heading: ["Asking for help", "मदद माँगें", "મદદ માગો"],
    titles: [
      ["You can ask for help.", "मदद माँगना ठीक है।", "મદદ માગવામાં વાંધો નથી."],
      ["Doing everything yourself?", "सारा काम अकेले कर रहे हैं?", "બધું કામ એકલા કરો છો?"],
      ["Too much to do today?", "आज काम बहुत ज़्यादा है?", "આજે બહુ કામ છે?"],
      ["Who could lend you a hand?", "कौन आपका हाथ बँटा सकता है?", "તમને કોણ મદદ કરી શકે?"],
      ["It’s easier when you share the work.", "काम बाँटें तो बोझ हल्का हो।", "કામ વહેંચવાથી ભાર હળવો થાય."],
      ["Is asking for help hard for you?", "मदद माँगने में झिझक होती है?", "મદદ માગતાં સંકોચ થાય છે?"],
      ["They may not know you need help.", "बिना कहे उन्हें कैसे पता चलेगा?", "કહ્યા વગર એમને કેમ ખબર પડે?"],
      ["Stuck on a task?", "किसी काम में अटक गए हैं?", "કોઈ કામમાં અટવાયા છો?"],
    ],
    steps: [
      ["Choose one small task to share.", "बाँटने के लिए एक छोटा काम चुनें।", "વહેંચવા માટે એક નાનું કામ પસંદ કરો."],
      ["Say where you’re stuck.", "बताएँ कि कहाँ अटके हैं।", "ક્યાં અટવાયા છો એ જણાવો."],
      ["Ask someone you trust.", "किसी भरोसेमंद व्यक्ति से पूछें।", "વિશ્વાસ હોય એવી વ્યક્તિને પૂછો."],
      ["Give them a chance to say no.", "उन्हें मना करने की आज़ादी दें।", "એમને ના કહેવાની છૂટ આપો."],
      ["Ask before you feel overwhelmed.", "काम बढ़ने से पहले मदद माँगें।", "કામ વધી જાય એ પહેલાં મદદ માગો."],
      ["Explain what you need in one line.", "एक वाक्य में अपनी ज़रूरत बताएं।", "એક વાક્યમાં તમારી જરૂર જણાવો."],
      ["Find a time that works for both of you.", "दोनों के लिए सही समय चुनें।", "બંનેને અનુકૂળ સમય પસંદ કરો."],
      ["Ask directly instead of dropping hints.", "इशारों के बजाय सीधे पूछें।", "ઇશારા કરવાને બદલે સીધું પૂછો."],
      ["Start with the hardest part.", "जो हिस्सा मुश्किल लग रहा है, उसे दिखाएँ।", "જે ભાગ અઘરો લાગે છે એ બતાવો."],
      ["Tell them what you’ve tried.", "बताएँ कि अब तक क्या कोशिश की है।", "અત્યાર સુધી શું પ્રયત્ન કર્યો એ કહો."],
      ["Choose a quiet moment to ask.", "फुर्सत देखकर बात करें।", "નિરાંતનો સમય જોઈને વાત કરો."],
      ["Make a request, not a demand.", "आदेश देने के बजाय विनती करें।", "આદેશ આપવાને બદલે વિનંતી કરો."],
    ],
    examples: [
      ["Can you help me with this?", "इस काम में मेरी मदद करेंगे?", "આ કામમાં મને મદદ કરશો?"],
      ["Can we do this together?", "क्या हम इसे साथ कर सकते हैं?", "આપણે સાથે મળીને કરીએ?"],
      ["Could you spare ten minutes?", "दस मिनट दे पाएँगे?", "દસ મિનિટ આપી શકશો?"],
      ["Can you show me how to start?", "शुरू कैसे करूँ, दिखाएँगे?", "શરૂઆત કેવી રીતે કરું એ બતાવશો?"],
      ["Could you check this with me?", "मेरे साथ इसे एक बार देखेंगे?", "મારી સાથે એક વાર આ જોઈ લેશો?"],
      ["Can we split this task?", "क्या हम यह काम बाँट लें?", "આ કામ વહેંચી લઈએ?"],
      ["Could you explain this part?", "यह हिस्सा समझा देंगे?", "આ ભાગ સમજાવશો?"],
      ["Can you help me plan this?", "इसकी योजना बनाने में मदद करेंगे?", "આનું આયોજન કરવામાં મદદ કરશો?"],
      ["Do you have time to look at this?", "इसे देखने का समय है आपके पास?", "આ જોવા માટે તમારી પાસે સમય છે?"],
      ["Could you take this part?", "क्या यह हिस्सा आप सँभाल सकते हैं?", "આ ભાગ તમે સંભાળી શકશો?"],
      ["Can you show me an example?", "एक उदाहरण दिखाएँगे?", "એક ઉદાહરણ બતાવશો?"],
      ["Can we finish this together?", "इसे मिलकर पूरा करें?", "સાથે મળીને આ પૂરું કરીએ?"],
    ],
  },
];

const dailyPostLanguages = {
  en: {label: 'English', index: 0, font: '"Noto Sans", system-ui, sans-serif'},
  hi: {label: 'हिन्दी', index: 1, font: '"Noto Sans Devanagari", "Nirmala UI", sans-serif'},
  gu: {label: 'ગુજરાતી', index: 2, font: '"Noto Sans Gujarati", "Gujarati Sangam MN", "Nirmala UI", sans-serif'},
};
const dailyPostLanguageKey = 'paw-daily-post-language';

const dailyPostDateFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: dailyPostSettings.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});

function dailyPostDate(now) {
  const parts = Object.fromEntries(dailyPostDateFormat.formatToParts(now).map(({type, value}) => [type, value]));
  return parts.year + '-' + parts.month + '-' + parts.day;
}

function dailyPostEdition(now, language, refreshSet = 0) {
  const date = dailyPostDate(now);
  const day = Date.parse(date + 'T00:00:00Z') / 86400000 - dailyPostSettings.startDay;
  const combinations = postTopics.length * 8 * 12 * 12;
  const tr = dailyPostLanguages[language]?.index ?? 0;
  const posts = [];
  if (!(day >= 0 && day * 3 + 2 < combinations)) return {date, posts};
  for (let layout = 0; layout < 3; layout++) {
    // Seven is coprime to 32, so all eight refresh sets have different headlines.
    const id = (day * 3 + layout + refreshSet * 7) % combinations;
    const topic = postTopics[id % postTopics.length];
    const variant = Math.floor(id / postTopics.length);
    const title = variant % 8;
    const step = (Math.floor(variant / 8) + title) % 12;
    const reply = (Math.floor(variant / 96) + step + title) % 12;
    posts.push({id,layout,heading:topic.heading[tr],scene:topic.titles[title][tr],
      practice:topic.steps[step][tr],reflection:'“' + topic.examples[reply][tr] + '”'});
  }
  return {date, posts};
}

const dailyPostPortraitSheets = [
  '/paw-daily-portraits-2.webp',
  '/paw-daily-portraits.webp',
];
const dailyPostPortraitsPerSheet = 12;
const dailyPostPortraitSetSize = 3;
const dailyPostPortraitKey = 'paw-daily-portraits-v2';
const dailyPostPortraitSetCount = dailyPostPortraitSheets.length * dailyPostPortraitsPerSheet / dailyPostPortraitSetSize;
let dailyPostPortraitState;
let dailyPostReloadChecked = false;

function dailyPostPortraitSelection(date, previous, refresh = false) {
  const day = Date.parse(date + 'T00:00:00Z') / 86400000 - dailyPostSettings.startDay;
  const valid = previous && Number.isInteger(previous.set) && previous.set >= 0 && previous.set < dailyPostPortraitSetCount;
  const set = valid
    ? (previous.set + Number(previous.date !== date || refresh)) % dailyPostPortraitSetCount
    : (Math.max(0, day) + Number(refresh)) % (dailyPostPortraitsPerSheet / dailyPostPortraitSetSize);
  return {date, set};
}

function dailyPostPortraitSet(date, refresh) {
  let previous = dailyPostPortraitState;
  if (!previous) {
    try { previous = JSON.parse(localStorage.getItem(dailyPostPortraitKey)); } catch {}
  }
  const selected = dailyPostPortraitSelection(date, previous, refresh);
  if (previous?.date !== selected.date || previous?.set !== selected.set) {
    try { localStorage.setItem(dailyPostPortraitKey, JSON.stringify(selected)); } catch {}
  }
  dailyPostPortraitState = selected;
  const setsPerSheet = dailyPostPortraitsPerSheet / dailyPostPortraitSetSize;
  const sheet = Math.floor(selected.set / setsPerSheet);
  const firstTile = (selected.set % setsPerSheet) * dailyPostPortraitSetSize;
  return {sheet, firstTile, set: selected.set};
}

const dailyPostImageCache = new Map();
function loadDailyPostImage(path) {
  if (!dailyPostImageCache.has(path)) {
    dailyPostImageCache.set(path, new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = path;
    }).catch(error => {
      dailyPostImageCache.delete(path);
      throw error;
    }));
  }
  return dailyPostImageCache.get(path);
}

function loadDailyPostAssets(sheet) {
  return Promise.all([
    loadDailyPostImage('/coach-for-life-logo.png'),
    loadDailyPostImage(dailyPostPortraitSheets[sheet]),
  ]);
}

function drawDailyPost(canvas, post, language, [logo, portraits], tile) {
  const width = canvas.width = 1080;
  const height = canvas.height = 1350;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image rendering is unavailable.');
  const split = post.layout === 1;
  const circle = post.layout === 2;
  const ink = '#1c242b', navy = '#0e3a5d', gold = '#c9b99b';
  const paper = '#f4f0e6';
  const typography = dailyPostLanguages[language].font;
  const local = (en, hi, gu) => [en, hi, gu][dailyPostLanguages[language].index];

  function panel(x, y, w, h, radius, color) {
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(x, y, w, h, radius);
    context.fill();
  }

  function textBlock(value, x, y, maxWidth, maxHeight, size, weight, color, font = typography) {
    while (size > 23) {
      context.font = weight + ' ' + size + 'px ' + font;
      const rows = [];
      let line = '';
      for (const word of value.split(' ')) {
        const next = line ? line + ' ' + word : word;
        if (line && context.measureText(next).width > maxWidth) {
          rows.push(line);
          line = word;
        } else {
          line = next;
        }
      }
      rows.push(line);
      const leading = Math.ceil(size * 1.29);
      if (rows.length * leading <= maxHeight && rows.every(row => context.measureText(row).width <= maxWidth)) {
        context.fillStyle = color;
        rows.forEach((row, index) => context.fillText(row, x, y + size + index * leading));
        return y + rows.length * leading;
      }
      size -= 2;
    }
    context.fillStyle = color;
    context.fillText(value, x, y + 23, maxWidth);
    return y + 30;
  }

  context.fillStyle = paper;
  context.fillRect(0, 0, width, height);
  const logoWidth = Math.min(370, 118 * logo.naturalWidth / logo.naturalHeight);
  const logoHeight = logoWidth * logo.naturalHeight / logo.naturalWidth;
  context.drawImage(logo, 56, 99 - logoHeight / 2, logoWidth, logoHeight);
  context.textAlign = 'right';
  textBlock('PAW', 1020, 30, 210, 82, 62, 900, '#6e141e', 'Georgia, serif');
  textBlock('Personality Awareness Workshop', 1020, 105, 340, 76, 27, 700, navy, dailyPostLanguages.en.font);
  panel(56, 194, 968, 2, 1, '#d5cbb8');
  context.textAlign = 'center';
  const center = circle ? 540 : 316;
  const tagY = split ? 447 : 226;
  panel(center - 260, tagY, 520, 62, 31, '#e7dfcd');
  textBlock(post.heading, center, tagY + 8, 480, 46, 33, 700, navy);
  context.textAlign = circle ? 'center' : 'left';
  const headlineFont = split ? local('Georgia, serif', '"Noto Serif Devanagari", serif', '"Noto Serif Gujarati", serif') : typography;
  textBlock(post.scene, circle ? 540 : 56, split ? 222 : 310, 968, circle ? 154 : 194, split ? 75 : 64, 700, ink, headlineFont);

  const portraitWidth = circle ? 366 : 446;
  const portraitHeight = circle ? 366 : split ? 446 : 594;
  const portraitX = circle ? 357 : 56;
  const portraitY = circle ? 487 : split ? 591 : 517;
  if (circle) {
    context.save();
    context.shadowColor = '#30210b19';
    context.shadowBlur = 30;
    context.shadowOffsetY = 10;
    panel(56, 797, 968, 370, 36, '#fff');
    context.restore();
    panel(343, 473, 394, 394, 197, gold);
    panel(348, 478, 384, 384, 192, '#fff');
  }
  if (!circle && !split) {
    panel(41, 502, 476, 624, [238,238,25,25], gold);
    panel(45, 506, 468, 616, [234,234,21,21], '#fff');
  }
  const columns = 4;
  const rows = 3;
  const tileWidth = portraits.naturalWidth / columns;
  const tileHeight = portraits.naturalHeight / rows;
  const imageScale = Math.max(portraitWidth / (tileWidth - 12), portraitHeight / (tileHeight - 12));
  const cropWidth = portraitWidth / imageScale;
  const cropHeight = portraitHeight / imageScale;
  context.save();
  context.beginPath();
  context.roundRect(portraitX, portraitY, portraitWidth, portraitHeight, circle ? 183 : split ? 36 : [223, 223, 10, 10]);
  context.clip();
  context.drawImage(portraits,
    (tile % columns) * tileWidth + (tileWidth - cropWidth) / 2,
    Math.floor(tile / columns) * tileHeight + (tileHeight - cropHeight) / 2,
    cropWidth, cropHeight, portraitX, portraitY, portraitWidth, portraitHeight);
  context.restore();

  context.textAlign = 'left';
  const x = circle ? 104 : 548;
  const y = circle ? 878 : 564;
  textBlock(local('Try this today', 'आज ये आज़माएँ', 'આજે અજમાવો'), x, y, circle ? 860 : 476, 69, 41, 700, navy);
  let top = y + 80;
  for (const point of [post.practice, post.reflection]) {
    panel(x, top + 21, 13, 13, 7, '#8c7a5b');
    top = textBlock(point, x + 32, top, circle ? 840 : 444, circle ? 89 : 206, circle ? 38 : 43, point === post.reflection ? 700 : 500, point === post.reflection ? '#8c192c' : '#263849') + (circle ? 12 : 28);
  }

  context.textAlign = 'center';
  if (split) {
    panel(0, 1178, width, 172, 0, navy);
    panel(0, 1178, width, 8, 0, gold);
  } else panel(56, 1195, 968, 2, 1, '#d5cbb8');
  textBlock(circle ? 'PAW 30 Workshop • Self-Awareness Journey' : split ? 'PAW 30 • Personality Awareness Workshop' : 'PAW 30 Workshop • Personality Awareness',
    540, 1217, 964, 54, 38, 700, split ? '#fff' : ink, dailyPostLanguages.en.font);
  textBlock('Coach For Life • Live the Life You Love', 540, 1277, 950, 49, 31, 500, split ? '#fff' : '#4b5563', dailyPostLanguages.en.font);
}

// The PAW 30 collection stays available independently of the daily rotation.
let showPaw30 = false;
function paw30Posts(language) {
  const tr = dailyPostLanguages[language]?.index ?? 0;
  return [[2, 3, 3, 0], [0, 1, 4, 0], [3, 6, 5, 1]].map(([subject,title,step,reply],layout) => {
    const topic = postTopics[subject];
    return {collection:'PAW30',layout,heading:topic.heading[tr],scene:topic.titles[title][tr],
      practice:topic.steps[step][tr],reflection:'“' + topic.examples[reply][tr] + '”'};
  });
}

let dailyPostsTimer;
let dailyPostLanguage;

function getDailyPostLanguage() {
  if (dailyPostLanguage) return dailyPostLanguage;
  try {
    const saved = localStorage.getItem(dailyPostLanguageKey);
    if (Object.hasOwn(dailyPostLanguages, saved)) return saved;
  } catch {}
  return lang;
}

function setDailyPostLanguage(language) {
  if (!Object.hasOwn(dailyPostLanguages, language) || language === getDailyPostLanguage()) return;
  dailyPostLanguage = language;
  try { localStorage.setItem(dailyPostLanguageKey, language); } catch {}
  dailyPostsHome();
  $('app').querySelector?.('[data-post-language="' + language + '"]')?.focus();
}

function stopDailyPostsTimer() {
  if (dailyPostsTimer !== undefined) clearTimeout(dailyPostsTimer);
  dailyPostsTimer = undefined;
}

function refreshDailyPostPortraits() {
  dailyPostsHome(true);
}

function dailyPostsHome(refresh = false) {
  const browserReload = !dailyPostReloadChecked &&
    globalThis.performance?.getEntriesByType?.('navigation')[0]?.type === 'reload';
  dailyPostReloadChecked = true;
  const language = getDailyPostLanguage();
  const now = new Date();
  const date = dailyPostDate(now);
  const portraits = dailyPostPortraitSet(date, refresh || browserReload);
  const posts = showPaw30 ? paw30Posts(language) : dailyPostEdition(now, language, portraits.set).posts;
  const app = $('app');
  const local = (en, hi, gu) => [en, hi, gu][dailyPostLanguages[language].index];
  const friendlyDate = new Intl.DateTimeFormat(language + '-IN', {
    timeZone: dailyPostSettings.timeZone, dateStyle: 'full',
  }).format(new Date(date + 'T12:00:00Z'));
  const title = '<div class="daily-posts-heading"><div><h2>' + (showPaw30 ? 'PAW 30' : local('Today’s posts', 'आज की पोस्ट', 'આજની પોસ્ટ')) +
    '</h2><p>' + local('Download a PAW invitation for WhatsApp or Instagram.', 'WhatsApp या Instagram के लिए PAW का निमंत्रण डाउनलोड करें।', 'WhatsApp અથવા Instagram માટે PAWનું આમંત્રણ ડાઉનલોડ કરો.') +
    '</p></div><div class="daily-posts-options"><time datetime="' + date + '">' + esc(friendlyDate) + '</time>' +
    '<div class="daily-post-languages" role="group" aria-label="' + local('Post language', 'पोस्ट की भाषा', 'પોસ્ટની ભાષા') + '">' +
    Object.entries(dailyPostLanguages).map(([code, {label}]) =>
      '<button class="ghost" type="button" lang="' + code + '" data-post-language="' + code + '" aria-pressed="' +
      (code === language) + '" onclick="setDailyPostLanguage(this.dataset.postLanguage)">' + label + '</button>'
    ).join('') + '</div></div></div>';
  app.innerHTML = '<section class="daily-posts" lang="' + language + '">' + title +
    '<div class="daily-post-languages" style="margin-bottom:16px;flex-wrap:wrap" role="group" aria-label="PAW">' +
    [local('Daily rotation','रोज़ की पोस्ट','રોજની પોસ્ટ'), local('PAW 30 designs','PAW 30 डिज़ाइन','PAW 30 ડિઝાઇન')].map((label, i) =>
      '<button type="button" class="ghost" aria-pressed="' + (showPaw30 === Boolean(i)) + '" onclick="showPaw30=' + Boolean(i) + ';dailyPostsHome()">' + label + '</button>'
    ).join('') + '</div>' + (posts.length
    ? '<div class="daily-posts-grid">' + posts.map(post =>
      '<article class="card daily-post-card">' +
      '<div class="daily-design-label">' + (post.layout + 1) + ' · ' + [
        local('Modern Arch','आधुनिक मेहराब','આધુનિક કમાન'),
        local('Editorial Split','एडिटोरियल स्प्लिट','એડિટોરિયલ સ્પ્લિટ'),
        local('Modern Circular','आधुनिक वृत्त','આધુનિક વર્તુળ')
      ][post.layout] + '</div><canvas width="1080" height="1350" role="img" aria-label="' +
      esc([post.scene, post.practice, post.reflection].join(' ')) + '"></canvas>' +
      '<div class="daily-post-card-body"><h3>' + esc(post.scene) + '</h3>' +
      '<div class="daily-post-actions">' +
      '<button type="button" data-download disabled>' + local('Download PNG', 'PNG डाउनलोड करें', 'PNG ડાઉનલોડ કરો') + '</button>' +
      '</div><div class="small daily-post-message" role="status"></div></div></article>'
    ).join('') + '</div>'
    : '<div class="card">' + local('There are no posts for this date.', 'इस तारीख की कोई पोस्ट नहीं है।', 'આ તારીખ માટે કોઈ પોસ્ટ નથી.') + '</div>') +
    '<article class="card" style="display:flex;align-items:center;flex-wrap:wrap;gap:20px;margin-top:18px">' +
    '<video style="width:162px;max-width:100%;border-radius:12px" width="162" height="288" controls playsinline preload="metadata" aria-label="गुस्सा आया? थोड़ा रुकिए।" src="/daily-pause.mp4"></video>' +
    '<div style="flex:1 1 210px"><h2>'+local('Pause before you reply','जवाब देने से पहले थोड़ा रुकिए','જવાબ આપતાં પહેલાં થોડું થોભો')+'</h2>'+
    '<p>'+local('Hindi • 12 seconds • Silent','हिन्दी • 12 सेकंड • बिना आवाज़','હિન્દી • 12 સેકન્ડ • અવાજ વગર')+'</p>'+
    '<a href="/daily-pause.mp4" download="PAW-Pause.mp4">'+local('Download video','वीडियो डाउनलोड करें','વિડિયો ડાઉનલોડ કરો')+'</a></div></article>' + '</section>';

  function renderIfDayChanged() {
    if (view !== 'dailyPosts' || !D || previewRole) return false;
    if (dailyPostDate(new Date()) === date) return true;
    dailyPostsHome();
    return false;
  }

  function checkDate() {
    if (renderIfDayChanged()) dailyPostsTimer = setTimeout(checkDate, 15000);
  }
  stopDailyPostsTimer();
  dailyPostsTimer = setTimeout(checkDate, 15000);

  app.querySelectorAll('.daily-post-card').forEach((card, index) => {
    const post = posts[index];
    const canvas = card.querySelector('canvas');
    const download = card.querySelector('[data-download]');
    const message = card.querySelector('[role="status"]');
    const imageError = local('Could not prepare the image.', 'इमेज तैयार नहीं हो सकी।', 'ઇમેજ તૈયાર થઈ શકી નહીં.');
    let imageFile;

    loadDailyPostAssets(portraits.sheet).then(assets => {
      if (!canvas.isConnected) return;
      drawDailyPost(canvas, post, language, assets, portraits.firstTile + index);
      canvas.toBlob(blob => {
        if (!canvas.isConnected) return;
        if (!blob) {
          message.textContent = imageError;
          return;
        }
        imageFile = new File([blob], (showPaw30 ? 'PAW-30-' : 'PAW-') + date + '-' + (index + 1) + '-' + language + '-photo-' + (portraits.set + 1) + '.png', {type: 'image/png'});
        download.disabled = false;
      }, 'image/png');
    }).catch(() => {
      message.textContent = imageError;
    });

    download.addEventListener('click', () => {
      if (!renderIfDayChanged() || !imageFile) return;
      const url = URL.createObjectURL(imageFile);
      const link = document.createElement('a');
      link.href = url;
      link.download = imageFile.name;
      card.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
  });
}
`;
