const blessingToken = /^[0-9a-f-]{36}$/;

export function changeBlessings(batch, body, fail) {
  const blessings = batch.blessings ??= { url: '', profiles: [], registrations: [] };
  if (body.action === 'blessingsSetup') {
    let url;
    try { url = new URL(String(body.url || '')); } catch { fail('Enter the batch registration URL.'); }
    if (url.protocol !== 'https:' || url.username || url.password || url.href.length > 2000) {
      fail('Enter a valid HTTPS registration URL.');
    }
    const { inviteDate = '', inviteStart = '', inviteEnd = '' } = body;
    if (typeof inviteDate !== 'string' || (inviteDate && (!/^\d{4}-\d{2}-\d{2}$/.test(inviteDate) ||
        !Number.isFinite(Date.parse(inviteDate)) || new Date(inviteDate).toISOString().slice(0,10) !== inviteDate))) fail('Enter a valid invitation date.');
    const timeFormat = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    if ([inviteStart,inviteEnd].some(value=>typeof value!=='string'||(value&&!timeFormat.test(value))) ||
        (inviteEnd&&(!inviteStart||inviteEnd<=inviteStart))) fail('Enter a valid invitation start and end time.');
    if (Object.hasOwn(body,'inviteDate')) blessings.inviteSchedule={date:inviteDate,startTime:inviteStart,endTime:inviteEnd};
    blessings.url = url.href;
    return 'Blessings registration link updated';
  }

  if (!blessings.url) fail('Save the batch registration link first.');
  if (body.action === 'blessingsProfile') {
    const name = String(body.name || '').trim();
    if (!name || name.length > 120) fail('Enter a profile name up to 120 characters.');
    if (blessings.profiles.length >= 5000) fail('This batch has reached its profile limit.');
    blessings.profiles.push({ id: crypto.randomUUID(), key: crypto.randomUUID(), name });
    return 'Blessings profile created';
  }

  const ref = String(body.ref || '');
  const registrationId = String(body.registrationId || '').trim().toLowerCase();
  if (!blessings.profiles.some(profile => profile.id === ref)) fail('Select a referral profile.');
  if (!/^[a-z0-9_.-]{1,100}$/.test(registrationId)) fail('Enter the registration reference from the registration system.');
  if (blessings.registrations.some(entry => entry.id === registrationId)) {
    fail('This registration has already been credited in this batch.', 409);
  }
  const registrant = String(body.registrant || '').trim().replace(/\s+/g, ' ');
  if (registrant.length > 120) fail('Enter a participant name up to 120 characters.');
  blessings.registrations.push({ id: registrationId, ref, ...(registrant && { registrant }) });
  return 'Confirmed registration credited for 10 Blessings';
}

export function personalBlessing(batch, account, fields, fail) {
  const blessings = batch.blessings;
  if (!blessings?.url) fail('The Owner has not opened Blessings registration yet.', 409);
  const existing = blessings.profiles.find(profile => profile.account === account);
  if (existing) return existing;
  const name = String(fields.name || '').trim();
  const input = String(fields.phone || '').trim();
  const phone = input.replace(/[^0-9+]/g, '');
  if (!name || name.length > 120 || !/^[+0-9 ().-]+$/.test(input) || !/^\+?[0-9]{8,15}$/.test(phone)) {
    fail('Enter your name and a valid mobile number, including the country code for international numbers.');
  }
  if (blessings.profiles.length >= 5000) fail('This batch has reached its profile limit.');
  const profile = { id: crypto.randomUUID(), key: crypto.randomUUID(), name, phone, account };
  blessings.profiles.push(profile);
  return profile;
}

export function blessingReferralPath(batchId, profile) {
  const name = profile.name.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  return '/blessings/join/' + encodeURIComponent(batchId) + '/' + (name ? encodeURIComponent(name) + '/' : '') + profile.id;
}

