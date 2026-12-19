export const dailyPostsUI = String.raw`
const dailyPostSettings = {
  startDay: Date.UTC(2026, 0, 1) / 86400000,
  timeZone: 'Asia/Kolkata',
};

// The day-to-card mapping is stable. Add a new edition when this one is exhausted
// so published cards keep their original text and artwork.
const dailyPostScenes = [
  ['After a missed call', 'छूटी हुई कॉल के बाद', 'મિસ્ડ કૉલ પછી'],
  ['While planning the weekend', 'सप्ताहांत की योजना बनाते समय', 'રજાના દિવસોની યોજના બનાવતી વખતે'],
  ['When a message sounds abrupt', 'जब कोई मैसेज रूखा लगे', 'મેસેજની ભાષા રૂખી લાગે ત્યારે'],
  ['At the family dinner table', 'परिवार के साथ खाना खाते समय', 'પરિવાર સાથે જમતી વખતે'],
  ['Before giving feedback at work', 'काम पर राय देने से पहले', 'કામ પર પ્રતિભાવ આપતાં પહેલાં'],
  ['When a child starts telling a story', 'जब कोई बच्चा कहानी सुनाने लगे', 'બાળક વાર્તા કહેવા લાગે ત્યારે'],
  ['During a change of plans', 'जब अचानक योजना बदल जाए', 'યોજના અચાનક બદલાય ત્યારે'],
  ['When a friend asks for advice', 'जब कोई दोस्त सलाह माँगे', 'મિત્ર સલાહ માગે ત્યારે'],
  ['Before replying in a group chat', 'ग्रुप चैट में जवाब देने से पहले', 'ગ્રુપ ચૅટમાં જવાબ આપતાં પહેલાં'],
  ['On a busy morning at home', 'घर की भागदौड़ वाली सुबह में', 'ઘરે સવારની દોડધામમાં'],
  ['While sharing household work', 'घर के काम बाँटते समय', 'ઘરનાં કામ વહેંચતી વખતે'],
  ['After an awkward introduction', 'पहली मुलाकात में झिझक के बाद', 'પહેલી મુલાકાતમાં અચકાટ અનુભવ્યા પછી'],
  ['While agreeing on a deadline', 'काम की समय-सीमा तय करते समय', 'કામની સમયમર્યાદા નક્કી કરતી વખતે'],
  ['When a friend goes quiet', 'जब कोई दोस्त चुप हो जाए', 'મિત્ર અચાનક ચૂપ થઈ જાય ત્યારે'],
  ['In a conversation about money', 'पैसों पर बात करते समय', 'પૈસા વિશે વાત કરતી વખતે'],
  ['While planning a family visit', 'परिवार से मिलने की योजना बनाते समय', 'પરિવારને મળવાની યોજના બનાવતી વખતે'],
  ['After an interrupted conversation', 'जब बात बीच में रह जाए', 'વાત અધૂરી રહી જાય પછી'],
  ['During a team handoff', 'जब टीम में काम किसी और को सौंपें', 'ટીમમાં કામ બીજાને સોંપતી વખતે'],
  ['When someone declines an invitation', 'जब कोई निमंत्रण स्वीकार न करे', 'કોઈ આમંત્રણ ન સ્વીકારે ત્યારે'],
  ['While making an important decision', 'कोई ज़रूरी फैसला लेते समय', 'મહત્ત્વનો નિર્ણય લેતી વખતે'],
  ['After a disagreement at home', 'घर में किसी बात पर मतभेद के बाद', 'ઘરે મતભેદ થયા પછી'],
  ['When a colleague offers help', 'जब कोई सहकर्मी मदद की पेशकश करे', 'સહકર્મી મદદ કરવાની વાત કરે ત્યારે'],
  ['While setting a new routine', 'नई दिनचर्या बनाते समय', 'નવી દિનચર્યા ગોઠવતી વખતે'],
  ['Before a difficult phone call', 'एक मुश्किल फ़ोन कॉल से पहले', 'મુશ્કેલ ફોન કૉલ કરતાં પહેલાં'],
];

const dailyPostPractices = [
  ['Ask one clarifying question before guessing what they meant.', 'उनका मतलब समझने के लिए अंदाज़ा लगाने से पहले एक सवाल पूछें।', 'અંદાજ લગાવતાં પહેલાં, તેમની વાતનો અર્થ સમજવા એક સવાલ પૂછો.'],
  ['Give yourself one slow breath before you answer.', 'जवाब देने से पहले एक बार धीरे से साँस लें।', 'જવાબ આપતાં પહેલાં એક વાર ધીમો શ્વાસ લો.'],
  ['Repeat the main point in your own words and check if you heard it right.', 'उनकी मुख्य बात अपने शब्दों में कहें और पूछें कि क्या आपने सही समझा।', 'તેમની મુખ્ય વાત તમારા શબ્દોમાં કહો અને પૂછો કે તમે બરાબર સમજ્યા છો કે નહીં.'],
  ['Say what you need in one clear sentence.', 'आपको क्या चाहिए, यह एक साफ़ वाक्य में कहें।', 'તમને શું જોઈએ છે તે એક સ્પષ્ટ વાક્યમાં કહો.'],
  ['Notice which part is a fact and which part is your interpretation.', 'देखें कि कौन-सी बात सच में हुई और कौन-सी आपकी अपनी समझ है।', 'શું ખરેખર બન્યું અને તમે તેનો શું અર્થ કાઢ્યો, એ બંને પર ધ્યાન આપો.'],
  ['Offer a small next step you can actually follow through on.', 'एक छोटा अगला कदम सुझाएँ जिसे आप सच में पूरा कर सकें।', 'તમે ખરેખર લઈ શકો એવું એક નાનું પગલું સૂચવો.'],
  ['Give the other person time to finish their thought.', 'सामने वाले को अपनी बात पूरी करने का समय दें।', 'સામેની વ્યક્તિને પોતાની વાત પૂરી કરવા દો.'],
  ['Name what you are feeling before deciding what to say.', 'क्या कहना है तय करने से पहले समझें कि आप क्या महसूस कर रहे हैं।', 'શું કહેવું તે નક્કી કરતાં પહેલાં, તમને શું લાગી રહ્યું છે તે ઓળખો.'],
  ['Share one specific example of what you mean.', 'अपनी बात समझाने के लिए एक ठोस उदाहरण दें।', 'તમારી વાત સમજાવવા એક ચોક્કસ ઉદાહરણ આપો.'],
  ['If you need more time, say when you can come back to the conversation.', 'अगर आपको समय चाहिए, तो बताएँ कि आप दोबारा कब बात कर सकते हैं।', 'વધુ સમય જોઈતો હોય તો ફરી ક્યારે વાત કરી શકશો એ જણાવો.'],
  ['Ask what a useful outcome would look like for them.', 'पूछें कि उनकी नज़र में बातचीत का अच्छा नतीजा क्या होगा।', 'પૂછો કે તેમની નજરે આ વાતચીતનું સારું પરિણામ શું હશે.'],
  ['Notice one thing you still agree on.', 'एक ऐसी बात पहचानें जिस पर आप दोनों अभी भी सहमत हैं।', 'એક એવી વાત શોધો જેમાં તમે બંને હજી સહમત છો.'],
  ['Say which part you can take responsibility for.', 'बताएँ कि आप किस हिस्से की ज़िम्मेदारी ले सकते हैं।', 'કયા ભાગની જવાબદારી તમે લઈ શકો છો એ જણાવો.'],
  ['Check whether now is a good time to talk.', 'पूछें कि क्या अभी बात करने का सही समय है।', 'પૂછો કે અત્યારે વાત કરવાનો યોગ્ય સમય છે કે નહીં.'],
  ['Make room for an answer you did not expect.', 'ऐसा जवाब सुनने के लिए भी तैयार रहें जिसकी आपको उम्मीद नहीं थी।', 'તમારી ધારણા કરતાં જુદો જવાબ સાંભળવા તૈયાર રહો.'],
  ['Describe what you observed without labeling the person.', 'व्यक्ति पर कोई ठप्पा लगाए बिना बताएँ कि आपने क्या देखा।', 'વ્યક્તિ વિશે નિર્ણય બાંધ્યા વિના, તમે શું જોયું એ કહો.'],
  ['Choose one point to discuss first.', 'पहले बात करने के लिए एक मुद्दा चुनें।', 'પહેલાં વાત કરવા માટે એક મુદ્દો પસંદ કરો.'],
  ['Keep your promise small enough to keep it.', 'उतना ही वादा करें जितना आप निभा सकें।', 'એટલું જ વચન આપો જેટલું તમે નિભાવી શકો.'],
  ['Say one thing you appreciated in the conversation.', 'बातचीत की एक ऐसी बात बताएँ जिसकी आपने सराहना की।', 'વાતચીતમાં તમને ગમી હોય એવી એક બાબત જણાવો.'],
  ['Leave a short pause after you ask your question.', 'सवाल पूछने के बाद थोड़ा रुकें।', 'સવાલ પૂછ્યા પછી થોડી વાર રોકાઓ.'],
  ['Ask what would make the next step easier for both of you.', 'पूछें कि अगला कदम आप दोनों के लिए कैसे आसान हो सकता है।', 'આગળનું પગલું તમારા બંને માટે કેવી રીતે સરળ બની શકે એ પૂછો.'],
  ['Say which part you are still unsure about.', 'बताएँ कि किस हिस्से को लेकर आप अभी भी निश्चित नहीं हैं।', 'કઈ બાબત વિશે તમને હજી ખાતરી નથી એ જણાવો.'],
  ['Check your tone by reading your reply aloud before sending it.', 'जवाब भेजने से पहले उसे बोलकर सुनें और अपना लहजा जाँचें।', 'જવાબ મોકલતાં પહેલાં તેને બોલીને વાંચો અને બોલવાની ઢબ પર ધ્યાન આપો.'],
  ['Write down one thing you would handle differently next time.', 'एक बात लिखें जो आप अगली बार अलग तरह से करेंगे।', 'આગલી વખતે તમે શું જુદું કરશો એવી એક વાત લખો.'],
];

const dailyPostPrompts = [
  [['One small practice', 'What changed when you tried it?'], ['एक छोटा अभ्यास', 'आज़माने पर क्या बदला?'], ['એક નાનો અભ્યાસ', 'આ અજમાવ્યા પછી શું બદલાયું?']],
  [['A pause for perspective', 'What might the other person have noticed?'], ['एक पल, दूसरे नज़रिए के लिए', 'सामने वाले ने क्या महसूस किया होगा?'], ['બીજી નજરે જોવા એક પળ', 'સામેની વ્યક્તિએ શું નોંધ્યું હશે?']],
  [['Notice your usual response', 'What is your usual first reaction here?'], ['अपनी आदत पहचानें', 'इस स्थिति में आपकी पहली प्रतिक्रिया आमतौर पर क्या होती है?'], ['તમારી સામાન્ય પ્રતિક્રિયા ઓળખો', 'આ સ્થિતિમાં તમારી પહેલી પ્રતિક્રિયા સામાન્ય રીતે શું હોય છે?']],
  [['Try this once today', 'Which moment would make the best place to try it?'], ['आज एक बार आज़माएँ', 'इसे आज़माने का सही मौका कौन-सा होगा?'], ['આજે એક વાર અજમાવો', 'આ અજમાવવા માટે કઈ ક્ષણ યોગ્ય લાગશે?']],
  [['Take it into your next conversation', 'Which words would feel natural to you?'], ['अगली बातचीत में आज़माएँ', 'कौन-से शब्द आपको अपने जैसे लगेंगे?'], ['આગલી વાતચીતમાં અજમાવો', 'કયા શબ્દો બોલવા તમને સહજ લાગશે?']],
  [['A question to keep', 'What matters most to you in this moment?'], ['एक सवाल अपने साथ रखें', 'इस पल आपके लिए सबसे ज़रूरी बात क्या है?'], ['એક સવાલ યાદ રાખો', 'આ ક્ષણે તમારા માટે સૌથી મહત્ત્વનું શું છે?']],
  [['Two minutes to reflect', 'What would you want to remember tomorrow?'], ['सोचने के लिए दो मिनट', 'इस बात में से आप कल क्या याद रखना चाहेंगे?'], ['વિચારવા બે મિનિટ લો', 'આમાંથી આવતીકાલે શું યાદ રાખવા માંગશો?']],
  [['Make the next conversation easier', 'What is one sign that the conversation is going better?'], ['अगली बातचीत आसान बनाएँ', 'आप कैसे पहचानेंगे कि बातचीत बेहतर हो रही है?'], ['આગલી વાતચીત સરળ બનાવો', 'વાતચીત વધુ સારી થઈ રહી છે એવું તમને કેવી રીતે સમજાશે?']],
];

const dailyPostPalettes = [
  ['#f1f8ff', '#ffdf5b', '#0b284f', '#a3222b'],
  ['#eef7f3', '#cceba0', '#133e39', '#a32636'],
  ['#fff3e8', '#ffd69a', '#452137', '#a31830'],
  ['#fff0ee', '#ffde60', '#162d50', '#b31e32'],
  ['#fff8e7', '#ffda54', '#0b3159', '#ae2e27'],
  ['#f5f0ff', '#ded0ff', '#252049', '#a92845'],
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

function dailyPostEdition(now, language) {
  const date = dailyPostDate(now);
  const day = Date.parse(date + 'T00:00:00Z') / 86400000 - dailyPostSettings.startDay;
  const combinations = dailyPostScenes.length * dailyPostPractices.length * dailyPostPrompts.length;
  const translation = dailyPostLanguages[language]?.index ?? 0;
  const posts = [];
  if (!(day >= 0 && day * 3 + 2 < combinations)) return {date, posts};

  for (let layout = 0; layout < 3; layout++) {
    // 137 is coprime to the edition size (4,608). This visits every
    // combination once, and the three cards use different scenes and practices.
    const id = ((day * 3 + layout) * 137 + 83) % combinations;
    const scene = dailyPostScenes[id % dailyPostScenes.length];
    const practiceIndex = Math.floor(id / dailyPostScenes.length);
    const practice = dailyPostPractices[practiceIndex % dailyPostPractices.length];
    const [heading, reflection] = dailyPostPrompts[Math.floor(practiceIndex / dailyPostPractices.length)][translation];
    posts.push({
      id, layout, scene: scene[translation], practice: practice[translation],
      heading, reflection,
      palette: dailyPostPalettes[(day + layout * 2) % dailyPostPalettes.length],
    });
  }
  return {date, posts};
}

let dailyPostAssets;
function loadDailyPostAssets() {
  function loadImage(path) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = path;
    });
  }
  dailyPostAssets ??= Promise.all([
    loadImage('/coach-for-life-logo.png'),
    loadImage('/paw-daily-portraits.webp'),
  ]).catch(error => {
    dailyPostAssets = undefined;
    throw error;
  });
  return dailyPostAssets;
}

function drawDailyPost(canvas, post, language, [logo, portraits]) {
  const width = canvas.width = 1080;
  const height = canvas.height = 1350;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image rendering is unavailable.');
  const [paper, highlight, ink, accent] = post.palette;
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
  panel(36, 30, 1008, 128, 31, '#ffffff');
  const logoWidth = Math.min(374, 105 * logo.naturalWidth / logo.naturalHeight);
  const logoHeight = logoWidth * logo.naturalHeight / logo.naturalWidth;
  context.drawImage(logo, 61, 94 - logoHeight / 2, logoWidth, logoHeight);
  panel(466, 61, 2, 67, 1, '#d6dfed');
  textBlock('PAW', 495, 55, 150, 83, 65, 900, '#b81c2c', dailyPostLanguages.en.font);
  textBlock('Personality Awareness Workshop', 660, 63, 340, 78, 27, 700, ink, dailyPostLanguages.en.font);

  panel(60, 193, 545, 61, 19, highlight);
  textBlock(post.heading, 82, 202, 502, 44, 34, 800, ink);
  const titleEnd = textBlock(post.scene, 61, 264, 952, 122, 65, 900, ink);
  panel(63, titleEnd + 8, 160, 9, 5, accent);

  const portraitX = post.layout === 1 ? 558 : 48;
  const portraitY = 421;
  const portraitWidth = 474;
  const portraitHeight = 812;
  const columns = 4;
  const rows = 3;
  const tile = post.id % (columns * rows);
  const tileWidth = portraits.naturalWidth / columns;
  const tileHeight = portraits.naturalHeight / rows;
  const imageScale = Math.max(portraitWidth / (tileWidth - 12), portraitHeight / (tileHeight - 12));
  const cropWidth = portraitWidth / imageScale;
  const cropHeight = portraitHeight / imageScale;
  context.save();
  context.beginPath();
  context.roundRect(portraitX, portraitY, portraitWidth, portraitHeight, 38);
  context.clip();
  context.drawImage(portraits,
    (tile % columns) * tileWidth + (tileWidth - cropWidth) / 2,
    Math.floor(tile / columns) * tileHeight + (tileHeight - cropHeight) / 2,
    cropWidth, cropHeight, portraitX, portraitY, portraitWidth, portraitHeight);
  context.restore();

  // Overlapping paper, binding rings, and highlighted reflection mirror the print references.
  const noteX = post.layout === 1 ? 55 : 502;
  const noteY = 467;
  context.save();
  context.shadowColor = '#0c22302e';
  context.shadowBlur = 28;
  context.shadowOffsetY = 12;
  panel(noteX, noteY, 520, 706, 27, '#ffffff');
  context.restore();
  for (let i = 0; i < 6; i++) {
    const x = noteX + 49 + 84 * i;
    panel(x - 5, noteY - 13, 12, 38, 6, '#3b536b');
  }

  const textX = noteX + 40;
  panel(textX, 521, 440, 64, 13, highlight);
  textBlock(local('Try this', 'यह करके देखें', 'આ અજમાવો'), textX + 19, 530, 405, 48, 37, 800, ink);
  textBlock(post.practice, textX, 606, 436, 244, 47, 700, ink);
  panel(textX, 866, 439, 3, 1, '#d9e3ed');
  textBlock(local('Ask yourself', 'खुद से पूछिए', 'પોતાને પૂછો'), textX, 895, 440, 48, 35, 800, accent);
  textBlock(post.reflection, textX, 956, 436, 174, 43, 700, ink);

  panel(48, 1254, 984, 61, 18, ink);
  textBlock(local('Know yourself. Grow yourself.', 'खुद को जानें। आगे बढ़ें।', 'પોતાને ઓળખો. આગળ વધો.'),
    78, 1265, 925, 45, 34, 700, '#ffffff');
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

function dailyPostsHome() {
  const language = getDailyPostLanguage();
  const edition = dailyPostEdition(new Date(), language);
  const {date, posts} = edition;
  const app = $('app');
  const local = (en, hi, gu) => [en, hi, gu][dailyPostLanguages[language].index];
  const friendlyDate = new Intl.DateTimeFormat(language + '-IN', {
    timeZone: dailyPostSettings.timeZone, dateStyle: 'full',
  }).format(new Date(date + 'T12:00:00Z'));
  const title = '<div class="daily-posts-heading"><div><h2>' + local('Today’s posts', 'आज की पोस्ट', 'આજની પોસ્ટ') +
    '</h2><p>' + local('Choose a design for WhatsApp Status, Instagram Stories or your feed.', 'WhatsApp स्टेटस, Instagram स्टोरी या फ़ीड के लिए कोई डिज़ाइन चुनें।', 'WhatsApp સ્ટેટસ, Instagram સ્ટોરી અથવા ફીડ માટે ડિઝાઇન પસંદ કરો.') +
    '</p></div><div class="daily-posts-options"><time datetime="' + date + '">' + esc(friendlyDate) + '</time>' +
    '<div class="daily-post-languages" role="group" aria-label="' + local('Post language', 'पोस्ट की भाषा', 'પોસ્ટની ભાષા') + '">' +
    Object.entries(dailyPostLanguages).map(([code, {label}]) =>
      '<button class="ghost" type="button" lang="' + code + '" data-post-language="' + code + '" aria-pressed="' +
      (code === language) + '" onclick="setDailyPostLanguage(this.dataset.postLanguage)">' + label + '</button>'
    ).join('') + '</div></div></div>';
  app.innerHTML = '<section class="daily-posts" lang="' + language + '">' + title + (posts.length
    ? '<div class="daily-posts-grid">' + posts.map(post =>
      '<article class="card daily-post-card"><canvas width="1080" height="1350" role="img" aria-label="' +
      esc([post.scene, post.practice, post.reflection].join(' ')) + '"></canvas>' +
      '<div class="daily-post-card-body"><h3>' + esc(post.scene) + '</h3>' +
      '<div class="daily-post-actions">' +
      '<button class="ghost" type="button" data-download disabled>' + local('Download PNG', 'PNG डाउनलोड करें', 'PNG ડાઉનલોડ કરો') + '</button>' +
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

    loadDailyPostAssets().then(assets => {
      if (!canvas.isConnected) return;
      drawDailyPost(canvas, post, language, assets);
      canvas.toBlob(blob => {
        if (!canvas.isConnected) return;
        if (!blob) {
          message.textContent = imageError;
          return;
        }
        imageFile = new File([blob], 'PAW-' + date + '-' + (index + 1) + '-' + language + '.png', {type: 'image/png'});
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
