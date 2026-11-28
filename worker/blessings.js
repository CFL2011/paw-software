const blessingToken = /^[0-9a-f-]{36}$/;

export function changeBlessings(batch, body, fail) {
  const blessings = batch.blessings ??= { url: '', profiles: [], registrations: [] };
  if (body.action === 'blessingsSetup') {
    let url;
    try { url = new URL(String(body.url || '')); } catch { fail('Enter the batch registration URL.'); }
    if (url.protocol !== 'https:' || url.username || url.password || url.href.length > 2000) {
      fail('Enter a valid HTTPS registration URL.');
    }
    blessings.url = url.href;
    if (typeof body.message === 'string') blessings.message = body.message.trim().slice(0, 1500);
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
  blessings.registrations.push({ id: registrationId, ref });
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

export function blessingInvite(blessings, batchName, link) {
  const message = blessings.message || ('You are invited to ' + batchName + ' · Personality Awareness Workshop (PAW).');
  if (blessings.url && message.includes(blessings.url)) return message.replaceAll(blessings.url, link);
  return message + '\n\nRegister here: ' + link;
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
  const share = 'https://wa.me/?text=' + encodeURIComponent(blessingInvite(blessings, batch.batchName || 'PAW 29', link));
  const rows = leaders.filter(p => p.points).map(p => '<li>' + escape(p.name) + ' · ' + p.points + ' points</li>').join('');
  headers['Content-Type'] = 'text/html; charset=utf-8';
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>PAW Blessings</title><style>body{background:#f2f5f9;color:#151922;font:1rem/1.6 system-ui;margin:0}main{max-width:44rem;margin:auto;padding:1.5rem}section{background:#ffffff;padding:1.25rem;margin:1rem 0;border-radius:.75rem}input{box-sizing:border-box;width:100%;font:inherit;padding:.5rem}button,a{display:inline-block;margin:.75rem .5rem 0 0;padding:.6rem .85rem;background:#1d4ed8;color:#ffffff;font:inherit;border:0;border-radius:.4rem}</style><main><h1>' + escape(batch.batchName || 'PAW 29') + ' · Blessings</h1><p>' + escape(me.name) + '</p><section><h2>My referrals</h2><p>' + me.count + ' registrations · ' + me.points + ' points · Rank ' + rank + '</p><label for="referral-link">Your referral link</label><input id="referral-link" readonly value="' + escape(link) + '"><button id="copy" type="button">Copy link</button><a href="' + escape(share) + '">Share on WhatsApp</a><p id="copy-status" role="status"></p></section><section><h2>Leaderboard</h2>' + (rows ? '<ol>' + rows + '</ol>' : '<p>No confirmed referrals yet.</p>') + '</section></main><script>document.getElementById("copy").onclick=async()=>{const link=document.getElementById("referral-link");const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText(link.value);status.textContent="Link copied."}catch{link.select();status.textContent="Select Copy to copy your link."}};</script></html>', { headers });
}