export function blessingInvite(batch, link, language = 'hi') {
  const english = language === 'en';
  const name = batch.batchName || 'PAW 29';
  const workshop = batch.workshop || {};
  const saved = batch.blessings?.inviteSchedule;
  const startDate = saved?.date || workshop.startsAt?.slice(0, 10) || workshop.dates?.[0] || '';
  const date = Date.parse(startDate + 'T00:00:00+05:30');
  const starts = Date.parse((saved?.startTime ? startDate+'T'+saved.startTime : workshop.startsAt) + '+05:30');
  const ends = Date.parse((saved?.startTime ? startDate+'T'+saved.endTime : workshop.sessionEnds?.[0]) + '+05:30');
  const dateLabel = Number.isFinite(date) ? new Intl.DateTimeFormat(english ? 'en-IN' : 'hi-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
  }).format(date) : '';
  const sessions = (workshop.dates || []).filter(Boolean).map(day => Date.parse(day+'T00:00:00+05:30'));
  const alternate = sessions[0] === date && sessions.length === 4 && sessions.every((day,index) => index === 0 || day - sessions[index-1] === 172800000);
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const timeLabel = Number.isFinite(starts) ? time.format(starts) + (ends > starts ? ' to ' + time.format(ends) : '') : '';

  if (english) return [
    '✨ I’ve joined the *Personality Awareness Workshop (PAW)* and would love for you to join too! 🙌',
    '*' + name + '*',
    '*🎯 What you’ll gain from PAW:*\n1️⃣ More joy and freedom in life.\n2️⃣ Stronger, more loving relationships.\n3️⃣ Greater self-acceptance and confidence.',
    [
      dateLabel && '📅 Start date: *' + dateLabel + '*' + (alternate ? ' (Alternate days)' : ''),
      timeLabel && '🕒 Time: ' + timeLabel + ' (IST)',
      '💰 Cost: *Free*',
    ].filter(Boolean).join('\n'),
    'In four online sessions, get to know yourself and your loved ones better and learn to build more caring relationships. 💖',
    '📌 Register now: ' + link,
  ].join('\n\n');

  return [
    '✨ मैंने *Personality Awareness Workshop (PAW)* में रजिस्ट्रेशन किया है। आप भी ज़रूर जुड़ें! 🙌',
    '*' + name + '*',
    '*🎯 PAW से आप पाएंगे:*\n1️⃣ जीवन में खुशी और स्वतंत्रता।\n2️⃣ रिश्तों में प्यार और तालमेल का निर्माण।\n3️⃣ आत्म-स्वीकार और आत्मविश्वास।',
    [
      dateLabel && '📅 स्टार्ट डेट: *' + dateLabel + '*' + (alternate ? ' (एक दिन छोड़कर)' : ''),
      timeLabel && '🕒 टाइम: ' + timeLabel.replace(' to ', ' से ') + ' (IST)',
      '💰 इन्वेस्टमेंट: *100% फ्री*',
    ].filter(Boolean).join('\n'),
    'सिर्फ 4 ऑनलाइन सेशन से खुद को और अपने प्रियजनों को गहराई से समझें और सभी के साथ प्रेमपूर्ण रिश्ते विकसित करें! 💖',
    '📌 अभी रजिस्टर करें: ' + link,
  ].join('\n\n');
}

export function blessingCongratulations(blessings, profile, link, language = 'hi') {
  if (!profile.points) return '';
  const last = blessings.registrations.findLast(entry => entry.ref === profile.id);
  if (language === 'en') return [
    '🎉 Congratulations, ' + profile.name + '! 🎉',
    'You earned 10 Blessings because ' + (last?.registrant || 'a participant') + ' registered through your referral link. 🙌',
    'Thank you for helping someone take this step. 🌟🙏',
    'Share your link to earn more Blessings: ' + link,
    'Total Blessings: ' + profile.points,
    'Coach For Life\nTeam PAW | Coach For Life',
  ].join('\n\n');
  return [
    '🎉 बधाई हो, ' + profile.name + '! 🎉',
    'आपने 10 Blessings Earn कर ली हैं क्योंकि आपके Referral Link से ' + (last?.registrant || 'एक प्रतिभागी') + ' ने रजिस्टर कर दिया है। 🙌',
    'आपने एक व्यक्ति के जीवन में गहरा सकारात्मक बदलाव लाने में महत्वपूर्ण योगदान दिया है। 🌟🙏',
    'और Blessings कमाने के लिए यह लिंक ज़्यादा से ज़्यादा लोगों के साथ शेयर करें: ' + link,
    'कुल Blessings: ' + profile.points,
    'Coach For Life\nTeam PAW | Coach For Life',
  ].join('\n\n');
}

export function blessingStandings(blessings) {
  const counts = new Map();
  for (const { ref } of blessings.registrations) counts.set(ref, (counts.get(ref) || 0) + 1);
  return blessings.profiles.map(profile => {
    const count = counts.get(profile.id) || 0;
    return { ...profile, count, points: count * 10 };
  }).sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
}

