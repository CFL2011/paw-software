export const dailyPostsUI = String.raw`
const dailyPostSettings = {
  startDay: Date.UTC(2026, 0, 1) / 86400000,
  timeZone: 'Asia/Kolkata',
  output: { story: 1920, feed: 1350 },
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
  ['#091d36', '#193f76', '#ecf7ff', '#8be4fb'],
  ['#112a28', '#155954', '#effdf3', '#a8edb1'],
  ['#281b43', '#55427f', '#fcf4ff', '#d7bdff'],
  ['#351c24', '#7c3a45', '#fff3ef', '#ffb4a9'],
  ['#2a2217', '#695124', '#fff8e5', '#ffd47f'],
  ['#15233d', '#374763', '#f4f7ff', '#b7cbff'],
];

const dailyPostLanguages = {
  en: {label: 'English', index: 0, font: 'system-ui, sans-serif'},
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

function drawDailyPost(canvas, post, date, format, language) {
  const width = canvas.width = 1080;
  const height = canvas.height = dailyPostSettings.output[format];
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image rendering is unavailable.');
  const [dark, base, ink, accent] = post.palette;
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, dark);
  background.addColorStop(1, base);
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  // Three art directions with geometry that varies across the edition.
  const phase = post.id / (dailyPostScenes.length * dailyPostPractices.length * dailyPostPrompts.length);
  const centerX = [850, 780, 875][post.layout] + phase * 66;
  const centerY = (height === 1920 ? 488 : 305) + phase * 92;
  context.save();
  context.translate(centerX, centerY);
  context.rotate(-0.7 + phase * 1.35);
  context.strokeStyle = accent;
  context.fillStyle = accent;
  for (let i = 0; i < 8; i++) {
    const radius = 85 + i * (19 + phase * 8);
    context.lineWidth = 2 + i / 2;
    context.globalAlpha = 0.48 - i * 0.042;
    context.beginPath();
    if (post.layout === 0) context.ellipse(0, 0, radius * 1.4, radius, 0, 0, Math.PI * 2);
    if (post.layout === 1) context.roundRect(-radius, -radius, radius * 2, radius * 2, 30);
    if (post.layout === 2) context.ellipse(i * 13, i * 9, radius, radius * 1.22, i * 0.22, 0.2, Math.PI * 1.6);
    context.stroke();
  }
  context.globalAlpha = 0.92;
  context.beginPath();
  context.arc(31 + phase * 115, -64 + phase * 42, 9 + post.layout * 3, 0, Math.PI * 2);
  context.fill();
  context.restore();

  const typography = dailyPostLanguages[language].font;
  const inset = 96;
  const story = format === 'story';
  const textTop = story ? 668 : 480;
  function wrap(text, size, bold) {
    const font = bold + ' ' + size + 'px ' + typography;
    context.font = font;
    const rows = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? line + ' ' + word : word;
      if (line && context.measureText(next).width > width - inset * 2) {
        rows.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    rows.push(line);
    return {rows, font};
  }

  function paint(block, y, color, lineHeight) {
    context.font = block.font;
    context.fillStyle = color;
    for (const line of block.rows) {
      context.fillText(line, inset, y);
      y += lineHeight;
    }
    return y;
  }

  const logoY = story ? 290 : 156;
  paint(wrap('PAW', 66, 800), logoY, ink, 78);
  paint(wrap('PERSONALITY AWARENESS WORKSHOP', 23, 650), logoY + 51, accent, 34);

  const heading = wrap(post.heading, 38, 650);
  const scene = wrap(post.scene, 72, 750);
  const practice = wrap(post.practice, 52, 500);
  const reflection = wrap(post.reflection, 40, 500);
  const reflectionTop = heading.rows.length * 54 + 45 + scene.rows.length * 91 + 42 + practice.rows.length * 70 + 96;
  const textHeight = reflectionTop + (reflection.rows.length - 1) * 56 + 16;
  const footer = height - (story ? 266 : 80);
  const scale = Math.min(1, (footer - 54 - textTop) / textHeight);

  context.save();
  context.translate(inset * (1 - scale), textTop);
  context.scale(scale, scale);
  let y = paint(heading, 0, accent, 54);
  y = paint(scene, y + 45, ink, 91);
  y = paint(practice, y + 42, ink, 70);
  context.strokeStyle = accent;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(inset, y + 14);
  context.lineTo(inset + 92, y + 14);
  context.stroke();
  paint(reflection, reflectionTop, accent, 56);
  context.restore();
  paint(wrap('Coach For Life', 32, 700), footer, ink, 42);
}

let dailyPostsTimer;
let dailyPostLanguage;
const dailyPostFormats = [];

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
  const formatLabels = {
    story: local('Story / Status', 'स्टोरी / स्टेटस', 'સ્ટોરી / સ્ટેટસ'),
    feed: local('Feed post', 'फ़ीड पोस्ट', 'ફીડ પોસ્ટ'),
  };

  app.innerHTML = '<section class="daily-posts" lang="' + language + '">' + title + (posts.length
    ? '<div class="daily-posts-grid">' + posts.map((post, index) =>
      '<article class="card daily-post-card"><canvas role="img" aria-label="' +
      esc([post.scene, post.practice, post.reflection].join(' ')) + '"></canvas>' +
      '<div class="daily-post-card-body"><h3>' + esc(post.scene) + '</h3>' +
      '<label>' + local('Image format', 'इमेज का आकार', 'ઇમેજનું કદ') + '<select>' +
      Object.entries(formatLabels).map(([value, label]) => '<option value="' + value + '"' + ((dailyPostFormats[index] || 'story') === value ? ' selected' : '') + '>' + label + '</option>').join('') +
      '</select></label><div class="daily-post-actions">' +
      '<button class="primary" type="button" data-share disabled>' + local('Share image', 'इमेज शेयर करें', 'ઇમેજ શેર કરો') + '</button>' +
      '<button class="ghost" type="button" data-download disabled>' + local('Download PNG', 'PNG डाउनलोड करें', 'PNG ડાઉનલોડ કરો') + '</button>' +
      '<button class="ghost" type="button" data-copy>' + local('Copy caption', 'कैप्शन कॉपी करें', 'કૅપ્શન કૉપી કરો') + '</button>' +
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
    const format = card.querySelector('select');
    const share = card.querySelector('[data-share]');
    const download = card.querySelector('[data-download]');
    const copy = card.querySelector('[data-copy]');
    const message = card.querySelector('[role="status"]');
    let imageFile;
    let generation = 0;

    function buildImage() {
      const version = ++generation;
      const size = format.value;
      imageFile = undefined;
      share.disabled = download.disabled = true;
      message.textContent = '';
      try {
        drawDailyPost(canvas, post, date, size, language);
        canvas.toBlob(blob => {
          if (generation !== version || !canvas.isConnected) return;
          if (!blob) {
            message.textContent = local('Could not prepare the image.', 'इमेज तैयार नहीं हो सकी।', 'ઇમેજ તૈયાર થઈ શકી નહીં.');
            return;
          }
          imageFile = new File([blob], 'PAW-' + date + '-' + (index + 1) + '-' + language + '-' + size + '.png', {type: 'image/png'});
          share.hidden = !navigator.canShare?.({files: [imageFile]});
          share.disabled = download.disabled = false;
        }, 'image/png');
      } catch {
        message.textContent = local('Could not prepare the image.', 'इमेज तैयार नहीं हो सकी।', 'ઇમેજ તૈયાર થઈ શકી નહીં.');
      }
    }

    format.addEventListener('change', () => {
      dailyPostFormats[index] = format.value;
      if (renderIfDayChanged()) buildImage();
    });
    share.addEventListener('click', async () => {
      if (!renderIfDayChanged() || !imageFile) return;
      try {
        await navigator.share({files: [imageFile]});
      } catch (error) {
        if (error.name !== 'AbortError') {
          message.textContent = local('Download the image and add it from your gallery.', 'इमेज डाउनलोड करें और अपनी गैलरी से जोड़ें।', 'ઇમેજ ડાઉનલોડ કરીને તમારી ગૅલેરીમાંથી ઉમેરો.');
        }
      }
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
    copy.addEventListener('click', async () => {
      if (!renderIfDayChanged()) return;
      try {
        await navigator.clipboard.writeText([post.scene, post.practice, post.reflection, 'PAW · Coach For Life'].join('\n\n'));
        message.textContent = local('Caption copied.', 'कैप्शन कॉपी हो गया।', 'કૅપ્શન કૉપી થઈ ગયું.');
      } catch {
        message.textContent = local('Could not copy the caption.', 'कैप्शन कॉपी नहीं हो सका।', 'કૅપ્શન કૉપી થઈ શક્યું નહીં.');
      }
    });
    buildImage();
  });
}
`;
