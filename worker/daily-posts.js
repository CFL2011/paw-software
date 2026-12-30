export const dailyPostsUI = String.raw`
const dailyPostSettings = {
  startDay: Date.UTC(2026, 0, 1) / 86400000,
  timeZone: 'Asia/Kolkata',
};

// The day-to-card mapping is stable. Add a new edition when this one is exhausted
// so the daily topics keep their original order.
const dailyPostScenes = [
  ['Why do small things turn into big arguments?', 'छोटी-सी बात बड़ा झगड़ा क्यों बन जाती है?', 'નાની વાત મોટી દલીલ કેમ બની જાય છે?'],
  ['Do you say yes when you mean no?', 'क्या “ना” कहना हो, तब भी आप “हाँ” कह देते हैं?', 'ના કહેવું હોય તોય હા કહી દો છો?'],
  ['Do you replay conversations in your head?', 'क्या हुई बातचीत मन में बार-बार चलती रहती है?', 'થઈ ગયેલી વાત મનમાં વારંવાર ચાલ્યા કરે છે?'],
  ['Do your words come out harsher than you meant?', 'क्या आपकी बात इरादे से ज़्यादा सख़्त लगती है?', 'તમારી વાત ઇરાદા કરતાં વધારે કડક લાગે છે?'],
  ['Does feedback feel personal?', 'क्या किसी की राय सीधे दिल पर लग जाती है?', 'કોઈનો પ્રતિભાવ સીધો દિલ પર લાગી જાય છે?'],
  ['Why do people hear the same words differently?', 'एक ही बात का लोग अलग मतलब क्यों लेते हैं?', 'એક જ વાતનો લોકો જુદો અર્થ કેમ કાઢે છે?'],
  ['What do you do when plans change suddenly?', 'योजना अचानक बदले तो आप क्या करते हैं?', 'યોજના અચાનક બદલાય ત્યારે તમે શું કરો છો?'],
  ['Do you give advice before you listen?', 'क्या पूरी बात सुने बिना सलाह देने लगते हैं?', 'આખી વાત સાંભળ્યા પહેલાં સલાહ આપી દો છો?'],
  ['What changes in a face-to-face conversation?', 'आमने-सामने बात करने से क्या बदलता है?', 'સામસામે વાત કરવાથી શું બદલાય છે?'],
  ['How do you sound when you are in a hurry?', 'जल्दी में आपका बोलने का तरीका कैसा होता है?', 'ઉતાવળમાં તમારી બોલવાની ઢબ કેવી હોય છે?'],
  ['Are you asking for what you actually need?', 'क्या आप साफ़ कहते हैं कि आपको क्या चाहिए?', 'તમને ખરેખર શું જોઈએ છે એ સ્પષ્ટ કહો છો?'],
  ['Do first impressions tell the whole story?', 'क्या पहली मुलाकात से किसी को पूरा समझ सकते हैं?', 'શું પહેલી મુલાકાતમાં કોઈને પૂરેપૂરું સમજી શકાય?'],
  ['Why is it hard to ask for more time?', 'थोड़ा और समय माँगना मुश्किल क्यों लगता है?', 'થોડો વધુ સમય માગવો મુશ્કેલ કેમ લાગે છે?'],
  ['When someone goes quiet, what do you assume?', 'कोई चुप हो जाए तो आप क्या मान लेते हैं?', 'કોઈ ચૂપ થાય ત્યારે તમે શું માની લો છો?'],
  ['How do you talk when the subject is money?', 'पैसों की बात आए तो आप कैसे बोलते हैं?', 'પૈસાની વાત આવે ત્યારે તમે કેવી રીતે વાત કરો છો?'],
  ['Do your expectations go unspoken?', 'क्या आपकी उम्मीदें मन में ही रह जाती हैं?', 'તમારી અપેક્ષા મનમાં જ રહી જાય છે?'],
  ['Which conversation are you putting off?', 'कौन-सी बातचीत आप टालते जा रहे हैं?', 'કઈ વાતચીત તમે ટાળતા રહો છો?'],
  ['What do people count on you for?', 'किस बात के लिए लोग आप पर भरोसा करते हैं?', 'કઈ બાબત માટે લોકો તમારા પર ભરોસો રાખે છે?'],
  ['Does a “no” feel like rejection?', 'क्या किसी का “ना” आपको ठुकराए जाने जैसा लगता है?', 'કોઈની ના તમને ઠુકરાવ્યા જેવી લાગે છે?'],
  ['How do you make decisions under pressure?', 'दबाव में आप फैसले कैसे लेते हैं?', 'દબાણમાં તમે નિર્ણય કેવી રીતે લો છો?'],
  ['Can you disagree and stay kind?', 'क्या असहमति में भी नरमी रखी जा सकती है?', 'મતભેદ હોય તોય નરમાશથી વાત થઈ શકે?'],
  ['Is it easier to offer help than accept it?', 'मदद देना आसान है, लेना मुश्किल लगता है?', 'મદદ આપવી સહેલી, પણ લેવી અઘરી લાગે છે?'],
  ['Which habit shows up in every conversation?', 'कौन-सी आदत हर बातचीत में लौट आती है?', 'તમારી કઈ ટેવ દરેક વાતચીતમાં દેખાય છે?'],
  ['What would you say if you felt heard?', 'अगर आपकी बात ध्यान से सुनी जाए तो आप क्या कहेंगे?', 'તમારી વાત ધ્યાનથી સાંભળે તો તમે શું કહો?'],
];

const dailyPostPractices = [
  ['Explore how curiosity can change a conversation.', 'देखें कि जिज्ञासा बातचीत को कैसे बदल सकती है।', 'જાણો કે સમજવાની ઉત્સુકતા વાતચીત કેવી રીતે બદલી શકે.'],
  ['Notice how you tend to react when things feel tense.', 'पहचानें कि तनाव में आप आम तौर पर कैसी प्रतिक्रिया देते हैं।', 'તણાવ વખતે તમે સામાન્ય રીતે કેવી પ્રતિક્રિયા આપો છો એ ઓળખો.'],
  ['Explore how different people listen and express themselves.', 'समझें कि अलग-अलग लोग कैसे सुनते और अपनी बात कहते हैं।', 'જુદા લોકો કેવી રીતે સાંભળે છે અને પોતાની વાત કહે છે એ સમજો.'],
  ['Reflect on how you communicate what matters to you.', 'सोचें कि अपनी ज़रूरी बातें आप दूसरों तक कैसे पहुँचाते हैं।', 'તમારા માટે જે જરૂરી છે એ તમે બીજા સુધી કેવી રીતે પહોંચાડો છો એ વિચારો.'],
  ['Look at the difference between what happened and what you assumed.', 'जो हुआ और जो आपने मान लिया, उनके बीच का फ़र्क देखें।', 'જે બન્યું અને જે તમે માની લીધું, એ વચ્ચેનો ફરક જુઓ.'],
  ['Discover strengths you already bring to your relationships.', 'उन खूबियों को पहचानें जो आप अपने रिश्तों में पहले से लाते हैं।', 'તમારા સંબંધોમાં તમે પહેલેથી લાવો છો એ ખૂબીઓ ઓળખો.'],
  ['Consider what listening looks like from the other side.', 'सोचें कि सामने वाले के लिए ध्यान से सुनना कैसा लगता है।', 'સામેની વ્યક્તિની નજરે ધ્યાનથી સાંભળવું કેવું લાગે એ વિચારો.'],
  ['Explore how your feelings shape the way you respond.', 'देखें कि आपकी भावनाएँ आपके जवाब देने के तरीके को कैसे बदलती हैं।', 'તમારી લાગણીઓ તમારા જવાબ આપવાની ઢબ પર કેવી અસર કરે છે એ જાણો.'],
  ['Identify the ways you make yourself understood.', 'पहचानें कि आप अपनी बात दूसरों को कैसे समझाते हैं।', 'તમે તમારી વાત બીજાને કેવી રીતે સમજાવો છો એ ઓળખો.'],
  ['Reflect on how you make space for difficult conversations.', 'सोचें कि मुश्किल बातचीत के लिए आप जगह कैसे बनाते हैं।', 'મુશ્કેલ વાતચીત માટે તમે કેવી રીતે અવકાશ બનાવો છો એ વિચારો.'],
  ['Understand why two people can want different things from the same conversation.', 'समझें कि एक ही बातचीत से दो लोगों की उम्मीदें अलग क्यों हो सकती हैं।', 'એક જ વાતચીતમાંથી બે લોકોને જુદી અપેક્ષા કેમ હોય એ સમજો.'],
  ['See how differences in personality show up at home and at work.', 'देखें कि स्वभाव का फ़र्क घर और काम पर कैसे दिखता है।', 'સ્વભાવનો ફરક ઘર અને કામ પર કેવી રીતે દેખાય છે એ જાણો.'],
  ['Identify a communication habit you would like to change.', 'बातचीत की एक ऐसी आदत पहचानें जिसे आप बदलना चाहें।', 'વાતચીતની એક એવી ટેવ ઓળખો જેને તમે બદલવા માંગો છો.'],
  ['Discover how your everyday choices reflect what you value.', 'देखें कि रोज़ के फैसले आपकी प्राथमिकताओं के बारे में क्या बताते हैं।', 'રોજના નિર્ણયો તમારી પ્રાથમિકતા વિશે શું કહે છે એ જાણો.'],
  ['Explore a different perspective on familiar disagreements.', 'पुरानी असहमतियों को एक नए नज़रिए से देखें।', 'જૂના મતભેદોને નવા દૃષ્ટિકોણથી જુઓ.'],
  ['Learn to notice differences in people without putting them in boxes.', 'लोगों को किसी खाँचे में रखे बिना उनके फ़र्क समझना सीखें।', 'લોકોને કોઈ ચોક્કસ છાપમાં બાંધ્યા વિના એમના ફરક સમજવાનું શીખો.'],
  ['Explore why certain situations bring out your strongest reactions.', 'समझें कि कुछ स्थितियों में आपकी प्रतिक्रिया ज़्यादा तीखी क्यों होती है।', 'અમુક પરિસ્થિતિમાં તમારી પ્રતિક્રિયા વધુ તીવ્ર કેમ હોય છે એ સમજો.'],
  ['Reflect on where your strengths help and where you can grow.', 'सोचें कि आपकी खूबियाँ कहाँ काम आती हैं और कहाँ आप आगे बढ़ सकते हैं।', 'તમારી ખૂબીઓ ક્યાં કામ આવે છે અને ક્યાં આગળ વધી શકો છો એ વિચારો.'],
  ['Notice how you show appreciation in your own way.', 'पहचानें कि आप अपने तरीके से सराहना कैसे जताते हैं।', 'તમે તમારી રીતે કદર કેવી રીતે વ્યક્ત કરો છો એ ઓળખો.'],
  ['Explore what happens when you pause before responding.', 'देखें कि जवाब देने से पहले थोड़ा रुकने से क्या बदलता है।', 'જવાબ આપતાં પહેલાં થોડું રોકાવાથી શું બદલાય છે એ જુઓ.'],
  ['Consider what a more respectful conversation would look like.', 'सोचें कि ज़्यादा सम्मान भरी बातचीत कैसी दिखेगी।', 'વધુ માનભરી વાતચીત કેવી હોય એ વિચારો.'],
  ['Discover how your own viewpoint shapes what you notice.', 'समझें कि आपका नज़रिया तय करता है कि किस बात पर ध्यान जाता है।', 'તમારો દૃષ્ટિકોણ કઈ વાત પર તમારું ધ્યાન જાય છે તેના પર કેવી અસર કરે છે એ સમજો.'],
  ['Notice how tone and timing change the way a message lands.', 'समझें कि लहजा और समय किसी बात के असर को कैसे बदलते हैं।', 'બોલવાની ઢબ અને સમય વાતની અસર કેવી રીતે બદલે છે એ સમજો.'],
  ['Pick one insight about yourself to take into your next conversation.', 'अपने बारे में एक समझ चुनें जिसे अगली बातचीत में आज़माएँ।', 'તમારી જાત વિશેની એક સમજ પસંદ કરો જે આગલી વાતચીતમાં અજમાવો.'],
];

const dailyPostPrompts = [
  [['Start with yourself', 'A workshop on self-awareness and relationships.'], ['शुरुआत खुद से', 'खुद को समझने और रिश्तों को जानने की वर्कशॉप।'], ['શરૂઆત તમારી જાતથી', 'પોતાને અને સંબંધોને સમજવા માટેની વર્કશોપ.']],
  [['A closer look at you', 'Get to know your strengths and habits.'], ['खुद को करीब से जानें', 'अपनी खूबियों और आदतों को पहचानें।'], ['પોતાને નજીકથી ઓળખો', 'તમારી ખૂબીઓ અને ટેવો ઓળખો.']],
  [['Everyday self-awareness', 'Look at familiar situations with fresh eyes.'], ['रोज़मर्रा में खुद को समझें', 'जानी-पहचानी स्थितियों को नई नज़र से देखें।'], ['રોજિંદા જીવનમાં જાતને સમજો', 'જાણીતી પરિસ્થિતિઓને નવી નજરે જુઓ.']],
  [['Better conversations begin here', 'Explore the role personality plays in everyday conversations.'], ['बेहतर बातचीत की शुरुआत', 'समझें कि स्वभाव का रोज़ की बातचीत पर क्या असर पड़ता है।'], ['સારી વાતચીતની શરૂઆત', 'રોજની વાતચીત પર સ્વભાવની શું અસર પડે છે એ સમજો.']],
  [['Make room for understanding', 'Get curious about yourself and the people close to you.'], ['एक-दूसरे को समझने की जगह', 'अपने बारे में और अपनों के बारे में जिज्ञासु बनें।'], ['સમજણ માટે અવકાશ', 'પોતાને અને નજીકના લોકોને વધુ જાણો.']],
  [['See your patterns', 'What would you like to understand about yourself?'], ['अपने व्यवहार को पहचानें', 'आप अपने बारे में क्या समझना चाहेंगे?'], ['તમારી વર્તનની ટેવો ઓળખો', 'તમે તમારી જાત વિશે શું સમજવા માંગો છો?']],
  [['Different people, different perspectives', 'Reflect on your everyday interactions at home and work.'], ['अलग लोग, अलग नज़रिए', 'घर और काम की रोज़ की बातचीत पर गौर करें।'], ['જુદા લોકો, જુદા દૃષ્ટિકોણ', 'ઘર અને કામની રોજની વાતચીત પર ધ્યાન આપો.']],
  [['One question can start something', 'Bring an everyday situation you want to understand better.'], ['एक सवाल से शुरुआत करें', 'रोज़मर्रा की कोई स्थिति सोचें जिसे बेहतर समझना चाहते हैं।'], ['એક સવાલથી શરૂઆત કરો', 'રોજની એવી એક પરિસ્થિતિ વિચારો જેને વધુ સારી રીતે સમજવા માંગો છો.']],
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
  const combinations = dailyPostScenes.length * dailyPostPractices.length * dailyPostPrompts.length;
  const translation = dailyPostLanguages[language]?.index ?? 0;
  const posts = [];
  if (!(day >= 0 && day * 3 + 2 < combinations)) return {date, posts};

  for (let layout = 0; layout < 3; layout++) {
    // 137 is coprime to the edition size (4,608). This visits every
    // combination once, and the three cards use different scenes and practices.
    // Each step selects another group of three headlines from the current rotation.
    const id = (((day + refreshSet) * 3 + layout) * 137 + 83) % combinations;
    const scene = dailyPostScenes[id % dailyPostScenes.length];
    const practiceIndex = Math.floor(id / dailyPostScenes.length);
    const practice = dailyPostPractices[(practiceIndex + refreshSet) % dailyPostPractices.length];
    const promptIndex = (Math.floor(practiceIndex / dailyPostPractices.length) + refreshSet) % dailyPostPrompts.length;
    const [heading, reflection] = dailyPostPrompts[promptIndex][translation];
    posts.push({
      id, layout, scene: scene[translation], practice: practice[translation],
      heading, reflection,
    });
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
  textBlock(local('What you’ll explore', 'वर्कशॉप में क्या समझेंगे?', 'વર્કશોપમાં શું સમજશો?'), x, y, circle ? 860 : 476, 69, 41, 700, navy);
  let top = y + 80;
  for (const point of [post.practice, post.reflection]) {
    panel(x, top + 21, 13, 13, 7, '#8c7a5b');
    top = textBlock(point, x + 32, top, circle ? 840 : 444, circle ? 89 : 206, circle ? 34 : 39, 500, '#374151') + (circle ? 12 : 28);
  }

  context.textAlign = 'center';
  if (split) {
    panel(0, 1178, width, 172, 0, navy);
    panel(0, 1178, width, 8, 0, gold);
  } else panel(56, 1195, 968, 2, 1, '#d5cbb8');
  textBlock(circle ? 'PAW 30 Workshop • Self-Awareness Journey' : split ? 'PAW 30 • Personality Awareness Workshop' : 'PAW 30 Workshop • Personality Awareness',
    540, 1217, 964, 54, 38, 700, split ? '#fff' : ink, dailyPostLanguages.en.font);
  textBlock(split && post.collection === 'PAW30' ? 'Register to join • Coach For Life' : 'Coach For Life • Live the Life You Love', 540, 1277, 950, 49, 31, 500, split ? '#fff' : '#4b5563', dailyPostLanguages.en.font);
}

// The PAW 30 collection stays available independently of the daily rotation.
let showPaw30 = false;
function paw30Posts(language) {
  const pick = (en, hi, gu) => [en, hi, gu][dailyPostLanguages[language].index];
  const heading = pick('A closer look at you', 'खुद को करीब से जानें', 'પોતાને નજીકથી ઓળખો');
  return [
    {
      scene: pick('Why do people hear the same words differently?', 'एक ही बात लोग अलग-अलग तरह से क्यों समझते हैं?', 'એક જ વાતને લોકો અલગ રીતે કેમ સમજે છે?'),
      practice: pick('Understand personality differences at home and work.', 'घर और काम पर व्यक्तित्व के अंतर समझें।', 'ઘરે અને કામ પર સ્વભાવના તફાવતો સમજો.'),
      reflection: pick('Discover your unique strengths & habits.', 'अपनी खूबियाँ और आदतें पहचानें।', 'તમારી ખાસ શક્તિઓ અને આદતો ઓળખો.'),
    }, {
      scene: pick('Which habit shows up in every conversation?', 'हर बातचीत में आपकी कौन-सी आदत झलकती है?', 'દરેક વાતચીતમાં તમારી કઈ આદત દેખાય છે?'),
      practice: pick('Understand why certain situations spark strong reactions.', 'जानें कि कुछ हालात में तीखी प्रतिक्रिया क्यों होती है।', 'અમુક સંજોગોમાં તીવ્ર પ્રતિક્રિયા કેમ આવે છે તે સમજો.'),
      reflection: pick('Recognize your key communication habits.', 'बातचीत की अपनी आदतें पहचानें।', 'વાતચીત કરવાની તમારી આદતો ઓળખો.'),
    }, {
      scene: pick('Do your expectations go unspoken?', 'क्या आपकी उम्मीदें अनकही रह जाती हैं?', 'શું તમારી અપેક્ષાઓ મનમાં જ રહી જાય છે?'),
      practice: pick('Notice how tone & timing affect messages.', 'देखें कि बोलने का लहजा और समय बात पर कैसे असर डालते हैं।', 'બોલવાનો સૂર અને સમય વાત પર કેવી અસર કરે છે તે જુઓ.'),
      reflection: pick('Build clearer, more meaningful connections.', 'स्पष्ट बातचीत से रिश्ते गहरे बनाएँ।', 'સ્પષ્ટ વાતચીતથી સંબંધો વધુ ગાઢ બનાવો.'),
    },
  ].map((post, layout) => ({...post, layout, collection: 'PAW30', heading: layout ? heading : heading.toUpperCase()}));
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
    : '<div class="card">' + local('There are no posts for this date.', 'इस तारीख की कोई पोस्ट नहीं है।', 'આ તારીખ માટે કોઈ પોસ્ટ નથી.') + '</div>') + '</section>';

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