export async function blessingPublic(req, env, batchId, token, referral) {
  const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' };
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers });
  const missing = () => new Response('Blessings link unavailable.', { status: 404, headers });
  if (!blessingToken.test(token) || !env.DB) return missing();
  const row = await env.DB.prepare('SELECT value FROM app_state WHERE id=?').bind('main').first();
  if (!row) return missing();
  const root = JSON.parse(row.value);
  const batch = batchId === 'main' ? root : Object.hasOwn(root.batches || {}, batchId) && root.batches[batchId];
  const blessings = batch?.blessings;
  if (batch?.archivedAt || !blessings?.url) return missing();
  const profile = blessings.profiles.find(p => (referral ? p.id : p.key) === token);
  if (!profile) return missing();
  if (referral) {
    const target = new URL(blessings.url);
    target.searchParams.set('utm_source', profile.id);
    headers.Location = target.href;
    return new Response(null, { status: 302, headers });
  }
  const leaders = blessingStandings(blessings);
  const me = leaders.find(p => p.id === profile.id);
  const rank = me.points ? leaders.findIndex(p => p.points === me.points) + 1 : '—';
  const escape = value => String(value).replace(/[&<>"']/g, mark => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[mark]));
  const link = new URL(blessingReferralPath(batchId, profile), req.url).href;
  const language = new URL(req.url).searchParams.get('lang') === 'hi' ? 'hi' : 'en';
  const t = (en, hi) => language === 'hi' ? hi : en;
  const share = 'https://wa.me/?text=' + encodeURIComponent(blessingInvite(batch, link, language));
  const congratulations = blessingCongratulations(blessings, me, link, language);
  const congratulationsBox = congratulations ? '<section><h2>' + t('Your Blessings message','आपका Blessings संदेश') + '</h2><p style="white-space:pre-wrap">' + escape(congratulations) + '</p><a href="https://wa.me/?text=' + encodeURIComponent(congratulations) + '">' + t('Share on WhatsApp','WhatsApp पर शेयर करें') + '</a></section>' : '';
  const rows = leaders.filter(p => p.points).map(p => '<li>' + escape(p.name) + ' · ' + p.points + ' ' + t('points','पॉइंट') + '</li>').join('');
  headers['Content-Type'] = 'text/html; charset=utf-8';
  return new Response('<!doctype html><html lang="' + language + '"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>PAW Blessings</title><style>body{background:#f2f5f9;color:#151922;font:1rem/1.6 system-ui;margin:0}main{box-sizing:border-box;width:min(100%,44rem);margin:auto;padding:clamp(1rem,4vw,1.5rem)}main>img{display:block;margin:0 auto}main>h1,main>p{text-align:center}section{overflow-wrap:anywhere;background:#ffffff;padding:1.25rem;margin:1rem 0;border-radius:.75rem}input{box-sizing:border-box;width:100%;font:inherit;padding:.5rem}button,a{display:inline-block;margin:.75rem .5rem 0 0;padding:.6rem .85rem;background:#1d4ed8;color:#ffffff;font:inherit;border:0;border-radius:.4rem}</style><main><nav aria-label="Language"><a href="?lang=en" lang="en">English</a><a href="?lang=hi" lang="hi">हिन्दी</a></nav><img src="/coach-for-life-logo.png" alt="Coach For Life" width="156" style="height:auto"><h1>' + escape(batch.batchName || 'PAW 29') + ' · Blessings</h1><p>' + escape(me.name) + '</p><section><h2>' + t('My referrals','मेरे रेफ़रल') + '</h2><p>' + me.count + ' ' + t('registrations','रजिस्ट्रेशन') + ' · ' + me.points + ' ' + t('points','पॉइंट') + ' · ' + t('Rank','रैंक') + ' ' + rank + '</p><label for="referral-link">' + t('Your referral link','आपका रेफ़रल लिंक') + '</label><input id="referral-link" readonly value="' + escape(link) + '"><button id="copy" type="button">' + t('Copy link','लिंक कॉपी करें') + '</button><a href="' + escape(share) + '">' + t('Share on WhatsApp','WhatsApp पर शेयर करें') + '</a><p id="copy-status" role="status"></p></section>' + congratulationsBox + '<section><h2>' + t('Leaderboard','लीडरबोर्ड') + '</h2>' + (rows ? '<ol>' + rows + '</ol>' : '<p>' + t('No confirmed referrals yet.','अभी किसी रेफ़रल की पुष्टि नहीं हुई है।') + '</p>') + '</section></main><script>document.getElementById("copy").onclick=async()=>{const link=document.getElementById("referral-link");const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText(link.value);status.textContent=' + JSON.stringify(t('Link copied.','लिंक कॉपी हुआ।')) + '}catch{link.select();status.textContent=' + JSON.stringify(t('Select Copy to copy your link.','लिंक कॉपी करने के लिए Copy चुनें।')) + '}};</script></html>', { headers });
}
