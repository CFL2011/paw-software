export const navigation=String.raw`
const hubLabels = {
  home: ['Dashboard', 'डैशबोर्ड', 'ડેશબોર્ડ'],
  work: ['My Work', 'मेरा काम', 'મારું કામ'],
  data: ['All Data', 'सारा डेटा', 'બધો ડેટા'],
  upload: ['Upload Data', 'डेटा अपलोड करें', 'ડેટા અપલોડ કરો'],
  browse: ['View Data', 'डेटा देखें', 'ડેટા જુઓ'],
  india: ['India', 'भारत', 'ભારત'],
  international: ['International', 'अंतरराष्ट्रीय', 'આંતરરાષ્ટ્રીય'],
  file: ['Excel / CSV'],
  sync: ['CFL Dashboard'],
  assign: ['Assign Data', 'डेटा बाँटें', 'ડેટા ફાળવો'],
  mission: ['Mission PAW'],
  during: ['During PAW'],
  create: ['Create Team', 'टीम बनाएँ', 'ટીમ બનાવો'],
  manual: ['Manually', 'खुद भरें', 'જાતે ભરો'],
  photo: ['Upload Photo', 'फ़ोटो अपलोड करें', 'ફોટો અપલોડ કરો'],
  team: ['My Team', 'मेरी टीम', 'મારી ટીમ'],
  monitor: ['Team Overview', 'टीम की स्थिति', 'ટીમની સ્થિતિ'],
  allocate: ['Assign Data', 'डेटा बाँटें', 'ડેટા ફાળવો'],
  reports: ['Reports', 'रिपोर्ट', 'રિપોર્ટ'],
  progress: ['Progress Report', 'प्रगति रिपोर्ट', 'પ્રગતિ રિપોર્ટ'],
  calling: ['Calling Report', 'कॉल रिपोर्ट', 'કૉલ રિપોર્ટ'],
  performance: ['Team Report', 'टीम रिपोर्ट', 'ટીમ રિપોર્ટ'],
  pending: ['Follow-up Report', 'फ़ॉलो-अप रिपोर्ट', 'ફૉલો-અપ રિપોર્ટ'],
  completion: ['Assignment Report', 'असाइनमेंट रिपोर्ट', 'અસાઇનમેન્ટ રિપોર્ટ'],
  registered: ['Registration Report', 'पंजीकरण रिपोर्ट', 'નોંધણી રિપોર્ટ'],
  calls: ['My Calls', 'मेरे कॉल', 'મારા કૉલ'],
  start: ['Start Calling', 'कॉल शुरू करें', 'કૉલ શરૂ કરો'],
  follow: ['Follow-up', 'फ़ॉलो-अप', 'ફૉલો-અપ'],
  done: ['Completed Calls', 'पूरे हुए कॉल', 'થયેલા કૉલ'],
  all: ['All Contacts', 'सभी संपर्क', 'બધા સંપર્કો'],
  desk: ['Calling Desk', 'कॉल सूची', 'કૉલ યાદી'],
  blessings: ['Blessings', 'आशीर्वाद', 'આશીર્વાદ'],
  send: ['Send Blessing', 'आशीर्वाद भेजें', 'આશીર્વાદ મોકલો'],
  rank: ['Leaderboard', 'रैंकिंग', 'ક્રમ યાદી'],
  link: ['Registration Link', 'पंजीकरण लिंक', 'નોંધણી લિંક'],
  earned: ['My History', 'मेरा इतिहास', 'મારો ઇતિહાસ'],
  settings: ['Blessings settings', 'सेटिंग्स', 'સેટિંગ્સ'],
  dailyPosts: ['Daily Posts', 'रोज़ की पोस्ट', 'રોજની પોસ્ટ'],
  photos: ['Photos', 'फ़ोटो', 'ફોટા'],
  videos: ['Videos', 'वीडियो', 'વિડિયો'],
  assignmentSetup: ['Assignments', 'असाइनमेंट', 'અસાઇનમેન્ટ'],
  events: ['Upcoming Workshop', 'आगामी कार्यशाला', 'આગામી વર્કશોપ'],
  tools: ['Owner Tools', 'मालिक के टूल', 'માલિકનાં સાધનો'],
  users: ['Manage Users', 'यूज़र प्रबंधन', 'વપરાશકર્તા સંચાલન'],
  batches: ['Manage Batches', 'बैच प्रबंधन', 'બૅચ સંચાલન'],
  access: ['Access Control', 'अनुमति प्रबंधन', 'પરવાનગી સંચાલન'],
  history: ['Activity History', 'गतिविधि इतिहास', 'પ્રવૃત્તિ ઇતિહાસ'],
  connection: ['Registration Sync', 'पंजीकरण सिंक', 'નોંધણી સિંક'],
  preview: ['Role Preview', 'भूमिका देखें', 'ભૂમિકા જુઓ'],
  guide: ['Help Center', 'सहायता केंद्र', 'મદદ કેન્દ્ર'],
  owners: ['Owner access', 'मालिक की पहुँच', 'માલિકની ઍક્સેસ'],
  alerts: ['Notifications', 'सूचनाएँ', 'સૂચનાઓ'],
};
const hubIcons = {
  home: 'home',
  data: 'masterData',
  assign: 'contacts',
  reports: 'overview',
  tools: 'owners',
  calls: 'desk',
  team: 'members',
  monitor: 'members',
  calling: 'desk',
  follow: 'events',
  start: 'desk',
  pending: 'events',
  completion: 'assignmentSetup',
  performance: 'members',
  registered: 'owners',
  users: 'members',
  batches: 'workshop',
  access: 'owners',
  connection: 'contacts',
  preview: 'guide',
  send: 'blessings',
  rank: 'overview',
  link: 'contacts',
  earned: 'history',
  create: 'members',
  photo: 'dailyPosts',
  allocate: 'contacts',
  mission: 'desk',
  during: 'events',
  done: 'owners',
  all: 'members',
  upload: 'workshop',
  browse: 'masterData',
  manual: 'assignmentSetup',
  alerts: 'events',
};
menuPaths.home = 'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z';
let step = '',
  hubIndex = 0,
  reportShortcut = false;
function label(k) {
  const a = hubLabels[k] || [k];
  return a[{ en: 0, hi: 1, gu: 2 }[lang]] || a[0];
}
function hubMenu() {
  const r = D.me.role;
  const items =
    r === 'owner'
      ? ['home', 'data', 'assign', 'reports', 'blessings', 'dailyPosts', 'assignmentSetup', 'events', 'tools']
      : r === 'member'
        ? [
            'home',
            'calls',
            'blessings',
            'dailyPosts',
            ...(accessTeams().includes('during') ? ['completion'] : []),
          ]
        : [
            'home',
            r === 'leader' ? 'team' : 'monitor',
            ...(r === 'leader' ? ['calling', 'follow'] : []),
            'reports',
            'desk',
            'blessings',
            'dailyPosts',
            ...(cflRecipient() ? ['events'] : []),
          ];
  return [...items, 'guide'];
}
function hubName(k) {
  return label(
    D.me.role === 'member' ? (k === 'home' ? 'work' : k === 'completion' ? 'assignmentSetup' : k) : k,
  );
}
function hubIcon(k) {
  return hubIcons[k] || (menuPaths[k] ? k : 'overview');
}
function hubButton(k, extra = '') {
  return (
    '<button type="button" data-step="' +
    k +
    '" onclick="go(this.dataset.step)">' +
    menuLabel(hubIcon(k), hubName(k)) +
    extra +
    '</button>'
  );
}
function cards(keys, notes = {}) {
  return (
    '<div class="hubGrid">' +
    keys.map((k) => hubButton(k, notes[k] != null ? '<small>' + esc(notes[k]) + '</small>' : '')).join('') +
    '</div>'
  );
}
const groups = {
  data: ['upload', 'browse'],
  upload: ['india', 'international'],
  india: ['file', 'sync'],
  international: ['file', 'sync'],
  assign: ['mission', 'during'],
  mission: ['create', 'team', 'allocate'],
  during: ['create', 'team', 'allocate'],
  create: ['manual', 'photo'],
  reports: ['progress', 'calling', 'performance', 'pending', 'completion', 'registered'],
  calls: ['start', 'follow', 'done', 'all'],
  blessings: ['send', 'rank', 'link', 'earned'],
  tools: ['users', 'batches', 'access', 'history', 'connection', 'preview'],
  dailyPosts: ['photos', 'videos'],
};
function trail(k) {
  if (k === 'home') return ['home'];
  if (k === 'calling' && reportShortcut && D.me.role === 'leader') return ['home', 'reports', k];
  let parent = hubMenu().includes(k)
    ? 'home'
    : {
        create: team,
        team: team,
        allocate: team,
        file: callingDataGroup,
        sync: callingDataGroup,
        settings: 'blessings',
        owners: 'users',
        alerts: 'home',
      }[k] ||
      Object.keys(groups).find((p) => groups[p].includes(k)) ||
      'home';
  return [...trail(parent), k];
}
function legacyView(k) {
  return (
    {
      progress: 'overview',
      browse: 'masterData',
      file: 'masterData',
      sync: 'masterData',
      connection: 'masterData',
      allocate: 'contacts',
      manual: 'contacts',
      photo: 'contacts',
      team: owner() ? 'contacts' : 'members',
      monitor: 'members',
      batches: 'contacts',
      start: 'desk',
      done: 'desk',
      all: 'desk',
      send: 'blessings',
      rank: 'blessings',
      earned: 'blessings',
      link: 'blessings',
      settings: 'blessings',
      photos: 'dailyPosts',
      videos: 'dailyPosts',
    }[k] || k
  );
}
function allowedStep(k) {
  if (!Object.hasOwn(hubLabels, k)) return false;
  if (k === 'alerts' || (owner() && k === 'desk') || hubMenu().includes(k)) return true;
  if (['settings', 'owners'].includes(k)) return owner();
  if (D.me.role === 'member')
    return ['start', 'follow', 'done', 'all', 'send', 'rank', 'link', 'earned', 'photos', 'videos'].includes(
      k,
    );
  return hubMenu().includes(trail(k)[1]);
}
function go(k) {
  k =
    {
      overview: 'progress',
      contacts: 'assign',
      masterData: 'data',
      members: D.me.role === 'head' || D.me.role === 'incharge' ? 'monitor' : 'team',
    }[k] || k;
  if (k === 'progress' && D.me.role === 'member') k = 'home';
  if (k === 'desk' && D.me.role === 'member') k = 'all';
  reportShortcut = step === 'reports' && k === 'calling';
  if (!allowedStep(k)) k = 'home';
  if (['mission', 'during'].includes(k)) team = k;
  if (['data', 'browse', 'file', 'assign'].includes(k)) masterPage = 0;
  if (['india', 'international'].includes(k)) {
    callingDataGroup = k;
    masterPage = 0;
  }
  if (['sync', 'connection'].includes(k)) team = 'during';
  if (['progress', 'calling'].includes(k)) {
    overviewScope = team;
    overviewMember = '';
    overviewLeader = '';
    overviewResultPage = 1;
    overviewOutcome = 'all';
  }
  step = k;
  view = legacyView(k);
  hubIndex = 0;
  query = '';
  statusFilter = '';
  dailyMedia = '';
  showPaw30 = false;
  if ($('modal').open) $('modal').close();
  render();
  globalThis.scrollTo?.(0, 0);
  if (!previewRole && owner()) {
    if (k === 'allocate' && D.teamLocks?.[team] === false)
      openLeaderAllocation(team === 'mission' && D.masterSummary?.total ? 'master' : 'batch');
    if (k === 'manual' || k === 'photo') {
      openTeamBuilder();
      if (k === 'photo') chooseTeamMode('photo');
    }
  }
}
function hubShell() {
  if (D.activeCall && D.me.role === 'member' && view === 'contacts') view = 'desk';
  if (!step || legacyView(step) !== view)
    step =
      {
        overview: 'home',
        masterData: 'data',
        contacts: 'assign',
        members: D.me.role === 'head' || D.me.role === 'incharge' ? 'monitor' : 'team',
        desk: D.me.role === 'member' ? 'all' : 'desk',
      }[view] || view;
  if (!allowedStep(step)) step = 'home';
  if (['connection', 'sync'].includes(step)) team = 'during';
  view = legacyView(step);
  const path = trail(step),
    menu = hubMenu(),
    active = path[1] || 'home';
  const nav = (k) =>
    hubButton(k).replace(
      '<button ',
      k === active ? '<button class="active" aria-current="page" ' : '<button ',
    );
  $('nav').innerHTML = menu.map(nav).join('');
  $('mobileOwnerNav').innerHTML = [...menu.slice(0, 3), 'guide'].map(nav).join('');
  $('title').textContent = hubName(step);
  const back = path.at(-2) || 'home';
  $('hubTrail').innerHTML =
    '<button onclick="go(this.dataset.step)" data-step="' +
    back +
    '" ' +
    (step === 'home' ? 'disabled' : '') +
    '>← ' +
    at('પાછા', 'पीछे', 'Back') +
    '</button>' +
    path
      .map(
        (k, i) =>
          '<button data-step="' +
          k +
          '" onclick="go(this.dataset.step)">' +
          (i ? '› ' + hubName(k) : '⌂ ' + at('મુખ્ય પાનું', 'होम', 'Home')) +
          '</button>',
      )
      .join('');
  document.body.classList?.add('guided');
}
function hubRows() {
  const visibleTeams = accessTeams();
  return D.contacts.filter(
    (c) => visibleTeams.includes(c.team) && (D.me.role !== 'member' || c.member === D.me.id),
  );
}
function due(c) {
  return !!c.next || c.status === 'ફરી કૉલ';
}
function hubTask(c) {
  const fields = [
    [at('સહભાગી', 'प्रतिभागी', 'Participant name'), c.name],
    [at('મોબાઇલ', 'मोबाइल', 'Mobile number'), c.phone || c.displayPhone],
    [at('તારીખ અને સમય', 'तारीख और समय', 'Follow-up date & time'), null],
    [at('અગાઉની નોંધ', 'पिछली टिप्पणी', 'Previous remark'), c.notes || c.lastAttemptNote || c.afterCallRemark],
    [at('સભ્ય', 'सदस्य', 'Assigned member'), user(c.member)],
    [at('સ્થિતિ', 'स्थिति', 'Calling status'), tr(c.status || '—')],
  ];
  return (
    '<article class="hubTask">' +
    fields
      .map(
        ([key, v], i) =>
          '<div><small>' +
          key +
          '</small>' +
          (i === 2 ? nextCallLabel(c.next) || '—' : esc(v || '—')) +
          '</div>',
      )
      .join('') +
    (D.me.role === 'member' ? deskDialAction(c) : '') +
    deskCallUpdateButton(c) +
    '</article>'
  );
}
function hubAlerts(rows) {
  const items = rows.flatMap((c) => [
    ...(due(c) ? [['follow', c.id + '-' + c.next, c.name + ' · ' + (c.next || label('follow'))]] : []),
    ...(!c.calls && D.me.role === 'member' ? [['start', c.id + '-' + c.assignedAt, c.name]] : []),
    ...(c.team === 'during' && D.me.role === 'member' && c.assignments?.some((x) => x === false)
      ? [['completion', c.id + '-' + c.assignments, c.name]]
      : []),
  ]);
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
  if (D.workshop?.dates?.some((d) => d >= today))
    items.push(['events', D.workshop.dates.join(), D.workshop.name + ' · ' + D.workshop.dates.join(', ')]);
  for (const e of D.events?.reminders || [])
    items.push(['events', e.key || e.title + e.startTime, e.title + ' · ' + e.startTime]);
  return [...new Map(items.map((item) => [item[0] + item[1], item])).values()];
}
function hubPage() {
  const app = $('app'),
    member = D.me.role === 'member',
    rows = hubRows(),
    local = rows.filter((c) => c.team === team),
    pending = rows.filter(due);
  const empty = '<p class="card">' + at('કોઈ રેકોર્ડ નથી', 'कोई रिकॉर्ड नहीं', 'No matching records') + '</p>';
  const choose =
    '<p class="hubHint">' +
    at('આગળ વધવા વિકલ્પ પસંદ કરો.', 'आगे बढ़ने के लिए विकल्प चुनें।', 'Choose an option to continue.') +
    '</p>';
  const action = (k, fn) => '<button onclick="' + fn + '">' + label(k) + '</button>';
  const alerts = hubAlerts(rows),
    key = workspaceKey(D.me) + ':alerts:' + activeBatch;
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem(key) || '[]');
  } catch {}
  if (!Array.isArray(seen)) seen = [];
  const read = new Set(seen);
  const unseen = alerts.filter(([k, id]) => !read.has(k + id));
  if (!previewRole && unseen.length && globalThis.Notification?.permission === 'granted') {
    try {
      const count = unseen.length,
        signature = JSON.stringify(unseen.map(([k, id]) => k + id));
      if (
        localStorage.getItem(key + ':enabled') === 'yes' &&
        localStorage.getItem(key + ':sent') !== signature
      ) {
        new Notification('PAW Team Hub', { body: label('alerts') + ' · ' + count, tag: 'paw-work' });
        localStorage.setItem(key + ':sent', signature);
      }
    } catch {}
  }
  const previous = $('hubTrail').querySelector?.('button[data-step="alerts"]:last-child');
  if (previous?.querySelector('svg')) previous.remove();
  $('hubTrail').innerHTML += hubButton('alerts', ' ' + unseen.length);
  if (step === 'alerts') {
    app.innerHTML =
      (!previewRole && globalThis.Notification && globalThis.isSecureContext
        ? '<button onclick="toggleAlerts(this)">' +
          at('ઉપકરણની સૂચનાઓ', 'डिवाइस सूचनाएँ', 'Device notifications') +
          ' · ' +
          notificationState(key) +
          '</button>'
        : '') +
      (alerts
        .map(
          ([k, id, name]) =>
            '<p class="card">' + esc(name) + ' ' + (allowedStep(k) ? hubButton(k) : label(k)) + '</p>',
        )
        .join('') || empty);
    if (!previewRole)
      try {
        localStorage.setItem(key, JSON.stringify(alerts.map(([k, id]) => k + id)));
        localStorage.removeItem(key + ':sent');
        $('hubTrail').lastElementChild.lastChild.textContent = ' 0';
      } catch {}
    return;
  }
  if (step === 'home') {
    const done = rows.filter((c) => c.calls > 0).length;
    app.innerHTML =
      '<p class="hubHint">' +
      esc(D.batchName || 'PAW') +
      ' · ' +
      esc(D.me.name) +
      '</p>' +
      cards(
        member
          ? ['start', 'follow', 'done', 'all']
          : owner()
            ? ['data', 'assign', 'reports', 'tools', 'desk', 'alerts']
            : ['calling', 'pending', 'performance', 'progress', 'desk', 'alerts'],
        {
          start: rows.length - done + ' ' + at('બાકી', 'बाकी', 'remaining'),
          follow: pending.length,
          done,
          all: rows.length,
          calling: done + ' / ' + rows.length,
          pending: pending.length,
          performance: D.users.filter((u) => u.active && u.role === 'member').length,
          reports: done + ' / ' + rows.length + ' ' + label('done'),
          alerts: unseen.length,
        },
      ) +
      cflReminderBanner();
    return;
  }
  if (groups[step] && step !== 'dailyPosts') {
    const prompt = {
      upload: at('વિસ્તાર પસંદ કરો.', 'क्षेत्र चुनें।', 'Select a region.'),
      india: at('ડેટાનો સ્રોત પસંદ કરો.', 'डेटा स्रोत चुनें।', 'Select a data source.'),
      international: at('ડેટાનો સ્રોત પસંદ કરો.', 'डेटा स्रोत चुनें।', 'Select a data source.'),
      assign: at('કૉલિંગ ટીમ પસંદ કરો.', 'कॉलिंग टीम चुनें।', 'Select a calling team.'),
      reports: at('રિપોર્ટ પસંદ કરો.', 'रिपोर्ट चुनें।', 'Select a report for this batch.'),
    }[step];
    app.innerHTML =
      (prompt ? '<p class="hubHint">' + prompt + '</p>' : choose) +
      cards(
        groups[step],
        step === 'reports'
          ? {
              progress: at('બાકી અને પૂર્ણ કામ', 'बाकी और पूरा काम', 'Completed and remaining work'),
              calling: at('કૉલ અને નોંધ', 'कॉल और टिप्पणियाँ', 'Outcomes and remarks'),
              performance: at('સભ્યોની પ્રગતિ', 'सदस्यों की प्रगति', 'Progress by member'),
              pending: at('આગલા કૉલ', 'अगले कॉल', 'Scheduled callbacks'),
              completion: at('સોંપેલું કામ', 'सौंपा गया काम', 'Completion by participant'),
              registered: at('વિસ્તાર પ્રમાણે', 'क्षेत्र के अनुसार', 'Registrations by region'),
            }
          : {},
      ) +
      (step === 'blessings' && owner() ? hubButton('settings') : '');
    return;
  }
  if (
    previewRole &&
    [
      'send',
      'rank',
      'link',
      'earned',
      'settings',
      'users',
      'batches',
      'access',
      'history',
      'connection',
      'preview',
      'sync',
      'browse',
      'file',
      'allocate',
      'manual',
      'photo',
      'assignmentSetup',
      'owners',
    ].includes(step)
  ) {
    app.innerHTML =
      '<p class="card">' + at('માત્ર ઉદાહરણ', 'केवल उदाहरण', 'Preview only · live tools disabled') + '</p>';
    return;
  }
  switch (step) {
    case 'browse':
      app.innerHTML =
        callingRegionControl() +
        (team === 'mission'
          ? '<div id="masterPoolCounters">' +
            masterPoolCounters(D.masterSummary || {}) +
            '</div>' +
            masterCallingPanel() +
            '<div id="callingImportList"></div>'
          : callingImportList(D.callingImports) +
            '<input type="search" placeholder="' +
            at('શોધો', 'खोजें', 'Search') +
            '" oninput="query=this.value;filterDuring()"><div id="duringRows"></div>') +
        '<button onclick="exportVisibleRecords()">' +
        at('નિકાસ', 'निर्यात', 'Export') +
        ' CSV · ' +
        (team === 'mission' ? at('આ પાનું', 'यह पृष्ठ', 'Current page') : regionName(callingDataGroup)) +
        '</button>';
      if (team === 'mission') loadMasterList();
      else filterDuring();
      break;
    case 'file':
      app.innerHTML =
        '<section class="card">' +
        regionName(callingDataGroup) +
        ' · ' +
        tn(team) +
        callingUploadFormat(team, callingDataGroup) +
        (D.teamLocks?.[team] === false ? action('file', 'openCallingFileUpload()') : callingDataLockPanel()) +
        '</section>';
      break;
    case 'connection':
    case 'sync':
      app.innerHTML =
        '<p class="hubHint">' +
        esc(D.batchName) +
        ' · During PAW · ' +
        at('બધા વિસ્તાર', 'सभी क्षेत्र', 'All regions') +
        '</p>' +
        cflSyncPanel() +
        hubButton('file');
      app.querySelector('details')?.setAttribute('open', '');
      break;
    case 'manual':
    case 'photo':
      app.innerHTML = choose + hubButton(step) + (step === 'manual' ? callingHeadControls() : '');
      break;
    case 'allocate':
      app.innerHTML =
        (D.teamLocks?.[team] === false ? hubButton('allocate') : callingDataLockPanel()) +
        '<details class="card"><summary>' +
        label('history') +
        '</summary>' +
        allocationLedgerPanel() +
        '</details><details class="card"><summary>' +
        label('all') +
        '</summary>' +
        allocationParticipantsPanel() +
        '</details>';
      break;
    case 'team':
    case 'monitor':
    case 'performance':
      if (owner() && step === 'team' && !previewRole)
        app.innerHTML =
          '<label>' +
          at('ટીમ શોધો', 'टीम खोजें', 'Find team') +
          '<input type="search" value="' +
          esc(teamRosterQuery) +
          '" oninput="teamRosterQuery=this.value;document.getElementById(&quot;savedTeamBoard&quot;).outerHTML=savedTeamBoard()"></label>' +
          savedTeamBoard();
      else teamFlowHome();
      if (step === 'performance')
        app.insertAdjacentHTML('beforeend', '<section class="card">' + teamProgress() + '</section>');
      break;
    case 'calling':
      overviewScope = team;
      overviewLeader = '';
      overviewMember = '';
      app.innerHTML = overviewCallResultsSection();
      renderOverviewCallResults();
      break;
    case 'follow':
    case 'pending':
      pending.sort((a, b) => String(a.next || 'z').localeCompare(String(b.next || 'z')));
      app.innerHTML = pending.length ? hubList(pending, (part) => part.map(hubTask).join('')) : empty;
      break;
    case 'completion':
      app.innerHTML = hubList(
        rows.filter((c) => c.team === 'during'),
        (part) =>
          part
            .map(
              (c) =>
                '<article class="card"><b>' +
                esc(c.name) +
                '</b> ' +
                [1, 2, 3, 4].map((n) => 'A' + n + ' ' + assignmentBadge(c, n)).join(' · ') +
                (member && !previewRole
                  ? '<button data-id="' +
                    esc(c.id) +
                    '" onclick="participantTools(this.dataset.id)">' +
                    label('assignmentSetup') +
                    '</button>'
                  : '') +
                '</article>',
            )
            .join('') || empty,
      );
      break;
    case 'registered': {
      const list = registrationCohort(rows);
      app.innerHTML =
        ['india', 'international']
          .map(
            (r) =>
              '<section class="card"><h2>' +
              regionName(r) +
              ' · ' +
              list.filter((c) => c.region === r).length +
              '</h2></section>',
          )
          .join('') +
        hubList(list, contactTable) +
        (owner() || D.me.role === 'head'
          ? '<button onclick="showBatchReport()">' + label('registered') + ' · WhatsApp</button>'
          : '');
      break;
    }
    case 'start': {
      const c = local.find((c) => c.id === D.activeCall?.contactId) || local.find((c) => !c.calls);
      app.innerHTML =
        callingSheetHeader() +
        (c
          ? hubTask(c) +
            (c.team === 'during'
              ? '<section class="card">' +
                participantKindLabel(c.kind) +
                ' · ' +
                [1, 2, 3, 4].map((n) => 'A' + n + ' ' + assignmentBadge(c, n)).join(' ') +
                '</section>'
              : '')
          : empty) +
        hubButton('all');
      break;
    }
    case 'done':
      app.innerHTML =
        '<section class="member-desk">' +
        hubList(
          local.filter((c) => c.calls > 0),
          memberCallTable,
        ) +
        '</section>';
      break;
    case 'all':
    case 'desk':
      callingDesk();
      break;
    case 'users':
      members();
      app.insertAdjacentHTML(
        'afterbegin',
        hubButton('owners') +
          '<button onclick="showBatchLoginLinks()">' +
          at('લૉગિન અને પાસવર્ડ', 'लॉगिन और पासवर्ड', 'Login and passwords') +
          '</button>',
      );
      break;
    case 'batches':
      app.innerHTML =
        '<div class="batch-actions">' +
        batchToolbar('actions') +
        '<button class="ghost" onclick="loadCertificateSetup()">' +
        at('પ્રમાણપત્રો', 'प्रमाणपत्र', 'Certificates') +
        '</button></div>';
      break;
    case 'preview':
      app.innerHTML =
        choose +
        '<div class="hubGrid">' +
        ['owner', 'head', 'leader', 'member']
          .map(
            (r) =>
              '<button data-role="' +
              r +
              '" onclick="startPreview(this.dataset.role)">' +
              role[r] +
              '</button>',
          )
          .join('') +
        "<button onclick=\"fullDemoSource=null;startPreview('member');interactiveCallingTrial=true;go('start')\">Calling Demo</button></div>";
      break;
    case 'photos':
    case 'videos':
    case 'dailyPosts':
      dailyMedia = step === 'photos' ? 'photo' : step === 'videos' ? 'video' : '';
      dailyPostsHome();
      break;
    default:
      ({
        overview,
        events: eventsHome,
        history,
        guide,
        access: accessSettings,
        owners: ownerAccessSettings,
        blessings: blessingsHome,
        assignmentSetup: participantAssignmentLanding,
      })[view]?.();
  }
}
function hubList(rows, draw) {
  const size = 25;
  hubIndex = Math.max(0, Math.min(hubIndex, Math.ceil(rows.length / size) - 1));
  const i = hubIndex * size;
  return (
    draw(rows.slice(i, i + size)) +
    (rows.length <= size
      ? ''
      : '<div class="toolbar"><button ' +
        (!i ? 'disabled' : '') +
        ' onclick="hubIndex--;hubPage();scrollTo(0,0)">← ' +
        at('પાછળ', 'पिछला', 'Previous') +
        '</button> ' +
        (i + 1) +
        '–' +
        Math.min(i + size, rows.length) +
        ' / ' +
        rows.length +
        ' <button ' +
        (i + size >= rows.length ? 'disabled' : '') +
        ' onclick="hubIndex++;hubPage();scrollTo(0,0)">' +
        at('આગળ', 'अगला', 'Next') +
        ' →</button></div>')
  );
}
function notificationState(key) {
  try {
    if (Notification.permission === 'granted' && localStorage.getItem(key + ':enabled') === 'yes')
      return at('ચાલુ', 'चालू', 'On');
  } catch {}
  return at('બંધ', 'बंद', 'Off');
}
async function toggleAlerts(button) {
  if (previewRole || !globalThis.Notification) return;
  const key = workspaceKey(D.me) + ':alerts:' + activeBatch;
  try {
    if (localStorage.getItem(key + ':enabled') === 'yes') localStorage.removeItem(key + ':enabled');
    else if ((await Notification.requestPermission()) === 'granted')
      localStorage.setItem(key + ':enabled', 'yes');
    else return toast(at('પરવાનગી જરૂરી છે', 'अनुमति आवश्यक है', 'Browser permission required'));
    if (button.isConnected) render();
  } catch {
    toast(at('ઉપલબ્ધ નથી', 'उपलब्ध नहीं', 'Device notifications unavailable'));
  }
}
function exportVisibleRecords() {
  if (!owner() || previewRole || step !== 'browse') return;
  if (team === 'during') return exportData();
  if (!masterView?.rows.length) return toast(at('કોઈ રેકોર્ડ નથી', 'कोई रिकॉर्ड नहीं', 'No records'));
  const fields = [
    'source_sr',
    'name_en',
    'original_name',
    'phone_display',
    'country',
    'source_state',
    'member_name',
    'leader_name',
  ];
  const cell = (v) =>
    '"' +
    String(v ?? '')
      .replace(/^[\s]*[=+@-]/, "'$&")
      .replace(/"/g, '""') +
    '"';
  const csv = [fields.join(','), ...masterView.rows.map((r) => fields.map((k) => cell(r[k])).join(','))].join(
    '\r\n',
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }));
  a.download = 'PAW-' + callingDataGroup + '-' + (masterPage + 1) + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function filterDuring() {
  const rows = cs().filter(
    (c) =>
      c.region === callingDataGroup && (c.name + ' ' + c.phone).toLowerCase().includes(query.toLowerCase()),
  );
  $('duringRows').innerHTML = contactTable(rows);
}
`;
