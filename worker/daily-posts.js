export const dailyPostsUI = String.raw`
const dailyPostSettings = {
  startDay: Date.UTC(2026, 0, 1) / 86400000,
  timeZone: 'Asia/Kolkata',
};

const postTopics = [
  {
    "heading": [
      "My path",
      "मेरी राह",
      "મારો રસ્તો"
    ],
    "titles": [
      [
        "Live with purpose.",
        "सिर्फ़ जीना नहीं… सोचकर जीना सीखिए!",
        "જીવનને સમજીને જીવીએ!"
      ],
      [
        "Your dreams matter.",
        "अपने सपनों की भी सुनिए।",
        "તમારાં સપનાંને પણ સાંભળો."
      ],
      [
        "Life has no single timetable.",
        "सबकी अपनी रफ़्तार है।",
        "દરેકની પોતાની ગતિ છે."
      ],
      [
        "Make room for your dreams.",
        "सपनों के लिए भी वक़्त रखिए।",
        "સપનાં માટે પણ સમય રાખો."
      ],
      [
        "A new start can be small.",
        "शुरुआत छोटी भी हो सकती है।",
        "શરૂઆત નાની પણ હોઈ શકે."
      ],
      [
        "It’s okay to change direction.",
        "रास्ता बदलना भी ठीक है।",
        "રસ્તો બદલવો પણ ઠીક છે."
      ],
      [
        "Busy days fly by.",
        "भागदौड़ में दिन निकल जाता है।",
        "દોડધામમાં દિવસ નીકળી જાય છે."
      ],
      [
        "Take a moment for yourself.",
        "एक पल अपने लिए भी।",
        "એક પળ પોતાના માટે પણ."
      ]
    ],
    "questions": [
      [
        "What do I want?",
        "मैं क्या चाहता या चाहती हूँ?",
        "મારે શું જોઈએ છે?"
      ],
      [
        "What is my goal in life?",
        "मेरे जीवन का लक्ष्य क्या है?",
        "મારા જીવનનું લક્ષ્ય શું છે?"
      ],
      [
        "Am I happy?",
        "क्या मैं खुश हूँ?",
        "શું હું ખુશ છું?"
      ],
      [
        "Am I heading the right way?",
        "क्या मेरी दिशा सही है?",
        "શું મારી દિશા સાચી છે?"
      ],
      [
        "What matters most to me?",
        "मेरे लिए सबसे ज़रूरी क्या है?",
        "મારા માટે સૌથી અગત્યનું શું છે?"
      ],
      [
        "Which dream do I keep putting off?",
        "कौन सा सपना अधूरा है?",
        "કયું સપનું અધૂરું છે?"
      ],
      [
        "What would I like to learn?",
        "मुझे क्या सीखना है?",
        "મારે શું શીખવું છે?"
      ],
      [
        "What can I start today?",
        "आज क्या शुरू करूँ?",
        "આજે શું શરૂ કરું?"
      ],
      [
        "What gives me a sense of purpose?",
        "किस काम में मेरा मन लगता है?",
        "કયા કામમાં મારું મન લાગે છે?"
      ],
      [
        "Is this my choice?",
        "क्या ये मेरी पसंद है?",
        "શું આ મારી પસંદગી છે?"
      ],
      [
        "What would I like to change?",
        "मैं क्या बदलना चाहूँगा या चाहूँगी?",
        "મારે શું બદલવું છે?"
      ],
      [
        "What makes me proud?",
        "मुझे किस बात पर गर्व है?",
        "મને શેનો ગર્વ છે?"
      ],
      [
        "Where do I see myself next year?",
        "अगले साल मैं कहाँ होना चाहूँगा या चाहूँगी?",
        "આવતા વર્ષે હું ક્યાં હોઉં એવું ઇચ્છું છું?"
      ]
    ],
    "closing": [
      [
        "Knowing yourself helps you choose your path.",
        "खुद को समझना ही बेहतर जीवन की कुंजी है।",
        "જાતને સમજવી એ સારા જીવનની ચાવી છે."
      ],
      [
        "Small steps count too.",
        "छोटे कदम भी आगे ले जाते हैं।",
        "નાનાં પગલાં પણ આગળ લઈ જાય છે."
      ],
      [
        "Your time is yours to spend.",
        "आपके वक़्त पर आपका भी हक़ है।",
        "તમારા સમય પર તમારો પણ હક છે."
      ],
      [
        "Your path can be different.",
        "आपकी राह अलग हो सकती है।",
        "તમારી રાહ અલગ હોઈ શકે."
      ],
      [
        "Give yourself time to decide.",
        "फ़ैसले के लिए खुद को वक़्त दीजिए।",
        "નિર્ણય માટે પોતાને સમય આપો."
      ],
      [
        "There’s no age limit on a fresh start.",
        "नई शुरुआत की कोई उम्र नहीं होती।",
        "નવી શરૂઆત માટે ઉંમર નડતી નથી."
      ],
      [
        "A quiet moment can bring clarity.",
        "कभी रुकने से रास्ता दिखता है।",
        "ક્યારેક થોભવાથી રસ્તો દેખાય છે."
      ],
      [
        "Your wishes deserve a place in your plans.",
        "अपनी पसंद को भी जगह दीजिए।",
        "પોતાની પસંદને પણ જગ્યા આપો."
      ],
      [
        "A dream needs time on your calendar.",
        "सपने के लिए रोज़ थोड़ा वक़्त निकालिए।",
        "સપના માટે રોજ થોડો સમય કાઢો."
      ],
      [
        "You can take your time.",
        "जल्दी ज़रूरी नहीं है।",
        "ઉતાવળ જરૂરી નથી."
      ],
      [
        "Your next step is up to you.",
        "अगला कदम आपका है।",
        "આગલું પગલું તમારું છે."
      ],
      [
        "Listen to your own voice too.",
        "अपने मन की भी सुनिए।",
        "તમારા મનની પણ સાંભળો."
      ]
    ]
  },
  {
    "heading": [
      "Time together",
      "अपनों का साथ",
      "અપનાનો સાથ"
    ],
    "titles": [
      [
        "Being there is a gift.",
        "अपनों को थोड़ा वक़्त दीजिए।",
        "પોતાનાં લોકોને થોડો સમય આપો."
      ],
      [
        "One call can make someone’s day.",
        "एक फ़ोन भी खुशी दे सकता है।",
        "એક ફોન પણ ખુશી આપી શકે."
      ],
      [
        "Some talks can wait. Some shouldn’t.",
        "कुछ बातें आज ही कर लें।",
        "કેટલીક વાતો આજે જ કરી લઈએ."
      ],
      [
        "A cup of tea for two?",
        "आज चाय साथ पिएँ?",
        "આજે ચા સાથે પીએ?"
      ],
      [
        "Put the phone down for a moment.",
        "थोड़ी देर फ़ोन दूर रखें।",
        "થોડી વાર ફોન દૂર રાખીએ."
      ],
      [
        "Listening is a way to show love.",
        "सुनना भी प्यार है।",
        "સાંભળવું પણ પ્રેમ છે."
      ],
      [
        "A little time goes a long way.",
        "दो पल भी बहुत होते हैं।",
        "બે પળ પણ ઘણી છે."
      ],
      [
        "Make time for the people you miss.",
        "जिनकी याद आए, उनसे बात करें।",
        "જે યાદ આવે એમની સાથે વાત કરીએ."
      ]
    ],
    "questions": [
      [
        "Who’s on my mind?",
        "किसकी याद आ रही है?",
        "કોની યાદ આવે છે?"
      ],
      [
        "Who have I lost touch with?",
        "किससे बहुत दिनों से बात नहीं हुई?",
        "કોની સાથે ઘણા સમયથી વાત નથી થઈ?"
      ],
      [
        "Do I listen without interrupting?",
        "क्या मैं पूरी बात सुनता या सुनती हूँ?",
        "શું હું આખી વાત સાંભળું છું?"
      ],
      [
        "Who needs my time today?",
        "आज किसे मेरे वक़्त की ज़रूरत है?",
        "આજે કોને મારા સમયની જરૂર છે?"
      ],
      [
        "When did we last laugh together?",
        "आख़िरी बार साथ कब हँसे थे?",
        "છેલ્લે સાથે ક્યારે હસ્યાં હતાં?"
      ],
      [
        "Who can I call today?",
        "आज किसे फ़ोन करूँ?",
        "આજે કોને ફોન કરું?"
      ],
      [
        "Do we eat together?",
        "क्या हम साथ खाना खाते हैं?",
        "શું આપણે સાથે જમીએ છીએ?"
      ],
      [
        "What can we do together?",
        "हम साथ क्या कर सकते हैं?",
        "આપણે સાથે શું કરી શકીએ?"
      ],
      [
        "Who would love a visit?",
        "मेरे आने से किसे खुशी होगी?",
        "મારા આવવાથી કોને આનંદ થશે?"
      ],
      [
        "When did I last ask how they were?",
        "मैंने उनका हाल कब पूछा था?",
        "મેં છેલ્લે એમના ખબર ક્યારે પૂછ્યા?"
      ],
      [
        "Do we talk without a reason?",
        "क्या हम बिना काम के भी बात करते हैं?",
        "શું આપણે કામ વગર પણ વાત કરીએ છીએ?"
      ],
      [
        "What do I want to tell them?",
        "मुझे उनसे क्या कहना है?",
        "મારે એમને શું કહેવું છે?"
      ],
      [
        "When can we meet?",
        "हम कब मिल सकते हैं?",
        "આપણે ક્યારે મળી શકીએ?"
      ]
    ],
    "closing": [
      [
        "Time together becomes a memory.",
        "साथ बिताए पल ही यादें बनते हैं।",
        "સાથે ગાળેલી પળો જ યાદો બને છે."
      ],
      [
        "A simple hello can bring us closer.",
        "एक नमस्ते से दूरी घट सकती है।",
        "એક નમસ્તેથી અંતર ઘટી શકે."
      ],
      [
        "It feels good to be heard.",
        "अच्छा लगता है जब कोई सुनता है।",
        "કોઈ સાંભળે ત્યારે સારું લાગે છે."
      ],
      [
        "Small moments build closeness.",
        "छोटी बातों में भी अपनापन है।",
        "નાની વાતોમાં પણ પોતાપણું છે."
      ],
      [
        "Love shows in the time we give.",
        "वक़्त देना भी प्यार जताना है।",
        "સમય આપવો એ પણ પ્રેમ છે."
      ],
      [
        "You don’t need a special occasion.",
        "मिलने के लिए बहाना नहीं चाहिए।",
        "મળવા માટે બહાનું જરૂરી નથી."
      ],
      [
        "A little attention can mean a lot.",
        "थोड़ा सा ध्यान भी बहुत है।",
        "થોડું ધ્યાન પણ ઘણું છે."
      ],
      [
        "A conversation can start with you.",
        "बात की शुरुआत आप भी कर सकते हैं।",
        "વાતની શરૂઆત તમે પણ કરી શકો."
      ],
      [
        "Sometimes company is enough.",
        "कभी बस साथ होना काफ़ी है।",
        "ક્યારેક બસ સાથે હોવું પૂરતું છે."
      ],
      [
        "A kind word stays with us.",
        "प्यार से कही बात याद रहती है।",
        "પ્રેમથી કહેલી વાત યાદ રહે છે."
      ],
      [
        "It’s good to make the first move.",
        "पहले बात करने में कैसी झिझक?",
        "પહેલા બોલવામાં શાની શરમ?"
      ],
      [
        "Even an ordinary day can be special.",
        "साथ से आम दिन भी ख़ास बनता है।",
        "સાથે હોઈએ તો સામાન્ય દિવસ પણ ખાસ બને."
      ]
    ]
  },
  {
    "heading": [
      "Little joys",
      "छोटी खुशियाँ",
      "નાની ખુશીઓ"
    ],
    "titles": [
      [
        "Joy can be simple.",
        "खुशी छोटी सी भी होती है।",
        "ખુશી નાની પણ હોય છે."
      ],
      [
        "A little time for a hobby.",
        "थोड़ा वक़्त अपने शौक के लिए।",
        "થોડો સમય પોતાના શોખ માટે."
      ],
      [
        "What made you smile today?",
        "आज मुस्कान किसने दी?",
        "આજે કોણે હસાવ્યા?"
      ],
      [
        "Make room for laughter.",
        "हँसने का वक़्त भी रखिए।",
        "હસવા માટે પણ સમય રાખો."
      ],
      [
        "A good day starts small.",
        "एक छोटी खुशी से दिन बन जाता है।",
        "નાની ખુશીથી દિવસ સુધરી જાય."
      ],
      [
        "An evening just for you.",
        "एक शाम अपने नाम।",
        "એક સાંજ પોતાના નામે."
      ],
      [
        "Enjoy the little things.",
        "छोटी बातों का मज़ा लीजिए।",
        "નાની વાતોનો આનંદ માણીએ."
      ],
      [
        "Happiness can start today.",
        "खुशी के लिए कल तक क्यों रुकें?",
        "ખુશી માટે કાલ સુધી કેમ રોકાવું?"
      ]
    ],
    "questions": [
      [
        "What brings me joy?",
        "मुझे खुशी किससे मिलती है?",
        "મને શેનાથી ખુશી મળે છે?"
      ],
      [
        "Which song lifts my mood?",
        "कौन सा गाना मन खुश कर देता है?",
        "કયું ગીત મન ખુશ કરી દે છે?"
      ],
      [
        "Which hobby do I miss?",
        "कौन सा शौक पीछे छूट गया?",
        "કયો શોખ પાછળ રહી ગયો?"
      ],
      [
        "When did I last laugh out loud?",
        "मैं आख़िरी बार खुलकर कब हँसा या हँसी?",
        "છેલ્લે મન મૂકીને ક્યારે હસવાનું થયું?"
      ],
      [
        "What made today special?",
        "आज क्या अच्छा हुआ?",
        "આજે શું સારું થયું?"
      ],
      [
        "Who makes me laugh?",
        "मुझे कौन हँसाता है?",
        "મને કોણ હસાવે છે?"
      ],
      [
        "Where do I love to go?",
        "मुझे कहाँ जाना पसंद है?",
        "મને ક્યાં જવું ગમે છે?"
      ],
      [
        "What do I love doing just for fun?",
        "मुझे क्या करने में मज़ा आता है?",
        "મને શું કરવાની મજા આવે છે?"
      ],
      [
        "Which memory makes me smile?",
        "कौन सी याद चेहरे पर मुस्कान लाती है?",
        "કઈ યાદ ચહેરા પર સ્મિત લાવે છે?"
      ],
      [
        "What do I look forward to?",
        "मुझे किस बात का इंतज़ार है?",
        "મને શેની રાહ છે?"
      ],
      [
        "What would I do with a free hour?",
        "एक घंटा खाली मिले तो क्या करूँ?",
        "એક કલાક મળે તો શું કરું?"
      ],
      [
        "What was my favourite game as a child?",
        "बचपन का पसंदीदा खेल कौन सा था?",
        "બાળપણની મનપસંદ રમત કઈ હતી?"
      ],
      [
        "What would I love to try?",
        "कुछ नया करूँ तो क्या करूँ?",
        "નવું શું અજમાવું?"
      ]
    ],
    "closing": [
      [
        "Little joys make a day memorable.",
        "छोटी खुशियाँ दिन यादगार बनाती हैं।",
        "નાની ખુશીઓ દિવસને યાદગાર બનાવે છે."
      ],
      [
        "Your happiness matters too.",
        "आपकी खुशी भी मायने रखती है।",
        "તમારી ખુશી પણ મહત્વની છે."
      ],
      [
        "There’s joy in doing what you love.",
        "मनपसंद काम का मज़ा ही अलग है।",
        "મનગમતા કામની મજા જ અલગ છે."
      ]
    ]
  },
  {
    "heading": [
      "Rest",
      "सुकून",
      "આરામ"
    ],
    "titles": [
      [
        "You deserve a break.",
        "थोड़ा आराम भी ज़रूरी है।",
        "થોડો આરામ પણ જરૂરી છે."
      ],
      [
        "Let the day slow down.",
        "आज थोड़ा धीरे चलें।",
        "આજે થોડી ધીમી ગતિએ ચાલીએ."
      ],
      [
        "Take a breath.",
        "ज़रा ठहरिए, गहरी साँस लीजिए।",
        "જરા થોભો, ઊંડો શ્વાસ લો."
      ],
      [
        "A quiet moment is yours.",
        "दो पल सुकून के।",
        "બે પળ શાંતિની."
      ],
      [
        "Some things can wait.",
        "कुछ काम कल भी हो सकते हैं।",
        "કેટલાંક કામ કાલે પણ થઈ શકે."
      ],
      [
        "Listen to your body.",
        "शरीर की भी सुनिए।",
        "શરીરની પણ સાંભળીએ."
      ],
      [
        "Even a busy day needs a pause.",
        "भागदौड़ के बीच थोड़ा ठहरिए।",
        "દોડધામ વચ્ચે થોડું થોભીએ."
      ],
      [
        "Time to switch off.",
        "कुछ देर काम से छुट्टी।",
        "થોડી વાર કામમાંથી રજા."
      ]
    ],
    "questions": [
      [
        "How am I feeling?",
        "अभी मेरा मन कैसा है?",
        "અત્યારે મારું મન કેવું છે?"
      ],
      [
        "Am I tired?",
        "क्या मुझे थकान लग रही है?",
        "શું મને થાક લાગ્યો છે?"
      ],
      [
        "Did I sleep well?",
        "क्या मेरी नींद पूरी हुई?",
        "શું મારી ઊંઘ પૂરી થઈ?"
      ],
      [
        "What can wait until tomorrow?",
        "कौन सा काम कल हो सकता है?",
        "કયું કામ કાલે થઈ શકે?"
      ],
      [
        "When did I last take a break?",
        "मैंने आख़िरी बार आराम कब किया?",
        "છેલ્લે ક્યારે આરામ કર્યો?"
      ],
      [
        "What helps me relax?",
        "मुझे सुकून किससे मिलता है?",
        "મને શેનાથી શાંતિ મળે છે?"
      ],
      [
        "Can I put my phone away for a while?",
        "क्या मैं थोड़ी देर फ़ोन दूर रखूँ?",
        "થોડી વાર ફોન દૂર રાખું?"
      ],
      [
        "What’s on my mind?",
        "मन में क्या चल रहा है?",
        "મનમાં શું ચાલી રહ્યું છે?"
      ],
      [
        "Could I use some help?",
        "क्या मुझे मदद चाहिए?",
        "શું મને મદદ જોઈએ છે?"
      ],
      [
        "Where do I feel at ease?",
        "मुझे कहाँ शांति मिलती है?",
        "મને ક્યાં શાંતિ મળે છે?"
      ],
      [
        "Can I take a short walk?",
        "क्या मैं थोड़ा टहल लूँ?",
        "થોડું ચાલી આવું?"
      ],
      [
        "What can I take off my list?",
        "कौन सा काम छोड़ सकता या सकती हूँ?",
        "કયું કામ છોડી શકું?"
      ],
      [
        "When can I finish work today?",
        "आज काम कब बंद करूँ?",
        "આજે કામ ક્યારે પૂરું કરું?"
      ]
    ],
    "closing": [
      [
        "Rest is part of looking after yourself.",
        "आराम करना भी अपना ख़याल रखना है।",
        "આરામ કરવો એ પણ પોતાની કાળજી છે."
      ],
      [
        "You can pause without feeling guilty.",
        "थोड़ा रुकने में कोई बुराई नहीं है।",
        "થોડું થોભવામાં કંઈ ખોટું નથી."
      ],
      [
        "A few quiet minutes can help.",
        "कुछ पल की शांति मन हल्का कर सकती है।",
        "થોડી શાંતિથી મન હળવું થઈ શકે."
      ]
    ]
  }
];

function reflectionCard(topic, tr, title, first, offset) {
  const questions = topic.questions;
  const second = (first + offset + 1) % questions.length;
  // Reversing the questions also changes the takeaway.
  const closing = (Math.abs(second - first) - 1 + title + (first > second ? 1 : 0)) % topic.closing.length;
  return {heading: topic.heading[tr], scene: topic.titles[title][tr],
    practice: questions[first][tr], reflection: questions[second][tr], closing: topic.closing[closing][tr]};
}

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
    posts.push({id,layout,...reflectionCard(topic,tr,title,step,reply)});
  }
  return {date, posts};
}

const dailyPostPortraitSheets = [
  '/paw-daily-portraits-2.webp',
  '/paw-daily-portraits.webp',
];
const dailyPostPortraitsPerSheet = 12;
const dailyPostPortraitSetSize = 3;
const dailyPostPortraitSetCount = dailyPostPortraitSheets.length * dailyPostPortraitsPerSheet / dailyPostPortraitSetSize;
let dailyPostPortraitState;
let dailyMedia = '';
function selectDailyMedia(kind){
  if(typeof hubShell==='function')return go(kind==='photo'?'photos':kind==='video'?'videos':'dailyPosts');
  dailyMedia=kind;
  showPaw30=false;
  dailyPostsHome();
}
function dailyReels(date){
  const day=Date.parse(date+'T00:00:00Z')/86400000;
  const first=((day%7+7)%7)*2;
  return [first,first+1].map(id=>'/paw-reel-v2-'+id+'.mp4');
}


function dailyPostPortraitSelection(date, previous, refresh = false) {
  const day = Date.parse(date + 'T00:00:00Z') / 86400000 - dailyPostSettings.startDay;
  const valid = previous && Number.isInteger(previous.set) && previous.set >= 0 && previous.set < dailyPostPortraitSetCount;
  // The daily picture set must not depend on when this device last visited.
  const base = Math.max(0,day) % dailyPostPortraitSetCount;
  const set = ((valid && previous.date === date ? previous.set : base) + Number(refresh)) % dailyPostPortraitSetCount;
  return {date, set};
}

function dailyPostPortraitSet(date, refresh) {
  const selected = dailyPostPortraitSelection(date, dailyPostPortraitState, refresh);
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
  textBlock(post.scene, circle ? 540 : 56, split ? 222 : 310, 968, circle ? 154 : 194, split ? 75 : 64, 800, '#a31127', headlineFont);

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
  const y = circle ? 875 : 564;
  if (!circle) panel(x-26,y-30,526,563,24,'#fff');
  panel(x-12,y-4,362,71,12,'#ffdf55');
  textBlock(local('Ask yourself', 'खुद से पूछिए', 'પોતાને પૂછો'), x, y, 340, 65, 41, 700, navy);
  let top = y + 80;
  for (const point of [post.practice, post.reflection]) {
    panel(x, top + 21, 13, 13, 7, '#8c7a5b');
    top = textBlock(point, x + 32, top, circle ? 840 : 444, circle ? 89 : 206, circle ? 38 : 43, point === post.reflection ? 700 : 500, point === post.reflection ? '#8c192c' : '#263849') + (circle ? 12 : 28);
  }

  context.textAlign = 'center';
  panel(0, 1178, width, 172, 0, navy);
  panel(0, 1178, width, 8, 0, '#ffdf55');
  textBlock(post.closing, 540, 1200, 980, 126, 48, 800, '#ffdf55');
}

// The PAW 30 collection stays available independently of the daily rotation.
let showPaw30 = false;
function paw30Posts(language, now = new Date()) {
  return dailyPostEdition(now, language, 8).posts.map(post=>({...post,collection:'PAW30'}));
}

let dailyPostsTimer, dailyResume;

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
  if (dailyResume) {
    document.removeEventListener('visibilitychange',dailyResume);
    window.removeEventListener('pageshow',dailyResume);
    dailyResume = undefined;
  }
}

function refreshDailyPostPortraits() {
  dailyPostsHome();
}

function dailyPostsHome() {
  const language = getDailyPostLanguage();
  const now = new Date();
  const date = dailyPostDate(now);
  const portraits = dailyMedia === "photo" && dailyPostPortraitSet(date, false);
  const posts = portraits ? (showPaw30 ? paw30Posts(language,now) : dailyPostEdition(now, language).posts) : [];
  const app = $('app');
  const local = (en, hi, gu) => [en, hi, gu][dailyPostLanguages[language].index];
  const friendlyDate = new Intl.DateTimeFormat(language + '-IN', {
    timeZone: dailyPostSettings.timeZone, dateStyle: 'full',
  }).format(new Date(date + 'T12:00:00Z'));
  function renderIfDayChanged() {
    if (view !== 'dailyPosts' || !D) return false;
    if (dailyPostDate(new Date()) === date) return true;
    dailyPostsHome();
    return false;
  }

  const nextMidnight = Date.parse(date+'T00:00:00+05:30') + 86400000;
  function checkDate() {
    if (renderIfDayChanged()) dailyPostsTimer = setTimeout(checkDate, Math.max(1,nextMidnight-Date.now()));
  }
  stopDailyPostsTimer();
  if (typeof window !== 'undefined' && window.addEventListener && document.addEventListener) {
    dailyResume = () => { if (!document.hidden) renderIfDayChanged(); };
    document.addEventListener('visibilitychange',dailyResume);
    window.addEventListener('pageshow',dailyResume);
  }
  dailyPostsTimer = setTimeout(checkDate, Math.max(1,nextMidnight-Date.now()));

  const choices=[local('Photos','फ़ोटो','ફોટો'),local('Videos','वीडियो','વિડિયો')];
  const picker='<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:16px auto">'+choices.map((label,i)=>{
    const kind=i?'video':'photo';
    return '<button type="button" data-media="'+kind+'" aria-pressed="'+(dailyMedia===kind)+'" class="'+(dailyMedia===kind?'':'ghost')+'" style="min-width:125px;'+(dailyMedia?'':'width:230px;padding:34px 12px;font-size:21px;border-radius:18px;box-shadow:0 6px 20px #1137550d')+'" onclick="selectDailyMedia(this.dataset.media)">'+
      (dailyMedia?'':'<svg aria-hidden="true" style="display:block;margin:0 auto 16px" width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="6" width="40" height="36" rx="8"/>'+(i?'<path d="M19 15L33 24L19 33Z" fill="currentColor"/>':'<circle cx="16" cy="17" r="4"/><path d="M5 36L17 25L23 31L32 20L44 33"/>')+'</svg>')+label+'</button>';
  }).join('')+'</div>';
  const schedule=local('New photos and videos every midnight (IST)','हर रात 12 बजे नए फ़ोटो और वीडियो (भारतीय समय)','દરરોજ રાત્રે 12 વાગ્યે નવા ફોટા અને વિડિયો (ભારતીય સમય)');
  if(!dailyMedia){
    app.innerHTML='<section class="card" style="text-align:center;padding:48px 12px"><h2>'+local('What would you like to see?','आप क्या देखना चाहते हैं?','તમારે શું જોવું છે?')+'</h2>'+picker+'<p>'+schedule+'</p></section>';
    return;
  }
  if(dailyMedia==='video'){
    app.innerHTML=picker+'<section style="text-align:center"><h2>'+local('Today’s videos','आज के वीडियो','આજના વિડિયો')+'</h2><p>'+esc(friendlyDate)+' · '+schedule+'</p>'+
      '<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:20px">'+dailyReels(date).map((src,i)=>
      '<article class="card" style="width:min(100%,320px);box-sizing:border-box"><video controls playsinline preload="metadata" width="540" height="960" style="width:100%;height:auto;display:block;border-radius:12px" aria-label="'+choices[1]+' '+(i+1)+'" src="'+src+'#t=0.2"></video><p>'+local('Hindi · 11 seconds · Music','हिन्दी · 11 सेकंड · संगीत के साथ','હિન્દી · 11 સેકન્ડ · સંગીત સાથે')+'</p><a style="display:block;padding:12px;border-radius:9px;background:#185782;color:white;font-weight:bold" href="'+src+'" download="PAW-'+date+'-'+(i+1)+'.mp4">'+local('Download video','वीडियो डाउनलोड करें','વિડિયો ડાઉનલોડ કરો')+'</a></article>'
      ).join('')+'</div></section>';
    const players=app.querySelectorAll('video');
    for(const player of players){
      player.addEventListener('play',()=>{
        for(const other of players)if(other!==player&&!other.paused)other.pause();
      });
    }
    for(const link of app.querySelectorAll('a[download]')){
      link.addEventListener('click',event=>{ if(!renderIfDayChanged()) event.preventDefault(); });
    }
    return;
  }
  const title = '<div class="daily-posts-heading"><div><h2>' + (showPaw30 ? 'PAW 30' : local('Today’s posts', 'आज की पोस्ट', 'આજની પોસ્ટ')) +
    '</h2><p>' + local('Download a post for WhatsApp or Instagram.', 'WhatsApp या Instagram के लिए पोस्ट डाउनलोड करें।', 'WhatsApp અથવા Instagram માટે પોસ્ટ ડાઉનલોડ કરો.') +
    '</p></div><div class="daily-posts-options"><time datetime="' + date + '">' + esc(friendlyDate) + '</time>' +
    '<div class="daily-post-languages" role="group" aria-label="' + local('Post language', 'पोस्ट की भाषा', 'પોસ્ટની ભાષા') + '">' +
    Object.entries(dailyPostLanguages).map(([code, {label}]) =>
      '<button class="ghost" type="button" lang="' + code + '" data-post-language="' + code + '" aria-pressed="' +
      (code === language) + '" onclick="setDailyPostLanguage(this.dataset.postLanguage)">' + label + '</button>'
    ).join('') + '</div></div></div>';
  app.innerHTML = picker + '<section class="daily-posts" lang="' + language + '">' + title +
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
      esc([post.scene, post.practice, post.reflection, post.closing].join(' ')) + '"></canvas>' +
      '<div class="daily-post-card-body"><h3>' + esc(post.scene) + '</h3>' +
      '<div class="daily-post-actions">' +
      '<button type="button" data-download disabled>' + local('Download PNG', 'PNG डाउनलोड करें', 'PNG ડાઉનલોડ કરો') + '</button>' +
      '</div><div class="small daily-post-message" role="status"></div></div></article>'
    ).join('') + '</div>'
    : '<div class="card">' + local('There are no posts for this date.', 'इस तारीख की कोई पोस्ट नहीं है।', 'આ તારીખ માટે કોઈ પોસ્ટ નથી.') + '</div>') +
    '</section>';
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
