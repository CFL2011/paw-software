import {navigation} from './navigation.js';
import {teamUI} from './team-ui.js';
import {dailyPostsUI} from './daily-posts.js';
export const page=String.raw`<!doctype html><html lang="gu"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="format-detection" content="telephone=no"><title>PAW team</title><link rel="manifest" href="/paw.webmanifest"><link rel="icon" type="image/png" href="/paw-app-icon-192.png"><link rel="apple-touch-icon" href="/paw-app-icon-180.png"><meta name="theme-color" content="#143b5c"><style>
*{box-sizing:border-box}body{margin:0;background:#f1f5f9;color:#142642;font:15px system-ui,-apple-system,sans-serif}button,input,select,textarea{font:inherit}button{cursor:pointer;border:0;border-radius:9px;padding:11px 16px;background:#253c5c;color:#f1f5f9;font-weight:600}button:hover{filter:brightness(.94)}button.ghost{background:#f1f5f9;color:#253c5c}a{color:#253c5c}aside{position:fixed;inset:0 auto 0 0;width:240px;background:#142642;color:#ffffff;padding:30px 20px;display:flex;flex-direction:column}.brand{font-size:34px;letter-spacing:3px;font-weight:800}.tagline{font-size:12px;color:#65778e;margin:5px 0 35px}.nav{display:grid;gap:8px}.nav button{text-align:left;background:transparent;color:#bccbdc;padding:13px}.nav button.active{background:#ffffff18;color:#ffffff}.asidefoot{margin-top:auto;font-size:12px;color:#65778e;line-height:2}main{margin-left:240px;padding:30px 40px;max-width:1600px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:25px}.eyebrow{text-transform:uppercase;font-size:11px;letter-spacing:2px;color:#425673}h1{font-size:29px;margin:7px 0}h2{font-size:19px;margin:0 0 18px}h3{font-size:15px}p{line-height:1.7;color:#425673}.pill{background:#dce4ee;color:#253c5c;padding:6px 10px;border-radius:20px;font-size:12px;display:inline-block}.topbar{display:flex;gap:8px;align-items:center}.teams{display:flex;gap:8px;margin-bottom:25px}.teams button{background:#f1f5f9;border:1px solid #dce4ee;color:#425673}.teams button.active{background:#253c5c;color:#f1f5f9;border-color:#253c5c}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:22px 0}.card{background:#f1f5f9;border:1px solid #dce4ee;border-radius:14px;padding:23px;box-shadow:0 3px 9px #14264203}.stat strong{display:block;font-size:32px;margin:10px 0 3px}.stat span{font-size:13px;color:#425673}.grid{display:grid;grid-template-columns:1.3fr 1fr;gap:20px}.muted{color:#596b84;font-size:13px}.notice{border-left:3px solid #65778e;background:#ffffff;padding:14px 18px;border-radius:7px;color:#253c5c;font-size:13px;line-height:1.7;margin-bottom:22px}label{display:block;font-size:13px;color:#253c5c;margin-bottom:14px}input,select,textarea{display:block;width:100%;padding:11px 12px;border:1px solid #bccbdc;border-radius:8px;background:#f1f5f9;color:#253c5c;margin-top:6px}input[type=checkbox]{display:inline;width:auto}.row{display:flex;gap:15px}.row>*{flex:1;min-width:0}.tablewrap{overflow:auto}table{width:100%;border-collapse:collapse;font-size:13px;text-align:left}th{color:#596b84;font-size:11px;font-weight:600;background:#ffffff}td,th{padding:14px 12px;border-bottom:1px solid #f1f5f9;white-space:nowrap}td.name{font-weight:600}.empty{text-align:center;padding:45px 20px;color:#596b84}.sectionhead{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:14px}.sectionhead h2{margin:0}.circle{width:32px;height:32px;display:inline-grid;place-items:center;border-radius:50%;background:#dce4ee;margin-right:8px;color:#425673}.progress{height:6px;background:#f1f5f9;border-radius:6px;overflow:hidden;margin:10px 0 0}.progress div{height:100%;background:#596b84}.stack{display:grid;gap:18px}.steps{display:flex;justify-content:space-between;gap:10px;margin:20px 0}.step{border-top:2px solid #dce4ee;flex:1;padding-top:10px;font-size:12px}.step b{display:block;margin-bottom:5px}.small{font-size:12px}dialog{border:0;border-radius:16px;padding:28px;width:min(570px,95vw);max-height:90vh;box-shadow:0 20px 80px #14264233}dialog::backdrop{background:#14264266}.close{float:right;background:#f1f5f9;color:#253c5c;padding:5px 11px}#toast{position:fixed;bottom:24px;right:24px;max-width:450px;background:#253c5c;color:#f1f5f9;padding:16px 23px;border-radius:10px;z-index:100;display:none}button:disabled{opacity:.5;cursor:wait}.bad{color:#425673}.toolbar{display:flex;gap:10px;align-items:center;margin:12px 0 18px}.toolbar input,.toolbar select{margin:0}.toolbar input{flex:1}.toolbar select{width:180px}.mobilebrand{display:none}.identity{font-size:13px;text-align:right}footer{font-size:12px;color:#596b84;margin:25px 0} @media(max-width:900px){aside{width:195px}main{margin-left:195px;padding:25px 20px}.grid{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}}@media(max-width:650px){aside{position:static;width:auto;padding:15px}.brand,.tagline,.asidefoot{display:none}.nav{display:flex;overflow:auto;gap:2px}.nav button{white-space:nowrap;font-size:12px;padding:10px}main{margin:0;padding:20px 15px}.mobilebrand{display:block;font-size:15px;letter-spacing:2px;color:#253c5c}h1{font-size:23px}header{align-items:flex-start}.identity{font-size:11px}.card{padding:17px}.row{flex-direction:column;gap:0}.teams button{font-size:12px;padding:10px}.toolbar{flex-wrap:wrap}.toolbar select{width:100%}.stats{gap:10px}.stat strong{font-size:26px}.steps{flex-wrap:wrap}.step{min-width:40%}}

.stat[class*="tone-"]{border-top-width:4px;box-shadow:0 3px 10px #14264208}.stat[class*="tone-"] span{color:#253c5c}.stat strong{color:#142642}.tone-blue{background:#f1f5f9!important;border-color:#596b84!important;color:#142642!important}.tone-purple{background:#f1f5f9!important;border-color:#596b84!important;color:#253c5c!important}.tone-indigo{background:#f1f5f9!important;border-color:#596b84!important;color:#253c5c!important}.tone-green{background:#f1f5f9!important;border-color:#596b84!important;color:#253c5c!important}.tone-orange{background:#f1f5f9!important;border-color:#65778e!important;color:#253c5c!important}.tone-amber{background:#f1f5f9!important;border-color:#65778e!important;color:#253c5c!important}.tone-rose{background:#f1f5f9!important;border-color:#596b84!important;color:#253c5c!important}.tone-slate{background:#f1f5f9!important;border-color:#65778e!important;color:#253c5c!important}.outcome-box{display:flex;flex-direction:column;align-items:flex-start;gap:8px;border:1px solid;border-radius:12px;padding:18px;text-align:left}.outcome-box strong{font-size:30px}.outcome-box span{font-size:14px;font-weight:600}
.hierarchy-leader{border-left:4px solid #596b84;padding:4px 0 4px 16px;margin:20px 0}.hierarchy-leader>h3{color:#253c5c;font-size:18px}.hierarchy-member{border:1px solid #dce4ee;border-radius:10px;margin:12px 0;background:#ffffff}.hierarchy-member>summary{padding:14px;cursor:pointer;background:#f1f5f9;border-radius:10px;line-height:1.8}.hierarchy-member table th{white-space:normal;min-width:100px}.paw-presentation-grid{display:grid;grid-template-columns:1fr;gap:24px;margin-top:24px}.paw-slide{background:#ffffff;border:1px solid #bccbdc;border-radius:12px;overflow:hidden;color:#253c5c}.paw-slide-brand{text-align:center;padding:20px;font-weight:800;color:#425673;letter-spacing:1px}.paw-slide-brand span{display:block;font-size:10px;letter-spacing:2px;margin-top:5px}.paw-slide h3{background:#253c5c;color:#f1f5f9;text-align:center;margin:0 4% 18px;padding:14px;font-size:24px;border-radius:8px}.paw-slide-content{padding:0 4% 24px;min-height:320px}.map-layout{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(160px,1fr);align-items:center;gap:20px}.paw-chart{height:360px;width:100%}.paw-chart-list{max-height:400px;overflow:auto;border:1px solid #65778e}.paw-chart-list>div{display:flex;justify-content:space-between;gap:15px;padding:10px 14px;background:#dce4ee;border-bottom:1px solid #65778e;font-size:18px}.paw-chart-list>div:nth-child(even){background:#bccbdc}.paw-chart-list p{padding:15px}.paw-slide footer{background:#253c5c;color:#f1f5f9;text-align:center;font-weight:800;padding:10px;letter-spacing:1px}#slide-city .paw-chart-list{max-width:550px;margin:auto}#slide-occupation .paw-slide-content{display:grid;grid-template-columns:1.3fr 1fr;gap:20px;align-items:center}@media(max-width:650px){.map-layout,#slide-occupation .paw-slide-content{display:block}.paw-slide h3{font-size:18px}.paw-chart{height:290px}.paw-chart-list>div{font-size:15px}}.calling-sheet-header{background:#dce4ee;color:#253c5c;text-align:center;border:1px solid #65778e;border-radius:9px;padding:18px;margin:14px 0 20px;line-height:1.8}.calling-sheet-header h3{margin:0 0 6px;font-size:18px}#contactTable table th{white-space:normal} /* Shared application surfaces and responsive layout */
:root {
  color-scheme: light;
  --sidebar-width: 260px;
  --ink: #000000;
  --muted: #39465b;
  --line: #dce4ee;
  --surface: #ffffff;
  --background: #f2f5f9;
  --accent: #1d4ed8;
  --accent-soft: #dbeafe;
}
body { background: var(--background); color: var(--ink); font: 1rem/1.55 system-ui, "Nirmala UI", sans-serif; }
h1,h2,h3 { color: var(--ink); line-height: 1.24; text-wrap: balance; }
h1 { letter-spacing: -.035em; }
h2 { font-size: 1.25rem; margin: 0 0 .7rem; }
h3 { font-size: 1.05rem; }
p { max-width: 75ch; }
.muted,.small { color: var(--muted); }
a { color: var(--accent); }
aside { background: var(--surface); border-right: 1px solid var(--line); width: var(--sidebar-width); padding: 20px 14px; overflow-y: auto; }
.brand { color: var(--ink); font-size: 1.16rem; letter-spacing: -.02em; margin: 0 4px 18px; }
.brand strong { display: inline-grid; place-items: center; color:#f1f5f9; background: var(--accent); border-radius: 10px; padding: 7px 9px; margin-right: 5px; }
.asidefoot { color: var(--muted); padding: 22px 8px 0; }
.nav { gap: 6px; overflow: visible; }
.nav button {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  background: transparent;
  color: var(--ink);
  min-height: 58px;
  padding: 8px 12px;
  border: 1px solid transparent;
  line-height: 1.25;
  font-size: .97rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.nav button small { font-size: .8rem; font-weight: 400; line-height: 1.3; }
.nav button small:empty { display: none; }
.nav button small,.nav button span { color: var(--muted); }
.nav button:hover { background: var(--background); }
.nav button.active { background: var(--accent-soft); box-shadow: none; color: var(--accent); font-weight: 700; }
.nav-toggle,.mobile-owner-nav { display:none; }
main { margin-left: var(--sidebar-width); padding: 34px clamp(20px,4vw,62px); }
header { border-bottom: 1px solid var(--line); padding-bottom: 20px; margin-bottom: 24px; }
header h1 { font-size: clamp(1.8rem,4vw,2.75rem); margin: 0; }
.identity { color: var(--muted); overflow-wrap: anywhere; font-size: .875rem; }
.card,.stat { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; box-shadow: 0 2px 8px #1426420d; }
.card { padding: clamp(16px,2.5vw,26px); }
button { min-height: 42px; background: var(--accent); color: var(--surface); border-radius: 9px; }
button.ghost { background: var(--surface); border: 1px solid var(--line); color: var(--ink); }
button:disabled { cursor: not-allowed; }
button:focus-visible,a:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
input,select,textarea { color: var(--ink); background: var(--surface); border-color: var(--line); max-width: 100%; }
.teams { gap: 10px; margin-bottom: 24px; }
.teams[hidden] { display: none; }
.teams button { background: var(--surface); border: 1px solid var(--line); color: var(--muted); }
.teams button.active { background: var(--accent-soft); border-color: #93b4ec; color: var(--accent); }
.stats { gap: 12px; }
.stat[class*="tone-"] { background: var(--surface) !important; border: 1px solid var(--line) !important; color: var(--ink) !important; box-shadow: none; }
.stat strong { color: var(--ink); font-variant-numeric: tabular-nums; }
.card.tone-blue { background: var(--surface) !important; border-color: var(--line) !important; }
.tablewrap { max-width: 100%; overflow: auto; }
th { background: var(--accent-soft); color: var(--ink); }
.overview-disclosure { margin: 16px 0; }
.overview-disclosure > summary { cursor: pointer; font-weight: 650; color: var(--ink); }
.overview-disclosure[open] > summary { margin-bottom: 16px; }
@media(max-width:1000px) { .stats { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media(max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) {
  aside { position: static; width: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 10px 16px; }
  .app-navigation { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .brand { display: block; margin: 0; }
  .nav-toggle { display: block; background: var(--accent-soft); color: var(--accent); }
  .nav { display: grid; margin-top: 12px; grid-template-columns: repeat(2,minmax(0,1fr)); }
  .nav.is-collapsed { display: none; }
  .nav button { white-space: normal; font-size: .91rem; min-width: 0; min-height: 52px; }
  .asidefoot,.mobilebrand { display: none; }
  main { margin: 0; padding: 20px 16px; min-width: 0; }
  header { flex-wrap: wrap; gap: 10px; }
  .teams button { flex: 1 1 145px; }
  input,select,textarea,.stat { min-width: 0; }
  .stat { overflow-wrap: anywhere; }
}

#navigationLanguage { margin: 0 0 12px; }
.language-picker { display:flex; align-items:center; justify-content:space-between; gap:8px; margin:0; padding:8px 9px; border-radius:9px; background:#dce4ee; color:#253c5c; font-weight:700; }
.language-picker select { width:auto; margin:0; padding:5px; min-width:0; }
/* Readable typography for English, Hindi, Gujarati and Marathi content. */
body { font-family: Arial, "Noto Sans Gujarati", "Noto Sans Devanagari", "Nirmala UI", "Segoe UI", system-ui, sans-serif; font-size: 15.5px; line-height: 1.6; letter-spacing: .005em; }
html[lang="hi"] body { font-family: Arial, "Noto Sans Devanagari", "Nirmala UI", "Segoe UI", system-ui, sans-serif; }
html[lang="gu"] body { font-family: Arial, "Noto Sans Gujarati", "Nirmala UI", "Segoe UI", system-ui, sans-serif; }
h1, h2, h3 { letter-spacing: 0; font-weight: 700; }
button, input, select, textarea { letter-spacing: 0; }
main p:not(.muted):not(.small), label, td, th, li, legend { color: var(--ink); }
strong, b, th, legend, label, .pill { font-weight: 700; }
button { font-weight: 700; }
.participant-language-content { font-family: Arial, "Noto Sans Gujarati", "Noto Sans Devanagari", "Nirmala UI", "Segoe UI", system-ui, sans-serif; }
/* PAW colour system: visible, calm and high-contrast across every control. */
:root { --accent:#2563eb; --accent-dark:#1d4ed8; --accent-soft:#dbeafe; --success:#15803d; --success-soft:#dcfce7; --warning:#b45309; --warning-soft:#fef3c7; --danger:#b91c1c; --danger-soft:#fee2e2; --info:#0369a1; --info-soft:#e0f2fe; }
body { background:#eef4fb; }
aside { background:linear-gradient(180deg,#0f1d34 0%,#162b4b 100%); color:#fff; border-right:0; }
.nav button { color:#dbeafe; border-color:transparent; }
.nav button small,.nav button small,.nav button span { color:#bfdbfe; }
.nav button:hover { background:#1e3a8a; color:#fff; }
.nav button.active { background:#2563eb; color:#fff; border-color:#60a5fa; box-shadow:0 4px 12px #1d4ed866; }
main { background:transparent; }
.card,.stat { border-top:3px solid #bfdbfe; box-shadow:0 4px 14px #1e3a8a18; }
button { background:var(--accent); color:#fff; box-shadow:0 2px 5px #1e3a8a33; }
button:hover { background:var(--accent-dark); filter:none; }
button.ghost { background:#eff6ff; border:1px solid #93c5fd; color:#1d4ed8; box-shadow:none; }
button.ghost:hover { background:#dbeafe; }
.teams button { background:#fff; border:1px solid #93c5fd; color:#1e40af; }
.teams button.active { background:#2563eb; border-color:#1d4ed8; color:#fff; box-shadow:0 3px 8px #1d4ed84d; }
input,select,textarea { border-color:#93c5fd; background:#fff; }
input:focus,select:focus,textarea:focus { border-color:#2563eb; box-shadow:0 0 0 3px #bfdbfe; outline:0; }
th { background:#dbeafe; border-bottom-color:#93c5fd; }
.notice { border-left-color:#2563eb; background:#eff6ff; color:#172554; }
.calling-sheet-header { background:#dbeafe; border-color:#60a5fa; color:#172554; }
.language-picker { background:#dbeafe; color:#1e3a8a; }
.pill.tone-green { background:var(--success-soft)!important; border:1px solid #86efac; color:#166534!important; }
.pill.tone-amber,.pill.tone-orange,.pill.tone-warning { background:var(--warning-soft)!important; border:1px solid #fbbf24; color:#92400e!important; }
.pill.tone-rose,.pill.tone-red { background:var(--danger-soft)!important; border:1px solid #fca5a5; color:#991b1b!important; }
.pill.tone-blue,.pill.tone-indigo,.pill.tone-purple { background:var(--accent-soft)!important; border:1px solid #93c5fd; color:#1e40af!important; }
.pill.tone-slate { background:#e2e8f0!important; border:1px solid #94a3b8; color:#334155!important; }
.progress div { background:linear-gradient(90deg,#2563eb,#60a5fa); }
.global-refresh { border-color:#93c5fd!important; color:#1d4ed8!important; }
.batch-toolbar { display:flex; flex-wrap:wrap; align-items:end; justify-content:space-between; gap:12px; padding:14px; margin-bottom:14px; }
.batch-toolbar label { margin:0; min-width:145px; }
.team-create-row { margin:0 0 14px; }
.batch-actions { display:flex; flex-wrap:wrap; gap:8px; }
.phase-access { display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; padding:12px 16px; margin-bottom:12px; }
.phase-access h3 { margin:0; font-size:.9rem; }
.phase-access-item { display:flex; align-items:center; flex-wrap:wrap; gap:6px; padding:4px 8px; background:#f1f5f9; border-radius:8px; }
.phase-access-item button { min-height:34px; padding:4px 9px; }
.data-actions { display:flex; flex-wrap:wrap; align-items:end; gap:12px; padding:14px 16px; margin-bottom:14px; }
.data-actions label { margin:0 auto 0 0; min-width:145px; }
.region-control { display:flex; align-items:center; gap:8px; margin-top:4px; }
.region-control select { margin:0; }
.data-actions button { margin:0; }
@media(max-width:480px) { .data-actions label { flex-basis:100%; } .data-actions button { flex:1 1 auto; } }
.saved-team { border-top:1px solid var(--line); }
.saved-team > .toolbar { padding:0 0 8px; }
.saved-team .tablewrap { overflow:auto; }
.saved-team table button { min-height:34px; }
@media(max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) { #navigationLanguage { margin:8px 0 0; } .batch-toolbar { align-items:start; } }
.workshop-downloads { list-style:none; padding:0; margin:16px 0 0; }
.workshop-downloads li { display:flex; justify-content:space-between; align-items:center; gap:12px; border-top:1px solid var(--line); padding:10px 0; }
.workshop-downloads li span { min-width:0; overflow-wrap:anywhere; }
.file-download { flex:none; padding:6px 10px; border:1px solid var(--line); border-radius:8px; font-weight:650; text-decoration:none; }
.file-download:hover { background:var(--accent-soft); }
.desk-note { min-width:var(--note-width); }
@media(max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) {
  .member-desk .toolbar > input,.member-desk .toolbar > select { flex:1 1 100%; min-height:44px; }
  .member-desk .calling-sheet-header { padding:12px; }
  .member-desk .tablewrap { overflow:visible; }
  .member-desk table,.member-desk tbody { display:block; width:100%; min-width:0; }
  .member-desk thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
  .member-desk tbody tr { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px 12px; align-items:start; padding:14px; margin-bottom:12px; border:1px solid var(--line); border-radius:12px; }
  .member-desk tbody td { display:block; min-width:0; max-width:none; padding:0; border:0; overflow-wrap:anywhere; }
  .member-desk .desk-row-number,.member-desk .desk-empty-note { display:none; }
  .member-desk td.name { grid-column:1; grid-row:1; font-size:1rem; }
  .member-desk .desk-phone { grid-column:1; grid-row:2; font-variant-numeric:tabular-nums; }
  .member-desk .desk-dial { grid-column:2; grid-row:1 / span 2; align-self:center; }
  .member-desk .desk-status { grid-column:1 / -1; display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
  .member-desk .desk-status > div:last-child { margin-left:auto; }
  .member-desk .desk-note { grid-column:1 / -1; white-space:pre-wrap; }
  .member-desk .desk-note:not(.desk-empty-note)::before { content:attr(data-label); display:block; font-weight:650; font-size:.78rem; color:var(--muted); }
  .member-desk button { min-height:44px; }
  #modal:has(#callform) { max-width:calc(100% - 24px); max-height:calc(100dvh - 24px); }
  #callform input,#callform select,#callform textarea { font-size:16px; }
}
@media(max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) {
  aside { padding:6px 10px 8px; overflow:visible; }
  aside .brand { font-size:1rem; }
  .brand strong { padding:4px 7px; }
  .nav-toggle { padding:6px 12px; min-height:44px; }
  #navigationLanguage { margin:5px 0 0; }
  .language-picker { padding:4px 8px; font-size:.82rem; }
  .mobile-owner-nav:not(:empty) { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:4px; margin:6px 0 0; }
  .mobile-owner-nav button { min-height:44px; padding:3px 4px; border:1px solid var(--line); color:var(--ink); background:var(--surface); font-size:.8rem; line-height:1.2; }
  .mobile-owner-nav button.active { background:var(--accent-soft); color:var(--accent); border-color:#bccbdc; }
  aside:has(.mobile-owner-nav:not(:empty)) #nav [data-mobile-priority] { display:none; }
  main { padding:12px 10px; }
  main > header { padding-bottom:8px; margin-bottom:10px; gap:4px 10px; }
  #title { font-size:1.45rem; }
  .teams { gap:5px; margin-bottom:10px; }
  .teams button { min-height:44px; padding:5px 7px; font-size:.78rem; line-height:1.2; }
  .member-desk { padding:9px; }
  .member-desk > h2 { display:none; }
  .member-desk .calling-sheet-header { margin:0 0 8px; padding:7px 8px; font-size:.8rem; line-height:1.35; }
  .member-desk .calling-sheet-header h3 { margin-bottom:4px; font-size:.9rem; }
  .member-desk .toolbar { gap:5px; margin-bottom:7px; }
  .member-desk .toolbar > input { flex:2 1 9rem; }
  .member-desk .toolbar > select { flex:1 1 7rem; width:auto; }
  .member-desk .toolbar > :is(input,select) { margin:0; padding:5px 7px; font-size:16px; }
  .member-desk tbody tr { gap:3px 8px; padding:7px 9px; margin-bottom:6px; font-size:.82rem; }
  .member-desk td.name { font-size:.9rem; }
  .member-desk .desk-phone { line-height:1.25; }
  .member-desk .desk-status { gap:5px; }
  .member-desk .desk-status .pill { padding:3px 6px; }
  .member-desk .desk-dial button,.member-desk .desk-status button { padding:4px 8px; font-size:.8rem; }
  .member-desk .desk-note { max-width:none; }
}
@media(min-width:640px) and (max-width:960px) and (max-height:540px) and (orientation:landscape) {
  .member-desk tbody { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
  .member-desk tbody tr { margin:0; }
}
.desk-next-call { display:block; width:fit-content; max-width:100%; margin:6px 0; padding:4px 8px; border-radius:7px; background:#f1f5f9; color:#253c5c; font-size:.8rem; line-height:1.4; }
.member-desk .desk-status .desk-next-call { flex:0 1 auto; margin:0; }
  .roles-page { display: grid; gap: 18px; }
  .roles-hero { display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 16px; padding: clamp(18px, 4vw, 32px); border-radius: 14px; background: #142642; color: #ffffff; }
  .roles-hero p { margin: 0 0 6px; color: #dce4ee; }
  .roles-hero h2 { margin: 0; font-size: clamp(1.45rem, 4vw, 2rem); color: inherit; }
  .roles-counts { display: flex; gap: 8px; flex-wrap: wrap; }
  .roles-counts span { padding: 8px 12px; border-radius: 8px; background: #253c5c; font-size: .9rem; }
  .roles-heads { padding: 16px 20px; border-radius: 12px; border: 1px solid #bccbdc; background: #f1f5f9; color: #253c5c; }
  .roles-heads h3 { margin: 0 0 8px; font-size: .95rem; }
  .roles-heads p, .roles-heads ul { margin: 0; padding: 0; }
  .roles-heads ul { display: flex; gap: 8px; flex-wrap: wrap; list-style: none; }
  .roles-heads li { background: #ffffff; border: 1px solid #bccbdc; border-radius: 7px; padding: 5px 10px; font-weight: 650; }
  .roles-leaders { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 320px),1fr)); gap: 16px; }
  .roles-leader { min-width: 0; align-self: start; border: 1px solid #bccbdc; background: #ffffff; border-radius: 12px; overflow: hidden; }
  .roles-leader-title { padding: 15px 16px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; background: #f1f5f9; color: #253c5c; }
  .roles-leader-title p, .roles-leader-title h3 { margin: 0; color: inherit; }
  .roles-leader-title p, .roles-leader-title span { font-size: .85rem; }
  .roles-leader-title span { border: 1px solid #bccbdc; background: #ffffff; border-radius: 7px; padding: 4px 7px; }
  .roles-unassigned .roles-leader-title { background: #f1f5f9; color: #253c5c; }
  .roles-member-list { margin: 0; padding: 0 14px; list-style: none; }
  .roles-member-list li { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 10px 0; }
  .roles-member-list li + li { border-top: 1px solid var(--line); }
  .roles-member-list strong { flex: 1 1 7rem; font-size: .95rem; }
  .roles-avatar { display: grid; place-items: center; flex: 0 0 32px; height: 32px; border-radius: 50%; background: #dce4ee; color: #253c5c; font-weight: 700; font-size: .75rem; }
  .roles-empty { margin: 0; padding: 15px; }
  .roles-page h3, .roles-page li { overflow-wrap: anywhere; }
 .calling-import-list { list-style: none; display: grid; gap: 12px; padding: 0; margin: 16px 0 0; }
 .calling-import-list li { padding: 14px; background: #ffffff; border: 1px solid var(--line); border-radius: 10px; }
 .calling-import-heading { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; overflow-wrap: anywhere; }
 .calling-import-list dl { display: flex; flex-wrap: wrap; column-gap: 24px; row-gap: 8px; margin: 12px 0; }
 .calling-import-list dt { color: var(--muted); font-size: .85rem; }
 .calling-import-list dd { margin: 2px 0 0; font-weight: 650; }
.calling-import-history { margin-bottom: 20px; }
.calling-import-history > summary { list-style: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: space-between; gap: 10px; max-width: 100%; padding: 10px 14px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--ink); font-weight: 700; box-shadow: 0 2px 8px #1426420d; }
.calling-import-history > summary::-webkit-details-marker { display: none; }
.calling-import-history > summary::after { content: '+'; color: var(--accent); font-size: 1.25rem; line-height: 1; }
.calling-import-history[open] > summary::after { content: '−'; }
.calling-import-history-body { margin-top: 10px; padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 8px #1426420d; }
aside[aria-label="PAW team"] {
  --sidebar-blue: #0f172a;
  --sidebar-control: #1e293b;
  --sidebar-selected: #24489d;
  --sidebar-border: #475569;
  --sidebar-ink: #f8fafc;
  --sidebar-muted: #cbd5e1;
  background: var(--sidebar-blue);
  border-color: var(--sidebar-border);
  color: var(--sidebar-ink);
}
aside :is(.brand, .nav button, .nav-toggle, .language-picker,
  .language-picker select, .mobile-owner-nav button) {
  color: var(--sidebar-ink);
}
aside :is(.asidefoot, .nav button small, .nav button span) {
  color: var(--sidebar-muted);
}
aside :is(.brand strong, .nav-toggle, .language-picker, .mobile-owner-nav button) {
  background: var(--sidebar-control);
  border-color: var(--sidebar-border);
  color: var(--sidebar-ink);
}
aside .brand strong { background: var(--accent); }
aside .language-picker select { background: var(--sidebar-control); }
input:focus,select:focus,textarea:focus { border-color: var(--accent); }
.tablewrap tbody tr:hover { background: #eff5ff; }
aside :is(.nav button:hover, .nav button.active, .mobile-owner-nav button.active) {
  background: var(--sidebar-selected);
  border-color: var(--sidebar-border);
  color: var(--sidebar-ink);
}
aside .nav button.active { box-shadow: inset 3px 0 0 #93c5fd; }
aside .nav button[data-blessings] {
  background: var(--sidebar-control);
  border: 1px solid var(--sidebar-border);
  box-shadow: inset 3px 0 0 #93c5fd;
  font-weight: 700;
}
aside .nav button[data-blessings]:is(:hover, .active) { background: var(--sidebar-selected); }
.blessings-guide { border-inline-start: 4px solid #253c5c; }
.blessings-guide li + li { margin-top: .5rem; }
.shortcut-guide { margin: 0 0 1rem; padding: .8rem 1rem; }
.shortcut-guide-controls { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem; }
.shortcut-guide-controls button { padding: .55rem .75rem; }
.blessings-app-bar { display: none; }
[data-blessings-app] aside[aria-label="PAW team"] { display: none; }
[data-blessings-app] main {
  width: min(100%, 1000px);
  margin: 0 auto;
  padding: clamp(16px,4vw,36px);
}
[data-blessings-app] .blessings-app-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 14px clamp(16px,4vw,40px);
  background: #0f172a;
  color: #f8fafc;
}
.blessings-app-bar a { color: inherit; }
.blessings-app-brand { font-size: 1.1rem; font-weight: 750; }
[data-blessings-app] .mobilebrand { display: none; }
.page-cfl-logo{display:block;width:156px;max-width:100%;height:auto;background:#fff;border-radius:6px;padding:4px 6px;margin-bottom:8px}
/* Center the workspace within the available area beside the navigation. */
main { --workspace-width: 1320px; --workspace-gutter: clamp(16px, 3.5vw, 48px); padding-inline: var(--workspace-gutter); min-width: 0; max-width: none; }
main > :is(header, #controls, #teams, #app, .shortcut-guide, footer) { width: 100%; max-width: var(--workspace-width); margin-inline: auto; min-width: 0; }
main > header { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,3fr) minmax(0,1fr); align-items: center; gap: 12px; }
main > header > div:first-child { grid-column: 2; text-align: center; min-width: 0; }
.page-cfl-logo { margin-inline: auto; }
main > header .header-actions { grid-column: 3; justify-self: end; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; min-width: 0; }
main > header .header-actions .identity { text-align: end; }
.global-refresh { white-space: nowrap; }
main > header .identity { grid-column: 3; justify-self: end; text-align: end; }
main > footer { text-align: center; }
#teams,.shortcut-guide-controls { justify-content: center; }
#app :is(.card,.tablewrap) { min-width: 0; }
.tablewrap { overscroll-behavior-inline: contain; }
#modal { width: min(600px, calc(100% - 32px)); max-height: calc(100dvh - 32px); margin: auto; overflow: auto; }
body:has(#app > .auth-card):not(:has(#navigationLanguage > *)) aside[aria-label="PAW team"] { display: none; }
body:not(:has(#navigationLanguage > *)) main:has(#app > .auth-card) { margin-inline: auto; }
main:has(#app > .auth-card) { min-height: 100dvh; display: flex; flex-direction: column; }
main:has(#app > .auth-card) #app { flex: 1; display: grid; place-items: center; padding-block: clamp(12px, 3vh, 32px); }
#app > .auth-card { width: min(100%, 500px); margin: 0; }
#app > .auth-card:has(#participantAnswerForm) { width: min(100%, 760px); }
.auth-card > h2 { text-align: center; }
.auth-card :is(input:not([type=radio],[type=checkbox]), select, textarea) { width: 100%; }
.owner-operations {
 padding: clamp(18px, 3vw, 30px);
 border: 1px solid #d7ccfa;
 border-radius: 18px;
 background: linear-gradient(120deg, #f0e6ff, #eef5ff 55%, #e7fbfb);
 color: #25194e;
}
.owner-operations h2 { font-size: clamp(1.25rem, 2.5vw, 1.65rem); margin: 0 0 6px; }
.owner-operations p { color: #1e293b; margin: 4px 0 0; }
.owner-operations-scope { font-weight: 700; }
#app:has(.owner-operations) .stats { gap: 12px; margin: 14px 0 22px; }
#app:has(.owner-operations) .stats .stat { min-width: 0; padding: 16px; border-radius: 14px; }
#app:has(.owner-operations) .stat > span:first-child { color: #172033; font-weight: 700; }
.owner-queue h2 { margin: 0; }
.owner-queue button.stat { text-align: start; width: 100%; }
.owner-queue button.stat:hover { box-shadow: 0 4px 12px #3022891f; }
.owner-queue button.stat:focus-visible { outline: 2px solid #4338ca; outline-offset: 3px; }
.owner-progress-grid {
 display: grid;
 grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
 gap: 14px;
 margin-bottom: 20px;
}
.owner-progress-grid > .card { margin: 0; }
.owner-progress-meter { display: flex; align-items: center; flex-wrap: wrap; gap: 16px; }
.owner-progress-meter p { margin: 0; }
.owner-progress-ring {
 display: grid;
 place-items: center;
 flex: 0 0 94px;
 aspect-ratio: 1;
 border-radius: 50%;
 background: radial-gradient(circle closest-side, #fff 79%, transparent 80%),
             conic-gradient(#6d28d9 var(--call-progress), #e5e7f2 0);
}
@media (max-width: 760px) {
 .owner-progress-grid { grid-template-columns: minmax(0, 1fr); }
}
/* The batch and its actions share a row. Both phases always get equal space. */
.owner-command-bar {
 display:grid; width:100%; grid-template-columns:minmax(0,1fr) auto;
 grid-template-areas:"batch actions" "phase phase"; gap:var(--paw-gap);
 align-items:center; padding:var(--paw-pad); border:1px solid var(--line);
 background:var(--surface); border-radius:var(--paw-radius);
}
.owner-command-bar .batch-selection { grid-area:batch; }
.owner-command-actions { grid-area:actions; display:flex; justify-content:flex-end; gap:8px; min-width:0; }
.owner-phase-switch { grid-area:phase; display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:8px; }
#teams .owner-phase-switch button { min-width:0; margin:0; line-height:1.3; }
#app .owner-filter-bar { padding:var(--paw-pad); border:1px solid var(--line); }
#app .owner-filter-bar .row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--paw-gap); }
.master-upload-format { margin-top: 12px; }
.master-upload-format summary { cursor: pointer; font-weight: 700; }
.master-upload-format .notice { margin-block: 10px 0; }
.master-review-badges { display: flex; flex-wrap: wrap; gap: 8px; margin: -8px 0 14px; }
.master-records-panel table th { background: #f0f5fb; color: #172033; }
.master-records-panel table tbody tr:nth-child(even) { background: #f8fbff; }
.master-records-panel .toolbar { flex-wrap: wrap; }
.master-records-panel .toolbar input { min-width: min(100%, 200px); }
.master-records-panel .toolbar select { max-width: 100%; }
.allocation-access-strip {
 display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
 gap: 14px 20px; padding: 14px 16px; margin-bottom: 20px; border: 1px solid #dbe5ef;
 border-radius: 12px; background: #fff;
}
.allocation-access-strip :is(.phase-access,.data-actions) { margin: 0; padding: 0; border: 0; box-shadow: none; background: none; align-items: center; }
.allocation-access-strip .data-actions p { margin: 4px 0 0; }
.allocation-workspace { display:block; margin-bottom:16px; }
.allocation-workspace [hidden] { display:none!important; }
.allocation-workspace :is(.allocation-roster,.allocation-participants) { min-width:0; }
.team-list-toolbar { display:flex; align-items:end; justify-content:space-between; gap:12px; margin-bottom:12px; }
.team-list-toolbar label { flex:1; max-width:420px; margin:0; }
.team-list-toolbar .team-create-row { margin:0; }
.allocation-roster .saved-team { margin:0; border:0; border-top:1px solid #e4e9ef; border-radius:0; background:white; }
.allocation-roster .saved-team>summary { display:flex; align-items:center; gap:12px; padding:12px 8px; cursor:pointer; background:#fff; border-radius:0; list-style:none; }
.allocation-roster .saved-team>summary::before { content:'▸'; color:#64748b; }
.allocation-roster .saved-team[open]>summary::before { content:'▾'; }
.allocation-leader-meta { display:flex; gap:10px; align-items:center; margin-left:auto; color:#64748b; font-size:12px; }
.allocation-head-row { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:8px; border-bottom:1px solid #e9edf3; }
.allocation-person-info { display:flex; flex-wrap:wrap; align-items:center; gap:8px 16px; min-width:0; }
.allocation-member-phone { color:#475569; font-variant-numeric:tabular-nums; }
.allocation-member-meta { font-size:12px; color:#64748b; }
.allocation-team-badge { font-size:12px; color:#64748b; }
.allocation-person-actions { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
.allocation-person-actions button { min-height:34px; white-space:nowrap; overflow-wrap:normal; padding:6px 10px; font-size:13px; }
.allocation-leader-actions { padding:6px 12px 10px; border-bottom:1px solid #e9edf3; }
.allocation-member-list { list-style:none; padding:0 12px 4px 30px; margin:0; }
.allocation-member-card { display:grid; grid-template-columns:minmax(160px,1fr) minmax(130px,.7fr) auto; align-items:center; gap:8px 16px; padding:10px 8px; margin:0; border:0; border-bottom:1px solid #edf0f4; border-radius:0; background:#fff; }
.allocation-member-card .allocation-person-info { display:grid; grid-template-columns:minmax(140px,1fr) minmax(120px,.7fr); }
.allocation-unlinked { margin-top:12px; border-top:1px solid #e4e9ef; padding:10px 8px; }
.allocation-unlinked h3 { margin:0 0 8px; }
.allocation-head-heading { margin:0; padding:10px 8px; }
.allocation-incharge { padding-top:10px; border-top:1px solid #e4e9ef; }
.allocation-participants .toolbar { flex-wrap:wrap; }
.allocation-participants table { min-width:46rem; }
.allocation-participants :is(th,td) { padding:9px 8px; }
@media(max-width:1000px){.allocation-member-card { grid-template-columns:minmax(0,1fr) auto; }.allocation-member-meta{grid-row:2}.allocation-member-card .allocation-person-actions{grid-column:2;grid-row:1 / span 2}.allocation-member-card .allocation-person-info { display:flex;flex-direction:column;align-items:flex-start;gap:3px; }}
@media(max-width:600px){.team-list-toolbar{align-items:stretch;flex-direction:column}.team-list-toolbar label{max-width:none}.allocation-member-list{padding-left:8px}.allocation-leader-meta{flex-wrap:wrap;justify-content:end;gap:4px}.allocation-member-card{gap:8px}.allocation-person-actions button{min-height:40px}.allocation-member-card .allocation-member-meta{grid-column:1}.allocation-leader-actions{padding-inline:8px}}
body:has(.owner-command-bar) main > header {
 display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px;
 margin-bottom: 12px; padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 12px; background: #fff;
}
body:has(.owner-command-bar) main > header > div:first-child { text-align: start; }
body:has(.owner-command-bar) main > header::after { display: none; }
body:has(.owner-command-bar) main > header h1 { font-size: clamp(1.05rem, 2vw, 1.4rem); margin: 0; }
body:has(.owner-command-bar) main > header .header-actions,
body:has(.owner-command-bar) #identity { display: flex; flex-wrap: wrap; flex-direction: row; align-items: center; gap: 8px; }
body:has(.paw-glass-login) {
 background: #d8eefb url('/paw-login-background.webp') center right / cover no-repeat fixed;
 color: #0b2638;
}
body:has(.paw-glass-login) aside[aria-label="PAW team"],
main:has(.paw-glass-login) > :is(header,.shortcut-guide,#teams),
#app > .auth-card:has(.paw-glass-login) > h2 { display: none; }
main:has(.paw-glass-login) { margin-inline: auto; padding-block: 0; }
main:has(.paw-glass-login) #app { display: flex; padding-block: 0; }
main:has(.paw-glass-login) > footer { color: #284b61; }
#app > .auth-card:has(.paw-glass-login) {
 width: 100%; display: flex; align-self: stretch; padding: 0; border: 0; background: transparent; box-shadow: none;
}
.paw-glass-login { width: 100%; display: flex; flex-direction: column; gap: 24px; }
.paw-glass-bar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-block: 20px; }
.paw-glass-brands, .paw-glass-actions { display: flex; align-items: center; gap: 8px; }
.paw-glass-bar img {
 display: block; width: clamp(108px, 15vw, 176px); height: 48px; object-fit: contain;
 padding: 5px 8px; border-radius: 10px; background: #fff;
}
.paw-glass-actions select { width: auto; }
.paw-glass-panel {
 width: min(100%, 440px); margin: auto; padding: clamp(20px, 5vw, 34px);
 border: 1px solid #fff; border-radius: 24px; backdrop-filter: blur(16px);
 background: #ffffffec; box-shadow: 0 16px 45px #08354d26;
}
.paw-glass-panel h1 { color: #08354d; text-align: center; margin: 0 0 20px; font-size: clamp(1.7rem, 5vw, 2.2rem); }
.paw-glass-panel label { color: #111827; font-size: .875rem; font-weight: 700; margin: 14px 0 5px; }
.paw-glass-login :is(input,select,button) {
 color: #111827; background: #f7fcff; border: 1px solid #8caec0;
 border-radius: 12px; margin: 0; min-height: 44px; font-size: 1rem;
}
.paw-glass-login :is(input,select,button):focus-visible { outline: 2px solid #006ea3; outline-offset: 2px; }
.paw-glass-password { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 8px; }
.paw-glass-panel [role="alert"] { color: #9c221d; margin: 10px 0; }
.paw-glass-panel [role="alert"]:empty { display: none; }
.paw-glass-panel button[type="submit"] {
 width: 100%; margin-top: 18px; border-radius: 999px;
 color: #fff; background: #065d85; border-color: #065d85; box-shadow: 0 6px 18px #006ea333;
}
@media (max-width: 560px) {
 .paw-glass-bar { justify-content: center; padding-block: 12px; }
 .paw-glass-login { gap: 12px; }
}
/* Rich PAW palette: colourful accents while keeping all important text dark and readable. */
:root {
  --ink: #172033;
  --muted: #475569;
  --background: #eef4fb;
  --surface: #ffffff;
  --surface-alt: #f7fbff;
  --line: #cbdcf2;
  --accent: #2563eb;
  --accent-dark: #1d4ed8;
  --accent-soft: #dbeafe;
  --violet: #7c3aed;
  --violet-soft: #ede9fe;
  --teal: #0f766e;
  --teal-soft: #ccfbf1;
  --orange: #c2410c;
  --orange-soft: #ffedd5;
  --pink: #be185d;
  --pink-soft: #fce7f3;
}
body { background: linear-gradient(135deg,#eef4fb 0%,#f7f5ff 52%,#effbf9 100%); color: var(--ink); }
main { background: transparent; }
main > header { border-bottom-color: #bfdbfe; }
main > header:after { content: ''; grid-column: 1 / -1; height: 3px; margin-top: -7px; border-radius: 4px; background: linear-gradient(90deg,var(--accent),var(--violet),var(--teal)); opacity: .9; }
.page-cfl-logo { box-shadow: 0 8px 20px #1d4ed82b; border: 1px solid #bfdbfe; }
/* Clear PAW brand lockup: the navy logo sits on a white plate so it stays readable
   against the dark sidebar on small installed-app windows as well as desktop. */
.brand { width: 100%; font-size: 0; letter-spacing: 0; min-height: 84px; }
.brand::before { content: ''; display: block; width: 100%; max-width: 214px; height: 84px; border-radius: 14px; background-color: #fff; background-image: url('/paw-sidebar-logo.webp'); background-position: center; background-repeat: no-repeat; background-size: 92% auto; box-shadow: 0 7px 18px #02061766; }
.brand strong { display: none; }
.mobilebrand { font-size: 0; letter-spacing: 0; min-height: 52px; }
.mobilebrand::before { content: ''; display: block; width: 178px; height: 52px; background: url('/paw-login-logo.webp') center/contain no-repeat; filter: drop-shadow(0 4px 8px #1d4ed833); }
aside[aria-label="PAW team"] { background: linear-gradient(160deg,#0b1730 0%,#172554 56%,#312e81 100%); }
aside .brand strong { background: linear-gradient(135deg,#2563eb,#7c3aed); box-shadow: 0 5px 14px #2563eb66; }
aside .nav button { border-radius: 10px; border: 1px solid transparent; border-left: 3px solid var(--nav-accent); background: var(--nav-bg); color: #f8fafc; }
aside .nav button small { color: #dbeafe; }
/* Every menu item has its own accent, while the active item remains unmistakable. */
aside .nav button:nth-child(1) { --nav-accent:#38bdf8; --nav-bg:#0c2e58; --nav-active:linear-gradient(90deg,#075985,#0369a1); }
aside .nav button:nth-child(2) { --nav-accent:#a78bfa; --nav-bg:#241950; --nav-active:linear-gradient(90deg,#6d28d9,#7c3aed); }
aside .nav button:nth-child(3) { --nav-accent:#2dd4bf; --nav-bg:#073c44; --nav-active:linear-gradient(90deg,#0f766e,#0d9488); }
aside .nav button:nth-child(4) { --nav-accent:#60a5fa; --nav-bg:#102e59; --nav-active:linear-gradient(90deg,#1d4ed8,#2563eb); }
aside .nav button:nth-child(5) { --nav-accent:#f472b6; --nav-bg:#4a173b; --nav-active:linear-gradient(90deg,#be185d,#db2777); }
aside .nav button:nth-child(6) { --nav-accent:#fbbf24; --nav-bg:#49300c; --nav-active:linear-gradient(90deg,#b45309,#d97706); }
aside .nav button:nth-child(7) { --nav-accent:#fb923c; --nav-bg:#4a2414; --nav-active:linear-gradient(90deg,#c2410c,#ea580c); }
aside .nav button:nth-child(8) { --nav-accent:#4ade80; --nav-bg:#103a2b; --nav-active:linear-gradient(90deg,#15803d,#16a34a); }
aside .nav button:nth-child(9) { --nav-accent:#c084fc; --nav-bg:#32165a; --nav-active:linear-gradient(90deg,#7e22ce,#9333ea); }
aside .nav button:nth-child(10) { --nav-accent:#f87171; --nav-bg:#491b2b; --nav-active:linear-gradient(90deg,#b91c1c,#dc2626); }
aside .nav button:nth-child(11) { --nav-accent:#22d3ee; --nav-bg:#0a3948; --nav-active:linear-gradient(90deg,#0e7490,#0891b2); }
aside .nav button:nth-child(12) { --nav-accent:#818cf8; --nav-bg:#20245b; --nav-active:linear-gradient(90deg,#4338ca,#4f46e5); }
aside .nav button:hover { background: var(--nav-active); border-color: var(--nav-accent); color:#fff; }
aside .nav button.active { background: var(--nav-active); border-color: var(--nav-accent); box-shadow: 0 5px 16px #02061766; color:#fff; }
/* Calm sidebar treatment: keep the menu unified instead of rainbow-colored. */
aside .nav button { --nav-accent:#60a5fa; --nav-bg:rgba(255,255,255,.055); --nav-active:#2563eb; background:var(--nav-bg); border-color:transparent; }
aside .nav button:nth-child(3n+2) { --nav-accent:#a5b4fc; }
aside .nav button:nth-child(3n) { --nav-accent:#5eead4; }
aside .nav button:hover { background:#213b63; border-color:#527bb8; }
aside .nav button.active { background:#2563eb; border-color:#93c5fd; box-shadow:0 5px 16px #02061766,inset 3px 0 0 #dbeafe; }
aside .nav button.active small { color:#e0edff; }
/* One consistent menu color: no red, yellow or green tile backgrounds. */
aside .nav button:nth-child(n) { --nav-accent:#60a5fa; --nav-bg:#1a2e4d; --nav-active:#2563eb; background:#1a2e4d; border-left-color:#60a5fa; }
aside .nav button:nth-child(n):hover { background:#213b63; border-color:#7fb4f5; }
aside .nav button:nth-child(n).active { background:#2563eb; border-color:#93c5fd; box-shadow:0 5px 16px #02061766,inset 3px 0 0 #dbeafe; }
.card,.stat { background: linear-gradient(145deg,var(--surface) 0%,var(--surface-alt) 100%); border-color: var(--line); box-shadow: 0 7px 22px #1e3a8a14; }
.card:hover { border-color: #93c5fd; box-shadow: 0 10px 26px #1e3a8a1c; }
.stat { overflow: hidden; position: relative; }
.stat:after { content:''; position:absolute; width:76px; height:76px; right:-24px; top:-28px; border-radius:50%; background:currentColor; opacity:.06; }
.stat.tone-blue,.card.tone-blue { background:linear-gradient(145deg,#eff6ff,#dbeafe)!important; border-color:#93c5fd!important; }
.stat.tone-purple,.card.tone-purple { background:linear-gradient(145deg,#f5f3ff,#ede9fe)!important; border-color:#c4b5fd!important; }
.stat.tone-indigo,.card.tone-indigo { background:linear-gradient(145deg,#eef2ff,#e0e7ff)!important; border-color:#a5b4fc!important; }
.stat.tone-green,.card.tone-green { background:linear-gradient(145deg,#f0fdf4,#dcfce7)!important; border-color:#86efac!important; }
.stat.tone-orange,.card.tone-orange { background:linear-gradient(145deg,#fff7ed,#ffedd5)!important; border-color:#fdba74!important; }
.stat.tone-amber,.card.tone-amber { background:linear-gradient(145deg,#fffbeb,#fef3c7)!important; border-color:#fcd34d!important; }
.stat.tone-rose,.card.tone-rose { background:linear-gradient(145deg,#fff1f2,#ffe4e6)!important; border-color:#fda4af!important; }
.stat.tone-slate,.card.tone-slate { background:linear-gradient(145deg,#f8fafc,#e2e8f0)!important; border-color:#cbd5e1!important; }
.stat strong { color: var(--ink); }
button { background: linear-gradient(135deg,#2563eb,#1d4ed8); border: 1px solid #1d4ed8; }
button:hover { background: linear-gradient(135deg,#1d4ed8,#4338ca); transform: translateY(-1px); }
button.ghost { background: #fff; border-color: #93c5fd; color: #1d4ed8; }
button.ghost:hover { background: #eff6ff; border-color: #2563eb; }
.teams button { background: #fff; border-color: #bfdbfe; }
.teams button:nth-child(2n).active { background: linear-gradient(135deg,#7c3aed,#6366f1); border-color:#6d28d9; }
.teams button:nth-child(2n+1).active { background: linear-gradient(135deg,#0f766e,#0891b2); border-color:#0f766e; }
.teams button.active { color:#fff; }
input,select,textarea { background:#fff; border-color:#bfd5ee; }
input:hover,select:hover,textarea:hover { border-color:#60a5fa; }
th { background: linear-gradient(90deg,#dbeafe,#ede9fe); border-bottom-color:#93c5fd; }
tbody tr:nth-child(even) { background:#f8fbff; }
.tablewrap tbody tr:hover { background:#e0f2fe; }
.notice { background:linear-gradient(90deg,#eff6ff,#f5f3ff); border-left-color:#4f46e5; box-shadow:0 4px 12px #4f46e51a; }
.calling-sheet-header { background:linear-gradient(135deg,#dbeafe,#ede9fe 55%,#ccfbf1); border-color:#93c5fd; box-shadow:0 5px 16px #2563eb1c; }
.language-picker { background:linear-gradient(90deg,#dbeafe,#ede9fe); border:1px solid #bfdbfe; }
.progress { background:#e2e8f0; }
.progress div { background:linear-gradient(90deg,#2563eb,#7c3aed,#0f766e); }
.circle { background:linear-gradient(135deg,#dbeafe,#ede9fe); color:#3730a3; }
.step { border-top-color:#bfdbfe; }
.step:nth-child(2n) { border-top-color:#a78bfa; }
.step:nth-child(3n) { border-top-color:#2dd4bf; }
.hierarchy-leader { border-left-color:#7c3aed; }
.hierarchy-member > summary { background:linear-gradient(90deg,#eff6ff,#f5f3ff); }
.outcome-box { background:#fff; box-shadow:0 4px 12px #1e3a8a12; }
.roles-hero { background:linear-gradient(135deg,#172554,#4338ca 56%,#0f766e)!important; }
.roles-heads { background:linear-gradient(135deg,#eff6ff,#ecfeff)!important; border-color:#93c5fd!important; }
.roles-leader-title { background:linear-gradient(90deg,#f5f3ff,#eff6ff)!important; }
.roles-avatar { background:linear-gradient(135deg,#dbeafe,#ccfbf1); color:#1e40af; }
.phase-access-item { background:linear-gradient(90deg,#eff6ff,#f5f3ff); border:1px solid #bfdbfe; }
.calling-import-list li { background:linear-gradient(145deg,#fff,#eff6ff); border-color:#bfdbfe; }
.calling-import-history > summary { background:linear-gradient(90deg,#fff,#eff6ff); border-color:#93c5fd; }
.calling-import-history-body { background:linear-gradient(145deg,#fff,#f5f3ff); border-color:#c4b5fd; }
dialog { background:linear-gradient(145deg,#fff,#f8fbff); border:1px solid #bfdbfe; }
.close { background:#fee2e2; color:#991b1b; }
#toast { background:linear-gradient(135deg,#172554,#4338ca); box-shadow:0 8px 24px #17255455; }
.file-download { background:#ecfeff; border-color:#5eead4; color:#0f766e; }
.file-download:hover { background:#ccfbf1; }
@media (max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) {
  .brand { min-height: 74px; }
  .brand::before { width: 100%; max-width: 182px; height: 74px; background-size: 92% auto; }
  main { --workspace-gutter: clamp(12px, 3.5vw, 24px); }
  main > header { grid-template-columns: minmax(0,1fr); }
  main > header > div:first-child,main > header .header-actions { grid-column: 1; }
  main > header .header-actions { justify-self: center; align-items: center; }
  main > header .header-actions .identity { text-align: center; }
}
.brand::before { background-size: contain; }
aside #navigationLanguage .language-picker {
 display:grid; gap:7px; padding:10px 12px; margin:0 0 14px;
 color:#112542; background:#e8f2ff; border:2px solid #8fbaff; box-shadow:0 2px 8px #102c3d33;
}
.language-label { font-size:.88rem; font-weight:800; }
aside #navigationLanguage .language-picker select {
 width:100%; min-height:42px; margin:0; padding:6px 10px; color:#0f294a; background:#fff;
 border:1px solid #789cc8; border-radius:8px; font-weight:750;
}
.batch-picker { display:grid; gap:3px; color:#203653; font-weight:750; }
.batch-picker select { min-height:42px; min-width:9rem; font-weight:750; border:1px solid #809fca; }
.batch-picker select:focus-visible,.language-picker select:focus-visible,.session-action:focus-visible { outline:3px solid #2780f5; outline-offset:2px; }
.batch-manager-row { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px 16px; padding:14px 0; border-bottom:1px solid #bccbdc; }
.batch-manager-row small { display:table; font-weight:750; margin-top:4px; padding:2px 8px; border-radius:20px; background:#e7edf4; color:#2a3b52; }
.paw-login-language { display:grid; gap:4px; margin:0; font-weight:750; }
.paw-login-language select { min-height:42px; margin:0; }
.session-summary { display:grid; gap:2px; }
.identity:has(.session-action) { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
.session-action { display:inline-flex; align-items:center; justify-content:center; min-height:44px; padding:8px 16px; border-radius:8px; background:#124a9c; color:#fff; font-weight:800; text-decoration:none; white-space:nowrap; }
.session-action:hover { background:#0a3a7c; color:#fff; }
#pawGlassForm button[type="submit"],.auth-card button[type="submit"] { min-height:46px; font-weight:800; }
@media(max-width:760px) {
 aside #navigationLanguage .language-picker { grid-template-columns: minmax(0,1fr) minmax(0,1.6fr); align-items:center; margin:6px 0; }
 .batch-picker select { max-width:70vw; }
}
/* Coach For Life brand and workspace controls */
:root {
 --cfl-blue: #0077c8;
 --cfl-blue-dark: #005a9e;
 --cfl-blue-soft: #e0f2fe;
 --cfl-lime: #84bd00;
 --cfl-lime-soft: #f2fbe0;
 --cfl-navy: #0b2545;
 --accent: var(--cfl-blue-dark);
 --accent-soft: var(--cfl-blue-soft);
 --sidebar-width: 248px;
}
body {
 background: radial-gradient(circle at 15% 10%, #e0f2fe, #f0f7ff 48%, #f4fbe8);
 font-family: Arial, "Noto Sans Gujarati", "Noto Sans Devanagari", "Nirmala UI", sans-serif;
}
body:has(.paw-glass-login) {
 background: #d8eefb url('/paw-login-background.webp') center right / cover no-repeat fixed;
}
aside[aria-label="PAW team"], body:has(.allocation-command-bar) aside[aria-label="PAW team"] {
 background: linear-gradient(180deg, #081c36, var(--cfl-navy) 55%, #0f3460);
 border-color: #334b66;
}
aside .brand {
 width: 100%;
 min-height: 0;
 margin: 0;
 padding: 6px 10px;
 background: #fff;
 border: 2px solid var(--cfl-lime);
 border-radius: 14px;
}
aside .brand::before { height: 60px; max-width: 100%; box-shadow: none; }
aside .nav button:nth-child(n), body:has(.owner-command-bar) aside .nav button:nth-child(n) {
 min-height: 48px;
 background: #ffffff0f;
 color: #e2e8f0;
 border: 1px solid #ffffff24;
 border-left: 4px solid transparent;
 border-radius: 12px;
}
aside .nav button small { color: #c5d4e6; }
aside .nav button:nth-child(n):hover, body:has(.owner-command-bar) aside .nav button:nth-child(n):hover {
 background: #0077c856;
 border-color: #84bd0090;
}
aside .nav button:nth-child(n).active, body:has(.owner-command-bar) aside .nav button:nth-child(n).active {
 background: var(--cfl-lime);
 color: var(--cfl-navy);
 border-color: #bef264;
 border-left-color: #fff;
 box-shadow: none;
}
aside .nav button.active small { color: var(--cfl-navy); }
main { --workspace-width: 100%; --workspace-gutter: clamp(14px, 2vw, 28px); }
main > header, body:has(.owner-command-bar) main > header {
 display: flex;
 flex-wrap: wrap;
 align-items: center;
 justify-content: space-between;
 gap: 12px 16px;
 background: #fff;
 border: 1px solid #bae6fd;
 border-radius: 16px;
 padding: 12px 18px;
 box-shadow: 0 6px 24px #0077c814;
}
main > header::after { display: none; }
main > header > div:first-child { flex: 1 1 16rem; text-align: start; }
main > header h1 { margin: 0; font-size: clamp(1.25rem, 2.2vw, 1.65rem); }
main > header .header-actions, body:has(.owner-command-bar) main > header .header-actions {
 flex-direction: row;
 flex-wrap: wrap;
 align-items: center;
 justify-content: flex-end;
 gap: 10px;
}
main > header .identity:has(.session-action) {
 background: #f8fafc;
 border: 1px solid var(--line);
 border-radius: 12px;
 padding: 4px 8px;
 text-align: start;
}
#headerLanguageSlot .cfl-lang-highlight, aside #navigationLanguage .cfl-lang-highlight {
 display: flex;
 align-items: center;
 gap: 8px;
 min-height: 46px;
 margin: 0;
 padding: 5px 10px;
 border: 2px solid var(--cfl-lime);
 border-radius: 999px;
 background: linear-gradient(135deg, var(--cfl-lime-soft), var(--cfl-blue-soft));
 color: var(--cfl-navy);
 box-shadow: 0 3px 12px #84bd0033;
}
#headerLanguageSlot .cfl-lang-highlight select, aside #navigationLanguage .cfl-lang-highlight select {
 width: auto;
 min-height: 34px;
 margin: 0;
 margin-inline-start: auto;
 padding: 2px 8px;
 background: #fff;
 color: var(--cfl-blue-dark);
 border: 1px solid #8cb8d5;
 border-radius: 8px;
 font-weight: 750;
}
.lang-globe { font-size: 1.1rem; line-height: 1; }
.session-action.cfl-logout-btn { gap: 6px; background: #b91c1c; color: #fff; }
.session-action.cfl-logout-btn:hover { background: #991b1b; }
button.global-refresh { min-height: 46px; color: var(--cfl-blue-dark)!important; }
:is(main,dialog) form button[type="submit"]:not(.ghost,.close,:disabled) {
 min-height: 46px;
 background: var(--cfl-blue-dark);
 border-color: var(--cfl-blue-dark);
 color: #fff;
}
:is(main,dialog) form button[type="submit"]:not(.ghost,.close,:disabled):hover { background: var(--cfl-navy); }

.batch-picker {
 display: flex;
 align-items: center;
 gap: 8px;
 min-height: 48px;
 padding: 4px 10px;
 border: 2px solid var(--cfl-blue);
 border-radius: 12px;
 background: #f0f9ff;
 color: var(--cfl-navy);
}
.batch-picker select { min-width: 0; min-height: 36px; margin: 0; background: #fff; color: var(--cfl-blue-dark); }
#teams .master-command-bar .master-upload-button:not(:disabled) { background: var(--cfl-lime); border-color: #668d00; color: var(--cfl-navy); }
#teams .owner-phase-switch button.active { background: var(--cfl-blue-dark); color: #fff; }
#app .card, #app .stat { border-radius: 16px; }
#app .stat[class*="tone-"] { border-top: 4px solid var(--cfl-blue)!important; }
#app .stat[class*="tone-"]:nth-child(even) { border-top-color: var(--cfl-lime)!important; }
#app thead th, #app .allocation-participants thead th { background: var(--cfl-blue-soft); color: var(--cfl-navy); }
#headerLanguageSlot { display: none; }
@media (width > 760px) {
 aside .app-navigation::after {
  content: "";
  display: block;
  height: 42px;
  margin: 8px 0 12px;
  border-radius: 10px;
  background: #fff url('/coach-for-life-logo.png') center / auto 80% no-repeat;
 }
 .page-cfl-logo, aside #navigationLanguage { display: none; }
 #headerLanguageSlot { display: block; }
}
@media (max-width: 760px), (max-width: 960px) and (max-height: 540px) and (orientation: landscape) {
 aside[aria-label="PAW team"] { width: 100%; }
 aside .app-navigation::after, body:has(.owner-command-bar) aside .app-navigation::after { display: none; }
 #headerLanguageSlot { display: none; }
 aside #navigationLanguage, .page-cfl-logo, body:has(.owner-command-bar) .page-cfl-logo { display: block; }
 aside .brand { width: auto; flex: 1 1 auto; }
 aside .brand::before { height: 36px; width: 140px; }
 aside .nav-toggle { background: var(--cfl-lime); color: var(--cfl-navy); }
 main { margin-inline-start: 0; }
 main > header .header-actions, body:has(.owner-command-bar) main > header .header-actions {
  width: 100%;
  justify-content: space-between;
 }
 .batch-picker { max-width: 100%; }
}
.desk-dial-link {
 display: inline-flex;
 align-items: center;
 justify-content: center;
 min-height: 44px;
 padding: 8px 14px;
 border-radius: 9px;
 background: #005a9e;
 color: #fff;
 font-weight: 750;
 text-decoration: none;
}
.desk-dial-link:hover { background: #0b2545; color: #fff; }
.desk-dial-link:focus-visible { outline: 3px solid #2780f5; outline-offset: 2px; }
#modal > .desk-dial-link { margin-bottom: 12px; }
.batch-selection { display:flex; flex-wrap:wrap; align-items:center; gap:6px; min-width:0; }
.batch-picker.batch-is-active,.batch-access-toggle.batch-is-active {
 background:#e8f7ed; border:1px solid #4f9364; color:#164d32;
}
.batch-picker.batch-is-off,.batch-access-toggle.batch-is-off {
 background:#fff0ef; border:1px solid #c57070; color:#8a1f26;
}
.batch-access-toggle {
 display:inline-flex; gap:7px; align-items:center; min-height:44px;
 padding:5px 9px; white-space:nowrap;
}
.batch-access-toggle span { font-size:.8rem; text-decoration:underline; }
.batch-access-toggle:focus-visible { outline:3px solid #2780f5; outline-offset:2px; }
.daily-post-actions { margin-top:auto; }
.daily-posts-heading { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px 24px; flex-wrap: wrap; margin-bottom: 20px; }
.daily-posts-heading h2 { margin: 0; font-size: clamp(23px, 3vw, 32px); }
.daily-posts-heading p { margin: 6px 0 0; color: #425673; }
.daily-posts-heading time { color: #425673; font-size: .9rem; font-weight: 600; }
.daily-posts-options { display: grid; justify-items: start; gap: 8px; }
.daily-post-languages { display: flex; flex-wrap: wrap; gap: 5px; padding: 4px; border: 1px solid #c8d8e7; border-radius: 12px; background: #f6fbff; }
.daily-post-languages button { padding: 6px 12px; min-height: 44px; font-size: .94rem; }
.daily-post-languages button[aria-pressed="true"] { background: #17486c; color: #fff; border-color: #17486c; }
.daily-posts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 245px), 1fr)); gap: 18px; align-items: start; }
.daily-posts .daily-design-label { text-align:center; padding:10px; background:#0e3a5d; color:white; font-size:13px; font-weight:700; }
.daily-post-card.card { min-width: 0; margin: 0; padding: 0; overflow: hidden; }
.daily-post-card canvas { display: block; width: 100%; height: auto; aspect-ratio: 4 / 5; background: #eff5fa; }
.daily-post-card-body { display: grid; row-gap: 10px; padding: 15px; }
.daily-post-card-body h3 { margin: 0; }
.daily-post-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.daily-post-actions button[data-download] { min-height: 44px; width: 100%; background: #1976a5; color: white; }
.daily-post-actions button[data-download]:hover { background: #0e3a5d; }
.daily-post-message:empty { display: none; }
/* PAW workspace theme based on the supplied redesign v2. */
body:has(.session-summary) {
 --cfl-navy: #143b5c;
 --cfl-blue: #1b5a87;
 --cfl-blue-dark: #134466;
 --cfl-blue-soft: #eaf2f8;
 --cfl-lime: #a6d63a;
 --cfl-lime-soft: #f1f8de;
 --cfl-danger: #a62626;
 --surface: #fff;
 --surface-alt: #f7fafc;
 --ink: #102a43;
 --muted: #526a80;
 --line: #d5e2ec;
 --accent: var(--cfl-blue);
 --accent-dark: var(--cfl-blue-dark);
 --accent-soft: var(--cfl-blue-soft);
 --sidebar-width: 216px;
 --paw-gap: 12px;
 --paw-pad: 14px;
 --paw-radius: 10px;
 --control-height: 38px;
 background: #f5f7fa;
}
body:has(.session-summary) aside[aria-label="PAW team"] {
 background: var(--cfl-navy);
 border-color: #1f4d73;
}
body:has(.session-summary) aside .brand {
 border: 1px solid var(--line);
 border-radius: 10px;
}
body:has(.session-summary) main > header {
 gap: 12px 18px;
 padding: 13px 20px;
 border-color: var(--line);
 border-radius: 14px;
 box-shadow: 0 1px 3px #143b5c14;
}
body:has(.session-summary) main > header h1 { color: var(--cfl-navy); }
body:has(.session-summary) #identity {
 display: flex;
 align-items: center;
 gap: 9px;
 min-width: 0;
 padding: 5px 10px;
 border: 1px solid var(--line);
 border-radius: 10px;
 background: #f1f6fa;
 text-align: start;
}
.session-avatar {
 display: grid;
 flex: 0 0 34px;
 width: 34px;
 height: 34px;
 place-items: center;
 border-radius: 50%;
 color: #fff;
 background: #143b5c;
 font-size: .79rem;
 font-weight: 800;
}
.session-summary > span { font-size: .77rem; color: var(--muted); }
#sidebarSessionAction { display: none; }
body:has(.session-summary) #headerLanguageSlot .cfl-lang-highlight,
body:has(.session-summary) aside #navigationLanguage .cfl-lang-highlight {
 border: 1px solid #58b99d;
 color: #246b56;
 background: #ebf8f4;
 box-shadow: none;
}
body:has(.session-summary) #headerLanguageSlot .cfl-lang-highlight select,
body:has(.session-summary) aside #navigationLanguage .cfl-lang-highlight select {
 border-color: transparent;
 color: #246b56;
 background: transparent;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) :is(button,.file-download,.desk-dial-link),
body:has(.session-summary) #globalRefresh {
 min-height: var(--control-height);
 padding: 7px 12px;
 border-radius: 7px;
 font-weight: 700;
 box-shadow: none;
 transform: none;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) button:not(.ghost,.close,.danger,.active):enabled,
body:has(.session-summary) :is(.desk-dial-link,.file-download) {
 background: var(--cfl-blue);
 border-color: var(--cfl-blue);
 color: #fff;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) button:not(.ghost,.close,.danger,.active):enabled:hover,
body:has(.session-summary) :is(.desk-dial-link,.file-download):hover {
 background: var(--cfl-blue-dark);
 border-color: var(--cfl-blue-dark);
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) button.ghost:not(.danger,.active,.close,.batch-access-toggle),
body:has(.session-summary) #globalRefresh {
 background: #fff;
 border-color: var(--line) !important;
 color: var(--cfl-navy) !important;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) button.ghost:not(.danger,.active,.close,.batch-access-toggle):enabled:hover,
body:has(.session-summary) #globalRefresh:hover {
 background: var(--cfl-blue-soft);
 border-color: var(--cfl-blue) !important;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) button:disabled {
 opacity: .58;
 transform: none;
 cursor: not-allowed;
}
body:has(.session-summary) #teams .master-upload-button:not(:disabled),
body:has(.session-summary) #app .allocation-access-strip .data-actions > button:not(.ghost):enabled {
 color: #0f2537;
 background: var(--cfl-lime);
 border-color: #8cb82a;
}
body:has(.session-summary) #teams .master-upload-button:not(:disabled):hover,
body:has(.session-summary) #app .allocation-access-strip .data-actions > button:not(.ghost):enabled:hover {
 color: #0f2537;
 background: #91c22b;
 border-color: #719d14;
}
body:has(.session-summary) #teams .owner-phase-switch > button:not(.active),
body:has(.session-summary) #teams.teams > button:not(.active) {
 background: #fff;
 border-color: var(--line);
 color: var(--cfl-navy);
}
body:has(.session-summary) #teams .owner-phase-switch > button:not(.active):enabled:hover,
body:has(.session-summary) #teams.teams > button:not(.active):enabled:hover {
 background: var(--cfl-blue-soft);
 border-color: var(--cfl-blue);
 color: var(--cfl-blue-dark);
}
body:has(.session-summary) #teams .owner-phase-switch > button.active,
body:has(.session-summary) #teams.teams > button.active,
body:has(.session-summary) #app .daily-post-languages button[aria-pressed="true"] {
 background: var(--cfl-navy);
 border-color: var(--cfl-navy);
 color: #fff !important;
}
body:has(.session-summary) .session-action.cfl-logout-btn { background: var(--cfl-danger); color: #fff; }
body:has(.session-summary) .session-action.cfl-logout-btn:hover { background: #8c1d1d; }
body:has(.session-summary) :is(#app .card,#app .stat,.batch-toolbar,.data-actions,.owner-filter-bar,.calling-sheet-header,#modal) {
 border-radius: var(--paw-radius);
 border: 1px solid var(--line);
 box-shadow: none;
}
body:has(.session-summary) :is(#app .card:not([class*="tone-"]),#app .stat,#modal,.data-actions,.batch-toolbar,.owner-filter-bar) {
 background: var(--surface);
}
body:has(.session-summary) #app .stat[class*="tone-"] {
 background: var(--surface) !important;
 border: 1px solid var(--line) !important;
}
body:has(.session-summary) #app .stat::after { content: none; }
body:has(.session-summary) #app .stat strong { font-size: clamp(1.5rem, 2.4vw, 1.85rem); }
body:has(.session-summary) #app :is(thead th,.allocation-participants thead th) {
 background: #f4f8fb;
 border-bottom-color: var(--line);
 color: var(--cfl-navy);
}
body:has(.session-summary) #app tbody td { border-bottom-color: var(--line); }
body:has(.session-summary) #app .tablewrap tbody tr:hover { background: #eef5fa; }
body:has(.session-summary) :is(#app,#controls,#teams,#modal) :is(input,select,textarea):not([type="checkbox"],[type="radio"]) {
 border-color: var(--line);
 border-radius: 10px;
}
body:has(.session-summary) :is(#app,#controls,#teams,#modal) :is(input,select,textarea):focus {
 border-color: var(--cfl-blue);
 box-shadow: 0 0 0 3px #1b5a871f;
}
body:has(.session-summary) #app .daily-post-card { padding: 13px; }
body:has(.session-summary) #app .daily-post-card canvas { border-radius: 10px; }
body:has(.session-summary) #app .daily-post-card-body { padding: 11px 0 0; }
body:has(.session-summary) #app .daily-post-actions [data-download]:enabled {
 width: 100%;
 background: var(--cfl-blue);
 border-color: var(--cfl-blue) !important;
 color: #fff !important;
}
body:has(.session-summary) #app .daily-post-actions [data-download]:enabled:hover { background: var(--cfl-blue-dark) !important; }
body:has(.session-summary) #app .owner-operations {
 padding:var(--paw-pad); border-radius:var(--paw-radius); background:var(--surface);
 border-color: var(--line);
}
body:has(.session-summary) #app .next-paw-banner {
 background: linear-gradient(90deg, var(--cfl-navy), var(--cfl-blue)) !important;
 border-color: var(--cfl-navy) !important;
 color: #fff !important;
}
body:has(.session-summary) #app .next-paw-banner > :is(h2,p,strong,a) { color: #fff; }
.role-progress { margin:12px 0 }
.call-graphs { display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px 24px }
.call-bar { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 10px;margin:9px 0;font-size:14px;overflow-wrap:anywhere }
.call-bar div { grid-column:1/-1;background:#e5ecf3;height:9px;border-radius:8px;overflow:hidden }
.call-bar i { display:block;height:100%;border-radius:inherit }
.paw-guide-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 225px), 1fr)); gap: 14px; margin-top: 16px; }
.paw-guide-item { padding: 15px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface-alt); }
.paw-guide-item > h3 { margin: 0 0 8px; }
.paw-guide-item > p { margin: 0 0 12px; line-height:1.55; flex:1 }
.paw-guide-item { display:flex; flex-direction:column; align-items:flex-start }
@media (min-width: 901px) and (min-height: 541px) {
 body:has(.session-summary) aside[aria-label="PAW team"] { display: flex; flex-direction: column; }
 body:has(.session-summary) aside .app-navigation { flex: none; }
 body:has(.session-summary) aside #nav { flex: 1 1 auto; overflow-y: auto; min-height: 0; }
 body:has(.session-summary) aside .asidefoot { flex: none; padding: 12px 0 0; border-top: 1px solid #ffffff29; color: #e2eef7; }
 body:has(.session-summary) #sidebarSessionAction:not(:empty) { display: block; margin-top: 6px; padding-bottom: 4px; }
 body:has(.session-summary) #sidebarSessionAction .session-action { width: 100%; }
 body:has(#sidebarSessionAction:not(:empty)) #identity > .session-action { display: none; }
}
@media (max-width: 900px), (max-height: 540px) {
 #sidebarSessionAction { display: none; }
 body:has(.session-summary) main > header { padding: 12px 14px; }
}

body:has(.session-summary) :is(#app,#modal) button.danger {
 background: #a62626; border: 1px solid #a62626; color: #fff;
}
body:has(.session-summary) :is(#app,#modal) button.danger.ghost { background: #fdf2f2; color: #a62626; }
body:has(.session-summary) :is(#app,#modal) button.danger:enabled:hover { background: #8c1d1d; color: #fff; }
.calling-staff-row { display:flex; justify-content:center; align-items:baseline; flex-wrap:wrap; gap:0 6px; margin-top:6px; }
.calling-staff-phone { display:inline-block; margin-inline-start:.3em; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
.calling-staff-missing { color:var(--muted); }
/* Supplied redesign-v2 typography and spacing; applies only after sign-in. */
body:has(.session-summary) {
 font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Gujarati", "Noto Sans Devanagari", "Nirmala UI", sans-serif;
 font-size: 14px;
 line-height: 1.5;
 letter-spacing: normal;
}

body:has(.session-summary) aside .nav { gap:3px; align-content:start; }
body:has(.session-summary) main > header h1 { font-size: 20px; letter-spacing: normal; }
body:has(.session-summary) :is(#app,#teams,#controls) h2 { color: var(--cfl-navy); }
body:has(.session-summary) #app :is(.card,.stat) { padding: var(--paw-pad); }
body:has(.session-summary) #app .stat strong { font-size: 24px; line-height: 1.2; }
body:has(.session-summary) #app table th { padding: 10px 12px; font-size: 12.5px; }
body:has(.session-summary) #app table td { padding: 10px 12px; font-size: 13.5px; }
body:has(.session-summary) #app .daily-posts-grid { gap: var(--paw-gap); align-items:stretch; }
body:has(.session-summary) #app .daily-post-card { display:flex; flex-direction:column; }
body:has(.session-summary) #app .daily-post-card-body { padding: 12px 0 0; display:flex; flex:1; flex-direction:column; }
body:has(.session-summary) #app .daily-post-card-body h3 { font-size: 17px; line-height: 1.35; }
body:has(.session-summary) :is(#headerLanguageSlot,#navigationLanguage) .cfl-lang-highlight { font-size: 13px; }
@media (max-width: 900px) {

 body:has(.session-summary) { --paw-pad:12px; --paw-gap:10px; }
}
@media (prefers-reduced-motion: reduce) {
 body:has(.session-summary) :is(button,a,input,select,textarea) { transition: none; }
}


/* Compact workspace: one hierarchy, flat lists, secondary actions disclosed on demand. */
:root{--paw-gap:12px;--paw-pad:14px;--paw-radius:10px;--control-height:38px}
body:not(:has(.paw-glass-login)){background:#f5f7fa;font-size:14px;line-height:1.45}
body:has(.session-summary) main{--workspace-gutter:clamp(12px,1.6vw,22px);padding:var(--workspace-gutter)}
body:not(:has(.paw-glass-login)) :is(.card,.stat){border-radius:var(--paw-radius);box-shadow:none;padding:14px;background:#fff;border-color:#dfe5ec}
body:not(:has(.paw-glass-login)) h1{font-size:20px;line-height:1.3}
body:not(:has(.paw-glass-login)) h2{font-size:16px;margin:0 0 12px}
body:not(:has(.paw-glass-login)) h3{font-size:14px}
body:not(:has(.paw-glass-login)) p{line-height:1.5;margin-block:8px}
body:not(:has(.paw-glass-login)) :is(button,input,select){min-height:36px;border-radius:7px;padding:7px 11px;font-size:13px}
body:not(:has(.paw-glass-login)) button{white-space:normal;overflow-wrap:normal}
body:has(.session-summary) form label{margin-bottom:10px}
body:not(:has(.paw-glass-login)) .notice{padding:10px 12px;margin-bottom:12px;line-height:1.5}
body:has(.session-summary) main>header{padding:10px var(--paw-pad);margin-bottom:var(--paw-gap);border-color:#dfe5ec;border-radius:10px;box-shadow:none}
body:not(:has(.paw-glass-login)) .stats{gap:10px;margin:12px 0}
body:not(:has(.paw-glass-login)) .stat strong{font-size:26px;margin:6px 0}
body:not(:has(.paw-glass-login)) .pill{padding:3px 8px;font-size:11px}
body:not(:has(.paw-glass-login)) .toolbar{gap:8px;margin-block:8px}
body:not(:has(.paw-glass-login)) aside{padding:14px 12px}
body:has(.session-summary) aside #nav { grid-auto-rows:max-content; }
body:has(.session-summary) aside #nav button {
 display:grid; grid-template-columns:16px minmax(0,1fr); align-items:center; gap:9px;
 min-height:36px; padding:7px 9px; background:transparent; border:0; border-radius:7px;
 line-height:1.35; font-size:13px; font-weight:500; text-align:start; color:#e2eef7;
}
body:has(.session-summary) aside #nav button:hover { background:#235479; }
body:has(.session-summary) aside #nav button.active { background:var(--cfl-lime); color:#102a43; font-weight:700; }
body:has(.session-summary) aside #nav button span { color:inherit; overflow-wrap:anywhere; }
aside .brand{border-radius:9px;padding:4px 8px}
aside .brand::before{height:48px}
.allocation-access-strip{padding:0 0 10px;margin-bottom:12px;border:0;border-bottom:1px solid #dfe5ec;border-radius:0;background:transparent;gap:10px}
.workspace-tabs{display:flex;gap:4px}
body:has(.session-summary) #app .workspace-tabs [role=tab]{border:0;background:transparent!important;color:#64748b!important;box-shadow:none}
body:has(.session-summary) #app .workspace-tabs [role=tab][aria-selected=true]{background:#174866!important;color:white!important;font-weight:700}
.workspace-tabs span{color:#143b5c;font-size:11px;padding:1px 5px;border-radius:4px;background:#d6e1ee;margin-left:3px}
.action-menu{position:relative;display:inline-block;max-width:100%}
.action-menu>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:5px;padding:7px 10px;min-height:var(--control-height);border:1px solid #dfe5ec;border-radius:7px;background:white;color:#334155;white-space:nowrap;font-size:13px;font-weight:600}
.action-menu>summary::after{content:'⌄';margin-left:4px;color:#64748b}
.action-menu-items{position:absolute;right:0;top:calc(100% + 5px);min-width:190px;max-width:min(340px,calc(100vw - 32px));padding:6px;border:1px solid #dfe5ec;border-radius:9px;background:white;box-shadow:0 8px 24px #10273c1a;z-index:30}
.action-menu-items>button,.action-menu-items>.staff-share-button{display:block;width:100%;text-align:left;white-space:normal!important;border:0!important;background:white!important;color:#334155!important;box-shadow:none!important;margin:0!important}
.action-menu-items>button:hover{background:#f0f4f8!important}
.action-menu-items>.allocation-remove,.action-menu-items>.danger{color:#a32424!important}
.action-menu-items .card{padding:6px!important;border:0!important}

.action-menu summary:focus-visible,button:focus-visible{outline:3px solid #78a9d2;outline-offset:2px}
.cfl-sync-compact.card{padding:0 12px;margin-bottom:12px}
.cfl-sync-compact>details>summary{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;cursor:pointer;padding:10px 0;color:#334155;font-size:13px}
.cfl-sync-compact>details>summary>span{font-size:12px;color:#64748b}
.cfl-sync-compact .sync-body{padding:0 0 10px}
#savedTeamBoard .allocation-member-card .pill{padding:2px 7px}
#savedTeamBoard .allocation-person-actions{justify-content:flex-end}
#savedTeamBoard.card{padding:12px;box-shadow:none;border:1px solid #dfe5ec}
body:has(.session-summary) #app .team-list-toolbar .team-create-row>button{background:#174866!important;color:white!important;border-color:#174866;box-shadow:none}
#modal{border-radius:12px;padding:18px;box-shadow:0 12px 48px #12283d33}
#modal .card{padding:12px!important;margin-block:10px!important}
#modal input:not([type=checkbox]):not([type=radio]),#modal select{min-height:38px}
#modal .tablewrap{max-width:100%}
#modal:has(#teamDraftRows) { width:min(1100px,calc(100% - 24px)); max-width:1100px; }
#teamDraftRows table { min-width:780px; }
#teamDraftRows table input { min-width:130px; }
#teamDraftRows table select { min-width:110px; }

/* Use the available workspace, including when the sidebar switches to top navigation. */
body:has(.session-summary) main { container: workspace / inline-size; }
body:has(.session-summary) :is(#app,#teams,#controls,#modal) :is(input,select):not([type=checkbox],[type=radio],[type=hidden]) {
 min-width:0; min-height:var(--control-height); max-width:100%; border-radius:7px; line-height:1.35;
}
body:has(.session-summary) :is(#app,#teams,#controls,#modal) :is(input[type=checkbox],input[type=radio]) {
 display:inline-block; width:16px; height:16px; min-height:0; padding:0; margin:0 4px 0 0; vertical-align:middle;
}
body:has(.session-summary) :is(#app,#teams,#controls,#modal) button { line-height:1.35; }
body:has(.session-summary) main > header .header-actions { gap:8px; }
body:has(.session-summary) :is(#headerLanguageSlot,#navigationLanguage) .cfl-lang-highlight,
body:has(.session-summary) #identity {
 min-height:var(--control-height); margin:0; padding:3px 9px; border-radius:7px; gap:7px;
}
body:has(.session-summary) :is(#headerLanguageSlot,#navigationLanguage) .cfl-lang-highlight select {
 min-height:calc(var(--control-height) - 8px); padding:0 4px;
}
.session-avatar { width:26px; height:26px; flex-basis:26px; font-size:12px; }
.session-summary { min-width:0; line-height:1.15; overflow-wrap:anywhere; gap:1px; }
.session-summary > span { font-size:11px; }
#teams { margin-bottom:var(--paw-gap); gap:8px; }
#teams:empty,#controls:empty { display:none; }
#teams > button { flex:1 1 0; min-width:0; }
#teams .batch-selection { gap:8px; }
#teams .batch-picker, #controls .batch-picker {
 min-height:var(--control-height); max-width:100%; min-width:0; padding:0 0 0 10px;
 border:1px solid var(--line); background:#fff; color:var(--ink); margin:0; border-radius:7px;
}
body:has(.session-summary) :is(#teams,#controls) .batch-picker select {
 min-height:calc(var(--control-height) - 2px); width:clamp(9rem,15vw,14rem);
 padding:4px 8px; border:0; border-left:1px solid var(--line); border-radius:0 7px 7px 0; margin:0;
}
#teams .batch-access-toggle { flex:none; }
#teams .action-menu-items button { margin:0; }
body:has(.session-summary) :is(#app,#controls) .card { min-width:0; }
body:has(.session-summary) :is(#app,.master-data-layout,#allocation-participant-panel:not([hidden])) {
 display:grid; grid-template-columns:minmax(0,1fr); gap:var(--paw-gap); align-content:start;
}
body:has(.session-summary) :is(#app,.master-data-layout,#allocation-participant-panel) > :is(.card,.stats,.notice,.grid,.allocation-workspace,.allocation-access-strip,.owner-progress-grid,.calling-import-history) {
 margin-block:0 !important;
}
#app .grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--paw-gap); }
#app :is(.toolbar,.sectionhead), #modal :is(.toolbar,.sectionhead) {
 display:flex; align-items:center; flex-wrap:wrap; gap:8px; min-width:0;
}
#app .sectionhead { margin-bottom:10px; }
#app .sectionhead > :is(h2,h3,label,select), #app .toolbar > :is(input,select,label) { margin:0; }
#app .sectionhead > select { width:auto; max-width:100%; }
#app :is(.sectionhead,.toolbar,.grid,.row) > * { min-width:0; max-width:100%; }
#app .toolbar > input:not([type=checkbox]) { flex:1 1 190px; }
#app .toolbar > select { flex:0 1 210px; }
#app :is(h2,h3,li,a,.pill,.muted,.small,.notice,.stat,.allocation-person-info,.saved-team summary) { overflow-wrap:anywhere; }
#app .empty { padding:24px 10px; }
#app .stats, #app #masterPoolCounters .stats { grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--paw-gap); margin:0; }
body:has(.session-summary) #app .stats .stat {
 display:flex; align-items:flex-start; flex-direction:column; justify-content:flex-start; gap:5px;
 padding:12px var(--paw-pad); border-radius:var(--paw-radius); box-shadow:none; text-align:start;
}
#app .stats .stat strong { margin:0; }
#app .stats .stat span { line-height:1.4; font-weight:400; }
#app .stats .stat span:first-child { font-weight:650; color:var(--ink); }
#app .owner-queue h2 { margin:2px 0 10px; }
#app .owner-progress-grid { gap:var(--paw-gap); }
#app .owner-operations p { margin:5px 0 0; font-size:13px; color:var(--muted); }
#app .owner-operations h2 { margin:0; }
#app .owner-operations .sectionhead { margin-bottom:4px; }
#app .master-upload-format { margin-top:7px; color:var(--cfl-blue); font-size:13px; }
#app .master-review-badges { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--paw-gap); margin:8px 0 0; }
#app .master-review-badges > span {
 display:flex; align-items:center; justify-content:space-between; gap:4px; font-size:12px;
 border-radius:7px; padding:5px var(--paw-pad); border:1px solid var(--line); font-weight:500;
}
#app .master-review-badges b { font-variant-numeric:tabular-nums; }
#app .card p, #app > p { max-width:none; }
@media (min-width:761px) and (max-width:900px), (min-width:961px) and (max-height:540px) {
 body:has(.session-summary) #identity { padding:2px 3px 2px 8px; }
 body:has(.session-summary) #identity .session-action { min-height:32px; padding:4px 8px; }
}
@media (min-width:761px) and (max-width:960px) and (max-height:540px) and (orientation:landscape) {
 body:has(.session-summary) main > header .header-actions { width:auto; }
 body:has(.session-summary) #teams .owner-command-actions button { flex:none; }
}
@media (min-width:761px) and (max-width:900px) {
 body:has(.session-summary) aside #nav { flex:none; }
}
#app .stats .stat span:first-child { text-wrap:balance; }

#app .master-records-panel .sectionhead { margin:0; }
#app .master-records-panel .toolbar { margin-block:12px; }
#app .calling-import-history > summary { width:100%; padding:10px var(--paw-pad); background:#fff; box-shadow:none; }
#app .calling-import-history > summary::after { margin-inline-start:auto; }
#app :is(.data-actions,.owner-operations) label:has(.region-control) { display:flex; align-items:center; margin:0; gap:8px; }
#app .region-control { margin:0; min-width:0; }
#app .region-control > [aria-hidden] { display:none; }
#app .region-control select { min-width:136px; width:auto; }
#app .data-actions { justify-content:space-between; align-items:center; gap:8px; }
#app .data-actions p { margin:0; }
#app .team-list-toolbar { align-items:end; margin-block:0 var(--paw-gap); }
#app .team-list-toolbar label { margin:0; }
body:has(.session-summary) #app .cfl-sync-compact { padding:0 var(--paw-pad); }
#app .cfl-sync-compact > details > summary::after { margin-left:auto; content:'▾'; }
#app .cfl-sync-compact > details[open] > summary::after { content:'▴'; }
#app .allocation-access-strip { gap:8px; padding:0; border:0; }
#app .allocation-access-strip .workspace-tabs { margin-inline-end:auto; }
body:has(.session-summary) #app .allocation-access-strip > .data-actions {
 min-width:0; margin:0; padding:0; border:0; background:transparent; box-shadow:none;
}
#app .allocation-access-strip .data-actions p { flex-basis:100%; }
#app .allocation-access-strip .data-actions:has(p) { flex-basis:100%; justify-content:flex-start; }
#app .allocation-member-list { padding:0 0 0 20px; }
#app .allocation-member-card { padding:8px 0; }
#app :is(.allocation-head-row,.allocation-leader-actions,.allocation-head-heading,.saved-team>summary) { padding-inline:0; }
#app .allocation-member-card .allocation-person-info { grid-template-columns:minmax(0,1fr) minmax(0,.8fr); }
#app .allocation-member-meta { min-width:0; }
#app .allocation-leader-meta { flex-wrap:wrap; justify-content:end; }
#app .saved-team summary > * { min-width:0; }
#app .action-menu-items { max-width:calc(100vw - 56px); }
#app .desk-title { margin:0; position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
.desk-selectors:not(:empty) { display:grid; gap:10px; grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr)); margin-bottom:var(--paw-gap); }
.desk-selectors label { margin:0; min-width:0; }
body:has(.session-summary) #app #callingSheetHeader {
 padding:12px var(--paw-pad); margin:0 0 var(--paw-gap); background:var(--surface-alt); text-align:start;
}
#app #callingSheetHeader h3 { margin:0 0 8px; }
#callingSheetHeader .calling-staff-row { display:grid; grid-template-columns:6.5rem minmax(0,1fr); gap:8px; margin-top:4px; overflow-wrap:anywhere; }
#callingSheetHeader .calling-staff-row > span:first-child, .calling-staff-phone { color:var(--muted); }
#app .toolbar:has([id^=sharedAssignmentLink]) { align-items:end; }
#app .toolbar:has([id^=sharedAssignmentLink]) label { flex:1; min-width:0; }
#workshopAssignments { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--paw-gap); }
#workshopAssignments .assignment-settings { padding:var(--paw-pad); min-width:0; border-radius:8px; background:var(--surface-alt); border:1px solid var(--line); }
#workshopAssignments .assignment-settings h3 { margin:0; }
#workshopAssignments form { margin-top:12px; }
#addOwnerForm { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)) auto; align-items:end; gap:10px; }
#app #addOwnerForm label { margin:0; }
#app .paw-guide-grid { gap:var(--paw-gap); }
#app .paw-guide-item { padding:var(--paw-pad); min-width:0; }
body:has(.session-summary) main > #home-shortcut { margin-block:var(--paw-gap) 0; border:1px solid var(--line); padding:10px var(--paw-pad); font-size:13px; }
#home-shortcut summary { cursor:pointer; }
#modal .row { gap:10px; }
#modal .row > * { min-width:0; }
#modal > .close { margin:0 0 8px 8px; }
#modal h2 { min-height:var(--control-height); display:flex; align-items:center; }

@container workspace (max-width:820px) {
 #app .allocation-access-strip > .data-actions { flex-basis:100%; }
 #teams .master-command-bar { grid-template-columns:minmax(0,1fr); grid-template-areas:"batch" "actions" "phase"; }
 #teams .master-command-bar :is(.owner-command-actions,.batch-selection) { width:100%; }
 #teams .master-command-bar .owner-command-actions > button { flex:1; }
 #teams .master-command-bar .batch-picker { flex:1; }
 #teams .master-command-bar .batch-picker select { flex:1; }
 #app .stats, #app #masterPoolCounters .stats, #app .master-review-badges { grid-template-columns:repeat(2,minmax(0,1fr)); }
 #app .owner-progress-grid, #app .grid, #workshopAssignments { grid-template-columns:minmax(0,1fr); }
 #app .allocation-member-card { grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; }
 #app .allocation-member-card .allocation-person-info { display:flex; flex-direction:column; align-items:start; gap:3px; }
 #app .allocation-member-card .allocation-person-actions { grid-column:2; grid-row:1 / span 2; }
 #app .allocation-member-card .allocation-member-meta { grid-column:1; grid-row:2; }
}
@container workspace (max-width:660px) {
 main > header > div:first-child { flex-basis:100%; }
 body:has(.session-summary) main > header .header-actions { width:100%; justify-content:space-between; }
 #teams .owner-command-bar { grid-template-columns:minmax(0,1fr); grid-template-areas:"batch" "actions" "phase"; }
 #teams .batch-picker, #teams .batch-picker select { flex:1; }
 #teams .batch-picker select { width:0; }
 #teams .owner-command-actions > :is(button,.action-menu) { flex:1; }
 #teams .action-menu > summary { justify-content:space-between; }
 #teams .action-menu-items { width:100%; max-width:none; }
 #app .owner-filter-bar .row, #addOwnerForm { grid-template-columns:minmax(0,1fr); }
 #app .team-list-toolbar { align-items:stretch; flex-direction:column; gap:8px; }
 #app .team-list-toolbar :is(label,button) { width:100%; max-width:none; }
 #app .toolbar > select { flex:1 1 160px; }
 #app .allocation-member-list { padding:0; }
 #app .allocation-head-row { flex-wrap:wrap; gap:6px; }
 #app .allocation-head-row .allocation-person-info { flex:1; }
 #app .owner-operations .sectionhead > label { width:100%; justify-content:space-between; }
 #app .allocation-person-actions { gap:5px; }
 #app .allocation-person-actions > :is(button,details>summary) { padding-inline:8px; }
 #app .action-menu.access-menu > summary { font-size:12px; }
 #app .data-actions label:has(.region-control) { min-width:0; }
 #app .data-actions > button { flex:1; }


}
@container workspace (max-width:410px) {
 #app .allocation-access-strip .workspace-tabs, #app .allocation-access-strip .access-menu { width:100%; }
 #app .allocation-access-strip .access-menu > summary { justify-content:space-between; }
 #app .workspace-tabs button { flex:1; }
 #app .allocation-person-actions { justify-content:start; }
 #app .allocation-member-card .allocation-person-actions { justify-content:end; }
 #app .data-actions > label:has(.region-control) { width:100%; justify-content:space-between; }
 #app .allocation-leader-meta { flex-direction:column; align-items:end; flex-shrink:0; }
 #app .allocation-leader-meta .pill { max-width:132px; }
 #app .allocation-leader-actions > button { flex:1; padding-inline:5px; }
 #teams .batch-access-toggle { gap:4px; padding-inline:6px; }
 #teams .batch-picker { gap:4px; padding-left:6px; }
 #teams .batch-picker select { padding-inline:3px; }
 #app .master-review-badges > span { padding-inline:8px; }
}
@media (max-width:760px), (max-width:960px) and (max-height:540px) and (orientation:landscape) {
 body:has(.session-summary) { --control-height:42px; --paw-pad:12px; --paw-gap:10px; }
 body:has(.session-summary) aside[aria-label="PAW team"] { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:8px; padding:10px 12px; }
 body:has(.session-summary) aside .app-navigation { display:contents; }
 body:has(.session-summary) aside .brand { display:block; font-size:0; grid-area:1/1; padding:3px; }
 body:has(.session-summary) aside .brand::before { height:36px; width:100%; margin:auto; }
 body:has(.session-summary) aside .nav-toggle { grid-area:1/3; }
 body:has(.session-summary) aside #navigationLanguage { grid-area:1/2; margin:0; }
 body:has(.session-summary) aside #navigationLanguage .language-label { display:none; }
 body:has(.session-summary) aside #navigationLanguage label { min-height:44px; padding-inline:6px; gap:2px; }
 body:has(.session-summary) aside:has(.mobile-owner-nav:not(:empty)) #nav [data-mobile-priority] { display:none; }
 body:has(.session-summary) aside .mobile-owner-nav button { min-height:42px; background:transparent; border-color:#ffffff36; border-radius:7px; text-wrap:balance; padding-inline:4px; }
 body:has(.session-summary) aside .mobile-owner-nav button.active { color:#102a43; background:var(--cfl-lime); }
 body:has(.session-summary) aside #nav button { min-height:42px; }
 body:has(.session-summary) #teams button { text-wrap:balance; }
 body:has(.session-summary) aside :is(#nav,.mobile-owner-nav) { grid-column:1/-1; margin:0; }
 body:has(.session-summary) .mobile-owner-nav:empty { display:none; }
 body:has(.session-summary) main > header .page-cfl-logo { display:none; }
 body:has(.session-summary) main > header #title { font-size:18px; }
 body:has(.session-summary) #identity { min-width:0; max-width:100%; padding:2px 3px 2px 8px; gap:8px; }
 body:has(.session-summary) #identity .session-action { margin:0; min-height:36px; flex:none; padding:5px 8px; }
 body:has(.session-summary) #identity .session-avatar { display:none; }
 body:has(.session-summary) #teams :is(.owner-command-actions,.owner-phase-switch) > button,body:has(.session-summary) #teams > button { font-size:12px; padding:6px; }
 body:has(.session-summary) #app .member-desk tbody td { padding:0; white-space:normal; }
 body:has(.session-summary) #app .member-desk .desk-note { white-space:pre-wrap; }
 #modal { padding:14px; }
 #toast { max-width:calc(100vw - 24px); right:12px; }
}
#app .roles-page {gap:12px}
#app .roles-hero {padding:16px;align-items:center;background:#fff!important;border:1px solid var(--line);color:#173956}
#app .roles-hero h2,#app .roles-hero p {color:#173956!important}
#app .roles-hero h2 {font-size:18px;margin:0 0 5px}
#app .roles-hero p {margin:0;line-height:1.55}
#app .roles-counts span {background:#edf4fb;color:#194368}
#app .roles-heads {display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:12px 16px}
#app .roles-heads h3 {margin:0}
#app .roles-leader-title h3 {font-size:17px}
#app .roles-member-list button {font-size:13px;min-height:34px;padding:6px 10px}
#app .roles-you {color:#056554;background:#dcf6ed;padding:3px 7px;border-radius:5px;font-size:12px}
#app .roles-leaders {gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))}
#app .roles-member-list small {display:block;font-weight:500}
body:has(.roles-page) #home-shortcut {display:none!important}
dialog#modal:has(#historyReport){width:min(1100px,95vw)!important;max-width:95vw!important}#historyReport .toolbar{flex-wrap:wrap}#historyReport .toolbar>*{width:auto;max-width:100%}body.guided{background:#eef6ff!important;color:#102443;font-size:15px}
.guided #title{font-size:23px!important;line-height:1.3}
.guided #nav button{display:flex!important;align-items:center;gap:10px;font-size:15px!important;min-height:42px!important;padding:9px 12px!important;margin:0!important;background:transparent!important;color:white!important;border:0!important;box-shadow:none!important}
.guided #nav button svg{width:20px;height:20px;flex:none}
.guided #nav button:hover{background:#223e68!important}
.guided #nav button.active,.guided #mobileOwnerNav button.active{color:#10233f!important;background:#c3f755!important}
.guided aside{background:#091f43!important}
#hubTrail{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:8px 0 16px}
#hubTrail button{display:inline-flex;align-items:center;gap:5px;font-size:14px;padding:6px 8px;min-height:36px;background:none;color:#16457c;border:0;box-shadow:none}
#hubTrail button:first-child,#hubTrail button:last-child{background:white;border:1px solid #ccdeef}
#hubTrail button:last-child{margin-left:auto}
.hubHint{color:#405775;margin:10px 0 18px;font-size:16px}
.hubGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:12px 0 18px}
.guided #app .hubGrid button{background:white;color:#0b2349;display:flex;align-items:flex-start;justify-content:center;flex-direction:column;text-align:left;gap:10px;position:relative;min-height:142px;white-space:normal;overflow-wrap:anywhere;padding:20px;border-radius:15px;border:1px solid #cedeef;font-size:18px;line-height:1.32;box-shadow:0 3px 8px #18396b0d}
.hubGrid button:after{content:'›';position:absolute;right:16px;top:14px;font-size:24px;color:#385576}
.hubGrid svg{width:35px;height:35px;color:#1665d7}
.hubGrid button:nth-child(3n+1) svg{color:#7243d5}
.hubGrid button:nth-child(3n+2) svg{color:#09816a}
.guided #app .hubGrid button:hover{border-color:#4d86c9;box-shadow:0 4px 12px #2857921a}
.hubGrid small,.hubTask small{font-weight:400;color:#506580;font-size:14px;display:block}
.hubTask{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:16px;background:white;border:1px solid #ccdeef;border-radius:12px;margin-bottom:10px;overflow-wrap:anywhere}
.hubTask div:first-child,.hubTask div:nth-child(2){font-size:18px;font-weight:700}
.guided #controls:empty,.guided #teams[hidden]{display:none!important}
@media(min-width:901px){
.guided #nav{display:flex!important;flex-direction:column;gap:3px;overflow:auto}
.guided #mobileOwnerNav{display:none!important}
.guided .asidefoot{margin-top:auto}
}
@media(max-width:900px){
.guided #mobileOwnerNav{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));position:fixed;inset:auto 0 0;z-index:50;background:#091f43;padding:5px 4px calc(5px + env(safe-area-inset-bottom))}
.guided #mobileOwnerNav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 2px;background:none;color:white;white-space:normal;line-height:1.25;font-size:12px;border:none}
.guided main{padding-bottom:100px!important;min-width:0}
.guided #nav.is-collapsed{display:none!important}
.hubGrid,.hubTask{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.guided #app .hubGrid button{font-size:16px;min-height:124px;padding:14px}
.hubGrid small{font-size:13px}
#hubTrail button{min-height:40px;padding:5px}
#hubTrail button:last-child span{display:none}
.guided #title{font-size:20px!important}
}
body.guided #app .hubGrid button:not(:disabled){background:#fff!important;color:#102443!important}
body.guided #nav button{flex-direction:row!important;justify-content:flex-start!important;text-align:left!important;height:auto!important}
body.guided #nav button span{font-size:15px!important}
body.guided #nav button.active{background:#c3f755!important;color:#0a2040!important}
.guided #controls .batch-access-toggle{display:none!important}
.guided:has([data-step="batches"][aria-current]) #controls .batch-access-toggle,.guided:has(#app .batch-actions) #controls .batch-access-toggle{display:flex!important}
.guided #app>.hubGrid+button{margin-top:4px}
.guided #app .hubTask small{color:#506580}
@media(max-width:900px){
body.guided main>header{display:flex!important;align-items:center;justify-content:space-between;gap:6px!important;padding:8px!important}
.guided .header-actions{width:auto!important}
.guided .identity{display:none!important}
.guided #globalRefresh{min-height:36px}
.guided #hubTrail{margin-bottom:8px}
.guided #app .hubGrid button{min-height:116px}
}
body.guided #app .hubGrid button:not(:disabled){border:1px solid #cbdceb!important}
body.guided #app .hubGrid button:not(:disabled):hover{border-color:#5996cc!important}
body.guided .hubTask .desk-next-call{display:block;white-space:normal}
body.guided #app .hubTask button{min-height:44px}
body.guided #hubTrail button:focus-visible,body.guided .hubGrid button:focus-visible{outline:3px solid #2576d5;outline-offset:2px}
body.guided #app:has(.hubGrid) ~ #home-shortcut{display:none}
@media(max-width:900px){
body.guided:has(.session-summary) main>header .header-actions{width:auto!important;flex:0 0 auto!important;grid-column:auto!important;display:flex!important;gap:4px!important}
body.guided:has(.session-summary) main>header>div:first-child{min-width:0!important;width:auto!important;flex:1 1 0!important}
body.guided #globalRefresh{padding:6px!important}
body.guided #hubTrail button{width:auto!important}
}
@media(min-width:761px) and (max-width:900px) and (min-height:541px){
 body.guided aside #nav.is-collapsed{display:flex!important;flex-direction:column;gap:3px}
 body.guided aside #mobileOwnerNav{display:none!important}
 body.guided #headerLanguageSlot .language-label{display:none}
 body.guided #sidebarSessionAction:not(:empty){display:block!important}
 body.guided aside .asidefoot{display:block!important}
}
@media(max-width:760px),(max-height:540px){
 body.guided aside:has(#nav:not(.is-collapsed)) .asidefoot:has(#sidebarSessionAction:not(:empty)){display:block!important;grid-column:1/-1;font-size:0}
 body.guided aside #sidebarSessionAction:not(:empty){display:block!important;font-size:15px}
 body.guided aside #nav:not(.is-collapsed){max-height:54vh;overflow-y:auto}
 body.guided #globalRefresh{font-size:0!important;min-width:42px;height:42px}
 body.guided #globalRefresh:before{content:'↻';font-size:21px}
}
</style><aside aria-label="PAW team"><div class="app-navigation"><div class="brand"><strong>PAW</strong> team</div><button type="button" class="nav-toggle" id="navToggle" aria-controls="nav" aria-expanded="false">Menu</button></div><div id="navigationLanguage"></div><div class="mobile-owner-nav" id="mobileOwnerNav" role="navigation" aria-label="Owner shortcuts"></div><nav class="nav is-collapsed" id="nav" aria-label="Main navigation"></nav><div class="asidefoot">Coach For Life<div id="sidebarSessionAction"></div></div></aside><div class="blessings-app-bar"><span class="blessings-app-brand">PAW Blessings</span><a href="/">Open PAW Team</a></div><main><header><div><div class="mobilebrand">PAW team</div><img class="page-cfl-logo" src="/coach-for-life-logo.png" alt="Coach For Life" width="512" height="140"><h1 id="title">કામનો સારાંશ</h1></div><div class="header-actions"><div id="headerLanguageSlot"></div><button type="button" class="ghost global-refresh" id="globalRefresh" onclick="refreshApp()" title="Reload and show the latest changes">↻ Refresh</button><div class="identity" id="identity">જોડાઈ રહ્યું છે…</div></div></header><div id="hubTrail"></div><div id="controls"></div><div id="teams" class="teams"></div><div id="app"><div class="card">ડેટા લોડ થઈ રહ્યો છે…</div></div><details class="card shortcut-guide" id="home-shortcut" hidden><summary id="home-shortcut-title"></summary><p id="home-shortcut-steps"></p><div class="shortcut-guide-controls"><button id="home-shortcut-add" type="button" hidden></button><button class="ghost" id="home-shortcut-close" type="button"></button></div></details><footer>PAW Team Hub · બધા સમય Asia/Kolkata પ્રમાણે · ફક્ત સોંપાયેલું કામ જ દેખાશે</footer></main><dialog id="modal"></dialog><div id="toast" role="status"></div><script>const navToggle = document.getElementById('navToggle');
if (navToggle?.addEventListener) {
  const setNavigation = open => {
    document.getElementById('nav').classList.toggle('is-collapsed', !open);
    navToggle.setAttribute('aria-expanded', String(open));
  };
  navToggle.addEventListener('click', () => setNavigation(navToggle.getAttribute('aria-expanded') !== 'true'));
  for(const id of ['nav','mobileOwnerNav']){
    document.getElementById(id).addEventListener('click', event => {
      if (event.target.closest('button')) setNavigation(false);
    });
  }
}
const translations={"બંને ટીમ":["दोनों टीमें","Both teams"],"ફાળવવાનું બાકી":["आवंटन बाकी","Unassigned"],"સિસ્ટમ શરૂ કરવાની બાકી છે":["सिस्टम शुरू करना बाकी है","Setup required"],"ChatGPTથી Login કરો":["ChatGPT से लॉगिन करें","Sign in with ChatGPT"],"પ્રવેશ બાકી":["प्रवेश बाकी","Sign-in required"],"જોડાણ મળ્યું નથી.":["कनेक्शन नहीं मिला।","Connection unavailable."],"ફરી પ્રયત્ન કરો":["फिर प्रयास करें","Try again"],"જોડાણ તૂટ્યું. Update સાચવાયું છે કે નહીં તે Refresh કરીને તપાસો.":["कनेक्शन टूट गया। Refresh करके देखें कि Update सेव हुआ है या नहीं।","Connection lost. Refresh to check whether the update was saved."],"કામનો સારાંશ":["काम का सारांश","Overview"],"મારા Calls":["मेरे Calls","My calls"],"ટીમ અને જવાબદારી":["टीम और जिम्मेदारी","Team & roles"],"ડેટા અને જોડાણો":["डेटा और कनेक्शन","Data & connections"],"ફેરફારનો ઇતિહાસ":["बदलाव का इतिहास","Activity history"],"Callingથી Registration સુધી":["Calling से Registration तक","From calling to registration"],"Welcome Callથી ચારેય Assignment સુધી":["Welcome Call से चारों Assignments तक","From welcome call to all four assignments"],"કુલ Participants":["कुल Participants","Total participants"],"આ ટીમમાં ઉમેરાયેલા":["इस टीम में जोड़े गए","Added to this team"],"કૉલ કરેલા":["कॉल किए गए","Called"],"ઓછામાં ઓછો એક Call":["कम से कम एक Call","At least one call"],"કામ બાકી":["काम बाकी","Pending work"],"હજુ Call Update નથી":["अभी Call Update नहीं है","No call update yet"],"Welcome પૂર્ણ":["Welcome पूरा","Welcome completed"],"Member દ્વારા નોંધાયેલ":["Member द्वारा दर्ज","Recorded by member"],"ટીમની પ્રગતિ":["टीम की प्रगति","Team progress"],"ટીમ જુઓ":["टीम देखें","View team"],"હવે શું કરવાનું છે?":["अब क्या करना है?","What needs attention?"],"સૌથી પહેલાં Participantsનો ડેટા ઉમેરો.":["सबसे पहले Participants का डेटा जोड़ें।","Start by adding participant data."]," Participants ફાળવવાના બાકી છે.":[" Participants का आवंटन बाकी है।"," participants are unassigned."],"તમામ Participants ફાળવાઈ ગયા છે.":["सभी Participants का आवंटन हो गया है।","All participants have been assigned."],"ડેટા / ફાળવણી ખોલો":["डेटा / आवंटन खोलें","Open data & allocation"],"મારું કામ જુઓ":["मेरा काम देखें","View my work"],"Member Calls કરશે · Leader Follow-up અને Guidance આપશે · Head આખી પ્રગતિ જોશે.":["Member Calls करेगा · Leader Follow-up और Guidance देगा · Head पूरी प्रगति देखेगा।","Members make calls · Leaders follow up and guide · Heads monitor overall progress."],"હજી આ ટીમમાં Members ઉમેર્યા નથી.":["अभी इस टीम में Members नहीं जोड़े गए हैं।","No members have been added to this team."],"મારા Participants":["मेरे Participants","My participants"],"Participants અને Calling Status":["Participants और Calling Status","Participants & call status"],"ડેટા ફાળવો":["डेटा आवंटित करें","Assign data"],"Participant શોધો":["Participant खोजें","Find participant"],"નામ, ફોન કે Member શોધો…":["नाम, फोन या Member खोजें…","Search name, phone or member…"],"બધા Status":["सभी Status","All statuses"],"કૉલ / ફરી ક્યારે":["कॉल / अगली तारीख","Calls / next follow-up"],"આ પસંદગીમાં Participants મળ્યા નથી.":["इस चयन में Participants नहीं मिले।","No participants match this selection."],"બંધ કરો":["बंद करें","Close"],"કૉલનું પરિણામ":["कॉल का परिणाम","Call outcome"],"નોંધ / Participantને કઈ મદદ જોઈએ?":["नोट / Participant को क्या मदद चाहिए?","Notes / help the participant needs"],"ફરી કૉલની તારીખ અને સમય (IST)":["अगले कॉल की तारीख और समय (IST)","Next call date and time (IST)"],"Welcome Call પૂર્ણ થયો":["Welcome Call पूरा हुआ","Welcome call completed"],"Call Update સાચવો":["Call Update सेव करें","Save call update"],"દરેક Save એક Call તરીકે નોંધાશે.":["हर Save एक Call के रूप में दर्ज होगा।","Each save records one call."],"વ્યક્તિ ઉમેરો":["व्यक्ति जोड़ें","Add person"],"Callingનું કામ ફક્ત Membersનું છે. Leaders અને Head પ્રગતિ જોઈને Follow-up તથા Guidance આપશે.":["Calling सिर्फ Members करेंगे। Leaders और Head प्रगति देखकर Follow-up और Guidance देंगे।","Only members make calls. Leaders and heads monitor progress, follow up and guide."],"Login જોડવાનું બાકી":["Login जोड़ना बाकी","Login not linked"],"Transfer પછી નિષ્ક્રિય":["Transfer के बाद निष्क्रिय","Inactive after transfer"],"સક્રિય":["सक्रिय","Active"],"બદલો":["बदलें","Replace"],"નામ લખવાથી ડેટા ખૂલતો નથી. મંજૂર Email સાથે ChatGPT Login પછી જ વ્યક્તિને તેની જવાબદારી પ્રમાણે ડેટા મળશે. હાલમાં Site ફક્ત Owner માટે Private છે; ટીમનો પ્રવેશ શરૂ કરવાનો બાકી છે.":["सिर्फ नाम लिखने से डेटा नहीं खुलेगा। मंजूर Email से ChatGPT Login करने के बाद जिम्मेदारी के अनुसार डेटा मिलेगा। अभी Site केवल Owner के लिए Private है; टीम का प्रवेश शुरू करना बाकी है।","Access requires ChatGPT sign-in with an approved email. Each person sees data for their role. The site is currently owner-private; team access is not enabled yet."],"વ્યક્તિની વિગતો":["व्यक्ति की जानकारी","Person details"],"નવી વ્યક્તિ":["नया व्यक्ति","New person"],"Memberના Leader":["Member के Leader","Member's leader"],"હજી નક્કી નથી":["अभी तय नहीं है","Not selected yet"],"ની જગ્યાએ":["की जगह"," — replacement"],"બધું સોંપાયેલું કામ નવી વ્યક્તિને મળશે. જૂનો ઇતિહાસ રહેશે અને જૂની વ્યક્તિનો પ્રવેશ બંધ થશે.":["सारा सौंपा गया काम नए व्यक्ति को मिलेगा। पुराना इतिहास रहेगा और पुराने व्यक्ति का प्रवेश बंद होगा।","All assigned work moves to the replacement. History is preserved and the previous person's access is disabled."],"કામ Transfer કરો":["काम Transfer करें","Transfer work"],"પહેલાં આ જ ટીમમાં બીજી ":["पहले इसी टीम में दूसरा ","First add another "]," વ્યક્તિ ઉમેરો.":[" व्यक्ति जोड़ें।"," person to this team."],"Calling Data ફાળવો":["Calling Data आवंटित करें","Assign calling data"],"ફક્ત હજી ન ફાળવાયેલા લોકોમાંથી ડેટા મળશે. પહેલાનું કામ રહેશે; આ વધારાની ફાળવણી છે.":["सिर्फ बिना आवंटन वाले लोगों का डेटा मिलेगा। पुराना काम रहेगा; यह अतिरिक्त आवंटन है।","Only unassigned participants are allocated. Existing work remains; this is an additional allocation."],"કેટલા Participants આપવા છે?":["कितने Participants देने हैं?","How many participants should be assigned?"],"જરૂર મુજબ Repeatersને પણ સામેલ કરો":["जरूरत के अनुसार Repeaters भी शामिल करें","Include repeaters when needed"],"પહેલાં આ ટીમમાં Member ઉમેરો.":["पहले इस टीम में Member जोड़ें।","Add a member to this team first."],"૪ Sessions · ૪ Assignments":["4 Sessions · 4 Assignments","4 sessions · 4 assignments"],"Workshopનું નામ":["Workshop का नाम","Workshop name"],"તારીખો સાચવો":["तारीखें सेव करें","Save dates"],"Welcome અને Follow-up":["Welcome और Follow-up","Welcome & follow-up"],"Welcome Calls Workshopના ૧–૨ અઠવાડિયાં પહેલાં થાય. જેણે Welcome Call કર્યો હોય એ જ Member આગળ Assignment Follow-up લેશે.":["Welcome Calls Workshop से 1–2 हफ्ते पहले होते हैं। Welcome Call करने वाला Member ही आगे Assignment Follow-up करेगा।","Welcome calls happen 1–2 weeks before the workshop. The same member handles subsequent assignment follow-ups."],"Sessions વચ્ચે એક દિવસનો ગાળો રહેશે. આ દિવસે Member Assignment Follow-up કરશે.":["Sessions के बीच एक दिन का अंतर रहेगा। उस दिन Member Assignment Follow-up करेगा।","There is one day between sessions. Members follow up on assignments that day."],"Google Formનું સીધું જોડાણ હજી બાકી છે. ત્યાં સુધી Form Responsesની CSV Importથી સાચા Completion Status ઉમેરો.":["Google Form का सीधा कनेक्शन बाकी है। तब तक Form Responses की CSV Import करके Completion Status जोड़ें।","Direct Google Forms sync is pending. Import form-response CSV files to record assignment completion for now."],"Assignment ડેટા ઉમેરો":["Assignment डेटा जोड़ें","Add assignment data"],"Registration Dashboard અને Assignment Google Formsનું આપમેળે જોડાણ હજી થયેલું નથી. આ આવૃત્તિમાં CSVથી ડેટા ઉમેરો. કોઈ Reminder કે Message આપમેળે મોકલાતો નથી.":["Registration Dashboard और Assignment Google Forms का ऑटो कनेक्शन अभी नहीं है। इस संस्करण में CSV से डेटा जोड़ें। कोई Reminder या Message अपने आप नहीं भेजा जाता।","Registration Dashboard and Google Forms are not automatically connected. Import data by CSV. Reminders and messages are not sent automatically."],"Participants ઉમેરો":["Participants जोड़ें","Add participants"]," માટે CSV પસંદ કરો. Columnનાં નામ ":[" के लिए CSV चुनें। Column के नाम ",": select a CSV. Column names: "]," રાખો. kindમાં ":[" रखें। kind में ",". For kind use "]," અથવા ":[" या "," or "],". એક જ ટીમમાં ફરી આવેલા ફોન Skip થશે.":["। उसी टीम में पहले से मौजूद फोन Skip होंगे।",". Duplicate phone numbers in the same team are skipped."],"CSV ફાઇલ":["CSV फाइल","CSV file"],"Participants Import કરો":["Participants Import करें","Import participants"],"ડેટા ફક્ત Owner ઉમેરી શકે છે.":["डेटा सिर्फ Owner जोड़ सकता है।","Only the owner can import data."],"Assignment Responses ઉમેરો":["Assignment Responses जोड़ें","Add assignment responses"],". Assignment નંબર 1 થી 4 રાખો. ફોન મળતો હોય તો During PAWમાં Completion દેખાશે.":["। Assignment नंबर 1 से 4 रखें। फोन मिलने पर During PAW में Completion दिखेगा।",". Use assignment numbers 1 to 4. Matching phones update completion in During PAW."],"Completion Import કરો":["Completion Import करें","Import completion"],"સીધું જોડાણ બાકી":["सीधा कनेक्शन बाकी","Direct sync pending"],"Coach For Lifeનું પોતાનું Registration Dashboard. આ સિસ્ટમ તેમાં ફેરફાર કરતી નથી.":["Coach For Life का अपना Registration Dashboard। यह सिस्टम उसमें बदलाव नहीं करता।","Coach For Life's registration dashboard. This system does not modify it."],"Registration Link ખોલો":["Registration Link खोलें","Open registration link"],"ડેટાની નકલ":["डेटा की कॉपी","Export data"],"તમને દેખાતા Participants અને તેમના Statusની CSV Download કરો.":["आपको दिख रहे Participants और उनके Status की CSV Download करें।","Download a CSV of the participants and statuses visible to you."],"Shared Databaseમાં Updates સાચવાય છે. નવી Login Membership બનાવ્યા પછી ટીમનો Site પ્રવેશ અલગથી શરૂ કરવો પડશે.":["Updates Shared Database में सेव होते हैं। Login Membership बनाने के बाद टीम का Site प्रवेश अलग से शुरू करना होगा।","Updates are stored in the shared database. Site access for team members must be enabled separately after adding their login memberships."],"CSVમાં Quotes અધૂરા છે.":["CSV में Quotes अधूरे हैं।","CSV contains an unclosed quote."],"CSV પસંદ કરો.":["CSV चुनें।","Select a CSV file."],"ફાઇલ 2 MBથી નાની રાખો.":["फाइल 2 MB से छोटी रखें।","Keep the file under 2 MB."],"એક વાર 1 થી 1000 Rows ઉમેરો.":["एक बार में 1 से 1000 Rows जोड़ें।","Import 1 to 1000 rows at a time."],"Columns જરૂરી છે: ":["जरूरी Columns: ","Required columns: "],"છેલ્લા ફેરફારો":["हाल के बदलाव","Recent activity"],"સમય (IST)":["समय (IST)","Time (IST)"],"કોણે":["किसने","Changed by"],"શું થયું":["क्या हुआ","Action"],"હજી કોઈ ફેરફાર નથી.":["अभी कोई बदलाव नहीं है।","No activity yet."],"બાકી":["बाकी","Pending"],"વાત થઈ":["बात हुई","Spoke"],"ફરી કૉલ":["फिर कॉल","Call back"],"જવાબ નથી":["जवाब नहीं","No answer"],"રસ નથી":["रुचि नहीं","Not interested"],"પૂર્ણ":["पूरा","Complete"],"નોંધ":["नोट","Notes"],"ફોન":["फोन","Phone"],"નામ":["नाम","Name"],"જવાબદારી":["जिम्मेदारी","Role"],"સ્થિતિ":["स्थिति","State"],"ટીમ":["टीम","Team"],"જુઓ":["देखें","View"],"સાચવો":["सेव करें","Save"],"તમારી ટીમ · એક જ જગ્યા":["आपकी टीम · एक ही जगह","Your team · one place"],"ફક્ત સોંપાયેલું કામ જ દેખાશે":["सिर्फ सौंपा गया काम दिखेगा","Only assigned work is visible"],"બધા સમય Asia/Kolkata પ્રમાણે":["सभी समय Asia/Kolkata में","All times are in Asia/Kolkata"],"પ્રથમ આવૃત્તિ":["पहला संस्करण","First edition"],"જોડાઈ રહ્યું છે…":["कनेक्ट हो रहा है…","Connecting…"],"ડેટા લોડ થઈ રહ્યો છે…":["डेटा लोड हो रहा है…","Loading data…"],"માત્ર ઉદાહરણ · સાચો ડેટા નથી":["सिर्फ उदाहरण · वास्तविक डेटा नहीं","Sample only · not real data"],"Preview બંધ કરો":["Preview बंद करें","Exit preview"],"અલગ View જુઓ":["अलग View देखें","Preview roles"],"મદદ / દરેક Button":["मदद / हर Button","Help / button guide"],"માર્ગદર્શન":["मार्गदर्शन","User guide"],"તમારું મુખ્ય કામ":["आपका मुख्य काम","Your main task"],"તમને શું દેખાશે":["आपको क्या दिखेगा","What you can see"],"શું કરી શકશો":["क्या कर सकते हैं","Available actions"],"કોણ વાપરે":["कौन इस्तेमाल करे","Who uses it"],"Button / વિભાગ":["Button / विभाग","Button / section"],"તેનું કામ":["इसका काम","What it does"],"સાચા કામમાં પાછા જાઓ":["वास्तविक काम में वापस जाएं","Return to live workspace"],"આ Previewમાં Save થતું નથી. સાચા કામમાં પાછા જઈને ફેરફાર કરો.":["इस Preview में Save नहीं होता। वास्तविक काम में वापस जाकर बदलाव करें।","Changes are not saved in preview. Return to the live workspace to make changes."],"Login જરૂરી છે":["Login जरूरी है","Sign-in is required"],"Database જોડાણ ઉપલબ્ધ નથી. સાચો ડેટા હજી સાચવાતો નથી.":["Database कनेक्शन उपलब्ध नहीं है। डेटा अभी सेव नहीं हो रहा है।","Database connection unavailable. Data is not being saved."],"તમારું Login હજી ટીમ સાથે જોડાયેલું નથી. Ownerને તમારું Email ઉમેરવા કહો.":["आपका Login टीम से जुड़ा नहीं है। Owner से अपना Email जोड़ने को कहें।","Your login is not linked to the team. Ask the owner to add your email."],"બીજો Update આવ્યો છે. Refresh કરીને ફરી પ્રયત્ન કરો.":["एक और Update आया है। Refresh करके फिर प्रयास करें।","Another update arrived. Refresh and try again."],"ફક્ત Owner આ ફેરફાર કરી શકે છે.":["सिर्फ Owner यह बदलाव कर सकता है।","Only the owner can make this change."],"નામ અને સાચી જવાબદારી પસંદ કરો.":["नाम और सही जिम्मेदारी चुनें।","Enter a name and select a valid role."],"Owner બદલી શકાતો નથી.":["Owner बदला नहीं जा सकता।","The owner cannot be changed."],"Ownerની જવાબદારી બદલી શકાતી નથી.":["Owner की भूमिका बदली नहीं जा सकती।","The owner's role cannot be changed."],"ટીમ પસંદ કરો.":["टीम चुनें।","Select a team."],"સાચું Email ઉમેરો.":["सही Email जोड़ें।","Enter a valid email."],"આ Email પહેલેથી છે.":["यह Email पहले से है।","This email already exists."],"આ જ ટીમનો Leader પસંદ કરો.":["इसी टीम का Leader चुनें।","Select a leader from the same team."],"પહેલાં Memberનું કામ Transfer કરો.":["पहले Member का काम Transfer करें।","Transfer the member's work first."],"પહેલાં Leaderની ટીમ Transfer કરો.":["पहले Leader की टीम Transfer करें।","Transfer the leader's team first."],"વ્યક્તિની વિગતો સાચવી: ":["व्यक्ति की जानकारी सेव की: ","Person details saved: "],"આ જ ટીમ અને જવાબદારીની બીજી વ્યક્તિ પસંદ કરો.":["इसी टीम और भूमिका का दूसरा व्यक्ति चुनें।","Select another active person in the same team and role."]," : કામ Transfer કર્યું; જૂની વ્યક્તિ નિષ્ક્રિય":[" : काम Transfer हुआ; पुराना व्यक्ति निष्क्रिय",": work transferred; previous person inactive"]," નવા Participants ઉમેર્યા":[" नए Participants जोड़े"," new participants added"],"નવી માન્ય Rows મળી નથી. નામ/ફોન તપાસો અથવા Duplicate છે.":["नई सही Rows नहीं मिलीं। नाम/फोन जांचें या डेटा Duplicate है।","No valid new rows found. Check names and phones, or the data may be duplicate."],"Member અને સંખ્યા પસંદ કરો.":["Member और संख्या चुनें।","Select a member and count."],"માત્ર ":["सिर्फ ","Only "],"ને વધારાના ":[" को अतिरिक्त "," received an additional "]," Participants ફાળવ્યા":[" Participants दिए"," participants"],"Calling Update ફક્ત ICL Member કરે છે.":["Calling Update सिर्फ ICL Member करता है।","Only ICL members can record call updates."],"Participant મળ્યો નથી.":["Participant नहीं मिला।","Participant not found."],"Status યોગ્ય નથી.":["Status सही नहीं है।","Invalid status."],"માન્ય ફાઇલ ઉમેરો.":["सही फाइल जोड़ें।","Add a valid file."]," Assignment Entries Import કરી":[" Assignment Entries Import कीं"," assignment entries imported"],"મેળ ખાતા ફોન અને Assignment નંબર મળ્યા નથી.":["मिलते हुए फोन और Assignment नंबर नहीं मिले।","No matching phone and assignment numbers found."],"Workshop અને 4 Dates ઉમેરો.":["Workshop और 4 Dates जोड़ें।","Enter a workshop name and four dates."],"તારીખ યોગ્ય નથી.":["तारीख सही नहीं है।","Invalid date."],"Sessions વચ્ચે એક દિવસનો ગાળો રાખો.":["Sessions के बीच एक दिन का अंतर रखें।","Leave one day between sessions."],"Workshopની વિગતો સાચવી":["Workshop की जानकारी सेव हुई","Workshop details saved"],"એકસાથે Update થયો. Refresh કરીને ફરી કરો.":["एक साथ Update हुआ। Refresh करके फिर करें।","A concurrent update occurred. Refresh and try again."],"સાચવી શકાયું નથી. કૃપા કરીને ફરી પ્રયત્ન કરો.":["सेव नहीं हुआ। कृपया फिर प्रयास करें।","Could not save. Please try again."],"આ વિભાગ Ownerએ Lock કર્યો છે.":["यह विभाग Owner ने Lock किया है।","This section has been locked by the owner."],"Lock / Unlockનો અધિકાર ફક્ત મુખ્ય Owner Login પાસે છે.":["Lock / Unlock का अधिकार सिर्फ मुख्य Owner Login के पास है।","Only the main owner login can lock or unlock sections."],"ટીમ અને Lockની સ્થિતિ પસંદ કરો.":["टीम और Lock की स्थिति चुनें।","Select a team and a valid lock state."]," : વિભાગ Lock કર્યો":[" : विभाग Lock किया",": section locked"]," : વિભાગ Unlock કર્યો":[" : विभाग Unlock किया",": section unlocked"],"Profile અને ચારેય Assignments આ સોફ્ટવેરમાં તૈયાર થશે. Assignments વિભાગમાં સામગ્રી ઉમેરો; જવાબો લેવાની વ્યવસ્થા હજી બાકી છે.":["Profile और चारों Assignments इसी सॉफ्टवेयर में बनेंगे। Assignments विभाग में सामग्री जोड़ें; जवाब लेने की व्यवस्था अभी बाकी है।","The profile and all four assignments will be prepared inside this software. Add content under Assignments; response collection is still pending."],"Assignments તૈયાર કરો":["Assignments तैयार करें","Prepare assignments"],"Registration Dashboardનું જોડાણ હજી બાકી છે. નવા Assignments આ જ સોફ્ટવેરમાં તૈયાર કરો. જૂનો Completion ડેટા હોય તો CSVથી ઉમેરી શકો. કોઈ Message આપમેળે મોકલાતો નથી.":["Registration Dashboard का कनेक्शन अभी बाकी है। नए Assignments इसी सॉफ्टवेयर में तैयार करें। पुराने Completion डेटा को CSV से जोड़ सकते हैं। कोई Message अपने आप नहीं भेजा जाता।","Registration Dashboard integration is pending. Prepare new assignments inside this software. Optionally import historical completion data by CSV. No messages are sent automatically."],"જૂનો Assignment ડેટા (વૈકલ્પિક)":["पुराना Assignment डेटा (वैकल्पिक)","Historical assignment data (optional)"],"Assignment અને ભાષા પસંદ કરો.":["Assignment और भाषा चुनें।","Select an assignment and language."],"પ્રશ્નોની સંખ્યા યોગ્ય નથી.":["प्रश्नों की संख्या सही नहीं है।","Invalid question count."],"પ્રશ્ન યોગ્ય નથી.":["प्रश्न सही नहीं है।","Invalid question."],"Assignment 2, 3 અને 4માં વિકલ્પો રાખવાના નથી.":["Assignment 2, 3 और 4 में विकल्प नहीं रखने हैं।","Assignments 2, 3 and 4 cannot contain multiple-choice options."],"Profileના દરેક પ્રશ્નમાં 4 વિકલ્પ અને વિભાગ જરૂરી છે.":["Profile के हर प्रश्न में 4 विकल्प और विभाग जरूरी है।","Every profile question requires four options and a section."],"Assignmentનું નામ ઉમેરો.":["Assignment का नाम जोड़ें।","Enter an assignment title."]," : Draft સાચવ્યો (":[" : Draft सेव हुआ (",": draft saved ("],"Calling ફક્ત ICL Member શરૂ કરી શકે છે.":["Calling सिर्फ ICL Member शुरू कर सकता है।","Only an ICL member can start a call."],"પહેલાના Callનું પરિણામ અને Remark સાચવો; પછી જ બીજો Call શરૂ થશે.":["पिछले Call का परिणाम और Remark सेव करें; तभी दूसरा Call शुरू होगा।","Save the previous call outcome and remark before starting another call."],"આ Participantનો Call પહેલાં શરૂ કરો અને તેનું જ પરિણામ ભરો.":["पहले इसी Participant का Call शुरू करें और उसी का परिणाम भरें।","Start this participant's call first and record its outcome."],"Callનું પરિણામ પસંદ કરો.":["Call का परिणाम चुनें।","Select a call outcome."],"વાતચીતનું નિષ્કર્ષ / Remark લખવું ફરજિયાત છે.":["बातचीत का निष्कर्ष / Remark लिखना जरूरी है।","A conversation conclusion / remark is required."],"કૉલ થયો નથી":["कॉल नहीं हुआ","Call not placed"]," : Call શરૂ; Remark બાકી":[" : Call शुरू; Remark बाकी",": call started; remark pending"]," : Callનું પરિણામ અને Remark સાચવ્યા":[" : Call का परिणाम और Remark सेव हुए",": call outcome and remark saved"]," : Call થયો નથી; Remark સાચવી":[" : Call नहीं हुआ; Remark सेव हुई",": call not placed; remark saved"],"Assignmentનો નંબર પસંદ કરો.":["Assignment का नंबर चुनें।","Choose an assignment number."],"આ Assignment Done છે; Reminder Callની જરૂર નથી.":["यह Assignment Done है; Reminder Call की जरूरत नहीं है।","This assignment is Done; a reminder call is not needed."],"Calling group India અથવા International પસંદ કરો.":["Calling group India या International चुनें।","Choose India or International as the calling group."],"દેશ અને Calling group મેળ ખાતા નથી.":["देश और Calling group मेल नहीं खाते।","Country and calling group do not match."],"પહેલાં અલગ Calling groupના Participants Transfer કરો.":["पहले अलग Calling group के Participants Transfer करें।","Transfer participants from the other calling group first."],"International Participants ફક્ત International Memberને જ આપી શકાય; Calling group મેળવો.":["International Participants सिर्फ International Member को दे सकते हैं; Calling group मिलाएं।","International participants require an international member; use a matching calling group."],"આ Participantનો Calling group Member સાથે મેળ ખાતો નથી.":["इस Participant का Calling group Member से मेल नहीं खाता।","This participant's calling group does not match the member."],"દેશ અથવા Calling group પસંદ કરો.":["देश या Calling group चुनें।","Choose a country or calling group."],"પહેલાં ચાલતા Callની Remark સાચવો.":["पहले चल रहे Call की Remark सेव करें।","Save the current call remark first."]," : દેશ / Calling group સાચવ્યો":[" : देश / Calling group सेव हुआ",": country / calling group saved"]};
const assignmentDemoPage=!!globalThis.location?.search&&new URLSearchParams(location.search).get('assignmentDemo')==='1';
const shellLanguages=['hi','en','gu'];
const shellLanguageKey=assignmentDemoPage?'paw-assignment-demo-language':'paw-language';
let lang='en';
try{lang=localStorage.getItem(shellLanguageKey)||(assignmentDemoPage?localStorage.getItem('paw-language'):null)||'en'}catch{}
if(!shellLanguages.includes(lang))lang='en';
document.documentElement.lang=lang;
const translationKeys=Object.keys(translations).sort((a,b)=>b.length-a.length);
function tr(s){s=String(s);if(lang==='gu')return s;let out='',i=0;while(i<s.length){let k=translationKeys.find(k=>s.startsWith(k,i));if(k){out+=translations[k][lang==='hi'?0:1];i+=k.length}else out+=s[i++]}return lang==='hi'&&typeof easyHindi==='function'?easyHindi(out):out}

let D=null,view=location.pathname==='/blessings'?'blessings':location.pathname==='/owner-access'?'owners':'overview',team='mission',query='',statusFilter='';const $=x=>document.getElementById(x);const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const role={owner:'Owner',head:'ICL Head',leader:'ICL Leader',member:'ICL Member',incharge:'PAW Incharge'};const tn=t=>t==='mission'?'Mission PAW Calling Team':t==='during'?'During PAW Calling Team':tr('બંને ટીમ');const user=id=>D.users.find(u=>u.id===id)?.name||tr('ફાળવવાનું બાકી');const owner=()=>D.me.role==='owner';const cs=()=>D.contacts.filter(c=>c.team===team);function toast(m){$('toast').textContent=tr(m);$('toast').style.display='block';setTimeout(()=>$('toast').style.display='none',6000)}let activeBatch='main';
const workspaceViews=['overview','masterData','contacts','desk','members','assignmentSetup','history','guide','events','owners','blessings','dailyPosts'];
function workspaceKey(person){return 'paw-workspace-v1:'+person.role+':'+person.id}
function readWorkspace(person){
 try{return JSON.parse(localStorage.getItem(workspaceKey(person))||'null')}catch{return null}
}
function rememberWorkspace(){
 if(!D||previewRole)return;
 try{localStorage.setItem(workspaceKey(D.me),JSON.stringify({view,step,batch:D.batchId,team,region:callingDataGroup}))}catch{}
}
function restoreWorkspace(saved,data){
 if(!saved)return;
 if(location.pathname==='/'&&workspaceViews.includes(saved.view)&&!saved.step)view=saved.view;else if(location.pathname==='/'&&Object.hasOwn(hubLabels,saved.step)){step=saved.step;view=saved.view}
 if(data.accessibleTeams?.includes(saved.team))team=saved.team;
 if(['india','international'].includes(saved.region))callingDataGroup=saved.region;
 overviewScope=team;
}
let loadGeneration=0;
async function load(requestedBatch=activeBatch){
 if(previewRole){render();return false}
 const generation=++loadGeneration;
 const read=batch=>fetch('/api/state',{headers:{'X-Paw-Batch':batch}});
 try{
  let response=await read(requestedBatch),data=await response.json();
  if(generation!==loadGeneration)return false;
  if(!response.ok){
   if(data.memberLogin||data.memberBatchLocked){
    D=null;liveData=null;$('modal').close();
    if(await resumeTeamJoin())return false;
    if(data.mustChange)showMemberPassword();else showMemberLogin();
    if(data.memberBatchLocked)toast(at('ICL ટીમ ફક્ત ચાલુ બૅચ જોઈ શકે છે.','ICL टीम सिर्फ चालू बैच देख सकती है।','ICL staff can only view the active batch.'));
    return false;
   }
   if(D){toast(data.error);return false}
   $('app').innerHTML='<div class="card">'+esc(data.error)+(data.signin?'<p><a class="session-action" href="/member-login">'+at('લૉગિન કરો','लॉगिन करें','Log in')+'</a></p>':'')+'</div>';
   return false;
  }
  if(!D){
   const saved=readWorkspace(data.me);
   if(data.me.role==='owner'&&saved?.batch!==data.batchId&&data.batches?.some(batch=>batch.id===saved?.batch)){
    const previous=await read(saved.batch);
    if(generation!==loadGeneration)return false;
    if(previous.ok){
     const sameOwner=await previous.json();
     if(generation!==loadGeneration)return false;
     if(sameOwner.me.id===data.me.id&&sameOwner.me.role===data.me.role)data=sameOwner;
    }
   }
   restoreWorkspace(saved,data);

  }
  if(D&&JSON.stringify(D.accessibleTeams)!==JSON.stringify(data.accessibleTeams))$('modal').close();
  D=data;liveData=data;activeBatch=data.batchId||'main';
  if(D.me.team!=='both')team=D.me.team;
  render();
  if(maybeOpenAssignmentDemo()||maybeOpenCallingDeskDemo())return true;
  resumePendingCall();
  if(!await maybeOpenAssignedMemberTrial())maybeRefreshCflEvents();
  return true;
 }catch{
  if(generation!==loadGeneration)return false;
  if(D)toast(at('જોડાણ મળ્યું નથી. ફરી પ્રયત્ન કરો.','कनेक्शन नहीं मिला। फिर कोशिश करें।','Could not connect. Please try again.'));
  else $('app').innerHTML=tr('<div class="card">જોડાણ મળ્યું નથી. <button onclick="load()">ફરી પ્રયત્ન કરો</button></div>');
  return false;
 }
}
function teamSaveFailure(message){toast(message);const error=$('teamSaveError');if(error){error.hidden=false;error.textContent=message}}
async function save(action,body,onSaved){if(isInteractiveCallingTrial()&&['callStart','call'].includes(action))return saveCallingTrial(action,body);if(previewRole){toast(tr('આ Previewમાં Save થતું નથી. સાચા કામમાં પાછા જઈને ફેરફાર કરો.'));return false}try{let r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({action,revision:D.revision,...(['call','callStart'].includes(action)?{callVersion:D.contacts.find(c=>c.id===body.id)?.callVersion||0,...(action==='call'?{callSessionId:D.activeCall?.id}:{} )}:{}),...body})});let x=await r.json();if(!r.ok){teamSaveFailure(x.error);if(r.status===409||r.status===403)await load();return false}toast(x.message);if(x.createdBatchId)activeBatch=x.createdBatchId;$('modal').close();await load();onSaved?.(x);return true}catch(e){teamSaveFailure(tr('જોડાણ તૂટ્યું. Update સાચવાયું છે કે નહીં તે Refresh કરીને તપાસો.'));return false}}
const menuPaths={
 masterData:'M3 5h18v14H3z M3 10h18M3 14.5h18M9 10v9',
 contacts:'M3 7h17l-4-4m5 14H4l4 4',
 desk:'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-2 2C10 20 4 14 3 5q0-2 2-2Z',
 overview:'M4 20v-7h3v7zm7 0V4h3v16zm7 0V9h3v11z',
 blessings:'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z',
 dailyPosts:'M3 4h18v16H3z M3 17l5-5 3 3 4-5 6 7 M8 8a1 1 0 1 0 0 .01Z',
 assignmentSetup:'M8 5H5v16h14V5h-3M8 3h8v4H8z M8 13l3 3 5-5',
 workshop:'M3 6h7l2 2h9v12H3z M3 11h18',
 members:'M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM5 21a7 7 0 0 1 14 0',
 events:'M3 6h18v15H3z M3 10h18M8 3v5m8-5v5M8 15h3',
 guide:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.1',
 owners:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M9 12l2 2 4-4',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6 M12 7v5l4 2'
};
function menuLabel(key,name){
 return '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+menuPaths[key]+'"/></svg><span>'+esc(name.replace(/^[^A-Za-z\u0900-\u0aff]+/,''))+'</span>';
}
function switchTeam(t){if(!accessTeams().includes(t))return;team=t;if(view==='contacts'&&owner()&&!previewRole)teamCreationBatch=activeBatch;if(view==='overview')overviewScope=t;render()}function render(){stopDailyPostsTimer();hubShell();controls();
 if(!accessTeams().includes(team)&&accessTeams().length)team=accessTeams()[0];
 const isMember=D.me.role==='member';
 const logoutLabel='<span aria-hidden="true">↪</span>'+at('લૉગઆઉટ','लॉग आउट','Log out');
 const sessionAction=D.localMode?'':D.auth?.kind==='member-password'?
  '<button class="session-action cfl-logout-btn" type="button" onclick="logoutMember()">'+logoutLabel+'</button>':
  D.auth?.kind==='owner-password'?'<button class="session-action cfl-logout-btn" type="button" onclick="logoutOwner()">'+logoutLabel+'</button>':
  '<a class="session-action cfl-logout-btn" target="_top" href="/signout-with-chatgpt?return_to=%2F">'+logoutLabel+'</a>';
 const initials=String(D.me.name||role[D.me.role]||'PAW').trim().split(/\s+/).slice(0,2).map(part=>Array.from(part)[0]||'').join('').toUpperCase();
 $('identity').innerHTML='<span class="session-avatar" aria-hidden="true">'+esc(initials)+'</span><div class="session-summary"><b>'+esc(D.me.name)+'</b>'+(D.me.name===role[D.me.role]?'':'<span>'+role[D.me.role]+'</span>')+'</div>'+sessionAction;
 $('sidebarSessionAction').innerHTML=sessionAction;
 const teamPages=['desk','overview','members','users','performance','calling'];
 if(['browse','file'].includes(step))teamPages.push('masterData');
 if(owner()&&!previewRole&&!isOwnerOverview()&&!['dailyPosts','assignmentSetup','guide'].includes(view))$('controls').innerHTML=batchToolbar('selector')+$('controls').innerHTML;
 const hideTeamTabs=!teamPages.includes(view);
 const teamOptions=accessTeams();
 const showTeamTabs=!hideTeamTabs&&(!isMember||teamOptions.length>1);
 $('teams').hidden=!showTeamTabs;
 $('teams').innerHTML=!showTeamTabs?'':teamOptions.map(t=>
  '<button class="'+(t===team?'active':'')+'" onclick="switchTeam(\''+t+'\')">'+tn(t)+
  ((view!=='masterData'&&D.teamLocks?.[t])?' 🔒':'')+'</button>'
 ).join('');
 if(!accessTeams().length&&!hideTeamTabs){
 if(D.me.role==='head'){
  $('title').textContent=at('કામનો સારાંશ','काम का सारांश','Overview');
  $('app').innerHTML='<section class="card"><h2>'+at('હાલ કોઈ Calling Team ખુલ્લી નથી','अभी कोई Calling Team खुली नहीं है','No calling team is open')+'</h2><p>'+at('Owner Mission અથવા During ખોલશે ત્યારે અહીં ટીમ અને તેની પ્રગતિ દેખાશે.','Owner Mission या During खोलेंगे तो यहां टीम और उसकी प्रगति दिखेगी।','The team and its progress appear here when the Owner opens Mission or During.')+'</p></section>';
  return;
 }
 lockedScreen();return
}
rememberWorkspace();hubPage()}
function blessingsText(en,hi){return lang==='hi'?hi:en}
function showBlessingNotification(notification){
 const name=esc(notification.name);
 modal('<h2>'+name+' · ' + blessingsText('Blessings WhatsApp message','Blessings का WhatsApp संदेश') + '</h2><p>' + blessingsText('10 points were added. Send this message to the person who shared the referral link.','10 पॉइंट जोड़े गए। यह संदेश उस व्यक्ति को भेजें जिसने रेफ़रल लिंक शेयर किया था।') + '</p><label>'+blessingsText('Message','संदेश')+'<textarea id="blessing-notification" rows="10" readonly>'+esc(notification.message)+'</textarea></label><div class="toolbar">'+(notification.whatsapp?'<a href="'+esc(notification.whatsapp)+'" target="_blank" rel="noreferrer">Open '+name+'’s WhatsApp</a>':'<span>' + blessingsText('No valid WhatsApp number is saved for this profile.','इस प्रोफ़ाइल के लिए सही WhatsApp नंबर सेव नहीं है।') + '</span>')+'<button type="button" class="ghost" id="copy-blessing-notification">' + blessingsText('Copy message','संदेश कॉपी करें') + '</button></div>');
 $('copy-blessing-notification').onclick=async()=>{
  const field=$('blessing-notification');
  try{await navigator.clipboard.writeText(field.value);toast(blessingsText('Message copied.','संदेश कॉपी हुआ।'))}
  catch{field.focus();field.select();}
 };
}
async function blessingsHome(){
 const batch=activeBatch,requestedStep=step;
 $('app').innerHTML='<p role="status">' + blessingsText('Loading Blessings…','Blessings खुल रहा है…') + '</p>';
 try {
  const response=await fetch('/api/blessings?lang='+lang,{headers:{'X-Paw-Batch':batch}});
  const data=await response.json();
  if(view!=='blessings'||previewRole||step!==requestedStep||activeBatch!==batch)return;
  if(!response.ok)throw new Error(data.error);
  const memberView=D.me.role==='member';
  const ownerView=owner()&&Array.isArray(data.profiles);
  const profiles=ownerView?data.profiles:[];
  const options=profiles.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('');
  const current=data.current;
  const personal=data.personal;
  const batchLabel=current?.name||data.selectedName||'PAW';
  const registration=memberView?(current?'':'<section class="card"><p>'+
   blessingsText('Registration is not open for this batch. Ask the Owner to save the registration URL and activate Blessings for this batch.','Owner के रजिस्ट्रेशन खोलने पर आप अपना Blessings लिंक बना सकेंगे।')+
   '</p></section>'):current?.url?'<section class="card blessings-guide"><h2>'+esc(current.name)+' · ' + blessingsText('PAW Registration','PAW रजिस्ट्रेशन') + '</h2><p>' + blessingsText('Register using the main link first. If you’ve already registered, create your personal link below.','पहले मुख्य लिंक से रजिस्ट्रेशन करें। रजिस्ट्रेशन हो चुका है तो नीचे अपना व्यक्तिगत लिंक बनाएँ।') + '</p><a href="'+esc(current.url)+'" target="_blank" rel="noreferrer">' + blessingsText('Open registration form','रजिस्ट्रेशन फ़ॉर्म खोलें') + '</a></section>':'<section class="card"><h2>'+esc(batchLabel)+' · ' + blessingsText('PAW Registration','PAW रजिस्ट्रेशन') + '</h2><p>'+(owner()?blessingsText('Enter the workshop registration URL below and select Save and make this batch active to enable member links.','इस बैच का मुख्य रजिस्ट्रेशन लिंक नीचे सेव करें।'):blessingsText('The registration link will appear here when the Owner adds it to the active batch.','Owner चालू बैच का रजिस्ट्रेशन लिंक जोड़ेंगे, तब वह यहाँ दिखेगा।'))+'</p></section>';
  const invite=memberView&&personal?'<section class="card"><h2>'+
   blessingsText('Your personal registration link','आपका व्यक्तिगत रजिस्ट्रेशन लिंक')+
   '</h2><input id="blessings-link" type="url" aria-label="'+blessingsText('Personal link','व्यक्तिगत लिंक')+
   '" readonly value="'+esc(personal.link)+'"><p><strong>'+personal.points+' '+blessingsText('points','पॉइंट')+
   '</strong> · '+personal.count+' '+blessingsText('verified registrations','सत्यापित रजिस्ट्रेशन')+
   '</p><p class="small">'+blessingsText('Earn 10 points for each verified registration through your link.','आपके लिंक से हर सत्यापित रजिस्ट्रेशन पर 10 पॉइंट मिलते हैं।')+
   '</p><div class="toolbar"><button type="button" id="blessings-copy" class="ghost">'+blessingsText('Copy personal link','व्यक्तिगत लिंक कॉपी करें')+
   '</button><a href="https://wa.me/?text='+encodeURIComponent(personal.message)+'" target="_blank" rel="noreferrer">'+
   blessingsText('Share on WhatsApp','WhatsApp पर शेयर करें')+
   '</a><button class="ghost" type="button" id="blessings-share" hidden>'+blessingsText('Share to other apps','दूसरे ऐप में शेयर करें')+'</button></div></section>':personal?'<section class="card"><h2>' + blessingsText('Your personal registration link','आपका व्यक्तिगत रजिस्ट्रेशन लिंक') + '</h2><label>' + blessingsText('Personal link','व्यक्तिगत लिंक') + '<input id="blessings-link" type="url" readonly value="'+esc(personal.link)+'"></label><label>' + blessingsText('Registration message','रजिस्ट्रेशन संदेश') + '<textarea id="blessings-message" rows="6" readonly>'+esc(personal.message)+'</textarea></label><div class="toolbar"><button type="button" class="ghost" id="blessings-copy">' + blessingsText('Copy message and link','संदेश और लिंक कॉपी करें') + '</button><strong>'+personal.points+' Blessings · '+personal.count+' ' + blessingsText('verified registrations','सत्यापित रजिस्ट्रेशन') + '</strong><a href="https://wa.me/?text='+encodeURIComponent(personal.message)+'" target="_blank" rel="noreferrer">' + blessingsText('Share on WhatsApp','WhatsApp पर शेयर करें') + '</a><button class="ghost" type="button" id="blessings-share" hidden>' + blessingsText('Share to status or other apps','स्टेटस या दूसरे ऐप में शेयर करें') + '</button></div>'+(personal.referrals?.length?'<h3>' + blessingsText('People who joined from your link','आपके लिंक से जुड़े लोग') + '</h3><ul>'+personal.referrals.map(name=>'<li>'+esc(name)+'</li>').join('')+'</ul>':'<p class="small">' + blessingsText('People who join from your link will appear here after the Owner confirms their registration.','Owner के रजिस्ट्रेशन की पुष्टि करने के बाद यहाँ आपके लिंक से जुड़े लोगों के नाम दिखेंगे।') + '</p>')+'</section>':current?'<section class="card"><h2>' + blessingsText('Create your personal registration link','अपना व्यक्तिगत रजिस्ट्रेशन लिंक बनाएँ') + '</h2><form id="blessings-self"><label>' + blessingsText('Your name','आपका नाम') + '<input name="name" autocomplete="name" maxlength="120" required></label><label>' + blessingsText('Mobile number','मोबाइल नंबर') + '<input name="phone" type="tel" autocomplete="tel" maxlength="25" required></label><button>' + blessingsText('Generate your link','लिंक बनाएँ') + '</button></form><p id="blessings-feedback" role="status"></p></section>':'';
  const congratulations=!memberView&&personal?.congratulations?'<section class="card"><h2>' + blessingsText('Your Blessings message','आपका Blessings संदेश') + '</h2><label>' + blessingsText('Congratulations message','बधाई संदेश') + '<textarea id="blessings-congratulations" rows="10" readonly>'+esc(personal.congratulations)+'</textarea></label><div class="toolbar"><button type="button" id="blessings-copy-congratulations">' + blessingsText('Copy message','संदेश कॉपी करें') + '</button><a href="https://wa.me/?text='+encodeURIComponent(personal.congratulations)+'" target="_blank" rel="noreferrer">' + blessingsText('Share on WhatsApp','WhatsApp पर शेयर करें') + '</a></div></section>':'';
  const leaderboard='<section class="card"><h2>'+esc(batchLabel)+' · ' + blessingsText('Leaderboard','लीडरबोर्ड') + '</h2>'+(data.leaderboard.length?'<div class="tablewrap"><table><thead><tr><th>' + blessingsText('Rank','रैंक') + '</th><th>' + blessingsText('Name','नाम') + '</th><th>' + blessingsText('Verified registrations','सत्यापित रजिस्ट्रेशन') + '</th><th>Blessings</th></tr></thead><tbody>'+data.leaderboard.map(row=>'<tr><td>'+row.rank+'</td><td>'+esc(row.name)+'</td><td>'+row.count+'</td><td>'+row.points+'</td></tr>').join('')+'</tbody></table></div>':(current?'<p>' + blessingsText('The people with the most verified referrals will appear here.','सबसे ज़्यादा सत्यापित रेफ़रल वाले लोगों के नाम यहाँ दिखेंगे।') + '</p>':'<p>' + blessingsText('This batch has no verified referral registrations yet.','इस बैच में अभी कोई सत्यापित रेफ़रल रजिस्ट्रेशन नहीं है।') + '</p>'))+'</section>';
  const guide=ownerView?'<p class="small">' + blessingsText('Each account gets one personal link per batch. When a new batch opens, each person can create a new link.','हर अकाउंट को हर बैच के लिए एक व्यक्तिगत लिंक मिलता है। नया बैच खुलने पर हर व्यक्ति नया लिंक बना सकता है।') + '</p>':'';
  const preview=ownerView&&!personal?'<section class="card"><h2>'+esc(batchLabel)+' · ' + blessingsText('Invitation preview','निमंत्रण का प्रीव्यू') + '</h2><label>' + blessingsText('Your personal referral link will appear in this message once you create it.','व्यक्तिगत रेफ़रल लिंक बनाने के बाद वह इस संदेश में दिखेगा।') + '<textarea rows="6" readonly>'+esc(data.invitePreview||'')+'</textarea></label></section>':'';
  const memberSummary=memberView?'<section class="card"><h2>'+esc(D.batchName||batchLabel)+' · '+esc(D.me.name)+'</h2><p>'+blessingsText('Verified registrations','सत्यापित रजिस्ट्रेशन')+' · '+(personal?.count??data.progress?.count??0)+' &nbsp; · &nbsp; '+(personal?.points??data.progress?.points??0)+' '+blessingsText('points','पॉइंट')+'</p><p>'+blessingsText('Each verified referral earns 10 points.','हर सत्यापित रेफ़रल पर 10 पॉइंट मिलते हैं।')+'</p></section>':'';
  const workshopLink='<section class="card blessings-guide"><h2>Workshop Blessings</h2><p>'+
   blessingsText('Workshop links and points are separate from this PAW batch.','वर्कशॉप के लिंक और अंक इस PAW बैच से अलग हैं।')+
   '</p><a target="_blank" rel="noopener noreferrer" href="https://workshop-blessings-independent.sajjadshaikh.chatgpt.site/">'+
   blessingsText('Open Workshop Blessings ↗','Workshop Blessings खोलें ↗')+'</a></section>';
  const panels=step==='rank'?leaderboard:step==='earned'?'<section class="card"><h2>'+esc(batchLabel)+'</h2><p>'+(personal?.count??data.progress?.count??0)+' · '+(personal?.points??data.progress?.points??0)+' '+at('પોઇન્ટ','अंक','points')+'</p>'+(personal?.referrals||[]).map(name=>'<p>'+esc(name)+'</p>').join('')+'</section>':step==='settings'?guide:step==='link'?invite+registration:memberSummary+invite+registration+preview+congratulations+workshopLink;
  $('app').innerHTML=panels+(ownerView&&step==='settings'?'<section class="card"><h2>' + blessingsText('Owner · Batch registration settings','Owner · बैच की रजिस्ट्रेशन सेटिंग्स') + '</h2><form id="blessing-url"><label>' + blessingsText('Registration URL','रजिस्ट्रेशन URL') + '<input name="url" type="url" maxlength="2000" required value="'+esc(data.url)+'"></label><details class="overview-disclosure"><summary>' + blessingsText('Invitation date and time (IST)','निमंत्रण की तारीख और समय (IST)') + '</summary><p class="small">' + blessingsText('Leave this blank to use this batch’s workshop schedule. Save the website date here only if it belongs to this batch.','खाली छोड़ने पर इस बैच का वर्कशॉप शेड्यूल इस्तेमाल होगा। वेबसाइट की तारीख इसी बैच की हो तभी यहाँ सेव करें।') + '</p><button type="button" class="ghost" id="blessing-check-date">' + blessingsText('Check CFL website','CFL वेबसाइट देखें') + '</button><p id="blessing-website-date" role="status"></p><label>' + blessingsText('Date','तारीख') + '<input type="date" name="inviteDate" value="'+esc(data.inviteSchedule?.date||'')+'"></label><label>' + blessingsText('Start time','शुरू होने का समय') + '<input type="time" name="inviteStart" value="'+esc(data.inviteSchedule?.startTime||'')+'"></label><label>' + blessingsText('End time','खत्म होने का समय') + '<input type="time" name="inviteEnd" value="'+esc(data.inviteSchedule?.endTime||'')+'"></label></details><div class="toolbar"><button name="mode" value="save">' + blessingsText('Save settings','सेटिंग्स सेव करें') + '</button><button name="mode" value="activate">' + blessingsText('Save and make this batch active','सेव करें और इस बैच को चालू करें') + '</button></div>'+(data.active&&data.url?'<p>' + blessingsText('This batch is active for Blessings.','यह बैच Blessings के लिए चालू है।') + '</p>':'')+'</form></section>'+
   (profiles.length?'<details class="card"><summary><strong>' + blessingsText('Owner · Verify a completed referral','Owner · पूरे हुए रेफ़रल की पुष्टि करें') + '</strong></summary><p>' + blessingsText('Check the referral code and registration ID in the registration report. Confirming here adds 10 points.','रजिस्ट्रेशन रिपोर्ट में रेफ़रल कोड और रजिस्ट्रेशन आईडी जाँचें। यहाँ पुष्टि करने पर 10 पॉइंट जुड़ेंगे।') + '</p><form id="blessing-credit"><label>' + blessingsText('Referral profile','रेफ़रल प्रोफ़ाइल') + '<select name="ref" required><option value="">' + blessingsText('Select a profile','प्रोफ़ाइल चुनें') + '</option>'+options+'</select></label><label>' + blessingsText('Registration reference','रजिस्ट्रेशन का रेफ़रेंस') + '<input name="registrationId" maxlength="100" placeholder="' + blessingsText('Unique registration ID','यूनिक रजिस्ट्रेशन आईडी') + '" required></label><label>' + blessingsText('Registered participant name','रजिस्टर करने वाले प्रतिभागी का नाम') + '<input name="registrant" maxlength="120" placeholder="' + blessingsText('Name shown in the congratulations message','बधाई संदेश में दिखने वाला नाम') + '"></label><button>' + blessingsText('Confirm registration','रजिस्ट्रेशन की पुष्टि करें') + '</button></form><details><summary>' + blessingsText('Referral codes for matching registrations','रजिस्ट्रेशन मिलाने के लिए रेफ़रल कोड') + '</summary><ul>'+profiles.map(p=>'<li>'+esc(p.name)+' · <code>'+esc(p.id)+'</code></li>').join('')+'</ul></details></details>':''):'');
  const check=$('blessing-check-date');
  if(check)check.onclick=async()=>{
   const status=$('blessing-website-date');
   const fields=$('blessing-url').elements;
   status.textContent=blessingsText('Checking Coach For Life…','Coach For Life की वेबसाइट देख रहे हैं…');
   check.disabled=true;
   try{
    const response=await fetch('/api/events/refresh',{method:'POST',headers:{'X-Paw-Batch':batch}});
    const result=await response.json();
    const website=result.events?.nextPaw;
    if(!response.ok||!result.events?.checks?.paw?.ok||website?.status!=='announced')throw new Error(blessingsText('Could not verify an upcoming date on the CFL website.','CFL वेबसाइट पर अगली तारीख की पुष्टि नहीं हो सकी।'));
    status.textContent=blessingsText('CFL website','CFL वेबसाइट')+' · '+website.date+' · '+[website.startTime,website.endTime].filter(Boolean).join(' – ')+' IST';
    const use=document.createElement('button');
    use.type='button';use.className='ghost';use.textContent=blessingsText('Use this date for ','यह तारीख इस्तेमाल करें · ')+batchLabel;
    use.onclick=()=>{fields.inviteDate.value=website.date;fields.inviteStart.value=website.startTime||'';fields.inviteEnd.value=website.startTime&&website.endTime>website.startTime?website.endTime:'';use.remove();status.textContent+=' · '+blessingsText('Save settings to apply.','लागू करने के लिए सेटिंग्स सेव करें।');};
    status.append(' ',use);
   }catch(error){status.textContent=error.message;}
   finally{check.disabled=false;}
  };
  for(const [id,action] of [['blessing-url','blessingsSetup'],['blessing-credit','blessingsCredit']]){
   const form=$(id);
   if(form)form.onsubmit=event=>{
    event.preventDefault();
    save(action,{...Object.fromEntries(new FormData(form)),activate:event.submitter?.value==='activate',language:lang},
     result=>{if(result.blessingNotification)showBlessingNotification(result.blessingNotification)});
   };
  }
  const share=$('blessings-share');
  if(share&&typeof navigator.share==='function'){
   share.hidden=false;
   share.onclick=async()=>{try{await navigator.share({text:personal.message})}catch(error){if(error.name!=='AbortError')toast(blessingsText('Copy the message and share it from WhatsApp.','संदेश कॉपी करके WhatsApp से शेयर करें।'))}};
  }
  const self=$('blessings-self');
  if(self)self.onsubmit=async event=>{
   event.preventDefault();
   const button=self.querySelector('button');
   const feedback=$('blessings-feedback');
   button.disabled=true;
   try {
    const response=await fetch('/api/blessings?lang='+lang,{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':batch},body:JSON.stringify({...Object.fromEntries(new FormData(self)),batchId:current.id})});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error);
    if(view==='blessings'&&activeBatch===batch){
     D.revision=result.revision??D.revision;
     await blessingsHome();
    }
   } catch(error){feedback.textContent=error.message;}
   finally{button.disabled=false;}
  };
  for(const [buttonId,fieldId] of [['blessings-copy',memberView?'blessings-link':'blessings-message'],['blessings-copy-congratulations','blessings-congratulations']]){
   const copy=$(buttonId);
   if(copy)copy.onclick=async()=>{
    const field=$(fieldId);
    try {await navigator.clipboard.writeText(field.value);copy.textContent=blessingsText('Copied','कॉपी हुआ');}
    catch {field.focus();field.select();}
   };
  }
 }catch(error){
  if(view==='blessings'&&activeBatch===batch)$('app').textContent=error.message||blessingsText('Could not load Blessings.','Blessings नहीं खुल सका।');
 }
}
let overviewScope='mission',overviewLeader='',overviewMember='',overviewPending='all',overviewSearch='',overviewPage=1;
function overviewReasons(c,now=Date.now()){
 const reasons=[];if(c.remarkPending)reasons.push('remark');if(!c.member)reasons.push('unassigned');if(!c.calls)reasons.push('uncalled');if(c.status==='ફરી કૉલ')reasons.push('callback');if(c.status==='જવાબ નથી')reasons.push('noanswer');if(c.calls&&c.status==='બાકી')reasons.push('outcome');if(c.team==='during'){if(!c.welcome)reasons.push('welcome');for(let i=0;i<4;i++)if(!c.assignments?.[i])reasons.push('a'+(i+1))}
 const scheduled=c.next&&/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(c.next)?Date.parse(c.next+(c.next.endsWith('Z')||/[+-]\d\d:\d\d$/.test(c.next)?'':'+05:30')):NaN;
 if(Number.isFinite(scheduled)&&scheduled<now&&reasons.some(r=>['uncalled','callback','noanswer','outcome','welcome'].includes(r)))reasons.unshift('overdue');return reasons
}
function overviewMetrics(contacts){const total=contacts.length,called=contacts.filter(c=>c.calls>0).length,welcomed=contacts.filter(c=>c.welcome).length;return {total,called,attempts:contacts.reduce((n,c)=>n+(Number(c.calls)||0),0),uncalled:total-called,welcomed,welcomePending:contacts.filter(c=>c.team==='during'&&!c.welcome).length,registered:contacts.filter(c=>c.status==='Registered').length,attended:contacts.filter(c=>c.calls>0&&['વાત થઈ','રસ નથી','Registered'].includes(c.status)).length,outcomeMissing:contacts.filter(c=>c.calls>0&&!['વાત થઈ','રસ નથી','Registered','ફરી કૉલ','જવાબ નથી'].includes(c.status)).length,remarksPending:contacts.filter(c=>c.remarkPending).length,callbacks:contacts.filter(c=>c.calls>0&&c.status==='ફરી કૉલ').length,noanswer:contacts.filter(c=>c.calls>0&&c.status==='જવાબ નથી').length,unassigned:contacts.filter(c=>!c.member).length,operationalPending:contacts.filter(c=>overviewReasons(c).some(r=>!/^a[1-4]$/.test(r))).length,assignments:[0,1,2,3].map(i=>contacts.filter(c=>c.team==='during'&&c.assignments?.[i]).length)}}
function overviewGroups(contacts,users){const get=id=>users.find(u=>u.id===id);const members=users.filter(u=>u.active&&u.role==='member').map(u=>({...u,...overviewMetrics(contacts.filter(c=>c.member===u.id)),leaderName:get(u.leader)?.name||''}));const leaders=users.filter(u=>u.active&&u.role==='leader').map(l=>{let ms=users.filter(u=>u.active&&u.role==='member'&&u.leader===l.id&&u.team===l.team);let data=contacts.filter(c=>c.team===l.team&&ms.some(m=>m.id===c.member));let m=overviewMetrics(data);return {...l,...m,memberCount:ms.length,done:l.team==='mission'?m.called:m.welcomed,rate:m.total?(l.team==='mission'?m.called:m.welcomed)/m.total:null}});return {members,leaders}}
function overviewSelection(contacts,users,allowed,scope,leader,member,actor){
 if(actor?.role==='leader'||actor?.role==='member'){
  const mine=actor.role==='member';
  users=users.filter(u=>u.active&&u.team===actor.team&&(mine?u.id===actor.id:u.id===actor.id||u.role==='member'&&u.leader===actor.id));
  const ids=new Set(users.filter(u=>u.role==='member').map(u=>u.id));
  contacts=contacts.filter(c=>c.team===actor.team&&ids.has(c.member));
  leader=mine?'':actor.id;
  if(mine)member=actor.id;
 }
 const phaseUsers=users.filter(u=>u.active&&(u.team==='both'||allowed.includes(u.team))&&(u.team==='both'||scope==='all'||u.team===scope));
 const leaders=phaseUsers.filter(u=>u.role==='leader');if(leader&&!leaders.some(l=>l.id===leader)){leader='';member=''}
 const members=phaseUsers.filter(u=>u.role==='member'&&(!leader||u.leader===leader));if(member&&!members.some(u=>u.id===member))member='';
 const chosen=phaseUsers.find(u=>u.id===member),chosenLeader=phaseUsers.find(u=>u.id===leader);
 const selected=contacts.filter(c=>allowed.includes(c.team)&&(scope==='all'||c.team===scope)&&(!leader||users.some(u=>u.id===c.member&&u.leader===leader))&&(!member||c.member===member));
 const scopedUsers=phaseUsers.filter(u=>u.role==='leader'?(!leader||u.id===leader)&&(!member||u.id===chosen?.leader):u.role==='member'?(!leader||u.leader===leader)&&(!member||u.id===member):true);
 return {selected,phaseUsers,leaders,members,groups:overviewGroups(selected,scopedUsers),metrics:overviewMetrics(selected),effectiveScope:chosen?.team||chosenLeader?.team||scope,leader,member}
}
function overviewScopeNote(){let l=D.users.find(u=>u.id===overviewLeader),u=D.users.find(u=>u.id===overviewMember);let phase=u?.team||l?.team||overviewScope;const path=[phase==='all'?tr('બંને ટીમ'):tn(phase),l?.name||(u?.leader?D.users.find(x=>x.id===u.leader)?.name:'')||at('બધા Leaders','सभी Leaders','All leaders'),u?.name||at('બધા Members','सभी Members','All members')];return '<div class="notice" id="overviewScopeNote" style="margin-top:16px"><b>'+path.map(esc).join(' → ')+'</b><br>'+at('નીચેના બધા Box, પ્રગતિ અને બાકી કામ ફક્ત આ પસંદગીનાં છે.','नीचे के सभी Box, प्रगति और बाकी काम सिर्फ इस चयन के हैं।','Every card, progress figure and pending-work list below applies only to this selection.')+'</div>'}
function overviewCards(m,groups,ownerDesign=false){const rows=[
 [at('કુલ Participants','कुल Participants','Participants'),m.total,at('આ પસંદગીમાં કુલ લોકો.','इस चयन में कुल लोग।','Total people in this selection.')],
 [at('ICL Leaders','ICL Leaders','ICL leaders'),groups.leaders.length,at('આ પસંદગી સાથે જોડાયેલા Leaders.','इस चयन से जुड़े Leaders।','Leaders associated with this selection.')],
 [at('ICL Members','ICL Members','ICL members'),groups.members.length,at('આ પસંદગીમાં કામ કરતા Members.','इस चयन में काम करने वाले Members।','Members included in this selection.')],
 [at('પહેલો Call નોંધાયો','पहला Call दर्ज','Participants called'),m.called,at('ઓછામાં ઓછો એક Call નોંધાયો હોય તેવા લોકો.','जिन लोगों का कम से कम एक Call दर्ज है।','People with at least one recorded call.')],
 [at('પહેલો Call બાકી','पहला Call बाकी','First call pending'),m.uncalled,at('હજી એક પણ Call નોંધાયો નથી.','अभी एक भी Call दर्ज नहीं है।','People with no call recorded yet.')],
 [at('ફરી Call કરવાનો','फिर Call करना है','Callbacks'),m.callbacks,at('હાલનો Status “ફરી Call” છે.','जिनका वर्तमान Status “फिर Call” है।','People whose current status is Call back.')],
 [at('જવાબ મળ્યો નથી','जवाब नहीं मिला','No answer'),m.noanswer,at('Call કર્યો, પણ છેલ્લી નોંધ મુજબ જવાબ મળ્યો નથી.','Call किया, पर आखिरी नोट के अनुसार जवाब नहीं मिला।','Called, but the latest status records no answer.')],
 [at('Member ફાળવવાના બાકી','Member आवंटन बाकी','Unassigned participants'),overviewLeader||overviewMember?'—':m.unassigned,overviewLeader||overviewMember?at('ફક્ત આખી ટીમ પસંદ હોય ત્યારે લાગુ પડે છે.','सिर्फ पूरी टीम चुनी हो तब लागू है।','Applies only when viewing the whole team.'):at('હજી કોઈ Memberને સોંપ્યા નથી.','अभी किसी Member को नहीं दिए हैं।','People not assigned to any member yet.')]
 ];
 const queue=['uncalled','callback','noanswer','unassigned'];
 const card=([label,value,description],index)=>{
  const kind=queue[index-4], interactive=ownerDesign&&kind&&value!=='—';
  const style='class="card stat tone-'+['blue','purple','indigo','green','orange','amber','rose','slate'][index]+'" data-overview-card="'+esc(label)+'"';
  const contents='<span>'+label+'</span><strong>'+value+'</strong><span style="display:block;line-height:1.6">'+description+'</span>';
  return interactive?'<button type="button" '+style+' onclick="openOverviewQueue(\''+kind+'\')">'+contents+'</button>':'<div '+style+'>'+contents+'</div>';
 };
 if(!ownerDesign)return '<div class="stats">'+rows.map(card).join('')+'</div>';
 return '<div class="stats">'+rows.slice(0,4).map(card).join('')+'</div>'+
  '<section class="owner-queue"><h2>'+at('બાકી કૉલ અને આગળનું કામ','बाकी कॉल और अगला काम','Calling Queue &amp; Next Actions')+'</h2>'+
  '<div class="stats">'+rows.slice(4).map((row,index)=>card(row,index+4)).join('')+'</div></section>';
}
function openOverviewQueue(kind){
 setOverviewFilter('pending',kind);
 $('progressPending')?.setAttribute?.('open','');
 $('overviewPendingTable')?.scrollIntoView?.({block:'start'});
}
function ownerOverviewProgress(metrics,leaders){
 const percent=metrics.total?Math.round(100*metrics.called/metrics.total):0;
 const label=at('કૉલની પ્રગતિ','कॉल की प्रगति','Calling progress');
 const columns=[at('લીડર','लीडर','Leader'),at('ફાળવેલા','आवंटित','Assigned'),at('કૉલ કરેલા','कॉल किए','Called'),at('પહેલો કૉલ બાકી','पहला कॉल बाकी','First call pending'),at('પ્રગતિ','प्रगति','Progress')];
 return '<div class="owner-progress-grid"><section class="card"><h2>'+label+'</h2>'+
  (metrics.total?'<div class="owner-progress-meter"><div class="owner-progress-ring" style="--call-progress:'+percent+'%" aria-hidden="true"><strong>'+percent+'%</strong></div>'+
  '<div><strong>'+metrics.called+' / '+metrics.total+'</strong><p>'+at('એક કે વધુ કૉલ નોંધાયા','एक या अधिक कॉल दर्ज','At least one call recorded')+'</p></div></div>':
  '<p>'+at('આ પસંદગીમાં કોઈ Participant નથી.','इस चयन में कोई Participant नहीं है।','No participants in this selection.')+'</p>')+'</section>'+
  '<section class="card"><h2>'+at('ટીમની કૉલ પ્રગતિ','टीम के कॉल की प्रगति','Team Calling Progress')+'</h2>'+
  (leaders.length?'<div class="tablewrap"><table><thead><tr>'+columns.map(column=>'<th scope="col">'+column+'</th>').join('')+
   '</tr></thead><tbody>'+leaders.map(leader=>'<tr><th scope="row">'+esc(leader.name)+'</th><td>'+leader.total+'</td><td>'+leader.called+
   '</td><td>'+leader.uncalled+'</td><td>'+(leader.total?Math.round(100*leader.called/leader.total)+'%':'—')+'</td></tr>').join('')+
   '</tbody></table></div>':'<p>'+at('આ પસંદગીમાં કોઈ લીડર નથી.','इस चयन में कोई लीडर नहीं है।','No leaders in this selection.')+'</p>')+'</section></div>';
}
function setOverviewScope(t){if(!accessTeams().includes(t))return;overviewScope=t;team=t;overviewLeader='';overviewMember='';overviewPending='all';overviewSearch='';overviewOutcome='all';overviewResultPage=1;overviewPage=1;render()}
function setOverviewFilter(key,value){if(key==='leader'||key==='member'){overviewPending='all';overviewSearch='';overviewOutcome='all';overviewResultPage=1}if(key==='leader'){overviewLeader=value;overviewMember=''}if(key==='member')overviewMember=value;if(key==='pending')overviewPending=value;overviewPage=1;overview()}
function focusOverviewMember(id){overviewMember=id;overviewPending='all';overviewPage=1;overview();$('overviewPendingTable')?.scrollIntoView?.({behavior:'smooth',block:'start'})}
function focusOverviewLeader(id){overviewLeader=id;overviewMember='';overviewPage=1;overview();$('overviewMemberTable')?.scrollIntoView?.({behavior:'smooth',block:'start'})}
function pendingName(r){const labels={unassigned:['Member ફાળવવાના બાકી','Member आवंटन बाकी','Member not assigned'],uncalled:['પહેલો Call બાકી','पहला Call बाकी','First call pending'],callback:['ફરી Call કરવાનો','फिर Call करना है','Call back'],noanswer:['જવાબ મળ્યો નથી','जवाब नहीं मिला','No answer'],outcome:['Callનું પરિણામ બાકી','Call का परिणाम बाकी','Call outcome missing'],welcome:['Welcome Call બાકી','Welcome Call बाकी','Welcome call pending'],remark:['Callનું પરિણામ / Remark બાકી','Call का परिणाम / Remark बाकी','Call outcome / remark pending'],overdue:['નક્કી કરેલો Call મોડો','तय Call की तारीख बीती','Scheduled call overdue']};return /^a[1-4]$/.test(r)?'A'+r.slice(1)+' · '+at('Completion નોંધ બાકી','Completion दर्ज नहीं','Completion not recorded'):at(...(labels[r]||['','','']))}
function updateOverviewSearch(input){
 overviewSearch=input.value;
 overviewPage=1;
 renderOverviewPending();
}
function roleProgress(m,groups){
 const r=D.me.role;
 const title=r==='member'?at('મારી કૉલિંગ શીટ','मेरी कॉलिंग शीट','My calling sheet'):r==='leader'?at('મારી ટીમ','मेरी टीम','My team'):at('સમગ્ર ICL ટીમ','पूरी ICL टीम','ICL team');
 const bar=(name,n,total,color)=>{
  const pct=total?Math.round(n*100/total):0;
  return '<div class="call-bar"><span>'+esc(name)+'</span><strong>'+n+' / '+total+' · '+pct+'%</strong><div><i style="width:'+pct+'%;background:'+color+'"></i></div></div>';
 };
 const rows=r==='leader'?groups.members:r==='head'?groups.leaders:[];
 const called=at('કૉલ કરેલા','कॉल किए','Participants called');
 return '<section class="card role-progress"><h2>'+title+' · '+esc(D.me.name)+' · '+esc(D.batchName||'PAW')+'</h2>'+
 '<p>'+esc(tn(overviewScope))+' · '+at('કુલ લોકો','कुल लोग','Participants')+' <b>'+m.total+'</b> · '+at('કુલ કૉલ પ્રયાસ','कुल कॉल प्रयास','Call attempts')+' <b>'+m.attempts+'</b></p>'+
 (r==='head'?'<p>ICL Leaders · '+groups.leaders.length+' &nbsp; ICL Members · '+groups.members.length+' &nbsp; '+at('ફાળવવાના બાકી','आवंटन बाकी','Unassigned')+' · '+m.unassigned+'</p>':'')+
 '<div class="call-graphs"><div>'+bar(called,m.called,m.total,'#08776f')+
 bar(at('પહેલો કૉલ બાકી','पहली कॉल बाकी','First call pending'),m.uncalled,m.total,'#b46712')+
 bar(at('રજીસ્ટર થયા','रजिस्टर हुए','Registered'),m.registered,m.total,'#5246aa')+'</div><div>'+
 bar(at('વાત થઈ','बात हुई','Spoke with us'),m.attended,m.total,'#2063a2')+
 bar(at('ફરી કૉલ','दोबारा कॉल','Callbacks'),m.callbacks,m.total,'#be6411')+
 bar(at('જવાબ નથી','जवाब नहीं','No answer'),m.noanswer,m.total,'#af3851')+'</div></div>'+
 (rows.length?'<h3>'+called+' · '+(r==='leader'?'ICL Member':'ICL Leader')+'</h3><div class="call-graphs">'+rows.map(x=>bar(x.name,x.called,x.total,'#08776f')).join('')+'</div>':'')+
 (!m.total?'<p>'+at('આ પસંદગીમાં કોઈ કૉલ નથી.','इस चयन में कोई कॉल नहीं है।','No participants in this selection.')+'</p>':'')+'</section>';
}
function overview(){
 const personal=D.me.role==='member',ownTeam=D.me.role==='leader',chart=personal||ownTeam||D.me.role==='head';
 const allowed=accessTeams();if(!allowed.includes(overviewScope))overviewScope=allowed[0]||'mission';
 const phaseButtons=allowed.map(t=>'<button class="'+(overviewScope===t?'active':'')+'" aria-pressed="'+(overviewScope===t)+'" onclick="setOverviewScope(\''+t+'\')">'+tn(t)+((D.teamLocks?.[t])?' 🔒':'')+'</button>').join('');
 $('teams').innerHTML=isOwnerOverview()?'<div class="owner-command-bar">'+batchToolbar('selector')+
  '<div class="owner-phase-switch" role="group" aria-label="Calling team">'+phaseButtons+'</div>'+
  '<div class="owner-command-actions"><button type="button" class="ghost" onclick="previewChooser()">'+
  at('રોલનું પ્રીવ્યૂ','भूमिका का प्रीव्यू','Preview Roles')+'</button></div></div>':phaseButtons;
 const selection=overviewSelection(D.contacts,D.users,allowed,overviewScope,overviewLeader,overviewMember,D.me);overviewLeader=selection.leader;overviewMember=selection.member;const reports=batchReports();const {selected,groups,metrics:m,effectiveScope}=selection,ls=selection.leaders,ms=selection.members,during=selected.filter(c=>c.team==='during'),mission=selected.filter(c=>c.team==='mission');
 $('app').innerHTML=((chart||isOwnerOverview())?'':'<div class="sectionhead"><div><h2>'+at('બધા કામની એક જગ્યાએ સ્થિતિ','सारे काम की स्थिति एक जगह','All work at a glance')+'</h2><span class="muted">'+tn(overviewScope)+'</span></div></div>')+
 (personal?'':'<div class="'+(isOwnerOverview()?'owner-filter-bar':'card')+'"><div class="row">'+(ownTeam?'':'<label style="margin:0">ICL Leader<select aria-label="Overview leader" onchange="setOverviewFilter(\'leader\',this.value)"><option value="">'+at('બધા Leaders','सभी Leaders','All leaders')+'</option>'+ls.map(l=>'<option value="'+esc(l.id)+'" '+(overviewLeader===l.id?'selected':'')+'>'+esc(l.name)+' · '+(l.team==='mission'?'Mission':'During')+'</option>').join('')+'</select></label>')+'<label style="margin:0">ICL Member<select aria-label="Overview member" onchange="setOverviewFilter(\'member\',this.value)"><option value="">'+at('બધા Members','सभी Members','All members')+'</option>'+ms.map(u=>'<option value="'+esc(u.id)+'" '+(overviewMember===u.id?'selected':'')+'>'+esc(u.name)+'</option>').join('')+'</select></label></div></div>')+
 (owner()&&!previewRole?'<section class="owner-operations"><h2>'+at('કામની હાલની સ્થિતિ','काम की मौजूदा स्थिति','Operations Overview')+'</h2>'+
  '<p class="owner-operations-scope">'+esc(D.batchName||'PAW')+' · '+esc(tn(overviewScope))+'</p>'+
  '<p>'+m.uncalled+' '+at('લોકોના પહેલા કૉલ બાકી છે.','लोगों का पहला कॉल बाकी है।','people are waiting for their first recorded call.')+'</p></section>':'')+
 (personal?'':overviewScopeNote())+(chart?roleProgress(m,groups):overviewCards(m,groups,owner()&&!previewRole))+(owner()&&!previewRole?ownerOverviewProgress(m,groups.leaders):'')+overviewCallBreakdown(m)+
 (personal?'':'<details class="card overview-disclosure"><summary>'+at('ટીમની વિગત','टीम का विवरण','Team details')+'</summary>'+memberOverviewTable(groups.members)+'</details>')+
 overviewPhaseSummary(selected,effectiveScope)+'<details class="card" id="progressCalls"><summary>'+label('calling')+'</summary>'+overviewCallResultsSection()+'</details><details class="card" id="progressPending"><summary>'+label('pending')+'</summary><section class="card" id="overviewPendingTable" style="margin-top:20px"><h2>'+at('કોનું શું બાકી છે?','किसका क्या बाकी है?','Who needs follow-up?')+'</h2><div class="toolbar"><input aria-label="Overview participant search" placeholder="'+at('Participantનું નામ અથવા ફોન શોધો…','Participant का नाम या फोन खोजें…','Search participant name or phone…')+'" value="'+esc(overviewSearch)+'" oninput="updateOverviewSearch(this)"><select aria-label="Overview pending type" onchange="setOverviewFilter(\'pending\',this.value)"><option value="all">'+at('બધું બાકી કામ','सारा बाकी काम','All pending work')+'</option>'+[...(personal||ownTeam?[]:['unassigned']),'uncalled','callback','noanswer','overdue','remark',...(effectiveScope!=='mission'?['welcome','a1','a2','a3','a4']:[])].map(r=>'<option value="'+r+'" '+(overviewPending===r?'selected':'')+'>'+pendingName(r)+'</option>').join('')+'</select></div><div id="overviewPendingRows"></div></section></details>'+(reports?'<details id="overviewReports" class="card overview-disclosure"><summary>'+at('બૅચ રિપોર્ટ','बैच रिपोर्ट','Batch reports')+'</summary>'+reports+'</details>':'');
 renderOverviewPending();renderOverviewCallResults();
 const report = $('app').querySelector?.('#overviewReports');
 report?.addEventListener('toggle', () => { if (report.open) requestAnimationFrame(renderPresentationCharts); });
}
let overviewOutcome='all',overviewResultPage=1;
function outcomeKind(c){if(c.status==='ફરી કૉલ')return 'callback';if(c.status==='જવાબ નથી')return 'noanswer';if(['વાત થઈ','રસ નથી','Registered'].includes(c.status))return 'attended';return 'missing'}
function showOutcome(kind){overviewOutcome=kind;overviewResultPage=1;renderOverviewCallResults();$('progressCalls')?.setAttribute?.('open','');$('overviewCallResults')?.scrollIntoView?.({behavior:'smooth',block:'start'})}
function overviewCallResultsSection(){return '<section class="card" id="overviewCallResults" style="margin:20px 0"><div class="sectionhead"><h2>'+at('વાતચીતનું પરિણામ અને Remark','बातचीत का परिणाम और Remark','Call results and remarks')+'</h2><select aria-label="Call outcome filter" style="max-width:240px" onchange="overviewOutcome=this.value;overviewResultPage=1;renderOverviewCallResults()"><option value="all">'+at('બધા પરિણામ','सभी परिणाम','All outcomes')+'</option>'+[['attended','Attended'],['callback','Callbacks'],['noanswer','No answer'],['missing',at('પરિણામ બાકી','परिणाम बाकी','Outcome missing')]].map(([v,n])=>'<option value="'+v+'" '+(overviewOutcome===v?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div id="overviewCallResultRows"></div></section>'}
function renderOverviewCallResults(){const host=$('overviewCallResultRows');if(!host)return;const selection=overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember,D.me);let rows=selection.selected.filter(c=>c.calls>0&&(overviewOutcome==='all'||outcomeKind(c)===overviewOutcome)).sort((a,b)=>(b.lastCallAt||'').localeCompare(a.lastCallAt||''));const pages=Math.max(1,Math.ceil(rows.length/25));overviewResultPage=Math.min(overviewResultPage,pages);const displayed=rows.slice((overviewResultPage-1)*25,overviewResultPage*25);host.innerHTML=displayed.length?'<div class="tablewrap"><table><thead><tr><th>Sr. No.</th><th>Participant</th><th>Member</th><th>'+at('છેલ્લું પરિણામ','आखिरी परिणाम','Latest outcome')+'</th><th>Remark / '+at('નિષ્કર્ષ','निष्कर्ष','conclusion')+'</th><th>'+at('સમય (IST)','समय (IST)','Time (IST)')+'</th><th></th></tr></thead><tbody>'+displayed.map((c,i)=>'<tr><td>'+((overviewResultPage-1)*25+i+1)+'</td><td class="name">'+esc(c.name)+(c.remarkPending?'<br><span class="pill tone-rose">'+at('નવા Callની Remark બાકી','नए Call की Remark बाकी','New call remark pending')+'</span>':'')+'</td><td>'+esc(user(c.member))+'</td><td><span class="pill tone-'+({attended:'green',callback:'amber',noanswer:'rose',missing:'slate'}[outcomeKind(c)])+'">'+esc(tr(c.status))+'</span></td><td style="white-space:pre-wrap;min-width:220px;max-width:380px">'+esc(c.notes||at('જૂની નોંધમાં Remark નથી.','पुराने रिकॉर्ड में Remark नहीं है।','No remark in the older record.'))+'</td><td>'+esc(c.lastCallAt?new Date(c.lastCallAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'—')+'</td><td><button class="ghost" onclick="detail(\''+c.id+'\')">'+tr('જુઓ')+'</button></td></tr>').join('')+'</tbody></table></div><div class="sectionhead" style="margin-top:12px"><span class="muted">'+rows.length+' · '+overviewResultPage+'/'+pages+'</span><div><button class="ghost" '+(overviewResultPage<=1?'disabled':'')+' onclick="overviewResultPage--;renderOverviewCallResults()">←</button> <button class="ghost" '+(overviewResultPage>=pages?'disabled':'')+' onclick="overviewResultPage++;renderOverviewCallResults()">→</button></div></div>':'<div class="empty">'+at('આ પસંદગીમાં Callના પરિણામ હજી નથી.','इस चयन में Call के परिणाम अभी नहीं हैं।','No call results for this selection yet.')+'</div>'}

function overviewPhaseSummary(data,phase){const m=overviewMetrics(data);if(phase==='mission')return '<section class="card tone-blue" style="margin:20px 0"><h2>'+at('નોંધણીની સ્થિતિ','Registration की स्थिति','Registration status')+'</h2><p>'+at('નોંધણી થયેલી','Registration हुए','Registered')+': <b>'+m.registered+'</b> · '+at('આ પસંદગીમાં કુલ Participants','इस चयन में कुल Participants','Participants in this selection')+': <b>'+m.total+'</b></p></section>';return '<section class="card" style="margin:20px 0;border-color:#65778e"><h2>'+(welcomeReportVisible(D.workshop)?at('Welcome Call અને Assignments','Welcome Call और Assignments','Welcome calls and assignments'):'Assignments')+'</h2><p>'+at('કામ ક્યાં સુધી પહોંચ્યું છે તે અહીં જુઓ.','यहां देखें कि काम कहां तक पहुंचा है।','See what has been completed and what is still pending.')+'</p>'+(welcomeReportVisible(D.workshop)?'<div class="grid"><div class="card tone-green"><b>'+at('Welcome Call પૂર્ણ','Welcome Call पूरा','Welcome calls done')+'</b><strong style="display:block;font-size:28px;margin-top:8px">'+m.welcomed+'</strong></div><div class="card tone-orange"><b>'+at('Welcome Call બાકી','Welcome Call बाकी','Welcome calls pending')+'</b><strong style="display:block;font-size:28px;margin-top:8px">'+m.welcomePending+'</strong></div></div>': '')+'<div class="stats">'+[0,1,2,3].map(i=>'<div class="card tone-indigo"><h3>Assignment '+(i+1)+'</h3><p style="margin:0;color:inherit">'+at('પૂર્ણ','पूरा','Done')+': <b>'+m.assignments[i]+'</b><br>'+at('Not done','Not done','Not done')+': <b>'+(m.total-m.assignments[i])+'</b></p></div>').join('')+'</div>'+(!data.length?'<p class="muted">'+at('હજી Participantsનો ડેટા નથી, એટલે બધા આંકડા 0 છે.','अभी Participants का डेटा नहीं है, इसलिए सभी आंकड़े 0 हैं।','No participant data has been added yet, so the counts are 0.')+'</p>':'')+'</section>'}
let followupAssignment=1,followupNotDoneOnly=false;
function assignmentIsDone(c,n){return c.assignments?.[n-1]===true}
function assignmentBadge(c,n){const done=assignmentIsDone(c,n);return '<span class="pill tone-'+(done?'green':'orange')+'" aria-label="Assignment '+n+' '+(done?'Done':'Not done')+'">'+(done?'✓ Done':'Not done')+'</span>'}
function updateFollowup(n){followupAssignment=Number(n);overview()}
function participantCallHistory(c){const logs=c.callLog||[];if(!logs.length&&!c.calls)return '';return '<details style="margin-top:8px"><summary style="cursor:pointer;color:#253c5c">'+at('Callની નોંધો જુઓ','Call के नोट देखें','View call records')+'</summary>'+ (logs.length?[...logs].reverse().map(log=>'<div style="padding:8px 0;border-bottom:1px solid #dce4ee"><b>'+esc(tr(log.status))+'</b>'+(log.assignment?' · Assignment '+log.assignment:'')+' · <span class="muted">'+esc(log.memberName)+' · '+new Date(log.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+'</span><br>'+esc(log.notes)+'</div>').join(''):'<p>'+at('છેલ્લી નોંધ','आखिरी नोट','Latest record')+': '+esc(tr(c.status))+'<br>'+esc(c.notes||c.lastAttemptNote||'—')+'</p>')+'</details>'}
function memberOverviewTable(rows){const during=overviewScope==='during';const grouped=new Map();rows.forEach(m=>{const key=m.leader||'unassigned';if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(m)});const scoped=overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember,D.me).selected;return '<section class="card" id="overviewMemberTable"><h2>'+at('Leader → ICL Member → Participants અને Calls','Leader → ICL Member → Participants और Calls','Leader → ICL member → participants and calls')+'</h2><p class="small">'+at('Leaderની નીચે તેના Members છે. દરેક Memberની નીચે તેને આપેલા Participants અને Callની નોંધો છે.','Leader के नीचे उसके Members हैं। हर Member के नीचे उसके Participants और Call के नोट हैं।','Each leader contains their members. Each member contains their assigned participants and call records.')+'</p>'+(during?'<div class="notice"><label style="margin:0">'+at('કયા Assignmentનો Reminder લેવો છે?','किस Assignment का Reminder लेना है?','Which assignment needs a reminder?')+'<select aria-label="Assignment follow-up" onchange="updateFollowup(this.value)">'+[1,2,3,4].map(n=>'<option value="'+n+'" '+(n===followupAssignment?'selected':'')+'>Assignment '+n+'</option>').join('')+'</select></label><label style="margin:10px 0 0"><input type="checkbox" '+(followupNotDoneOnly?'checked':'')+' onchange="followupNotDoneOnly=this.checked;overview()"> '+at('ફક્ત Not done Participants બતાવો','सिर्फ Not done Participants दिखाएं','Show only Not done participants')+'</label><p style="margin-bottom:0">'+at('Done હોય તો આ Assignmentનો Reminder Call નહીં થાય.','Done हो तो इस Assignment का Reminder Call नहीं होगा।','Participants marked Done cannot receive a reminder call for the selected assignment.')+'</p></div>':'')+(rows.length?[...grouped.entries()].map(([leaderId,members])=>{const leader=D.users.find(u=>u.id===leaderId),name=leader?.name||at('Leader નક્કી કરવાના બાકી','Leader तय करना बाकी','Leader not assigned');return '<section class="hierarchy-leader"><h3>'+at('Leader','Leader','Leader')+': '+esc(name)+'</h3>'+members.map(m=>{const all=scoped.filter(c=>c.member===m.id),people=all.filter(c=>!during||!followupNotDoneOnly||!assignmentIsDone(c,followupAssignment));return '<details class="hierarchy-member" data-member="'+esc(m.id)+'" '+(overviewLeader||overviewMember||D.me.role==='member'?'open':'')+'><summary><b>ICL Member: '+esc(m.name)+'</b> '+regionBadge(callingRegion(m))+'<span class="muted"> · '+all.length+' '+at('Participants','Participants','participants')+' · '+m.called+' '+at('Call કરેલા','Call किए','called')+'</span></summary><div style="padding:14px">'+(people.length?'<div class="tablewrap"><table><thead><tr><th>Sr. No.</th><th>Participant</th><th>'+at('ફોન','फोन','Phone')+'</th><th>'+at('Callનું પરિણામ','Call का परिणाम','Call result')+'</th><th>Remark</th><th>'+at('Call પ્રયત્નો','Call प्रयास','Call attempts')+'</th>'+(during?[1,2,3,4].map(n=>'<th>Assignment '+n+'</th>').join(''):'')+'<th></th></tr></thead><tbody>'+people.map((c,i)=>'<tr data-participant="'+esc(c.id)+'"><td>'+(i+1)+'</td><td class="name">'+esc(c.name)+'<br>'+regionBadge(c.region||'unknown')+'<br><span class="muted">'+esc(c.country||'')+'</span></td><td>'+esc(c.phone||'—')+'</td><td>'+esc(tr(c.status))+'</td><td style="white-space:normal;min-width:200px;max-width:360px">'+esc(c.notes||c.lastAttemptNote||'—')+participantCallHistory(c)+'</td><td>'+c.calls+'</td>'+(during?[1,2,3,4].map(n=>'<td>'+assignmentBadge(c,n)+'</td>').join(''):'')+'<td>'+(during?(assignmentIsDone(c,followupAssignment)?'<span class="pill tone-green">'+at('Reminderની જરૂર નથી','Reminder की जरूरत नहीं','No reminder needed')+'</span>':D.me.role==='member'?'<button class="ghost" '+(D.activeCall?'disabled':'')+' onclick="startMemberCall(\''+c.id+'\','+followupAssignment+')">'+at('Reminder Call','Reminder Call','Reminder call')+'</button>':'<span class="pill tone-orange">'+at('Reminder બાકી','Reminder बाकी','Reminder pending')+'</span>'):(D.me.role==='member'?'<button class="ghost" '+(D.activeCall?'disabled':'')+' onclick="startMemberCall(\''+c.id+'\')">'+at('Call શરૂ કરો','Call शुरू करें','Start call')+'</button>':'<button class="ghost" onclick="detail(\''+c.id+'\')">'+tr('જુઓ')+'</button>'))+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">'+(!all.length?at('આ Memberને હજી Participants આપ્યા નથી.','इस Member को अभी Participants नहीं दिए हैं।','No participants assigned to this member yet.'):at('પસંદ કરેલું Assignment બધાએ પૂર્ણ કર્યું છે. Reminder બાકી નથી.','चुना हुआ Assignment सभी ने पूरा किया है। Reminder बाकी नहीं है।','Everyone has completed the selected assignment. No reminders are pending.'))+'</p>')+'</div></details>'}).join('')+'</section>'}).join(''):'<div class="empty">'+at('આ પસંદગીમાં Members નથી.','इस चयन में Members नहीं हैं।','No members in this selection.')+'</div>')+'</section>'}

function overviewCallBreakdown(m){const groups=[['attended',m.attended,at('વાત થઈ','बात हुई','Spoke with us'),'green'],['callback',m.callbacks,at('ફરી Call કરવો','फिर Call करना है','Call again'),'amber'],['noanswer',m.noanswer,at('જવાબ ન મળ્યો','जवाब नहीं मिला','No answer'),'rose'],...(m.outcomeMissing?[['missing',m.outcomeMissing,at('પરિણામ લખવાનું બાકી','परिणाम लिखना बाकी','Result not recorded'),'slate']]:[])];return '<section class="card" style="margin:20px 0;border-color:#bccbdc"><h2>'+at('કરેલા Callsનું શું પરિણામ આવ્યું?','किए गए Calls का क्या परिणाम आया?','What happened on the calls?')+'</h2><p>'+at('રંગીન Box દબાવો તો નીચે તે લોકોનાં નામ અને Remark દેખાશે.','रंगीन Box दबाएं तो नीचे उन लोगों के नाम और Remark दिखेंगे।','Tap a coloured box to see those people and their remarks below.')+'</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">'+groups.map(([kind,n,label,tone])=>'<button class="outcome-box tone-'+tone+'" onclick="showOutcome(\''+kind+'\')"><span>'+label+'</span><strong>'+n+'</strong></button>').join('')+'</div><p style="margin-bottom:0">'+(m.called?at('કુલ '+m.called+' લોકોમાંથી: '+m.attended+' સાથે વાત થઈ, '+m.callbacks+'ને ફરી Call કરવો છે અને '+m.noanswer+'નો જવાબ મળ્યો નથી.','कुल '+m.called+' लोगों में: '+m.attended+' से बात हुई, '+m.callbacks+' को फिर Call करना है और '+m.noanswer+' ने जवाब नहीं दिया।','Of '+m.called+' people called: '+m.attended+' spoke with us, '+m.callbacks+' need a callback and '+m.noanswer+' did not answer.')+(m.outcomeMissing?' '+m.outcomeMissing+' '+at('જૂનાં પરિણામ લખવાનાં બાકી છે.','पुराने परिणाम लिखना बाकी है।','older results have not been recorded.'):''):at('હજી Callનાં પરિણામ નોંધાયાં નથી. તેથી અહીં 0 દેખાય છે.','अभी Call के परिणाम दर्ज नहीं हैं। इसलिए यहां 0 दिखता है।','No call outcomes have been recorded yet, so the counts are 0.'))+'</p><details style="margin-top:14px"><summary style="cursor:pointer;color:#253c5c">'+at('આ આંકડા કેવી રીતે ગણાય છે?','ये आंकड़े कैसे गिने जाते हैं?','How are these counted?')+'</summary><p class="small">'+at('દરેક વ્યક્તિના છેલ્લા Callનું પરિણામ અહીં ગણાય છે. નોંધણી થઈ હોય કે રસ નથી કહ્યું હોય, તો પણ વાત થઈ હોવાથી લીલા Boxમાં ગણાય છે. એક વ્યક્તિને ફરી Call કરવાના પ્રયત્નો Membersની યાદીમાં અલગ દેખાય છે.','हर व्यक्ति के आखिरी Call का परिणाम यहां गिना जाता है। Registration हुआ हो या रुचि नहीं कही हो, बात हुई है इसलिए हरे Box में गिना जाता है। एक व्यक्ति को फिर किए Call प्रयास Members की सूची में अलग दिखते हैं।','Each person is counted by their latest call result. Registered and not-interested responses count in the green box because a conversation happened. Repeat attempts appear separately in the members’ table.')+'</p></details>'+(m.remarksPending?'<div class="notice" style="margin-top:15px;border-color:#425673;background:#f1f5f9">'+m.remarksPending+' '+at('Callની Remark ભરવાની બાકી છે.','Call की Remark भरना बाकी है।','calls still need a remark.')+'</div>':'')+'</section>'}

function renderOverviewPending(){if(!$('overviewPendingRows'))return;let rows=overviewSelection(D.contacts,D.users,accessTeams(),overviewScope,overviewLeader,overviewMember,D.me).selected.map(c=>({c,reasons:overviewReasons(c)})).filter(({c,reasons})=>reasons.length&&(overviewPending==='all'||reasons.includes(overviewPending))&&((c.name+' '+c.phone).toLowerCase().includes(overviewSearch.toLowerCase()))).sort((a,b)=>Number(b.reasons.includes('overdue'))-Number(a.reasons.includes('overdue'))||Number(!b.c.member)-Number(!a.c.member));let pages=Math.max(1,Math.ceil(rows.length/25));overviewPage=Math.min(overviewPage,pages);let current=rows.slice((overviewPage-1)*25,overviewPage*25);$('overviewPendingRows').innerHTML=(current.length?'<div class="tablewrap"><table><thead><tr>'+['Sr. No.',at('Participant','Participant','Participant'),at('ટીમ','टीम','Team'),'Member','Leader',at('શું બાકી છે','क्या बाकी है','Pending reason'),'Remark',at('આગળનો Call (IST)','अगला Call (IST)','Next call (IST)'),''].map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+current.map(({c,reasons},i)=>{let member=D.users.find(u=>u.id===c.member),leader=D.users.find(u=>u.id===member?.leader);return '<tr><td>'+((overviewPage-1)*25+i+1)+'</td><td class="name">'+esc(c.name)+'<br><span class="muted">'+esc(c.phone)+'</span></td><td>'+(c.team==='mission'?'Mission':'During')+'</td><td>'+esc(member?.name||(c.member?at('વિગત ઉપલબ્ધ નથી','जानकारी उपलब्ध नहीं','Not available'):at('ફાળવવાના બાકી','आवंटन बाकी','Unassigned')))+'</td><td>'+esc(leader?.name||(member?at('હજી નક્કી નથી','अभी तय नहीं','Not assigned yet'):'—'))+'</td><td style="white-space:normal;min-width:210px">'+reasons.map(r=>'<span class="pill" style="margin:2px;'+(r==='overdue'?'background:#f1f5f9;color:#253c5c':'')+'">'+pendingName(r)+'</span>').join(' ')+'</td><td style="white-space:pre-wrap;min-width:200px;max-width:320px">'+esc(c.notes||c.lastAttemptNote||'—')+'</td><td>'+esc(c.next?c.next.replace('T',' '):'—')+'</td><td><button class="ghost" onclick="detail(\''+c.id+'\')">'+tr('જુઓ')+'</button></td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">'+at('આ પસંદગીમાં બાકી કામ નથી.','इस चयन में बाकी काम नहीं है।','No pending work matches these filters.')+'</div>')+'<div class="sectionhead" style="margin-top:15px"><span class="muted">'+rows.length+' '+at('Participants','Participants','participants')+' · '+overviewPage+' / '+pages+'</span><div><button class="ghost" '+(overviewPage<=1?'disabled':'')+' onclick="overviewPage--;renderOverviewPending()">←</button> <button class="ghost" '+(overviewPage>=pages?'disabled':'')+' onclick="overviewPage++;renderOverviewPending()">→</button></div></div>'}

function teamProgress(){let m=D.users.filter(u=>u.active&&u.role==='member'&&u.team===team);return m.length?m.map(u=>{let c=cs().filter(x=>x.member===u.id),done=c.filter(x=>x.calls).length;return '<div style="margin:18px 0"><div class="sectionhead"><span><span class="circle">'+esc(u.name.slice(0,1))+'</span>'+esc(u.name)+'</span><span class="muted">'+done+' / '+c.length+tr(' કૉલ કરેલા</span></div><div class="progress"><div style="width:')+(c.length?100*done/c.length:0)+'%"></div></div></div>'}).join(''):tr('<div class="empty">હજી આ ટીમમાં Members ઉમેર્યા નથી.</div>')}
let masterPage=0,masterQuery='',masterFilter='',masterView=null,masterReadSequence=0,masterNameCompletion=null;
function trialMemberDesk(){showMissionSheetDemo();startPreview('member')}
function masterPoolCounters(s){
 const count=key=>s[key]==null?'—':Number(s[key]).toLocaleString('en-IN');
 const cards=[
  ['batchAllocated',at('આ Batchમાં ફાળવાયેલા','इस बैच में आवंटित','Batch allocated'),'blue'],
  ['batchAssigned',at('હાલ ફાળવેલા','अभी आवंटित','Currently assigned'),'purple'],
  ['batchCalled',at('કૉલ થયેલા','कॉल किए गए','Called'),'green'],
  ['available',at('આ Batch માટે ઉપલબ્ધ','इस बैच के लिए उपलब्ध','Available pool'),'indigo'],
 ];
 const badges=[
  ['total',at('Master Pool કુલ','Master Pool में कुल','Master pool total'),'slate'],
  ['used',at('વપરાયેલા (કૉલ થયેલા)','इस्तेमाल हुए (कॉल किए गए)','Used (called)'),'blue'],
  ['phoneReview',at('ફોન ચકાસવાના','फोन जांचें','Phone review'),'amber'],
  ['nameReview',at('નામ ચકાસવાનાં','नाम जांचें','Name review'),'rose'],
 ];
 return '<div class="stats master-kpis">'+cards.map(([key,label,tone])=>'<div class="card stat tone-'+tone+
  '"><span>'+label+'</span><strong>'+count(key)+'</strong></div>').join('')+'</div>'+
  '<div class="master-review-badges">'+badges.map(([key,label,tone])=>'<span class="pill tone-'+tone+'">'+label+' <b>'+count(key)+'</b></span>').join('')+'</div>';
}
function updateMasterSearch(input){
 masterQuery=input.value;
 masterPage=0;
 loadMasterList();
}
function masterCallingPanel(){return '<section class="card master-records-panel"><div class="sectionhead"><h2>'+at('મુખ્ય Calling Data','मुख्य Calling Data','Master calling data')+'</h2></div><p class="small">'+at('આ મુખ્ય યાદી બધી Batches માટે છે. Memberને ફાળવેલો ડેટા પણ અહીં રહેશે. ફાળવણી વગર કોઈ Memberને આ ડેટા દેખાતો નથી.','यह मुख्य सूची सभी Batches के लिए है। आवंटित डेटा भी यहां रहेगा। बिना आवंटन Member को यह डेटा नहीं दिखता।','This master pool spans batches. Assigned records remain visible here. Members see only records allocated to them.')+'</p><div class="toolbar"><input type="search" aria-label="Master data search" placeholder="'+at('નામ અથવા ફોન શોધો…','नाम या फोन खोजें…','Search name or phone…')+'" value="'+esc(masterQuery)+'" oninput="updateMasterSearch(this)"><select aria-label="Master data filter" onchange="masterFilter=this.value;masterPage=0;loadMasterList()">'+[['',at('બધો ડેટા','सभी डेटा','All data')],['ready',at('ફાળવવાનો બાકી · તૈયાર','आवंटन बाकी · तैयार','Ready and unassigned')],['passed',at('ચકાસણી પૂર્ણ','जांच पूरी','Passed')],['assigned',at('ફાળવેલો','आवंटित','Assigned')],['unassigned',at('ફાળવવાનો બાકી','आवंटन बाकी','Unassigned')],['phone_review',at('નંબર ચકાસવાના','नंबर जांचें','Phone review')],['name_review',at('English spelling ચકાસવાના','English spelling जांचें','English spelling review')]].map(([v,n])=>'<option value="'+v+'" '+(masterFilter===v?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div id="masterRows">'+at('ડેટા લોડ થઈ રહ્યો છે…','डेटा लोड हो रहा है…','Loading data…')+'</div></section>'}
async function loadMasterList(){if(!owner()||previewRole||view!=='masterData'||team!=='mission')return;masterView=null;const sequence=++masterReadSequence;try{
if(!masterNameCompletion)masterNameCompletion=fetch('/api/master/action',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({action:'completeMissingNames'})})
 .then(response=>{if(!response.ok)masterNameCompletion=null}).catch(()=>{masterNameCompletion=null});
await masterNameCompletion;
if(sequence!==masterReadSequence||view!=='masterData'||team!=='mission')return;
const r=await fetch('/api/master/list?page='+masterPage+'&q='+encodeURIComponent(masterQuery)+'&filter='+encodeURIComponent(masterFilter)+'&region='+callingDataGroup,{headers:{'X-Paw-Batch':activeBatch}}),x=await r.json();if(!r.ok)throw Error(x.error);if(sequence!==masterReadSequence||view!=='masterData'||team!=='mission'||!$('masterRows'))return;masterView=x;D.masterSummary=x.summary;if(liveData)liveData.masterSummary=x.summary;if($('masterPoolCounters'))$('masterPoolCounters').innerHTML=masterPoolCounters(x.summary);$('masterRows').innerHTML=renderMasterRows(x);if($('callingImportList'))$('callingImportList').innerHTML=callingImportList(x.imports)}catch(e){if(sequence===masterReadSequence&&$('masterRows'))$('masterRows').innerHTML='<p>'+at('ડેટા લોડ થઈ શક્યો નથી.','डेटा लोड नहीं हुआ।','Could not load data.')+'</p><button class="ghost" onclick="loadMasterList()">↻ Retry</button>'}}
function renderMasterRows(x){return '<p class="small">'+x.total+' '+at('રેકોર્ડ','रिकॉर्ड','records')+' · '+at('પાનું','पृष्ठ','Page')+' '+(x.page+1)+' / '+Math.max(1,Math.ceil(x.total/x.pageSize))+'</p>'+(x.rows.length?'<div class="tablewrap"><table><thead><tr>'+['Sr. No.','Full Name','Mobile No.','Country','Review status',at('ફાળવણી','आवंटन','Allocation'),'Member','Leader','Batch','Assigned (IST)','Call Remark',''].map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+x.rows.map(p=>'<tr><td>'+esc(p.source_sr||p.source_row-1)+'</td><td>'+esc(lang==='en'?(p.name_en||p.original_name):p.original_name)+(p.name_review?'<br><span class="pill tone-amber">'+at('English spelling ચકાસો','English spelling जांचें','Verify English spelling')+'</span>':'')+'</td><td>'+esc(p.phone_display)+(p.phone_review?'<br><span class="pill tone-rose">'+at('નંબર ચકાસો','नंबर जांचें','Verify number')+'</span>':'')+'</td><td>'+esc(p.country)+(p.source_state?'<br><small>'+esc(p.source_state)+'</small>':'')+'</td><td>'+(!p.phone_review&&!p.name_review?'<span class="pill tone-green">'+at('ચકાસણી પૂર્ણ','जांच पूरी','Passed')+'</span>':(p.phone_review?'<span class="pill tone-rose">'+at('ફોન ચકાસો','फोन जांचें','Phone review')+'</span> ':'')+(p.name_review?'<span class="pill tone-amber">'+at('નામ ચકાસો','नाम जांचें','Name review')+'</span>':''))+'</td><td>'+esc(p.member_id?at('ફાળવેલો','आवंटित','Assigned'):p.source_called?at('જૂની શીટમાં કૉલ થયેલો','पुरानी शीट में कॉल किया गया','Called in source sheet'):p.batch_id?at('પહેલાં ફાળવેલો','पहले आवंटित','Previously allocated'):p.phone_review?at('ચકાસણી બાકી','जांच बाकी','Review required'):at('બાકી','बाकी','Unassigned'))+'</td><td>'+esc(p.member_name||'—')+'</td><td>'+esc(p.leader_name||'—')+'</td><td>'+esc(p.batch_name||'—')+'</td><td>'+esc(p.assigned_at?new Date(p.assigned_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'—')+'</td><td>'+esc(p.call_status?tr(p.call_status):p.source_call_remark||'—')+'</td><td><button class="ghost" onclick="reviewMasterPerson(\''+encodeURIComponent(p.id)+'\')">'+at('જુઓ / ચકાસો','देखें / जांचें','View / review')+'</button></td></tr>').join('')+'</tbody></table></div>':'<p>'+at('આ પસંદગીમાં ડેટા નથી.','इस चयन में डेटा नहीं है।','No records match this filter.')+'</p>')+'<div class="toolbar" style="justify-content:flex-end"><button class="ghost" '+(x.page<=0?'disabled':'')+' onclick="masterPage--;loadMasterList()">←</button><button class="ghost" '+((x.page+1)*x.pageSize>=x.total?'disabled':'')+' onclick="masterPage++;loadMasterList()">→</button></div>'+(x.imports?.[0]?'<p class="small">Google Sheet · '+esc(x.imports[0].source_tab)+' · '+esc(x.imports[0].status)+' · <a href="'+esc(x.imports[0].source_url)+'" target="_blank" rel="noopener">Source ↗</a></p>':'')}
async function masterAction(body){if(!owner()||previewRole){toast('Owner login required.');return false}try{const r=await fetch('/api/master/action',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify(body)}),x=await r.json();if(!r.ok)throw Error(x.error);toast(x.message||'Saved.');$('modal').close();await load();return true}catch(e){const form=$('masterAllocation');if(form){let msg=form.querySelector('[role=alert]');if(!msg){msg=document.createElement('p');msg.setAttribute('role','alert');form.append(msg)}msg.textContent=e.message}toast(e.message);return false}}
function allocateMasterForm(){openLeaderAllocation('master')}
function reviewMasterPerson(encoded){if(!owner()||previewRole)return;const p=masterView?.rows.find(x=>x.id===decodeURIComponent(encoded));if(!p)return;modal('<h2>'+at('વ્યક્તિની વિગતો ચકાસો','व्यक्ति का विवरण जांचें','Review person')+'</h2><p>Source row: '+p.source_row+' · Sr. No. '+esc(p.source_sr)+'</p><p class="small">'+at('મૂળ Source નામ અને ફોન યથાવત્ સચવાયેલા રહે છે. અહીં દેખાતું English નામ / ચકાસેલો નંબર સુધારો.','मूल Source नाम और फोन सुरक्षित रहेंगे। यहां English नाम / सही नंबर सुधारें।','The original source name and phone are preserved. Correct the English display name / verified phone here.')+'</p>'+[['Call Remark',p.source_call_remark],['After Call Remark',p.source_after_call_remark],['Registration Remark',p.source_registration_remark],['Remark',p.source_remark]].filter(([,value])=>value).map(([label,value])=>'<p class="small"><b>'+label+'</b> · '+esc(value)+'</p>').join('')+'<form id="masterReview"><label>English name<input name="nameEn" required value="'+esc(p.name_en)+'" maxlength="500"></label><label>Mobile No.<input name="phone" required value="'+esc(p.phone_display)+'" maxlength="100"></label><label>Country<input name="country" required value="'+esc(p.country)+'" maxlength="100"></label><label>Calling group<select name="region"><option value="india" '+(p.region==='india'?'selected':'')+'>India</option><option value="international" '+(p.region==='international'?'selected':'')+'>International</option></select></label><button>'+at('ચકાસીને સાચવો','जांचकर Save करें','Verify and save')+'</button></form>');$('masterReview').onsubmit=e=>{e.preventDefault();masterAction({action:'review',id:p.id,...Object.fromEntries(new FormData(e.target))})}}

function addCallingParticipant(){if(!owner())return;modal('<h2>'+at('Participant ઉમેરો','Participant जोड़ें','Add participant')+'</h2><form id="addCallingPerson">'+[['name',at('નામ','नाम','Name')],['phone',at('ફોન','फोन','Phone')],['country',at('દેશ','देश','Country')],['state',at('રાજ્ય','राज्य','State')],['city',at('શહેર','शहर','City')],['occupation',at('વ્યવસાય','व्यवसाय','Occupation')]].map(([k,label])=>'<label>'+label+'<input name="'+k+'" maxlength="100" '+(['name','phone'].includes(k)?'required':'')+'></label>').join('')+'<label>Calling group<select name="region"><option value="">'+at('દેશ પરથી નક્કી કરો','देश से तय करें','Determine from country')+'</option><option value="india">India</option><option value="international">International</option></select></label>'+(team==='during'?'<label>First time / Repeater<select name="kind"><option value="first">First time</option><option value="repeater">Repeater</option></select></label>':'')+'<button>'+tr('સાચવો')+'</button></form>');$('addCallingPerson').onsubmit=e=>{e.preventDefault();const row=Object.fromEntries(new FormData(e.target));save('import',{team,rows:[row]})}}
function adminCallingRows(){return cs().filter(c=>(!owner()||(c.region||(c.country==='India'?'india':'international'))===callingDataGroup)&&(c.name+' '+c.phone+' '+user(c.member)).toLowerCase().includes(query.toLowerCase())&&(!statusFilter||statusFilter==='assigned'&&!!c.member||statusFilter==='unassigned'&&!c.member||c.status===statusFilter))}
function assignmentLeader(memberId){const member=D.users.find(u=>u.id===memberId);return D.users.find(u=>u.id===member?.leader)?.name||'—'}
function allocationLedgerPanel(){if(!owner())return '';const data=cs(),assigned=data.filter(c=>c.member),counts=new Map();assigned.forEach(c=>counts.set(c.member,(counts.get(c.member)||0)+1));const logs=(D.allocationLedger||[]).filter(e=>e.team===team);return '<section class="card" style="margin-bottom:20px"><h2>'+at('મુખ્ય યાદી અને ફાળવણીનો હિસાબ','मुख्य सूची और आवंटन का हिसाब','Calling list and allocation record')+'</h2><p class="small">'+at('આંકડા ઉપર પસંદ કરેલી Batch અને ટીમના છે. ફાળવેલો ડેટા પણ તમારી યાદીમાં દેખાતો રહેશે.','आंकड़े ऊपर चुनी Batch और टीम के हैं। आवंटित डेटा भी आपकी सूची में रहेगा।','Counts refer to the selected batch and team. Assigned records remain visible in your list.')+'</p><p><b>'+at('કુલ','कुल','Total')+': '+data.length+'</b> · '+at('ફાળવેલો','आवंटित','Assigned')+': '+assigned.length+' · '+at('ફાળવવાનો બાકી','आवंटन बाकी','Unassigned')+': '+(data.length-assigned.length)+'</p>'+(team==='during'?'<p><b>'+at('ફાળવવાનું બાકી','आवंटन बाकी','Remaining')+' · '+regionName(callingDataGroup)+'</b><br>'+duringKindSummary(duringKindCounts(data.filter(c=>!c.member&&c.region===callingDataGroup)))+'</p>':'')+'<details><summary>'+at('કયા Member પાસે કેટલો ડેટા છે?','किस Member के पास कितना डेटा है?','How much data does each member have?')+'</summary>'+(counts.size?'<div class="tablewrap"><table><thead><tr><th>Member</th><th>Leader</th><th>'+at('હાલ ફાળવેલો ડેટા','वर्तमान आवंटन','Currently assigned')+'</th></tr></thead><tbody>'+[...counts].map(([id,n])=>'<tr><td>'+esc(user(id))+'</td><td>'+esc(assignmentLeader(id))+'</td><td>'+n+'</td></tr>').join('')+'</tbody></table></div>':'<p>'+at('હજી ફાળવણી નથી.','अभी आवंटन नहीं है।','No allocations yet.')+'</p>')+'</details><details style="margin-top:16px"><summary>'+at('ફાળવણી / Transferની નોંધો','आवंटन / Transfer रिकॉर्ड','Allocation / transfer history')+' · '+logs.length+'</summary><p class="small">'+at('આ ટીમની બધી Batchesની નોંધો. Transfer વધારાનો નવો ડેટા નથી.','इस टीम की सभी Batches के रिकॉर्ड। Transfer अतिरिक्त नया डेटा नहीं है।','History across batches for this team. Transfers move existing records; they are not additional new data.')+'</p>'+(logs.length?'<div class="tablewrap"><table><thead><tr><th>Sr. No.</th><th>Batch</th><th>Member</th><th>Leader</th><th>'+at('સંખ્યા','संख्या','Count')+'</th><th>'+at('પ્રકાર','प्रकार','Action')+'</th><th>'+at('ક્યારે (IST)','कब (IST)','When (IST)')+'</th></tr></thead><tbody>'+logs.map((e,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(e.batchName)+'</td><td>'+esc(e.memberName)+(e.fromName?'<br><span class="small">'+esc(e.fromName)+' → '+esc(e.memberName)+'</span>':'')+'</td><td>'+esc(e.leaderName||'—')+'</td><td>'+e.count+(e.report?'<div class="small">'+duringAllocationBreakdown(e.report)+'</div>':'')+'</td><td>'+esc(e.action==='transfer'?'Transfer':e.action==='unassigned'?at('ફાળવણી પાછી લીધી','आवंटन वापस लिया','Unassigned'):at('ફાળવણી','आवंटन','Allocation'))+'</td><td>'+esc(new Date(e.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+'</td></tr>').join('')+'</tbody></table></div>':'<p>'+at('નવી ફાળવણી કરતાં અહીં નોંધ આવશે. જૂની નોંધમાં તારીખ ન હોય તો અંદાજથી ઉમેરાતી નથી.','नया आवंटन करने पर रिकॉर्ड बनेगा। पुरानी तारीख का अनुमान नहीं लगाया जाता।','New allocations are recorded here. Missing historical dates are not invented.')+'</p>')+'</details></section>'}

function allocationParticipantsPanel(){const c=adminCallingRows();return '<div class="card allocation-participants"><div class="sectionhead"><h2>'+ (D.me.role==='member'?tr('મારા Participants'):tr('Participants અને Calling Status'))+'</h2>'+tr('</div><div class="toolbar"><input aria-label="Participant શોધો" placeholder="નામ, ફોન કે Member શોધો…" value="')+esc(query)+tr('" oninput="query=this.value;adminRefreshTable()"><select aria-label="Status Filter" onchange="statusFilter=this.value;adminRefreshTable()"><option value="">બધા Status</option>')+[['assigned',at('ફાળવેલો ડેટા','आवंटित डेटा','Assigned data')],['unassigned',at('ફાળવવાનો બાકી','आवंटन बाकी','Unassigned data')]].map(([v,n])=>'<option value="'+v+'" '+(statusFilter===v?'selected':'')+'>'+n+'</option>').join('')+['બાકી','વાત થઈ','ફરી કૉલ','જવાબ નથી','રસ નથી','Registered'].map(s=>'<option value="'+esc(s)+'" '+(s===statusFilter?'selected':'')+'>'+tr(s)+'</option>').join('')+'</select></div><div id="contactTable">'+contactTable(c)+'</div></div>'}function adminRefreshTable(){let c=adminCallingRows();$('contactTable').innerHTML=contactTable(c)}
function myCallFilter(c,filter){if(!filter)return true;if(filter==='called')return Number(c.calls)>0;if(filter==='uncalled')return !Number(c.calls);return c.status===filter}
function myCallRows(){return D.contacts.filter(c=>c.member===(D.me.role==='member'?D.me.id:deskMember)&&c.team===team&&accessTeams().includes(c.team)&&(c.name+' '+(c.phone||'')).toLowerCase().includes(query.toLowerCase())&&myCallFilter(c,statusFilter))}
let deskMember='',headDeskLeader='',headDeskScope='';
function callingImportName(file){
 const name=String(file?.name||file?.source_tab||'').trim();
 if(name&&name!=='Owner upload'&&name!=='Owner CSV upload')return name;
 const id=String(file?.id||'').replace(/[^a-zA-Z0-9]/g,'').slice(-8);
 return at('જૂનું CSV અપલોડ','पुराना CSV अपलोड','Older CSV upload')+(id?' · ID '+id:'');
}
function callingImportDate(file){
 const date=new Date(file.at||file.started_at);
 return Number.isFinite(date.valueOf())?new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}).format(date)+' IST':'—';
}
function callingImportList(files){
 const description=team==='mission'?
  at('આ યાદીમાં Missionની India અને International બંને ફાઇલો છે. ઉપરનો Region ફિલ્ટર નીચેના calling records માટે છે.','इस सूची में Mission की India और International दोनों फ़ाइलें हैं। ऊपर का Region फ़िल्टर नीचे के calling records के लिए है।','This list includes Mission files from both regions. The Region filter above applies to the calling records below.'):
  at('આ batchની During calling ફાઇલો.','इस बैच की During calling फ़ाइलें।','During calling files for this batch.');
 const fileCount=files?.length||0;
 return '<details class="calling-import-history"><summary><span>🗂 '+at('History · Calling ફાઇલો','History · Calling फ़ाइलें','History · Calling files')+'</span><span class="pill">'+fileCount+'</span></summary><div class="calling-import-history-body"><h2>'+at('અપલોડ કરેલી Calling ફાઇલો','अपलोड की गई Calling फ़ाइलें','Uploaded calling files')+'</h2><p class="small">'+description+'</p>'+
  (!fileCount?'<p>'+at('હજુ કોઈ અપલોડ નથી.','अभी कोई अपलोड नहीं है।','No uploaded files yet.')+'</p>':'<ul class="calling-import-list">'+
   files.map(file=>{
    const id=encodeURIComponent(file.id).replace(/'/g,'%27'),count=Number(file.count??file.stored??0);
    const status=file.status==='uploading'?at('અધૂરો અપલોડ','अधूरा अपलोड','Incomplete upload'):count?at('રેકોર્ડ સાચવાયા','रिकॉर्ड सेव हुए','Records saved'):at('કોઈ રેકોર્ડ સાચવાયો નથી','कोई रिकॉर्ड सेव नहीं हुआ','No records saved');
    const region=[file.india?'India · '+Number(file.india).toLocaleString('en-IN'):'',file.international?'International · '+Number(file.international).toLocaleString('en-IN'):''].filter(Boolean).join(' / ')||'—';
    return '<li><div class="calling-import-heading"><strong>'+esc(callingImportName(file))+'</strong><span class="pill tone-'+(file.status==='uploading'?'amber':count?'green':'slate')+'">'+status+'</span></div>'+
     '<dl><div><dt>'+at('સાચવેલા રેકોર્ડ','सेव किए गए रिकॉर्ड','Saved records')+'</dt><dd>'+count.toLocaleString('en-IN')+'</dd></div>'+
     '<div><dt>'+at('વિસ્તાર','क्षेत्र','Region')+'</dt><dd>'+esc(region)+'</dd></div>'+
     '<div><dt>'+at('અપલોડનો સમય','अपलोड का समय','Uploaded at')+'</dt><dd>'+esc(callingImportDate(file))+'</dd></div></dl>'+
     '<button class="ghost" type="button" onclick="confirmCallingImportDelete(\''+id+'\')">'+at('આ ફાઇલનો ડેટા ડિલીટ કરો','इस फ़ाइल का डेटा हटाएँ','Delete this file’s data')+'</button></li>';
   }).join('')+'</ul>')+'</div></details>';
}
function confirmCallingImportDelete(encoded){
 if(!owner()||previewRole||view!=='masterData')return;
 const id=decodeURIComponent(encoded),phase=team,batch=activeBatch;
 const file=(phase==='mission'?masterView?.imports:D.callingImports)?.find(file=>file.id===id);
 if(!file)return;
 modal('<h2>'+at('Import કાયમ માટે ડિલીટ કરશો?','इंपोर्ट हमेशा के लिए हटाएँ?','Permanently delete import?')+'</h2><p><strong>'+esc(callingImportName(file))+'</strong><br>'+esc(callingImportDate(file))+' · '+Number(file.count??file.stored??0).toLocaleString('en-IN')+' records</p>'+
  '<p>'+at('આ ફાઇલથી ઉમેરાયેલા રેકોર્ડ, ફાળવણી અને તેમની નોંધો કાઢી નાખવામાં આવશે.','इस फ़ाइल से जोड़े गए रिकॉर्ड, आवंटन और उनके नोट हट जाएँगे।','Records added by this file, their assignments and their notes will be removed.')+'</p>'+
  '<form id="deleteCallingImport"><label>'+at('ખાતરી માટે DELETE લખો','पुष्टि के लिए DELETE लिखें','Type DELETE to confirm')+
  '<input name="confirmation" required autocomplete="off"></label><button type="submit">'+at('Import ડિલીટ કરો','इंपोर्ट हटाएँ','Delete import')+'</button></form>');
 $('deleteCallingImport').onsubmit=async event=>{
  event.preventDefault();
  if(batch!==activeBatch||phase!==team){toast('The selected batch or team changed. Reopen this import.');return}
  const button=event.target.querySelector('button'),confirmation=new FormData(event.target).get('confirmation');
  if(confirmation!=='DELETE'){toast('Type DELETE to confirm.');return}
  button.disabled=true;
  try{
   if(phase==='mission')await masterAction({action:'deleteImport',id,confirmation});
   else await save('deleteDuringImport',{id,confirmation});
  }finally{button.disabled=false}
 };
}
function masterData(){if(step==='browse'||step==='file')return hubPage();
  if(!owner())return;
  const description=at('અહીં Excel અથવા CSV અપલોડ કરો. ટીમને ડેટા આપવા Assign Data ખોલો.','यहाँ Excel या CSV अपलोड करें। टीम को डेटा देने के लिए Assign Data खोलें।','Upload an Excel or CSV file here. Use Assign Data to assign records to the team.');
  const mission=team==='mission';
  if(previewRole){
   $('app').innerHTML='<p class="muted">'+description+'</p>'+callingDataActions(true);
   return;
  }
  const teamLocked=D.teamLocks?.[team]!==false;
  const tabs=accessTeams().map(phase=>'<button type="button" class="'+(phase===team?'active':'')+'" aria-pressed="'+(phase===team)+
   '" onclick="switchTeam(\''+phase+'\')">'+tn(phase)+(D.teamLocks?.[phase]?' 🔒':'')+'</button>').join('');
  $('teams').innerHTML='<div class="owner-command-bar master-command-bar">'+batchToolbar('selector')+
   '<div class="owner-phase-switch" role="group" aria-label="Calling team">'+tabs+'</div>'+
   '<div class="owner-command-actions"><button type="button" class="ghost" onclick="manageBatchesForm()">'+
    at('બૅચ સંભાળો','बैच प्रबंधित करें','Manage batches')+'</button>'+
   ('<button type="button" class="master-upload-button" onclick="openCallingUpload()">'+
    at('ફાઇલ અપલોડ કરો','फ़ाइल अपलोड करें','Upload file')+(mission?' (Excel / CSV)':' (Excel / CSV / Dashboard)')+'</button>')+'</div></div>';
  $('app').innerHTML='<div class="master-data-layout">'+cflSyncPanel()+
   '<section class="owner-operations"><div class="sectionhead"><h2>'+at('Data Upload અને Poolનો સારાંશ','Data Upload और Pool का सारांश','Data Upload &amp; Pool Summary')+'</h2>'+
   callingRegionControl()+'</div><p>'+description+'</p>'+
   (teamLocked?'<p>'+at('અપલોડ પહેલાં આ ટીમ Unlock કરો.','अपलोड से पहले टीम अनलॉक करें।','Unlock this team to upload data.')+'</p>':'')+
   '<details class="master-upload-format"><summary>'+at('ફાઇલનું ફોર્મેટ જુઓ','फ़ाइल का फ़ॉर्मैट देखें','View upload format')+'</summary>'+
   callingUploadFormat(team,callingDataGroup)+'</details></section>'+
   (mission?'<div id="masterPoolCounters">'+masterPoolCounters(D.masterSummary||{})+'</div>'+
    masterCallingPanel()+'<div id="callingImportList"></div>':callingImportList(D.callingImports))+'</div>';
  if(team==='mission')loadMasterList();
}
let allocationPanel='team';
function selectAllocationPanel(panel){if(!['team','participants'].includes(panel))return;allocationPanel=panel;contacts()}
function allocationTabKey(event){const keys=['ArrowLeft','ArrowRight','Home','End'];if(!keys.includes(event.key))return;event.preventDefault();selectAllocationPanel(event.key==='Home'?'team':event.key==='End'?'participants':allocationPanel==='team'?'participants':'team');document.querySelector('.workspace-tabs [aria-selected="true"]')?.focus()}
function contacts(){if(['team','allocate'].includes(step))return hubPage();
 if(D.me.role==='member'){callingDesk();return}
 if(!owner()||previewRole){$('app').innerHTML=teamCreationButton()+callingDataLockPanel()+callingDataActions(false)+savedTeamBoard()+allocationLedgerPanel()+allocationParticipantsPanel();return}
 const tabs=accessTeams().map(phase=>'<button type="button" class="'+(phase===team?'active':'')+'" aria-pressed="'+(phase===team)+'" onclick="switchTeam(\''+phase+'\')">'+tn(phase)+(D.teamLocks?.[phase]?' 🔒':'')+'</button>').join('');
 $('teams').innerHTML='<div class="owner-command-bar allocation-command-bar">'+batchToolbar('selector')+'<div class="owner-command-actions allocation-batch-actions" role="group" aria-label="Batch and login actions"><details class="action-menu"><summary>⚙ '+at('બૅચ વિકલ્પો','बैच विकल्प','Batch options')+'</summary><div class="action-menu-items">'+batchToolbar('actions')+'</div></details></div><div class="owner-phase-switch" role="group" aria-label="Calling team">'+tabs+'</div></div>';
 const count=D.users.filter(u=>u.active&&u.role==='member'&&u.team===team).length;
 $('app').innerHTML=cflSyncPanel()+'<div class="allocation-access-strip"><div class="workspace-tabs" role="tablist" aria-label="Allocation workspace"><button role="tab" onkeydown="allocationTabKey(event)" tabindex="'+(allocationPanel==='team'?0:-1)+'" aria-selected="'+(allocationPanel==='team')+'" aria-controls="allocation-team-panel" onclick="selectAllocationPanel(\'team\')">'+at('ટીમ','टीम','Team')+' <span>'+count+'</span></button><button role="tab" onkeydown="allocationTabKey(event)" tabindex="'+(allocationPanel==='participants'?0:-1)+'" aria-selected="'+(allocationPanel==='participants')+'" aria-controls="allocation-participant-panel" onclick="selectAllocationPanel(\'participants\')">'+at('Participants','Participants','Participants')+'</button></div><details class="action-menu access-menu"><summary>'+at('ટીમ ઍક્સેસ','टीम का एक्सेस','Team access')+' · '+(D.teamLocks?.[team]?'🔒 Locked':'Open')+'</summary><div class="action-menu-items">'+callingDataLockPanel()+'</div></details>'+
  callingDataActions(false)+'</div>'+
  '<div class="allocation-workspace"><section id="allocation-team-panel" role="tabpanel" aria-label="Team" '+(allocationPanel==='team'?'':'hidden')+'><div class="allocation-roster"><div class="team-list-toolbar"><label>'+at('ટીમ શોધો','टीम खोजें','Find team')+'<input aria-label="Search team by name" placeholder="'+at('Leader કે Memberનું નામ','Leader या Member का नाम','Leader or member name')+'" value="'+esc(teamRosterQuery)+'" oninput="teamRosterQuery=this.value;refreshSavedTeams()"></label>'+teamCreationButton()+'</div>'+savedTeamBoard()+'</div></section><section id="allocation-participant-panel" role="tabpanel" aria-label="Participants" '+(allocationPanel==='participants'?'':'hidden')+'>'+allocationParticipantsPanel()+allocationLedgerPanel()+'</section></div>';
}
let interactiveCallingTrial=false;
function isInteractiveCallingTrial(){return (interactiveCallingTrial||assignedMemberTrial)&&previewRole==='member'&&D?.me.role==='member'}
async function saveCallingTrial(action,body){const c=D.contacts.find(c=>c.id===body.id&&c.member===D.me.id);if(!c||(!assignedMemberTrial&&!String(c.id).startsWith('overview-example-')))return false;if(action==='callStart'){if(D.activeCall){resumePendingCall();return false}if(body.assignment&&assignmentIsDone(c,body.assignment))return false;D.activeCall={id:'trial-'+Date.now()+'-'+Math.random().toString(36).slice(2),contactId:c.id,startedAt:new Date().toISOString(),assignment:body.assignment||null,trial:true};render();resumePendingCall();return true}const session=D.activeCall;if(!session?.trial||session.contactId!==c.id)return false;const notes=String(body.notes||'').trim();if(!notes||!['વાત થઈ','ફરી કૉલ','જવાબ નથી','રસ નથી','Registered','કૉલ થયો નથી'].includes(body.status)){toast(at('પરિણામ અને Remark બંને ભરો.','परिणाम और Remark दोनों भरें।','Choose an outcome and enter a remark.'));return false}const now=new Date().toISOString(),placed=body.status!=='કૉલ થયો નથી';if(placed){c.status=body.status;c.notes=notes;c.next=body.next||'';c.calls=(Number(c.calls)||0)+1;c.afterCallRemark=String(body.afterCallRemark||'');c.registrationRemark=String(body.registrationRemark||'');c.lastCallAt=now}else c.lastAttemptNote=notes;c.callLog=[...(c.callLog||[]),{at:now,startedAt:session.startedAt,memberName:D.me.name,status:body.status,placed,notes,afterCallRemark:c.afterCallRemark||'',registrationRemark:c.registrationRemark||''}];D.activeCall=null;$('modal').close();render();toast(at('Demoમાં નોંધ કરી. સાચો ડેટા બદલાયો નથી.','Demo में नोट किया। असली डेटा नहीं बदला।','Updated the demo. Live data is unchanged.'));return true}

function callingSheetHeader(){const context=D.me.role==='member'&&D.callingContext?.member?.id===D.me.id?D.callingContext:null,member=context?.member||D.users.find(u=>u.active&&u.role==='member'&&u.id===(D.me.role==='member'?D.me.id:deskMember)),leader=context?context.leader:D.users.find(u=>u.active&&u.role==='leader'&&u.team===team&&u.id===member?.leader);const headUsers=context?(context.heads||[]):(D.callingHeads||D.users.filter(u=>u.role==='head'&&u.active)).filter(u=>u.team==='both'||u.team===team).map(h=>({...h,...D.users.find(u=>u.id===h.id)}));const details=u=>u?'<b>'+esc(u.name||at('નામ ઉમેરાયું નથી','नाम नहीं जोड़ा गया','Name not added'))+'</b><span class="calling-staff-phone"> · '+esc(u.phone||at('સંપર્ક નંબર ઉમેરાયો નથી','संपर्क नंबर नहीं जोड़ा गया','Contact number not added'))+'</span>':'<span class="calling-staff-missing">'+at('હજી નક્કી નથી','अभी तय नहीं','Not assigned yet')+'</span>';const heads=headUsers.map(details).join('<br>')||details(null);return '<div class="calling-sheet-header" id="callingSheetHeader"><h3>'+esc(context?.batchName||D.batchName||'PAW 29')+' · '+tn(context?.team||team)+'</h3><div class="calling-staff-row"><span>ICL Head:</span><span>'+heads+'</span></div><div class="calling-staff-row"><span>Leader:</span><span>'+details(leader)+'</span></div><div class="calling-staff-row"><span>ICL Member:</span><span>'+details(member)+'</span></div>'+(!member?'<p class="small">'+at('નામ અને સંપર્ક જોવા માટે ICL Member પસંદ કરો.','नाम और संपर्क देखने के लिए ICL Member चुनें।','Select an ICL Member to see their team names and contact numbers.')+'</p>':'')+'</div>'}
let callingHeaderRefreshing=false;async function refreshCallingHeader(){if(callingHeaderRefreshing||previewRole||D?.me.role!=='member'||view!=='desk')return;callingHeaderRefreshing=true;try{const r=await fetch('/api/calling-context',{headers:{'X-Paw-Batch':activeBatch}});if(!r.ok){if(r.status===401||r.status===403)await load();return}const x=await r.json();if(x.callingContext?.member.id!==D.me.id||x.callingContext.batchId!==activeBatch)return;D.callingContext=x.callingContext;if(liveData)liveData.callingContext=x.callingContext;const host=$('callingSheetHeader');if(host)host.outerHTML=callingSheetHeader()}catch{}finally{callingHeaderRefreshing=false}}
let callingDeskDemoOpened=false;
function maybeOpenCallingDeskDemo(){
 if(callingDeskDemoOpened||!owner()||previewRole||!location.search||new URLSearchParams(location.search).get('callingDemo')!=='1')return false;
 callingDeskDemoOpened=true;
 trialMemberDesk();
 return true;
}
function showMissionSheetDemo(){if(liveData?.me.role!=='owner')return;startOverviewExample();const leader=D.users.find(u=>u.role==='leader'&&u.team==='mission'&&u.name==='Dhara Panchal'),member=D.users.find(u=>u.role==='member'&&u.leader===leader?.id&&u.name==='Komal Prakash Sathe');if(!member)return;D.contacts.forEach(c=>{c.status='બાકી';c.calls=0;c.notes='';c.next='';c.afterCallRemark='';c.registrationRemark='';c.lastAttemptNote='';c.callLog=[];c.welcome=false;c.assignments=[false,false,false,false];delete c.lastCallAt});interactiveCallingTrial=true;const names=['Alpesh Savsaiya','Alpesh Shah','Alpesh Sutariya'];D.contacts.filter(c=>c.member===member.id).forEach((c,i)=>{if(names[i])c.name=names[i];c.displayPhone='00000 '+String(1000+i).padStart(5,'0');c.afterCallRemark='';c.registrationRemark=''});D.callingHeads=(D.callingHeads||D.users.filter(u=>u.role==='head')).map(u=>({...u,name:u.name==='અંકુરભાઈ'?'Ankur Bharadwaj':u.name}));fullDemoSource=JSON.parse(JSON.stringify(D));deskMember=member.id;overviewMember=member.id;overviewLeader=leader.id;team='mission';overviewScope='mission';query='';statusFilter='';view='desk';render()}

let deskSelectionScope='',deskSelected=new Set();
function ownerDeskActions(){return owner()&&!previewRole&&!!deskMember}
function resetDeskSelection(){
 const scope=JSON.stringify([activeBatch,team,deskMember]);
 if(scope!==deskSelectionScope){deskSelectionScope=scope;deskSelected.clear()}
 const available=new Set(D.contacts.filter(c=>c.member===deskMember&&c.team===team).map(c=>c.id));
 for(const id of deskSelected)if(!available.has(id))deskSelected.delete(id);
 return available.size;
}
function deskUnassignTools(){
 if(!ownerDeskActions())return '';
 const count=resetDeskSelection();
 if(!count)return '';
 return '<div class="toolbar"><button class="ghost" id="deskUnassignSelected" '+(deskSelected.size?'':'disabled')+' onclick="confirmDeskUnassign(false)">'+
  at('પસંદ કરેલા પાછા લો','चुने हुए वापस लें','Unassign selected')+' ('+deskSelected.size+')</button>'+
  '<button class="ghost" onclick="confirmDeskUnassign(true)">'+at('બધા પાછા લો','सभी वापस लें','Unassign all')+' ('+count+')</button></div>';
}
function selectDeskContact(encoded,checked){
 if(!ownerDeskActions())return;
 const id=decodeURIComponent(encoded);
 if(checked)deskSelected.add(id);
 else deskSelected.delete(id);
 const button=$('deskUnassignSelected');
 if(button){
  button.disabled=!deskSelected.size;
  button.textContent=at('પસંદ કરેલા પાછા લો','चुने हुए वापस लें','Unassign selected')+' ('+deskSelected.size+')';
 }
}
function confirmDeskUnassign(all){
 if(!ownerDeskActions())return;
 const total=resetDeskSelection(),ids=[...deskSelected],count=all?total:ids.length;
 if(!count)return;
 const member=deskMember,phase=team,batch=activeBatch,revision=D.revision;
 modal('<h2>'+at('ફાળવણી પાછી લો','आवंटन वापस लें','Confirm unassignment')+'</h2><p>'+esc(user(member))+' · '+count+' '+at('Participants','प्रतिभागी','participants')+'</p><p>'+
  at('ફાળવણી પાછી લેવાશે અને કૉલ નોંધો સચવાશે. Missionમાં કૉલ થઈ ગયેલા નંબર ફરી ફાળવાશે નહીં.','आवंटन वापस लिया जाएगा और कॉल नोट सुरक्षित रहेंगे। Mission में कॉल किए गए नंबर फिर आवंटित नहीं होंगे।','The allocation is removed and call notes are kept. Called Mission numbers cannot be allocated again.')+
  '</p><button id="deskConfirmUnassign">'+at('ફાળવણી પાછી લો','आवंटन वापस लें','Unassign')+'</button>');
 const button=$('deskConfirmUnassign');
 button.onclick=async()=>{
  if(button.disabled||!ownerDeskActions()||activeBatch!==batch||team!==phase||deskMember!==member||D.revision!==revision)return;
  button.disabled=true;
  try{await save('unassign',{member,phase,all,ids},()=>{deskSelected.clear();callingDesk()})}finally{button.disabled=false}
 };
}
function callingDesk(){
 const isHead=D.me.role==='head';
 let members=D.users.filter(u=>u.active&&u.role==='member'&&u.team===team),leaderSelector='';
 if(isHead){
  const scope=JSON.stringify([D.me.id,activeBatch,team]);
  if(headDeskScope!==scope){headDeskScope=scope;headDeskLeader='';deskMember=''}
  const leaders=D.users.filter(u=>u.active&&u.role==='leader'&&u.team===team);
  if(!leaders.some(u=>u.id===headDeskLeader)){headDeskLeader='';deskMember=''}
  members=members.filter(u=>u.leader===headDeskLeader&&headDeskLeader);
  leaderSelector='<label>ICL Leader<select aria-label="Calling desk leader" onchange="headDeskLeader=this.value;deskMember=\'\';query=\'\';statusFilter=\'\';callingDesk()">'+
   '<option value="">'+at('Leader પસંદ કરો','Leader चुनें','Choose a leader')+'</option>'+
   leaders.map(u=>'<option value="'+esc(u.id)+'" '+(u.id===headDeskLeader?'selected':'')+'>'+esc(u.name)+'</option>').join('')+'</select></label>';
 }
 if(D.me.role!=='member'&&!members.some(u=>u.id===deskMember))deskMember=isHead?'':members[0]?.id||'';
 const filters=[['',at('બધા Calls','सभी Calls','All calls')],['uncalled',at('Call બાકી','Call बाकी','Not called')],['called',at('Call કરેલા / Call done','Call किए / Call done','Call done (attempted)')],['વાત થઈ',at('વાત થઈ','बात हुई','Spoke')],['ફરી કૉલ',at('ફરી Call / Callback','फिर Call / Callback','Callback')],['જવાબ નથી',at('જવાબ નથી','जवाब नहीं','No answer')],['રસ નથી',at('રસ નથી','रुचि नहीं','Not interested')],['Registered','Registered']];const selector=leaderSelector+(D.me.role==='member'||isHead&&!headDeskLeader?'':'<label>ICL Member<select aria-label="Calling desk member" onchange="deskMember=this.value;query=\'\';statusFilter=\'\';callingDesk()" '+(isHead&&!members.length?'disabled':'')+'>'+(isHead?'<option value="">'+(members.length?at('Member પસંદ કરો','Member चुनें','Choose a member'):at('આ Leaderની ટીમમાં Members નથી','इस Leader की टीम में Members नहीं हैं','This leader has no members'))+'</option>':'')+members.map(m=>'<option value="'+esc(m.id)+'" '+(m.id===deskMember?'selected':'')+'>'+esc(m.name)+'</option>').join('')+'</select></label>');if(isHead&&!deskMember){$('app').innerHTML='<section class="card"><h2>ICL Calling Desk</h2>'+selector+'</section>';return}$('app').innerHTML='<section class="card'+(D.me.role==='member'?' member-desk':'')+'"><h2 class="desk-title">ICL Calling Desk</h2><div class="desk-selectors">'+selector+'</div>'+callingSheetHeader()+(isInteractiveCallingTrial()?'<p class="small">'+at('ડેમો · નમૂનાના અથવા ટ્રાયલ માટેના રેકોર્ડ','डेमो · नमूने या ट्रायल के रिकॉर्ड','Demo · Calling practice')+'</p>':'')+deskUnassignTools()+'<div class="toolbar"><input aria-label="'+at('નામ અથવા ફોન શોધો','नाम या फोन खोजें','Search name or phone')+'" placeholder="'+at('નામ અથવા ફોન શોધો…','नाम या फोन खोजें…','Search name or phone…')+'" value="'+esc(query)+'" oninput="query=this.value;refreshTable()"><select aria-label="Status Filter" onchange="statusFilter=this.value;refreshTable()">'+filters.map(([value,label])=>'<option value="'+esc(value)+'" '+(statusFilter===value?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select></div><div id="contactTable">'+memberCallTable(myCallRows())+'</div></section>'}

function refreshTable(){if(!$('contactTable'))return;if(view==='desk'||D.me.role==='member')$('contactTable').innerHTML=memberCallTable(myCallRows());else adminRefreshTable()}
function canUpdateDeskCall(contact){
 return ['member','leader'].includes(D?.me.role)&&(D.me.role==='leader'?D.contacts.some(c=>c.id===contact.id):contact.member===D.me.id)&&(!previewRole||isInteractiveCallingTrial());
}
function deskCallUpdateButton(contact){
 if(!canUpdateDeskCall(contact))return '';
 const disabled=D.activeCall&&D.activeCall.contactId!==contact.id;
 return '<div><button class="ghost small" '+(disabled?'disabled ':'')+'onclick="openDeskCallUpdate(\''+
  encodeURIComponent(contact.id).replace(/'/g,'%27')+'\')">'+at('સ્ટેટસ બદલો','स्थिति बदलें','Update status')+'</button></div>';
}
function openDeskCallUpdate(encoded){
 const id=decodeURIComponent(encoded),contact=D?.contacts.find(c=>c.id===id);
 if(!contact||!canUpdateDeskCall(contact))return;
 if(D.activeCall?.contactId===id){resumePendingCall();return}
 return startMemberCall(id,null,false);
}
function deskNoteCell(label,value,maxWidth){
 return '<td role="cell" class="desk-note'+(value?'':' desk-empty-note')+'" data-label="'+esc(label)+'" style="white-space:pre-wrap;--note-width:'+maxWidth+'px">'+esc(value||'—')+'</td>';
}
function nextCallLabel(value){
 const saved=String(value||'').trim();
 if(!saved)return '';
 const local=saved.replace(' ','T');
 const date=new Date(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(local)?local+'+05:30':local);
 if(!Number.isFinite(date.getTime()))return '';
 const formatted=new Intl.DateTimeFormat({en:'en-IN',gu:'gu-IN',hi:'hi-IN'}[lang],{
  day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata',
 }).format(date);
 return '<span class="desk-next-call"><b>'+at('આગળનો કૉલ','अगला कॉल','Next call')+'</b> · '+esc(formatted)+' IST</span>';
}
function memberDialHref(contact){
 if(previewRole||D?.me.role!=='member'||contact?.member!==D.me.id)return '';
 const number=String(contact.dialPhone||contact.phone||'').trim().replace(/[\s().-]/g,'');
 return /^\+?\d{7,15}$/.test(number)?'tel:'+number:'';
}
function pendingMemberDialLink(contact,label){
 if(D.activeCall?.contactId!==contact.id)return '';
 const href=memberDialHref(contact);
 return href?'<a class="desk-dial-link" href="'+esc(href)+'">'+label+'</a>':'';
}
function deskDialAction(contact){
 const trial=isInteractiveCallingTrial();
 const label=trial?at('Demo Call','Demo Call','Demo call'):at('Call કરો','Call करें','Call');
 const pendingLink=pendingMemberDialLink(contact,label);
 if(pendingLink)return pendingLink;
 const disabled=D.me.role!=='member'||D.activeCall||(!trial&&!memberDialHref(contact));
 const id=encodeURIComponent(contact.id).replace(/'/g,'%27');
 return '<button type="button" '+(disabled?'disabled ':'')+'onclick="startMemberCall(decodeURIComponent(\''+id+'\'))">'+label+'</button>';
}
function memberCallTable(rows){
 if(!rows.length&&D.me.role==='member'&&!D.contacts.some(c=>c.member===D.me.id&&c.team===team))
  return '<div class="empty"><strong>'+esc(D.batchName||'PAW')+' · '+esc(D.me.name)+' · 0 calls</strong><p>'+at('આ ટીમમાં હજી કૉલ ફાળવાયા નથી.','इस टीम में अभी कोई कॉल आवंटित नहीं है।','No calls assigned in this team yet. Ask your leader to check Assign Data for this batch.')+'</p><button class="ghost" onclick="load()">Refresh calls</button></div>';
 if(!rows.length)return '<div class="empty">'+at('આ પસંદગીમાં તમારા Participants નથી.','इस चयन में आपके Participants नहीं हैं।','No assigned participants match your filters.')+'</div>';return '<div class="tablewrap"><table role="table"><thead role="rowgroup"><tr role="row">'+(ownerDeskActions()?'<th role="columnheader">'+at('પસંદ કરો','चुनें','Select')+'</th>':'')+'<th role="columnheader">Sr. No.</th><th role="columnheader">Full Name</th><th role="columnheader">Mobile No.</th><th role="columnheader">Call Remark</th>'+(team==='mission'?'<th role="columnheader">After Call Remark</th><th role="columnheader">Registration Remark</th>':'')+'<th role="columnheader">Remark</th><th role="columnheader">Call</th></tr></thead><tbody role="rowgroup">'+rows.map((c,i)=>'<tr role="row" data-call-participant="'+esc(c.id)+'">'+(ownerDeskActions()?'<td role="cell"><input type="checkbox" aria-label="'+esc(c.name)+'" '+(deskSelected.has(c.id)?'checked ':'')+'onchange="selectDeskContact(\''+encodeURIComponent(c.id).replace(/'/g,'%27')+'\',this.checked)"></td>':'')+'<td role="cell" class="desk-row-number">'+(i+1)+'</td><td role="cell" class="name">'+esc(lang==='en'?c.name:c.originalName||c.name)+(team==='during'?'<div style="font-weight:normal;font-size:12px;margin-top:6px"><span class="pill tone-blue">'+participantKindLabel(c.kind)+'</span>'+(c.welcomeImportStatus?'<br>'+at('Welcome Call','Welcome Call','Welcome Call')+' · '+esc(c.welcomeImportStatus):'')+(c.whatsappJoinStatus?'<br>WhatsApp · '+esc(c.whatsappJoinStatus):'')+'<br>'+[1,2,3,4].map(n=>'A'+n+' '+assignmentBadge(c,n)).join('<br>')+'</div>'+(!previewRole&&!owner()&&D.me.role!=='head'?'<button class="ghost" onclick="participantTools(\''+esc(c.id)+'\')">Assignments</button>':''):'')+'</td><td role="cell" class="desk-phone">'+esc(c.phone||c.displayPhone||'—')+'</td><td role="cell" class="desk-status"><span class="pill tone-'+({'વાત થઈ':'green','ફરી કૉલ':'amber','જવાબ નથી':'rose','Registered':'green','રસ નથી':'slate'}[c.status]||'blue')+'">'+esc(tr(c.status))+'</span>'+nextCallLabel(c.next)+deskCallUpdateButton(c)+'</td>'+(team==='mission'?deskNoteCell('After Call Remark',c.afterCallRemark,150)+deskNoteCell('Registration Remark',c.registrationRemark,150):'')+deskNoteCell('Remark',c.notes||c.lastAttemptNote,180)+'<td role="cell" class="desk-dial">'+deskDialAction(c)+'</td></tr>').join('')+'</tbody></table></div>'}

function contactTable(c){return c.length?tr('<div class="tablewrap"><table><thead><tr><th>Sr. No.</th><th>PARTICIPANT</th><th>ફોન</th><th>Country</th><th>MEMBER</th><th>Leader</th><th>Assigned (IST)</th><th>STATUS</th><th>કૉલ / ફરી ક્યારે</th>')+(team==='during'?'<th>WELCOME</th><th>A1 · A2 · A3 · A4</th>':'')+'<th>'+at('ઍક્શન','कार्रवाई','Action')+'</th></tr></thead><tbody>'+c.map((x,i)=>'<tr><td>'+(i+1)+'</td><td class="name">'+esc(x.name)+(team==='during'?'<br><span class="muted">'+(x.kind==='repeater'?'Repeater':x.kind==='first'?'First-time':'Not provided')+'</span>':'')+'</td><td>'+esc(x.phone)+(D.me.role==='member'?' <button class="ghost" '+(D.activeCall?'disabled':'')+' onclick="startMemberCall(\''+x.id+'\')">☎ '+at('Call શરૂ','Call शुरू','Start call')+'</button>':'')+'</td><td>'+esc(x.country||'—')+'</td><td>'+esc(user(x.member))+'</td><td>'+esc(assignmentLeader(x.member))+'</td><td>'+esc(x.assignedAt?new Date(x.assignedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'—')+'</td><td><span class="pill'+(x.status==='બાકી'?' tone-blue':'')+'">'+esc(tr(x.status))+'</span></td><td>'+x.calls+' Calls<br><span class="muted">'+esc((x.next||'').replace('T',' '))+'</span></td>'+(team==='during'?'<td>'+(x.welcome?tr('✓ પૂર્ણ'):tr('બાકી'))+'</td><td>'+[1,2,3,4].map(n=>'<div style="margin:4px 0">A'+n+' '+assignmentBadge(x,n)+'</div>').join('')+'</td>':'')+'<td><button class="ghost" onclick="detail(\''+x.id+'\')">'+(D.me.role==='member'?'Update':tr('જુઓ'))+'</button></td></tr>').join('')+'</tbody></table></div>':tr('<div class="empty">આ પસંદગીમાં Participants મળ્યા નથી.</div>')}
function modal(html){$('modal').innerHTML=tr('<button class="close" onclick="document.getElementById(\'modal\').close()" aria-label="બંધ કરો">×</button>')+html;$('modal').showModal()}
let callFormSession='',callDraft={};
async function startMemberCall(id,assignment=null,dial=true){
 if(D?.me.role!=='member')return;
 const contact=D.contacts.find(c=>c.id===id&&c.member===D.me.id);
 if(D.activeCall){
  if(D.activeCall.contactId===id&&dial){
   const href=memberDialHref(contact);
   if(href)location.href=href;
  }else{
   toast(at('પહેલા બાકી Callનું પરિણામ અને Remark સાચવો.','पहले बाकी Call का परिणाम और Remark सेव करें।','Save the current call outcome and remark first.'));
  }
  resumePendingCall();
  return;
 }
 if(!contact)return;
 if(assignment&&assignmentIsDone(contact,assignment)){
  toast(at('આ Assignment Done છે; Reminderની જરૂર નથી.','यह Assignment Done है; Reminder की जरूरत नहीं।','This assignment is Done; no reminder is needed.'));
  return;
 }
 const href=dial?memberDialHref(contact):'';
 if(dial&&!href&&!isInteractiveCallingTrial())return;
 const ok=await save('callStart',{id,...(assignment?{assignment}:{})});
 if(ok&&href&&!previewRole&&D?.activeCall?.contactId===id)location.href=href;
}
const callRemarkFields=['afterCallRemark','registrationRemark'];
function callRemarkOptions(status,field){
 const notDiscussed=at('રજિસ્ટ્રેશનની વાત થઈ નથી','रजिस्ट्रेशन की बात नहीं हुई','Registration not discussed');
 const pending=at('રજિસ્ટ્રેશન બાકી','रजिस्ट्रेशन बाकी','Registration pending');
 const complete=at('રજિસ્ટ્રેશન પૂર્ણ','रजिस्ट्रेशन पूरा','Registration completed');
 const discussLater=at('આગળના કૉલમાં રજિસ્ટ્રેશનની વાત કરવી','अगली कॉल पर रजिस्ट्रेशन की बात करें','Discuss registration on the next call');
 const linkSent=at('રજિસ્ટ્રેશન લિંક મોકલી','रजिस्ट्रेशन लिंक भेजी','Registration link sent');
 const choices={
  'વાત થઈ':[[at('Workshopની માહિતી આપી','वर्कशॉप की जानकारी दी','Workshop details shared'),at('રસ છે','रुचि है','Interested')],[linkSent,pending,notDiscussed]],
  'ફરી કૉલ':[[at('પછી કૉલ કરવા કહ્યું','बाद में कॉल करने को कहा','Asked for a callback'),at('બીજો સમય નક્કી કર્યો','दूसरा समय तय किया','Agreed on another time')],[discussLater,notDiscussed]],
  'જવાબ નથી':[[at('ફોન વાગ્યો, જવાબ ન મળ્યો','फोन बजा, जवाब नहीं मिला','Rang, no answer'),at('ફોન વ્યસ્ત હતો','फोन व्यस्त था','Line busy'),at('ફોન બંધ કે પહોંચ બહાર','फोन बंद या पहुँच से बाहर','Phone off or unreachable')],[notDiscussed]],
  'રસ નથી':[[at('જોડાવામાં રસ નથી','शामिल होने में रुचि नहीं है','Not interested in joining'),at('આ બૅચ માટે ઉપલબ્ધ નથી','इस बैच के लिए उपलब्ध नहीं हैं','Unavailable for this batch')],[at('રજિસ્ટ્રેશન આગળ વધાર્યું નથી','रजिस्ट्रेशन आगे नहीं बढ़ाया','Registration declined')]],
  Registered:[[at('રજિસ્ટ્રેશન કન્ફર્મ થયું','रजिस्ट्रेशन की पुष्टि हुई','Registration confirmed')],[complete]],
  'કૉલ થયો નથી':[[at('કૉલ કનેક્ટ ન થયો','कॉल कनेक्ट नहीं हुआ','Call could not connect'),at('ડાયલ કરવામાં તકલીફ','डायल करने में समस्या','Dialling issue')],[notDiscussed]],
 };
 return choices[status]?.[callRemarkFields.indexOf(field)]||[];
}
function callRemarkSuggestions(field,status){
 return '<datalist id="'+field+'Options">'+callRemarkOptions(status,field).map(option=>'<option value="'+esc(option)+'"></option>').join('')+'</datalist>';
}
function updateCallOutcome(select){
 const draft=callDraft[callFormSession],previous=draft.status;
 draft.status=select.value;
 for(const field of callRemarkFields){
  const input=select.form.elements.namedItem(field),list=$(field+'Options');
  if(!input||!list)continue;
  const options=callRemarkOptions(draft.status,field);
  if(callRemarkOptions(previous,field).includes(input.value)&&!options.includes(input.value)){
   input.value='';
   draft[field]='';
  }
  list.replaceChildren(...options.map(value=>{
   const option=document.createElement('option');
   option.value=value;
   return option;
  }));
 }
 persistCallDraft();
}
function resumePendingCall(){if(D?.me.role!=='member'||!D.activeCall){callFormSession='';return}const session=D.activeCall,c=D.contacts.find(c=>c.id===session.contactId);if(!c)return;const dlg=$('modal');if(dlg.open&&callFormSession===session.id)return;if(dlg.open)dlg.close();callFormSession=session.id;if(!callDraft[session.id])callDraft[session.id]={notes:'',status:'',next:'',welcome:c.welcome,afterCallRemark:'',registrationRemark:''};const draft=callDraft[session.id];modal('<h2>'+esc(c.name)+(session.assignment?' · Assignment '+session.assignment:'')+' · '+at('Call પછીની નોંધ','Call के बाद का नोट','After-call record')+'</h2><p class="notice">'+at('પરિણામ અને Remark સાચવ્યા વગર બીજો Call શરૂ નહીં થાય.','परिणाम और Remark सेव किए बिना दूसरा Call शुरू नहीं होगा।','Another call cannot start until this outcome and remark are saved.')+'</p>'+pendingMemberDialLink(c,at('ફોનનો Dial pad ખોલો','फ़ोन का डायल पैड खोलें','Open phone dial pad'))+'<form id="callform"><label>'+at('Call Remark / પરિણામ *','Call Remark / परिणाम *','Call Remark / outcome *')+'<select name="status" required onchange="updateCallOutcome(this)"><option value="">'+at('પરિણામ પસંદ કરો','परिणाम चुनें','Choose outcome')+'</option>'+['વાત થઈ','ફરી કૉલ','જવાબ નથી','રસ નથી','Registered','કૉલ થયો નથી'].map(v=>'<option value="'+esc(v)+'" '+(draft.status===v?'selected':'')+'>'+tr(v)+'</option>').join('')+'</select></label><p class="small">'+at('Call શરૂ ન થયો હોય તો “કૉલ થયો નથી” પસંદ કરીને કારણ લખો; તે પૂર્ણ Callમાં ગણાશે નહીં.','Call शुरू नहीं हुआ हो तो “कॉल नहीं हुआ” चुनकर कारण लिखें; यह पूर्ण Call में नहीं गिना जाएगा।','If no call was placed, choose “Call not placed” and record why; it will not count as a completed call.')+'</p>'+(c.team==='mission'?'<label>After Call Remark<input name="afterCallRemark" list="afterCallRemarkOptions" maxlength="1000" value="'+esc(draft.afterCallRemark||'')+'" placeholder="'+at('વાત પછી આગળ શું નક્કી થયું?','बात के बाद आगे क्या तय हुआ?','What was agreed after the call?')+'" oninput="callDraft[callFormSession].afterCallRemark=this.value;persistCallDraft()"></label><label>Registration Remark<input name="registrationRemark" list="registrationRemarkOptions" maxlength="1000" value="'+esc(draft.registrationRemark||'')+'" placeholder="'+at('Link મોકલી / નોંધણી વિશેની નોંધ','Link भेजी / Registration का नोट','Link sent / registration note')+'" oninput="callDraft[callFormSession].registrationRemark=this.value;persistCallDraft()"></label>'+callRemarkSuggestions('afterCallRemark',draft.status)+callRemarkSuggestions('registrationRemark',draft.status):'')+'<label>'+at('Remark / વાતચીતનો નિષ્કર્ષ *','Remark / बातचीत का निष्कर्ष *','Remark / conversation conclusion *')+'<textarea name="notes" required rows="4" maxlength="2000" placeholder="'+at('શું વાત થઈ? શું નક્કી થયું? આગળ શું કરવાનું છે? જવાબ ન મળ્યો હોય તો તે લખો.','क्या बात हुई? क्या तय हुआ? आगे क्या करना है? जवाब न मिला हो तो लिखें।','What was discussed, what was decided, and what happens next? If unanswered, record that.')+'" oninput="callDraft[callFormSession].notes=this.value;persistCallDraft()">'+esc(draft.notes)+'</textarea></label><label>'+at('ફરી Callની તારીખ અને સમય (IST)','अगले Call की तारीख और समय (IST)','Next call date and time (IST)')+'<input name="next" type="datetime-local" value="'+esc(draft.next)+'" oninput="callDraft[callFormSession].next=this.value;persistCallDraft()"></label>'+(c.team==='during'?'<label><input name="welcome" type="checkbox" '+(draft.welcome?'checked':'')+' onchange="callDraft[callFormSession].welcome=this.checked;persistCallDraft()"> '+at('Welcome Call પૂર્ણ','Welcome Call पूरा','Welcome call completed')+'</label>':'')+'<button>'+(step==='start'?at('સાચવો અને આગળ વધો','सेव करें और आगे बढ़ें','Save and Next'):at('પરિણામ અને Remark સાચવો','परिणाम और Remark सेव करें','Save outcome and remark'))+'</button></form>');$('callform').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const notes=String(f.get('notes')||'').trim();if(!notes){toast(at('Remark લખવું ફરજિયાત છે.','Remark लिखना जरूरी है।','A remark is required.'));return}if(e.target.dataset.busy)return;e.target.dataset.busy='1';const oldId=session.id;const ok=await save('call',{id:c.id,status:f.get('status'),notes,afterCallRemark:f.get('afterCallRemark'),registrationRemark:f.get('registrationRemark'),next:f.get('next'),welcome:f.get('welcome')==='on'});delete e.target.dataset.busy;if(ok){clearStoredCallDraft(oldId);delete callDraft[oldId];callFormSession=''}};restoreStoredCallDraft(session.id)}
function callGateBanner(){if(D?.me.role!=='member'||!D.activeCall)return '';return '<div class="notice" style="border-left-color:#425673;background:#f1f5f9;color:#253c5c"><b>🔒 '+at('Callનું પરિણામ / Remark બાકી છે','Call का परिणाम / Remark बाकी है','Call outcome / remark required')+'</b> <button class="ghost" onclick="resumePendingCall()">'+at('હમણાં ભરો','अभी भरें','Complete now')+'</button></div>'}
function detail(id){const c=D.contacts.find(c=>c.id===id);if(!c)return;if(D.me.role==='member'&&D.activeCall){resumePendingCall();return}modal('<h2>'+esc(c.name)+'</h2><p>'+esc(c.phone)+' · '+esc(user(c.member))+'</p><p><b>'+at('છેલ્લું પરિણામ','आखिरी परिणाम','Latest outcome')+':</b> '+esc(tr(c.status))+'</p><p style="white-space:pre-wrap"><b>Remark:</b> '+esc(c.notes||c.lastAttemptNote||at('હજી નોંધ નથી.','अभी नोट नहीं है।','No remark recorded yet.'))+'</p><p>'+at('કુલ Call પ્રયત્નો','कुल Call प्रयास','Total call attempts')+': '+c.calls+'</p>'+nextCallLabel(c.next)+(D.me.role==='member'?'<button onclick="startMemberCall(\''+c.id+'\')">☎ '+at('Call શરૂ કરો','Call शुरू करें','Start call')+'</button>':'')+(c.callLog?.length?'<h3>'+at('છેલ્લી Call નોંધો','हाल के Call नोट','Recent call records')+'</h3>'+[...c.callLog].reverse().map(log=>'<div style="border-top:1px solid #dce4ee;padding:10px 0"><span class="muted">'+new Date(log.at).toLocaleString(lang==='gu'?'gu-IN':lang==='hi'?'hi-IN':'en-IN',{timeZone:'Asia/Kolkata'})+' · '+esc(log.memberName)+'</span><p><b>'+esc(tr(log.status))+'</b><br>'+esc(log.notes)+'</p></div>').join(''):'')+participantCountryForm(c));if(owner())$('countryform').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);save('participantRegion',{id:c.id,country:f.get('country'),region:f.get('region'),state:f.get('state'),city:f.get('city'),occupation:f.get('occupation')})}}

function members(){let people=D.users.filter(u=>(u.team===team||u.team==='both'));$('app').innerHTML='<div class="card"><div class="sectionhead"><h2>Head → Leader → Member</h2>'+(owner()?tr('<button onclick="editUser()">+ વ્યક્તિ ઉમેરો</button>'):'')+tr('</div><p class="small">Callingનું કામ ફક્ત Membersનું છે. Leaders અને Head પ્રગતિ જોઈને Follow-up તથા Guidance આપશે.</p><div class="tablewrap"><table><thead><tr><th>Sr. No.</th><th>નામ</th><th>જવાબદારી</th><th>LEADER</th><th>LOGIN EMAIL</th><th>સ્થિતિ</th><th></th></tr></thead><tbody>')+people.map((u,i)=>'<tr><td>'+(i+1)+'</td><td class="name">'+esc(u.name)+(['member','leader'].includes(u.role)?'<br>'+regionBadge(callingRegion(u)):'')+'</td><td>'+role[u.role]+'</td><td>'+esc(u.leader?user(u.leader):'—')+'</td><td>'+esc(u.email||tr('Login જોડવાનું બાકી'))+'</td><td>'+(u.active?tr('સક્રિય'):tr('Transfer પછી નિષ્ક્રિય'))+'</td><td>'+(owner()?'<button class="ghost" onclick="editUser(\''+u.id+'\')">Edit</button> '+(u.active&&['member','leader'].includes(u.role)?'<button class="ghost" onclick="transfer(\''+u.id+tr('\')">બદલો</button>'):''):'')+'</td></tr>').join('')+tr('</tbody></table></div></div><div class="notice" style="margin-top:20px">નામ લખવાથી ડેટા ખૂલતો નથી. મંજૂર Email સાથે ChatGPT Login પછી જ વ્યક્તિને તેની જવાબદારી પ્રમાણે ડેટા મળશે. હાલમાં Site ફક્ત Owner માટે Private છે; ટીમનો પ્રવેશ શરૂ કરવાનો બાકી છે.</div>')}
function editUser(id){let u=D.users.find(u=>u.id===id)||{name:'',email:'',role:'member',team,leader:'',region:''};modal('<h2>'+(id?tr('વ્યક્તિની વિગતો'):tr('નવી વ્યક્તિ'))+tr('</h2><form id="uf"><label>નામ (English)<input name="name" required maxlength="100" value="')+esc(u.name)+'"></label><label>Phone (optional)<input name="phone" maxlength="25" value="'+esc(u.phone||'')+'"></label><label>Login Email<input type="email" name="email" value="'+esc(u.email)+tr('"></label><div class="row"><label>જવાબદારી<select name="role">')+Object.keys(role).filter(r=>r!=='owner'||u.role==='owner').map(r=>'<option value="'+r+'" '+(r===u.role?'selected':'')+'>'+role[r]+'</option>').join('')+tr('</select></label><label>ટીમ<select name="team">')+['mission','during','both'].map(t=>'<option value="'+t+'" '+(t===u.team?'selected':'')+'>'+tn(t)+'</option>').join('')+tr('</select></label></div><label>Memberના Leader<select name="leader"><option value="">હજી નક્કી નથી</option>')+D.users.filter(x=>x.active&&x.role==='leader').map(x=>'<option value="'+x.id+'" '+(x.id===u.leader?'selected':'')+'>'+esc(x.name)+' · '+tn(x.team)+'</option>').join('')+'</select></label><label>Calling group<select name="region"><option value="">'+at('Leader મુજબ','Leader के अनुसार','Follow the leader')+'</option><option value="india" '+(callingRegion(u)==='india'&&id?'selected':'')+'>'+regionName('india')+'</option><option value="international" '+(callingRegion(u)==='international'&&id?'selected':'')+'>'+regionName('international')+'</option></select></label><button>'+tr('સાચવો')+'</button></form>');$('uf').onsubmit=e=>{e.preventDefault();save('user',{user:{id,...Object.fromEntries(new FormData(e.target))}})}}
function transfer(id){if(!owner()||previewRole)return;let u=D.users.find(u=>u.id===id),others=D.users.filter(x=>x.active&&x.id!==id&&x.role===u.role&&x.team===u.team&&(u.role!=='member'||callingRegion(x)===callingRegion(u)));modal('<h2>'+esc(u.name)+tr('ની જગ્યાએ</h2><p>બધું સોંપાયેલું કામ નવી વ્યક્તિને મળશે. જૂનો ઇતિહાસ રહેશે અને જૂની વ્યક્તિનો પ્રવેશ બંધ થશે.</p>')+(others.length?tr('<form id="tf"><label>નવી વ્યક્તિ<select name="to" required>')+'<option value="">'+at('વ્યક્તિ પસંદ કરો','व्यक्ति चुनें','Choose a person')+'</option>'+others.map(x=>'<option value="'+x.id+'">'+esc(x.name)+(x.email?' · '+esc(x.email):'')+'</option>').join('')+tr('</select></label><button>કામ Transfer કરો</button></form>'):tr('<p>પહેલાં આ જ ટીમમાં બીજી ')+role[u.role]+tr(' વ્યક્તિ ઉમેરો.</p>')));if(others.length)$('tf').onsubmit=e=>{e.preventDefault();save('transfer',{from:id,to:new FormData(e.target).get('to')})}}
function allocate(){openLeaderAllocation('batch')}
function workshop(){if(!D.workshop||!accessTeams().includes('during')){lockedScreen();return}let w=D.workshop;$('app').innerHTML=tr('<div class="grid"><div class="card"><h2>૪ Sessions · ૪ Assignments</h2><form id="wf"><label>Workshopનું નામ<input name="name" required value="')+esc(w.name)+'" '+(!owner()?'disabled':'')+'></label><label>'+at('Workshop શરૂ થવાનો સમય (IST)','Workshop शुरू होने का समय (IST)','Workshop starts (IST)')+'<input type="datetime-local" name="startsAt" value="'+esc(w.startsAt||'')+'" '+(!owner()?'disabled':'')+'></label><p class="small">'+at('આ સમય પછી Welcome Call રિપોર્ટ છુપાશે. સમય ન રાખો ત્યાં સુધી રિપોર્ટ દેખાશે.','इस समय के बाद Welcome Call रिपोर्ट छिपेगी। समय न होने तक दिखेगी।','The welcome call report hides at this time. Set a start time to enable the cutoff.')+'</p>'+w.dates.map((d,i)=>'<label>Session '+(i+1)+'<input type="date" name="d'+i+'" value="'+d+'" '+(!owner()?'disabled':'')+'></label>').join('')+(owner()?tr('<button>તારીખો સાચવો</button>'):'')+tr('</form></div><div class="stack"><div class="card"><h2>Welcome અને Follow-up</h2><p>Welcome Calls Workshopના ૧–૨ અઠવાડિયાં પહેલાં થાય. જેણે Welcome Call કર્યો હોય એ જ Member આગળ Assignment Follow-up લેશે.</p><p>Sessions વચ્ચે એક દિવસનો ગાળો રહેશે. આ દિવસે Member Assignment Follow-up કરશે.</p></div><div class="card"><h2>Assignment Completion</h2><p>Profile અને ચારેય Assignments આ સોફ્ટવેરમાં તૈયાર થશે. Assignments વિભાગમાં સામગ્રી ઉમેરો; જવાબો લેવાની વ્યવસ્થા હજી બાકી છે.</p><button class="ghost" onclick="go(\'assignmentSetup\')">Assignments તૈયાર કરો →</button></div></div></div>');if(owner())$('wf').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);save('workshop',{name:f.get('name'),startsAt:f.get('startsAt')||'',dates:[0,1,2,3].map(i=>f.get('d'+i))})}}
function connections(){$('app').innerHTML='<div class="notice">'+at('countryમાં દેશનું નામ અથવા regionમાં india / international લખો. દેશ અજાણ્યો હોય તો ફાળવણી પહેલાં ચકાસવો પડશે. International ડેટા ફક્ત International Memberને મળશે.','country में देश या region में india / international लिखें। देश अज्ञात हो तो आवंटन से पहले जांचें। International डेटा सिर्फ International Member को मिलेगा।','Add a country, or region india / international. Unconfirmed countries must be checked before allocation. International data goes only to international members.')+'</div>'+tr('<div class="notice">Registration Dashboardનું જોડાણ હજી બાકી છે. નવા Assignments આ જ સોફ્ટવેરમાં તૈયાર કરો. જૂનો Completion ડેટા હોય તો CSVથી ઉમેરી શકો. કોઈ Message આપમેળે મોકલાતો નથી.</div><div class="grid"><div class="card"><h2>Participants ઉમેરો</h2><p><b>')+tn(team)+tr('</b> માટે CSV પસંદ કરો. Columnનાં નામ <code>name,phone,kind,country,region,state,city,occupation</code> રાખો. kindમાં <code>first</code> અથવા <code>repeater</code>. એક જ ટીમમાં ફરી આવેલા ફોન Skip થશે.</p>')+(owner()?tr('<label>CSV ફાઇલ<input id="peoplefile" type="file" accept=".csv,text/csv"></label><button onclick="importFile(\'peoplefile\',\'import\')">Participants Import કરો</button> <button class="ghost" onclick="allocate()">ડેટા ફાળવો</button>'):tr('<p>ડેટા ફક્ત Owner ઉમેરી શકે છે.</p>'))+tr('</div><div class="card"><h2>જૂનો Assignment ડેટા (વૈકલ્પિક)</h2><p>CSV Columns: <code>phone,assignment</code>. Assignment નંબર 1 થી 4 રાખો. ફોન મળતો હોય તો During PAWમાં Completion દેખાશે.</p>')+(owner()?tr('<label>Responses CSV<input id="assignmentfile" type="file" accept=".csv,text/csv"></label><button onclick="importFile(\'assignmentfile\',\'assignments\')">Completion Import કરો</button>'):'')+tr('</div><div class="card"><h2>Registration Dashboard</h2><span class="pill">સીધું જોડાણ બાકી</span><p>Coach For Lifeનું પોતાનું Registration Dashboard. આ સિસ્ટમ તેમાં ફેરફાર કરતી નથી.</p><a href="https://dashboard.coachforlife.in/register/r-07t8028" target="_blank" rel="noopener">Registration Link ખોલો ↗</a></div><div class="card"><h2>ડેટાની નકલ</h2><p>તમને દેખાતા Participants અને તેમના Statusની CSV Download કરો.</p><button class="ghost" onclick="exportData()">CSV Download ↓</button><p class="small">Shared Databaseમાં Updates સાચવાય છે. નવી Login Membership બનાવ્યા પછી ટીમનો Site પ્રવેશ અલગથી શરૂ કરવો પડશે.</p></div></div>')}
function parseCSV(text,rawRows=false){let rows=[],row=[],cell='',q=false;for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(q&&text[i+1]==='"'){cell+='"';i++}else q=!q}else if(c===','&&!q){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(rawRows||row.some(x=>x.trim()))rows.push(row);row=[];cell=''}else cell+=c}if(q)throw Error(tr('CSVમાં Quotes અધૂરા છે.'));row.push(cell);if(rawRows||row.some(x=>x.trim()))rows.push(row);if(rawRows)return rows;let headers=(rows.shift()||[]).map(x=>x.replace(/^\uFEFF/,'').trim().toLowerCase());return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,(r[i]||'').trim()]))) }
async function importFile(id,action){let f=$(id).files[0];if(!f){toast(tr('CSV પસંદ કરો.'));return}if(f.size>2000000){toast(tr('ફાઇલ 2 MBથી નાની રાખો.'));return}try{let rows=parseCSV(await f.text());if(!rows.length||rows.length>1000)throw Error(tr('એક વાર 1 થી 1000 Rows ઉમેરો.'));let required=action==='import'?['name','phone']:['phone','assignment'];if(required.some(k=>!(k in rows[0])))throw Error(tr('Columns જરૂરી છે: ')+required.join(', '));await save(action,{rows,team})}catch(e){toast(e.message)}}
function exportData(){const keys=['sr_no','name','phone','country','state','city','occupation','team','kind','member','status','calls','welcome','assignment1','assignment2','assignment3','assignment4','notes','next'];const cell=x=>'"'+String(x??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';let rows=cs().filter(c=>step!=='browse'||(c.region===callingDataGroup&&(team!=='during'||(c.name+' '+c.phone).toLowerCase().includes(query.toLowerCase())))).map((c,i)=>[i+1,c.name,c.phone,c.country,c.state,c.city,c.occupation,c.team,c.kind,user(c.member),c.status,c.calls,c.welcome,...c.assignments,c.notes,c.next]);let blob=new Blob(['\uFEFF'+[keys,...rows].map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='paw-'+(D.batchName||'PAW29').replace(/[^a-z0-9_-]/gi,'-')+'-'+team+'.csv';a.click();URL.revokeObjectURL(a.href)}
function history(){$('app').innerHTML=tr('<div class="card"><h2>છેલ્લા ફેરફારો</h2>')+(D.history.length?tr('<div class="tablewrap"><table><thead><tr><th>સમય (IST)</th><th>કોણે</th><th>શું થયું</th></tr></thead><tbody>')+D.history.map(h=>'<tr><td>'+new Date(h.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+'</td><td>'+esc(h.by)+'</td><td>'+esc(tr(h.note))+'</td></tr>').join('')+'</tbody></table></div>':tr('<div class="empty">હજી કોઈ ફેરફાર નથી.</div>'))+'</div>'}

let liveData=null,previewRole='';
let fullDemoSource=null;
function scopedFullDemo(r){const full=JSON.parse(JSON.stringify(fullDemoSource));const phase=['mission','during'].includes(overviewScope)?overviewScope:'mission';const target=full.users.find(u=>u.id===overviewMember&&u.role===r)||(r==='member'?full.users.find(u=>u.role==='member'&&u.leader===overviewLeader):null)||full.users.find(u=>u.role===r&&(u.team===phase||u.team==='both'))||full.users.find(u=>u.role===r);if(!target)return full;full.me=target;full.activeCall=null;full.canManageLocks=false;full.accessibleTeams=target.team==='both'?['mission','during']:[target.team];const members=full.users.filter(u=>u.role==='member'&&u.leader===target.id).map(u=>u.id);full.contacts=full.contacts.filter(c=>r==='owner'||r==='head'||r==='leader'&&members.includes(c.member)||r==='member'&&c.member===target.id);full.users=full.users.filter(u=>r==='owner'||r==='head'||u.id===target.id||r==='leader'&&u.leader===target.id||r==='member'&&u.id===target.leader);return full}
function sampleAssignmentTemplates(existing){return [1,2,3,4].map(id=>{const original=existing?.find(x=>x.id===id);if(original&&Object.values(original.content||{}).some(c=>c.questions?.length))return original;const content={};for(const l of (id===1?['gu','en','hi','mr']:['hi','en'])){const pick=(gu,hi,en)=>({gu,hi,en}[l]);content[l]={title:'Demo · '+(id===1?'Personality Profile':'Assignment '+id),instructions:pick('માત્ર Layout સમજવા માટેનું ઉદાહરણ. આ મૂળ PAW પ્રશ્નો નથી અને Scoring નથી.','सिर्फ Layout समझने का उदाहरण। ये मूल PAW प्रश्न नहीं हैं और Scoring नहीं है।','Layout example only. These are not the original PAW questions and no scoring is provided.'),questions:id===1?[{prompt:pick('Demo: તમારો મૂળ પ્રશ્ન અહીં દેખાશે.','Demo: आपका मूल प्रश्न यहां दिखेगा।','Demo: your original question will appear here.'),section:'strength',options:[1,2,3,4].map(n=>({text:pick('વિકલ્પ ','विकल्प ','Option ')+n,description:pick('વિકલ્પનો અર્થ અહીં દેખાશે.','વિકલ્પનો અર્થ અહીં દેખાશે.','The option explanation will appear here.')}))}]:[{prompt:pick('Demo: આ Assignmentનો તમારો પ્રશ્ન અહીં દેખાશે.','Demo: इस Assignment का आपका प्रश्न यहां दिखेगा।','Demo: your written assignment question will appear here.')}]} }return {id,type:id===1?'profile':'written',content,updatedAt:null}})}

let overviewExample=false;
function startOverviewExample(){
 interactiveCallingTrial=false;
 if(liveData?.me.role!=='owner')return;
 const example=JSON.parse(JSON.stringify(liveData)),members=example.users.filter(u=>u.active&&u.role==='member');if(!members.length){toast(at('પહેલાં ટીમની યાદી લોડ થવા દો.','पहले टीम की सूची लोड होने दें।','Load your team roster first.'));return}
 example.contacts=[];members.forEach((member,mi)=>{for(let i=0;i<10;i++)example.contacts.push({id:'overview-example-'+member.id+'-'+i,name:at('ઉદાહરણ Participant','उदाहरण Participant','Example participant')+' '+(mi+1)+'-'+(i+1),phone:'',member:member.id,team:member.team,kind:'first',calls:i<6?1:0,status:['Registered','Registered','વાત થઈ','ફરી કૉલ','ફરી કૉલ','જવાબ નથી','બાકી','બાકી','બાકી','બાકી'][i],welcome:member.team==='during'&&i<5,assignments:[i<4,i<3,i<2,i<1],notes:i<6?[at('Registration પૂરું કર્યું.','Registration पूरा किया।','Registration completed.'),at('Link મોકલી; Registration થયું.','Link भेजी; Registration हुआ।','Sent the link; registration completed.'),at('Workshopનો સમય સમજાવ્યો; જોડાવા તૈયાર છે.','Workshop का समय समझाया; जुड़ने को तैयार है।','Explained the workshop time; ready to attend.'),at('સાંજે ફરી Call કરવા કહ્યું.','शाम को फिर Call करने को कहा।','Asked for an evening callback.'),at('કામમાં છે; પછી વાત કરશે.','काम में है; बाद में बात करेगा।','Busy at work; asked to talk later.'),at('Callનો જવાબ મળ્યો નથી.','Call का जवाब नहीं मिला।','The call was not answered.')][i]:'',next:''})});
 example.teamLocks={mission:false,during:false};example.contacts.forEach((c,i)=>{const m=example.users.find(u=>u.id===c.member);c.region=callingRegion(m);c.country=c.region==='international'?['Canada','United Kingdom','Singapore'][i%3]:'India';const geo=c.country==='India'?[['Gujarat','Surat'],['Gujarat','Ahmedabad'],['Maharashtra','Mumbai'],['Rajasthan','Jaipur']][i%4]:c.country==='Canada'?['Ontario','Toronto']:c.country==='United Kingdom'?['England','London']:['Singapore','Singapore'];c.state=geo[0];c.city=geo[1];c.occupation=['Business','Employee','Homemaker','Student','Teacher'][i%5];if(c.calls){c.callLog=[{at:new Date().toISOString(),memberName:m?.name||'',status:c.status,placed:true,notes:c.notes}];c.lastCallAt=c.callLog[0].at}});example.assignmentTemplates=sampleAssignmentTemplates(example.assignmentTemplates);fullDemoSource=JSON.parse(JSON.stringify(example));example.revision=-1;example.history=[];example.canManageLocks=false;D=example;previewRole='owner';overviewExample=true;view='overview';
 let target=example.users.find(u=>u.id===overviewMember&&u.role==='member');if(!target){const leader=example.users.find(u=>u.id===overviewLeader&&u.role==='leader')||example.users.find(u=>u.name==='Amit Kumar'&&u.role==='leader'&&u.team===overviewScope)||example.users.find(u=>u.role==='leader'&&u.team===overviewScope)||example.users.find(u=>u.role==='leader');target=members.find(u=>u.leader===leader?.id)||members[0]}
 overviewMember=target.id;overviewLeader=target.leader||'';overviewScope=target.team;team=target.team;overviewPending='all';overviewSearch='';overviewOutcome='all';overviewResultPage=1;overviewPage=1;render()
}

let lastWelcomeReportState=null;if(typeof setInterval==='function')setInterval(()=>{if(!D||view!=='overview')return;const next=welcomeReportVisible(D.workshop);if(lastWelcomeReportState!==null&&next!==lastWelcomeReportState)render();lastWelcomeReportState=next},15000);
function welcomeReportVisible(w,now=Date.now()){if(!w?.startsAt)return true;const ts=Date.parse(w.startsAt+'+05:30');return !Number.isFinite(ts)||now<ts}
function batchToolbar(part){if(!D||D.me.role==='member'||view==='desk')return '';
 const batches=D.batches||[{id:'main',name:'PAW 29'}];
 const selected=D.batchId||'main';
 const canSwitch=owner()&&!previewRole&&(Object.hasOwn(D,'batchMemberAccess')||Object.hasOwn(D,'memberLiveBatch'));
 const isActive=id=>D.batchMemberAccess?D.batchMemberAccess[id]===true:typeof batches.find(b=>b.id===id)?.active==='boolean'?batches.find(b=>b.id===id).active:D.memberLiveBatch===id;
 const active=canSwitch&&isActive(selected);
 const activeLabel=at('ચાલુ','चालू','Active'),offLabel=at('બંધ','बंद','Off');
 const statusClass=canSwitch?' '+(active?'batch-is-active':'batch-is-off'):'';
 const actionLabel=active?at('બંધ કરો','बंद करें','Turn off'):at('ચાલુ કરો','चालू करें','Make active');
 const id=encodeURIComponent(selected).replace(/'/g,'%27');
 const selector='<div class="batch-selection"><label class="batch-picker'+statusClass+'"><span>'+at('બૅચ','बैच','Batch')+'</span><select aria-label="'+at('બૅચ બદલો','बैच बदलें','Change batch')+'" '+
  (previewRole||batches.length<2?'disabled ':'')+' onchange="changeBatch(this.value)">'+batches.map(b=>'<option value="'+esc(b.id)+'" '+
   (b.id===selected?'selected':'')+'>'+esc(b.name)+(canSwitch&&b.id!==selected?' · '+(isActive(b.id)?activeLabel:offLabel):'')+'</option>').join('')+'</select></label>'+
  (canSwitch?'<button type="button" class="ghost batch-access-toggle'+statusClass+'" onclick="setLiveMemberBatch(\''+id+'\','+active+',this)" aria-label="'+
   esc((active?activeLabel:offLabel)+' · '+actionLabel)+'"><strong>'+(active?activeLabel:offLabel)+'</strong><span>'+actionLabel+'</span></button>':'')+'</div>';
 const actions=owner()&&view==='contacts'?'<button type="button" onclick="showBatchLoginLinks()">'+at('લૉગિન લિંક અને પાસવર્ડ','लॉगिन लिंक और पासवर्ड','Login link &amp; passwords')+'</button><button class="ghost" onclick="newBatchForm()">'+at('નવી બૅચ','नया बैच','New batch')+'</button><button class="ghost" onclick="batchHistory()">'+at('બૅચ ઇતિહાસ','बैच इतिहास','Batch history')+'</button><button class="ghost" onclick="manageBatchesForm()">'+at('બૅચ સંભાળો','बैच प्रबंधित करें','Manage batches')+'</button>':'';
 if(part==='selector')return selector;
 if(part==='actions')return actions;
 return '<div class="card batch-toolbar">'+selector+(actions?'<div class="batch-actions">'+actions+'</div>':'')+'</div>';
}
async function changeBatch(id){
 if(previewRole||D?.me.role==='member'||view==='desk')return;
 if(D.activeCall){toast(at('પહેલાં Callની Remark સાચવો.','पहले Call की Remark Save करें।','Save the current call remark first.'));render();return}
 teamCreationBatch=null;overviewLeader='';overviewMember='';overviewPage=1;overviewResultPage=1;
 $('modal').close();
 if(!await load(id)&&D)render();
}
function togglePasswordVisibility(fieldId,button){
 const field=$(fieldId),show=field.type==='password';
 field.type=show?'text':'password';
 button.textContent=show?at('છુપાવો','छिपाएँ','Hide'):at('બતાવો','दिखाएँ','Show');
}
async function copyPasswordField(fieldId){
 const field=$(fieldId);
 if(!field.value){field.focus();toast(at('પહેલા પાસવર્ડ લખો.','पहले पासवर्ड लिखें।','Enter a password first.'));return}
 try{
  await navigator.clipboard.writeText(field.value);
  toast(at('પાસવર્ડ કૉપી થયો.','पासवर्ड कॉपी हुआ।','Password copied.'));
 }catch{
  if(field.type==='text'){
   field.focus();
   field.select();
   toast(at('પાસવર્ડ પસંદ થયો. કૉપી કરો.','पासवर्ड चुन लिया गया है। कॉपी करें।','Password selected. Copy it now.'));
  }else toast(at('Show દબાવો અને પાસવર્ડ પસંદ કરીને કૉપી કરો.','Show दबाएँ और पासवर्ड चुनकर कॉपी करें।','Select Show, then select and copy the password.'));
 }
}
function newBatchForm(){if(!owner()||view!=='contacts')return;const shared=D.sharedLoginPublic;modal('<h2>'+at('નવી Batch અને ટીમ બનાવો','नई Batch और टीम बनाएं','Create a batch')+'</h2><p>'+at('જૂનો ડેટા રહેશે. નવી Batchમાં Calls અને Participants ખાલી રહેશે.','पुराना डेटा रहेगा। नई Batch में Calls और Participants खाली होंगे।','Previous data stays intact. The new batch starts with no participants or calls.')+'</p><form id="newBatch"><label>Batch '+at('નામ','नाम','name')+'<input name="name" required maxlength="100" placeholder="PAW 30"></label>'+['workshop','mission','during'].map(k=>'<fieldset style="margin:14px 0;border:1px solid #dce4ee;border-radius:8px;padding:12px"><legend>'+({workshop:'PAW Workshop',mission:'Mission PAW Calling',during:'During PAW Calling'}[k])+'</legend><label>'+at('શરૂઆતની તારીખ','शुरू होने की तारीख','Start date')+'<input type="date" name="'+k+'Start" required></label><label>'+at('અંતની તારીખ','अंतिम तारीख','End date')+'<input type="date" name="'+k+'End" required></label></fieldset>').join('')+'<fieldset><legend>'+(shared?at('બૅચના લૉગિન પાસવર્ડ','बैच के लॉगिन पासवर्ड','Batch login passwords'):at('ટીમના સેટઅપ પાસવર્ડ','टीम के सेटअप पासवर्ड','Team setup passwords'))+'</legend>'+
 [['member','ICL Member'],['leader','ICL Leader'],['head','ICL Head']].map(([role,label])=>'<label>'+label+' '+at('પાસવર્ડ','पासवर्ड','password')+'<input id="setup-'+role+'" name="setup-'+role+'" type="password" required minlength="'+(shared?12:6)+'" maxlength="128" autocomplete="new-password"></label>'+
 '<div class="toolbar"><button class="ghost" type="button" aria-controls="setup-'+role+'" onclick="togglePasswordVisibility(\'setup-'+role+'\',this)">'+at('બતાવો','दिखाएँ','Show')+'</button><button class="ghost" type="button" aria-controls="setup-'+role+'" onclick="copyPasswordField(\'setup-'+role+'\')">'+at('કૉપી કરો','कॉपी करें','Copy')+'</button></div>').join('')+
 '<p class="small">'+(shared?
 at('દરેક રોલ માટે અલગ લૉગિન પાસવર્ડ રાખો (12–128 અક્ષર). પછીથી ઉમેરેલી ટીમ પણ એ જ રોલનો પાસવર્ડ વાપરશે.','हर भूमिका का अलग लॉगिन पासवर्ड रखें (12–128 अक्षर)। बाद में जुड़ने वाले भी अपनी भूमिका का पासवर्ड इस्तेमाल करेंगे।','Use a different login password for each role (12–128 characters). People added later will use the password for their role.'):
 at('PAW દરેક વ્યક્તિ માટે અલગ લૉગિન પાસવર્ડ બનાવશે.','PAW हर व्यक्ति के लिए अलग लॉगिन पासवर्ड बनाएगा।','PAW generates a separate login password for each person.'))+'</p></fieldset><button>'+at('Batch બનાવો','Batch बनाएं','Create batch')+'</button></form>');$('newBatch').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);save('batchCreate',{name:f.get('name'),rolePasswords:Object.fromEntries(['member','leader','head'].map(role=>[role,f.get('setup-'+role)])),copyTeam:false,schedule:Object.fromEntries(['workshop','mission','during'].map(k=>[k,{start:f.get(k+'Start'),end:f.get(k+'End')}]))})}}
function registrationCohort(data){const people=new Map();[...data.filter(c=>c.team==='mission'&&c.status==='Registered'),...data.filter(c=>c.team==='during')].forEach(c=>people.set(c.phone?String(c.phone).replace(/\D/g,''):c.id,c));return [...people.values()]}
function chartGroups(data,key){const groups=new Map();data.forEach(c=>{const label=String(c[key]||'').trim()||at('માહિતી બાકી','जानकारी बाकी','Information missing');const groupKey=label.toLowerCase();const old=groups.get(groupKey)||{label,count:0};old.count++;groups.set(groupKey,old)});return [...groups.values()].sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label))}
async function downloadPresentationChart(key){if(!['country','state','city','occupation'].includes(key)||overviewScope!=='mission')return;const registered=registrationCohort(D.contacts),source=key==='state'?registered.filter(c=>c.region==='india'||c.country==='India'):registered,rows=key==='occupation'?chartGroups(source,key):presentationChartRows(source,key);if(!rows.length){toast(at('Registrationમાં માહિતી આવ્યા પછી Download કરી શકશો.','Registration की जानकारी आने के बाद Download कर सकेंगे।','Add registration information before downloading.'));return}try{const chart=key==='city'?null:(typeof echarts!=='undefined'?echarts.getInstanceByDom($('chart-'+key)):null);if(key!=='city'&&!chart)throw Error('Chart is loading. Please try again.');const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=Math.max(1080,rows.length*48+400);const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.textAlign='center';ctx.fillStyle='#425673';ctx.font='bold 32px sans-serif';ctx.fillText('COACH FOR LIFE',960,65);ctx.font='20px sans-serif';ctx.fillText('PERSONALITY AWARENESS WORKSHOP',960,102);ctx.fillStyle='#253c5c';ctx.fillRect(60,140,1800,100);ctx.fillStyle='#ffffff';ctx.font='bold 40px sans-serif';const title={country:'COUNTRIES',state:'INDIAN STATES / UTs',city:'CITIES',occupation:'OCCUPATIONS'}[key];ctx.fillText(title+' · '+rows.length,960,205);if(chart){const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Could not export chart image.'));img.src=chart.getDataURL({type:'svg',backgroundColor:'#ffffff',excludeComponents:['toolbox']})});const width=1120,height=Math.min(700,canvas.height-400);ctx.drawImage(img,60,280,width,height)}const listX=chart?1240:360,listWidth=chart?620:1200,colors=['#142642','#bccbdc','#425673','#f1f5f9','#253c5c','#65778e','#596b84','#dce4ee'],total=source.length;rows.forEach((g,i)=>{const y=285+i*48;ctx.fillStyle=i%2?'#bccbdc':'#dce4ee';ctx.fillRect(listX,y,listWidth,46);if(key==='occupation'){ctx.fillStyle=colors[i%colors.length];ctx.fillRect(listX,y,10,46)}ctx.fillStyle='#253c5c';ctx.textAlign='left';ctx.font='25px sans-serif';ctx.fillText(g.label,listX+22,y+32,listWidth-185);ctx.textAlign='right';ctx.font='bold 25px sans-serif';ctx.fillText(String(g.count)+(key==='occupation'?' · '+(100*g.count/total).toFixed(1)+'%':''),listX+listWidth-15,y+32,170)});ctx.fillStyle='#253c5c';ctx.fillRect(0,canvas.height-75,1920,75);ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.font='bold 30px sans-serif';ctx.fillText((D.batchName||'PAW 29')+' · PAW SESSION 1'+(previewRole?' · DEMO':''),960,canvas.height-28);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Could not create download.');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(D.batchName||'PAW 29').replace(/[^a-z0-9_-]/gi,'-')+'-'+key+(previewRole?'-DEMO':'')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}catch(e){toast(at('Download થઈ શક્યું નથી; Chart લોડ થયા પછી ફરી પ્રયત્ન કરો.','Download नहीं हुआ; Chart लोड होने के बाद फिर प्रयास करें।','Download failed. Let the chart load, then try again.'))}}

function presentationChartRows(data,key){return chartGroups(data,key).filter(g=>g.label!==at('માહિતી બાકી','जानकारी बाकी','Information missing'))}
function presentationCharts(data){return '<p class="notice">'+at('Registrationના ડેટાથી Charts આપમેળે બને છે. દેશ, રાજ્ય, શહેર કે વ્યવસાય Chartમાં અલગથી લખવાના નથી. માહિતી વગરનો Chart Download નહીં થાય.','Registration डेटा से Charts अपने आप बनते हैं। नाम अलग से नहीं लिखने हैं। जानकारी के बिना Chart Download नहीं होगा।','Charts are generated from registration data. No separate chart entry is needed. Downloads become available when information is present.')+'</p><div class="paw-presentation-grid">'+['country','state','city','occupation'].map(key=>{const rows=key==='occupation'?chartGroups(data,key):presentationChartRows(key==='state'?data.filter(c=>c.region==='india'||c.country==='India'):data,key);const title={country:'COUNTRIES',state:'INDIAN STATES / UTs',city:'CITIES',occupation:'OCCUPATIONS'}[key];return '<section class="paw-slide" id="slide-'+key+'"><div class="paw-slide-brand">COACH FOR LIFE <span>PERSONALITY AWARENESS WORKSHOP</span></div><h3>'+title+' · '+rows.length+'</h3><div style="text-align:right;padding:0 4% 12px"><button class="ghost" '+(!rows.length?'disabled':'')+' onclick="downloadPresentationChart(\''+key+'\')">↓ Download PNG</button></div><div class="paw-slide-content '+(key==='country'||key==='state'?'map-layout':'')+'">'+(key!=='city'?'<div id="chart-'+key+'" class="paw-chart" role="img" aria-label="'+title+'"></div>':'')+'<div class="paw-chart-list">'+(rows.length?rows.map((g,i)=>'<div '+(key==='occupation'?'style="border-left:8px solid '+['#142642','#bccbdc','#425673','#f1f5f9','#253c5c','#65778e','#596b84','#dce4ee'][i%8]+'"':'')+'><span>'+esc(g.label)+'</span><b>'+g.count+'</b></div>').join(''):'<p>'+at('માહિતી બાકી','जानकारी बाकी','Information missing')+'</p>')+'</div></div><footer>'+esc(D.batchName||'PAW 29')+' · PAW SESSION 1'+(previewRole?' · DEMO':'')+'</footer></section>'}).join('')+'</div>'}
let loadingCharts=false;
function renderPresentationCharts(){
 if(typeof echarts==='undefined'){
  if(loadingCharts)return;
  loadingCharts=true;
  const script=document.createElement('script');script.src='/charts.js';
  script.onload=()=>{loadingCharts=false;if(typeof echarts!=='undefined'&&view==='overview')renderPresentationCharts()};
  script.onerror=()=>{loadingCharts=false;toast(at('ચાર્ટ ઉપલબ્ધ નથી','चार्ट उपलब्ध नहीं','Charts unavailable'))};
  document.head.append(script);return
 }
 const data=registrationCohort(D.contacts),colors=['#142642','#bccbdc','#425673','#f1f5f9','#253c5c','#65778e','#596b84','#dce4ee'];['country','state','occupation'].forEach(key=>{const host=$('chart-'+key);if(!host||!host.clientWidth)return;let chart=echarts.getInstanceByDom(host)||echarts.init(host,null,{renderer:'svg'});const source=key==='state'?data.filter(c=>c.region==='india'||c.country==='India'):data;const rows=chartGroups(source,key);if(key==='occupation'){chart.setOption({animation:false,color:colors,tooltip:{trigger:'item',formatter:'{b}: {c} ({d}%)'},series:[{type:'pie',radius:['40%','68%'],center:['50%','49%'],avoidLabelOverlap:true,label:{show:true,formatter:'{d}%',fontSize:14,fontWeight:700},data:rows.map(g=>({name:g.label,value:g.count})),emptyCircleStyle:{color:'#dce4ee'},emphasis:{scale:true}}]});return}const names=echarts.getMap(key==='country'?'paw-world':'paw-india').geoJSON.features.map(f=>f.properties.name);const aliases={usa:'United States of America','united states':'United States of America',uk:'United Kingdom',bharat:'India','ભારત':'India','भारत':'India',orissa:'Odisha',uttaranchal:'Uttarakhand','nct of delhi':'Delhi'};const values=rows.map(g=>{const n=aliases[g.label.toLowerCase()]||g.label;return {name:names.find(x=>x.toLowerCase()===n.toLowerCase())||n,value:g.count,itemStyle:{areaColor:'#425673'}}});chart.setOption({tooltip:{trigger:'item',formatter:p=>esc(p.name)+': '+(Number.isFinite(p.value)?p.value:0)},series:[{type:'map',map:key==='country'?'paw-world':'paw-india',roam:true,zoom:1.1,selectedMode:false,label:{show:key==='state',fontSize:8,color:'#253c5c'},itemStyle:{areaColor:'#f1f5f9',borderColor:'#65778e',borderWidth:.6},emphasis:{label:{show:true},itemStyle:{areaColor:'#65778e'}},data:values}]})});}
if(typeof window!=='undefined')window.addEventListener('resize',()=>{if(typeof echarts!=='undefined')['country','state','occupation'].forEach(k=>{const host=$('chart-'+k);if(host)echarts.getInstanceByDom(host)?.resize()})});
function batchReports(){if(!['owner','head','incharge'].includes(D.me.role))return '';const data=registrationCohort(D.contacts);return '<section class="card" style="margin-top:22px"><h2>'+at('આ Batchની નોંધણીનો રિપોર્ટ','इस Batch का Registration रिपोर्ट','Batch registration report')+' · '+esc(D.batchName||'PAW 29')+'</h2><p>'+at('આ આખી Batchનો રિપોર્ટ છે; ઉપરના Leader અને Member Filters અહીં લાગુ પડતા નથી. Duringના Registered Participants અને Missionમાં Registered થયેલા લોકો; એક જ ફોન હોય તો એક જ વ્યક્તિ ગણાશે.','यह पूरी Batch की रिपोर्ट है; ऊपर के Filters यहां लागू नहीं हैं। During Participants और Mission में Registered लोग; समान फोन एक बार गिना जाएगा।','This is the whole batch, independent of the leader/member filters above. Includes During participants and Mission registrations, counting each known phone once.')+'</p><p><b>'+data.length+'</b> '+at('નોંધણી · ફોન વગરની અલગ નોંધો અલગ ગણાય છે.','Registration · बिना फोन के रिकॉर्ड अलग गिने जाते हैं।','registrations · records without phones are counted separately.')+'</p><div class="toolbar"><button onclick="showBatchReport(\'registration\')">WhatsApp · Registration '+at('રિપોર્ટ','रिपोर्ट','report')+'</button><button class="ghost" onclick="showBatchReport(\'assignments\')">WhatsApp · Assignment '+at('રિપોર્ટ','रिपोर्ट','report')+'</button></div>'+(overviewScope==='mission'?presentationCharts(data):'')+'</section>'}
function batchReportText(type='registration'){if(type==='assignments'){const participants=registrationCohort(D.contacts.filter(c=>c.team==='during'));return [1,2,3,4].map(n=>'Assignments '+n+' = '+participants.filter(c=>c.assignments?.[n-1]===true).length).join('\n')}const registered=registrationCohort(D.contacts);return (D.batchName||'PAW 29')+'\n'+new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST\ntotal Registrations: '+registered.length+'\ninternational registration :- '+registered.filter(c=>c.region==='international').length+'\nfirst time :- '+registered.filter(c=>c.kind==='first').length+'\nrepeater :- '+registered.filter(c=>c.kind==='repeater').length}
function showBatchReport(type='registration'){const text=batchReportText(type);modal('<h2>WhatsApp · '+(type==='assignments'?'Assignments':'Registration')+'</h2>'+(previewRole?'<div class="notice"><b>'+at('Demoનાં ઉદાહરણ આંકડા છે; સાચો રિપોર્ટ નથી.','Demo के उदाहरण आंकड़े हैं; असली रिपोर्ट नहीं।','These are demo figures, not a real report.')+'</b></div>':'')+'<p>'+at('રિપોર્ટ તપાસો, Copy કરો અથવા WhatsApp ખોલો. Group પસંદ કરીને Send તમારે કરવાનું છે.','रिपोर्ट जांचें, Copy करें या WhatsApp खोलें। Group चुनकर Send आपको करना है।','Review the report, copy it or open WhatsApp. Choose your group and press Send yourself.')+'</p>'+(type==='registration'?'<p class="small">'+at('Internationalની સંખ્યા Totalમાં સામેલ છે. First time / Repeater બધા દેશોના Registered લોકો માટે છે.','International संख्या Total में शामिल है। First time / Repeater सभी देशों के Registered लोगों के लिए है।','International registrations are included in the total. First time / Repeater include registered people from all countries.')+'</p>':'<p class="small">'+esc(D.batchName||'PAW 29')+' · '+at('દરેક Assignment પૂર્ણ કરેલા Participantsની સંખ્યા.','हर Assignment पूरा करने वाले Participants की संख्या।','Participants who completed each assignment.')+'</p>')+'<textarea id="batchReport" rows="'+(type==='assignments'?5:8)+'" readonly>'+esc(text)+'</textarea><div class="toolbar"><button onclick="copyBatchReport()">Copy</button><a class="button" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(text)+'">WhatsApp ↗</a></div>')}

async function copyBatchReport(){try{await navigator.clipboard.writeText($('batchReport').value);toast(at('રિપોર્ટ Copy થયો.','रिपोर्ट Copy हुआ।','Report copied.'))}catch(e){$('batchReport').select();toast(at('લખાણ પસંદ થયું; Copy કરો.','टेक्स्ट चुना गया; Copy करें।','Select and copy the report text.'))}}

let cflRefreshBusy=false;
function cflRecipient(){return D&&['owner','head'].includes(D.me.role)}
function cflReminderBanner(){if(!cflRecipient()||!D.events?.reminders?.length)return '';return '<div class="notice" style="border-left-color:#65778e;background:#f1f5f9"><b>'+at('આજે PAW Announcement માટે','आज PAW Announcement के लिए','PAW announcements today')+' · '+D.events.reminders.length+' '+at('તક / બાકી કામ','अवसर / बाकी काम','opportunities / pending')+'</b><p style="margin:6px 0">'+D.events.reminders.map(e=>esc(e.title)+' · '+esc(e.startTime||'—')+' IST').join('<br>')+'</p><button class="ghost" onclick="go(\'events\')">'+at('Reminders જુઓ','Reminders देखें','View reminders')+'</button></div>'}
async function refreshCflEvents(manual=false){if(previewRole){if(manual)toast(at('Demoમાં ફેરફાર સાચવાતા નથી.','Demo में बदलाव Save नहीं होते।','Demo changes are not saved.'));return}if(!D||!owner()||cflRefreshBusy)return;cflRefreshBusy=true;try{const r=await fetch('/api/events/refresh',{method:'POST',headers:{'X-Paw-Batch':activeBatch}}),x=await r.json();if(!r.ok)throw Error(x.error);if(x.events&&cflRecipient()){D.events=x.events;if(liveData)liveData.events=x.events;if(view==='events')eventsHome();controls();if(manual)toast(x.events.stale?at('અમુક માહિતી ચકાસી શકાઈ નથી; છેલ્લો ડેટા બતાવ્યો છે.','कुछ जानकारी जांच नहीं सके; पिछला डेटा दिखाया है।','Some sources could not be checked. Showing the last saved information.'):at('CFL Websiteની માહિતી ચકાસી.','CFL Website की जानकारी जांची।','CFL website checked.'))}}catch(e){if(manual)toast(at('Website ચકાસી શકાઈ નથી. ફરી પ્રયત્ન કરો.','Website जांच नहीं सके। फिर प्रयास करें।','Website check failed. Try again.'))}finally{cflRefreshBusy=false}}
function maybeRefreshCflEvents(){if(D&&owner()&&!previewRole&&(!D.events?.checkedAt||Date.now()-Date.parse(D.events.checkedAt)>6*3600000))refreshCflEvents()}
function cflStatus(status){return {opportunity:at('તક છે · નક્કી બાકી','अवसर है · तय करना बाकी','Opportunity · not confirmed'),planned:at('Announcement નક્કી કર્યું','Announcement तय है','Announcement planned'),done:at('Announcement પૂર્ણ','Announcement पूरा','Announcement done'),skipped:at('આ સત્રમાં નહીં','इस सत्र में नहीं','Skip this session')}[status]||status}
function cflDateLabel(date){return date?new Date(date+'T00:00:00+05:30').toLocaleDateString(lang==='gu'?'gu-IN':lang==='hi'?'hi-IN':'en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}):'—'}
function legacyEventsHome(){if(!cflRecipient()){go('desk');return}const board=D.events,nowPaw=board?.nextPaw&&board.nextPaw.date>=board.today?board.nextPaw:null;$('app').innerHTML='<div class="sectionhead"><h2>'+at('આગામી PAW અને Announcement Reminders','अगला PAW और Announcement Reminders','Next PAW and announcement reminders')+'</h2>'+(owner()?'<button class="ghost" onclick="refreshCflEvents(true)">↻ '+at('Website તપાસો','Website जांचें','Check website')+'</button>':'')+'</div><section class="card tone-blue next-paw-banner"><h2>Next PAW</h2>'+(nowPaw?'<strong style="font-size:26px">'+esc(cflDateLabel(nowPaw.date))+'</strong><p>'+esc(nowPaw.startTime||'—')+' – '+esc(nowPaw.endTime||'—')+' IST</p><p>'+at('આ તારીખ CFL Websiteના મુખ્ય ભાગમાં દર્શાવેલી છે. હાલની Batchની તારીખો આપમેળે બદલાતી નથી.','यह तारीख CFL Website के मुख्य भाग में है। वर्तमान Batch की तारीखें अपने आप नहीं बदलतीं।','Date reported in the main section of the CFL website. Existing batch dates are preserved.')+'</p>'+(nowPaw.conflictingDates?'<div class="notice">'+at('આ જ Pageના FAQમાં બીજી/જૂની તારીખ છે. મુખ્ય તારીખ અહીં બતાવી છે; Announcement પહેલાં ખાતરી કરો.','उसी Page के FAQ में दूसरी/पुरानी तारीख है। यहां मुख्य तारीख है; Announcement से पहले पुष्टि करें।','The same page contains another/older date in its FAQ. Confirm the main date before announcing.')+'</div>':''):'<p>'+(!board?at('Websiteની તપાસ શરૂ કરો; હજી તારીખ ચકાસાઈ નથી.','Website जांचें; तारीख अभी जांची नहीं है।','Check the website to verify the next date.'):at('આગામી PAWની નવી તારીખ ચકાસાઈ નથી. જૂની તારીખને આગામી ગણાવી નથી.','अगले PAW की नई तारीख सत्यापित नहीं है। पुरानी तारीख अगली नहीं मानी है।','A future PAW date is not verified. Past dates are not treated as upcoming.'))+'</p>')+'<a href="https://coachforlife.in/personality-awareness-workshop-paw/" target="_blank" rel="noopener">CFL · PAW ↗</a></section>'+(board?'<p class="small">'+at('છેલ્લી Website તપાસ','आखिरी Website जांच','Last website check')+': '+esc(new Date(board.checkedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST · <a href="https://coachforlife.in/upcoming-events/" target="_blank" rel="noopener">CFL Upcoming Events ↗</a></p>'+(board.stale?'<div class="notice">'+at('માહિતી જૂની હોઈ શકે છે અથવા Websiteની અમુક તપાસ નિષ્ફળ છે. Source તપાસીને જ Announcement નક્કી કરો.','जानकारी पुरानी हो सकती है या Website जांच अधूरी है। Source देखकर Announcement तय करें।','Some information may be stale or a source check failed. Verify the source before confirming announcements.')+'</div>':'')+(board.dateChange?'<div class="notice">'+at('Website પર PAWની તારીખ બદલાઈ','Website पर PAW की तारीख बदली','PAW website date changed')+': '+esc(board.dateChange.from)+' → '+esc(board.dateChange.to)+'</div>':'')+'<section class="card" style="margin:20px 0"><h2>'+at('આજનાં Announcement Reminders','आज के Announcement Reminders','Today’s announcement reminders')+'</h2><p class="small">'+at('Owner અને ICL Head માટે. તક દેખાવાનો અર્થ Announcement નક્કી થયું એવો નથી. બંનેને એક જ Update દેખાશે.','Owner और ICL Head के लिए। अवसर का अर्थ Announcement तय होना नहीं है। दोनों को एक ही Update दिखेगा।','For Owner and ICL Head. An opportunity is not a confirmed announcement. Status updates are shared.')+'</p>'+cflOccurrenceList(board.occurrences.filter(e=>e.today))+'</section><section class="card" style="margin:20px 0"><h2>'+at('આગામી Workshopsમાં તક','आने वाली Workshops में अवसर','Upcoming announcement opportunities')+'</h2>'+cflOccurrenceList(board.occurrences.filter(e=>!e.today))+'</section><details class="card"><summary>'+at('તારીખ બાકી હોય તેવી Workshops','जिन Workshops की तारीख बाकी है','Workshops awaiting dates')+' · '+board.undated.length+'</summary>'+board.undated.map(e=>'<p><b>'+esc(e.title)+'</b><br><a href="'+esc(e.detailsUrl)+'" target="_blank" rel="noopener">'+at('વિગતો / તારીખ તપાસો','विवरण / तारीख देखें','Check details / date')+' ↗</a></p>').join('')+'<p class="small">'+at('જૂની તારીખવાળી Workshopsને આજનો Reminder બનાવ્યો નથી.','पुरानी तारीख वाली Workshops को आज का Reminder नहीं बनाया है।','Past-dated workshops are excluded from today’s reminders.')+'</p></details>':'')}
function cflOccurrenceList(rows){if(!rows.length)return '<p class="muted">'+at('આ સમય માટે Workshopની ચકાસેલી નોંધ નથી.','इस समय के लिए Workshop का सत्यापित रिकॉर्ड नहीं है।','No verified workshop entry for this period.')+'</p>';return rows.map(e=>'<article style="padding:16px 0;border-top:1px solid #dce4ee"><div class="sectionhead"><b>'+esc(e.title)+'</b><span class="pill tone-'+({opportunity:'amber',planned:'blue',done:'green',skipped:'slate'}[e.status])+'">'+cflStatus(e.status)+'</span></div><p>'+esc(cflDateLabel(e.date))+' · '+esc(e.startTime||'—')+' – '+esc(e.endTime||'—')+' IST'+(e.location?' · '+esc(e.location):'')+'</p>'+(e.recurrenceInferred?'<p class="small">'+at('Websiteના 1લી/16મીથી શરૂ થતા 15 દિવસના કાર્યક્રમ પરથી આ દિવસની તક બતાવી છે. આજનું સત્ર અને Announcement માટે Organizer સાથે ખાતરી કરવી બાકી છે.','Website के 1/16 तारीख से शुरू होने वाले 15 दिन के कार्यक्रम से यह अवसर है। आज का सत्र और Announcement Organizer से पुष्टि करना बाकी है।','Opportunity inferred from the website’s 1st/16th, 15-day programme. Confirm today’s session and announcement slot with the organiser.')+'</p>':'')+(e.ended?'<p class="small">'+at('સત્રનો દર્શાવેલો સમય પૂરો થઈ ગયો છે; Announcement થયું હોય તો Update કરો.','दिखाया गया सत्र समय पूरा हो चुका है; Announcement हुआ हो तो Update करें।','The listed session time has ended; update the status if the announcement was made.')+'</p>':'')+(e.remark?'<p style="white-space:pre-wrap">'+esc(e.remark)+'</p>':'')+(e.updatedBy?'<p class="small">'+esc(e.updatedBy)+' · '+esc(new Date(e.updatedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))+' IST</p>':'')+'<div class="toolbar">'+(owner()?'<button class="ghost" onclick="editAnnouncement(\''+encodeURIComponent(e.key)+'\')">'+at('Status Update કરો','Status Update करें','Update status')+'</button>':'')+'<a href="'+esc(e.detailsUrl)+'" target="_blank" rel="noopener">CFL ↗</a></div></article>').join('')}
function editAnnouncement(encoded){if(!D||!owner())return;const e=D.events?.occurrences.find(x=>x.key===decodeURIComponent(encoded));if(!e)return;modal('<h2>'+esc(e.title)+'</h2><p>'+esc(cflDateLabel(e.date))+' · '+esc(e.startTime)+' IST</p><form id="announcementForm"><label>Status<select name="status">'+['opportunity','planned','done','skipped'].map(s=>'<option value="'+s+'" '+(s===e.status?'selected':'')+'>'+cflStatus(s)+'</option>').join('')+'</select></label><label>Remark<textarea name="remark" rows="3" maxlength="1000">'+esc(e.remark||'')+'</textarea></label><button>'+tr('સાચવો')+'</button></form>');$('announcementForm').onsubmit=event=>{event.preventDefault();const form=new FormData(event.target);save('announcement',{key:e.key,status:form.get('status'),remark:form.get('remark')})}}
if(typeof setInterval==='function')setInterval(()=>{if(!previewRole&&cflRecipient()&&view==='events'&&!$('modal').open)load()},60000);

function isOwnerOverview(){
 return view==='overview'&&D?.me.role==='owner'&&!previewRole;
}
function staffPlacementControl(){
 const placements=D?.staffPlacements;
 if(previewRole||!placements||placements.length<2||!['desk','overview','members'].includes(view))return '';
 return '<label class="batch-selector">'+at('મારી ટીમ','मेरी टीम','My team assignment')+
  '<select onchange="switchStaffPlacement(this)">'+placements.map(placement=>
   '<option value="'+esc(placement.id)+'"'+(placement.id===D.me.id?' selected':'')+(!placement.open?' disabled':'')+'>'+
   esc(tn(placement.team)+(placement.leader?' · '+placement.leader:'')+(!placement.open?' 🔒':''))+'</option>'
  ).join('')+'</select></label>';
}
async function switchStaffPlacement(select){
 select.disabled=true;
 try{
  const response=await fetch('/api/member-auth/placement',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({memberId:select.value})});
  const result=await response.json();
  if(!response.ok)throw Error(result.error);
  $('modal').close();
  query='';statusFilter='';
  await load();
 }catch(error){
  toast(error.message||'Could not switch team assignments.');
 }finally{
  if(select.isConnected){select.value=D?.me.id||'';select.disabled=false}
 }
}
function controls(){
 const languageLabel=at('ભાષા','भाषा','Language');
 const langSelectHtml='<label class="language-picker cfl-lang-highlight"><span class="lang-globe" aria-hidden="true">🌐</span>'+
  '<span class="language-label">'+languageLabel+'</span><select aria-label="'+languageLabel+'" onchange="setLanguage(this.value)">'+
  shellLanguages.map(language=>'<option value="'+language+'" '+(lang===language?'selected':'')+'>'+
   ({gu:'ગુજરાતી',hi:'हिन्दी',en:'English'}[language])+'</option>').join('')+'</select></label>';
 $('headerLanguageSlot').innerHTML=langSelectHtml;
 $('navigationLanguage').innerHTML=langSelectHtml;
 $('controls').innerHTML=(D?.me.role==="owner"||isOwnerOverview()||((view==='masterData'||view==='contacts')&&D?.me.role==='owner'&&!previewRole)||['owners','events','guide','assignmentSetup','blessings','dailyPosts'].includes(view)?'':batchToolbar())+staffPlacementControl()+(view==='overview'?cflReminderBanner():'')+(['blessings','owners','events','dailyPosts'].includes(view)?'':callGateBanner())+(previewRole?'<div class="notice"><b>'+(assignedMemberTrial?at('Owner Trial · Memberનો સાચો ફાળવેલો ડેટા · Demo Calls અને Remarks Save નહીં થાય','Owner Trial · Member का असली आवंटित डेटा · Demo Calls और Remarks सेव नहीं होंगे','Owner trial · actual assigned data · simulated calls and remarks are not saved'):tr('માત્ર ઉદાહરણ · સાચો ડેટા નથી'))+(assignedMemberTrial?(D.trialLockBypassed?' · '+at('Trialમાં વિભાગ ખોલ્યો છે; સાચા Members માટે Lock યથાવત્ છે','Trial में विभाग खोला है; असली Members के लिए Lock जारी है','Section opened for owner trial; real members remain locked'):''):isInteractiveCallingTrial()?' · '+at('નવો ડેટા મળ્યાનો Trial · Demo Call દબાવો · સાચો ફોન કે Save નહીં થાય','नया डेटा मिलने का Trial · Demo Call दबाएं · असली फोन या Save नहीं होगा','Fresh-assignment trial · press Demo call · no real dialing or saved changes'):overviewExample?' · '+at('જોવા માટેનો Demo · ફેરફાર સાચવાતા નથી · સાચા ફોન થતા નથી','देखने का Demo · बदलाव Save नहीं होते · असली फोन नहीं होते','View-only demo · changes are not saved · no real phone calls'):' · '+role[previewRole])+'</b> <button class="ghost" onclick="exitPreview()">'+tr('Preview બંધ કરો')+'</button></div>':'');
}

function roleIntro(){const idx={gu:0,hi:1,en:2}[lang];const text={owner:['તમારું Owner Dashboard','आपका Owner Dashboard','Your owner dashboard'],head:['ICL Head Dashboard','ICL Head Dashboard','ICL head dashboard'],leader:['મારી ટીમનું Dashboard','मेरी टीम का Dashboard','My team dashboard'],member:['મારું Calling Dashboard','मेरा Calling Dashboard','My calling dashboard'],incharge:['PAW Incharge Dashboard','PAW Incharge Dashboard','PAW incharge dashboard']};const detail={owner:['પસંદ કરેલી ટીમનું કામ અહીં જુઓ.','चुनी हुई टीम का काम यहां देखें।','See the work for your selected team here.'],head:['તમારી જવાબદારીની ટીમો અને Membersની પ્રગતિ જુઓ. Leadersનું Follow-up લો; Calling Members કરશે.','जिम्मेदारी वाली टीमों और Members की प्रगति देखें। Leaders का Follow-up लें; Calling Members करेंगे।','Monitor teams and members within your scope. Follow up with leaders; members handle calls.'],leader:['ફક્ત પોતાના Members અને તેમના Participantsની પ્રગતિ. Follow-up અને Guidance તમારું કામ છે.','सिर्फ अपने Members और उनके Participants की प्रगति। Follow-up और Guidance आपका काम है।','Your members and their participants only. Follow up and help members with participant issues.'],member:['ફક્ત તમને આપેલા Participants. Call કરો, પરિણામ નોંધો અને During PAWમાં Assignmentનું Follow-up લો.','सिर्फ आपको दिए गए Participants। Call करें, परिणाम दर्ज करें और During PAW में Assignment Follow-up लें।','Only participants assigned to you. Make calls, record outcomes and follow up on During PAW assignments.'],incharge:['PAWનું નિરીક્ષણ અને માર્ગદર્શન. રોજના Calls Members કરશે.','PAW की निगरानी और मार्गदर्शन। रोज के Calls Members करेंगे।','Monitor and guide PAW. Members handle daily calling.']};return '<div class="card" style="border-left:4px solid #253c5c;margin-bottom:20px"><h2>'+text[D.me.role][idx]+'</h2><p style="margin:0">'+detail[D.me.role][idx]+'</p></div>'}

function refreshApp(){if(view==='dailyPosts'&&D){refreshDailyPostPortraits();return}const button=$('globalRefresh');if(button){button.disabled=true;button.textContent=lang==='hi'?'↻ Refresh हो रहा है…':'↻ Refreshing…'}location.reload()}
function setLanguage(l){if(!shellLanguages.includes(l))return;try{localStorage.setItem(shellLanguageKey,l)}catch{}location.reload()}
function previewChooser(){modal('<h2>'+tr('અલગ View જુઓ')+'</h2><p>'+tr('માત્ર ઉદાહરણ · સાચો ડેટા નથી')+'</p><div class="stack">'+['owner','head','leader','member'].map(r=>'<button onclick="startPreview(\''+r+'\')">'+role[r]+' →</button>').join('')+'</div>')}
function startPreview(r){if(!fullDemoSource)interactiveCallingTrial=false;assignedMemberTrial=false;overviewExample=false;if(!liveData||liveData.me.role!=='owner')return;previewRole=r;$('modal').close();D=demo(r);team=D.me.team==='both'?(overviewScope==='during'?'during':'mission'):D.me.team;overviewScope=team;step=view='home';query='';statusFilter='';render()}
function exitPreview(){assignedMemberTrial=false;interactiveCallingTrial=false;activeBatch=liveData?.batchId||'main';fullDemoSource=null;overviewExample=false;previewRole='';overviewLeader='';overviewMember='';overviewScope='mission';overviewPending='all';overviewSearch='';D=liveData;team=D.me.team==='both'?'mission':D.me.team;overviewScope=team;step=view='home';query='';statusFilter='';render()}
function demo(r){if(fullDemoSource)return scopedFullDemo(r);const users=[{id:'demo-owner',name:'Demo Owner',role:'owner',team:'both',email:'',active:true},{id:'demo-head',name:'Demo Head',role:'head',team:'both',email:'',active:true},{id:'demo-leader',name:'Demo Leader',role:'leader',team:'during',email:'',active:true},{id:'demo-member',name:'Demo Member',role:'member',team:'during',leader:'demo-leader',email:'',active:true},{id:'demo-member2',name:'Demo Member 2',role:'member',team:'during',leader:'demo-leader',email:'',active:true},{id:'demo-mission-leader',name:'Demo Mission Leader',role:'leader',team:'mission',email:'',active:true},{id:'demo-mission',name:'Demo Mission Member',role:'member',team:'mission',leader:'demo-mission-leader',email:'',active:true}];const all=Array.from({length:10},(_,i)=>({id:'overview-example-demo-'+i,region:'india',displayPhone:'00000 0000'+i,name:'Sample Participant '+(i+1),phone:'',team:i<7?'during':'mission',member:i<4?'demo-member':i<7?'demo-member2':'demo-mission',kind:i===6?'repeater':'first',status:i%3===0?'વાત થઈ':'બાકી',welcome:i<3,assignments:[i<3,i<2,i===0,false],notes:i===0?'Call again':'',next:i===0?'2030-01-01T10:30':'',calls:i%3===0?1:0}));let me=users.find(x=>x.role===r),contacts=all.filter(c=>r==='owner'||r==='head'||r==='member'&&c.member===me.id||r==='leader'&&users.some(u=>u.id===c.member&&u.leader===me.id));let locks={mission:false,during:false};let allowed=['mission','during'].filter(t=>(me.team==='both'||me.team===t)&&(['owner','head'].includes(r)||!locks[t]));contacts=contacts.filter(c=>allowed.includes(c.team));return {me,batchName:'PAW · Demo',teamLocks:locks,accessibleTeams:allowed,canManageLocks:false,users:users.filter(u=>r==='owner'||r==='head'||u.id===me.id||r==='leader'&&u.leader===me.id),contacts,history:[],workshop:{name:'Sample PAW Workshop',dates:['','','','']},revision:-1}}
let assignmentId=1,assignmentLanguage=lang,assignmentDraft=null;
function at(gu,hi,en){const value={gu,hi,en}[lang];return lang==='hi'&&typeof easyHindi==='function'?easyHindi(value):value}
function templates(){return [1,2,3,4].map(id=>(D.assignmentTemplates||[]).find(a=>a.id===id)||{id,type:id===1?'profile':'written',content:{},updatedAt:null})}
function emptyContent(id){return {title:id===1?'Personality Profile':'Assignment '+id,instructions:'',questions:[]}}
function assignmentHome(){if(!owner()){lockedScreen();return}let editable=owner(),readable=editable||D.me.role==='head';$('app').innerHTML='<div class="notice">'+at('આ વિભાગમાં Assignmentsની સામગ્રી તૈયાર કરો. હાલ Participantના જવાબો લેવાનું અને Profile Scoring જોડવાનું બાકી છે.','इस विभाग में Assignments की सामग्री तैयार करें। Participant के जवाब लेना और Profile Scoring जोड़ना अभी बाकी है।','Prepare assignment content here. Participant submissions and personality scoring are not enabled yet.')+'</div><div class="grid">'+templates().map(a=>{let c=a.content[lang]||emptyContent(a.id);return '<section class="card"><div class="sectionhead"><h2>Assignment '+a.id+'</h2><span class="pill">'+at('તૈયારીમાં','तैयारी में','Draft')+'</span></div><h3>'+esc(c.title)+'</h3><p>'+(a.id===1?at('Personality Profile · 40 પ્રશ્નોની જગ્યા · દરેકમાં 4 વિકલ્પ','Personality Profile · 40 प्रश्नों की जगह · हर प्रश्न में 4 विकल्प','Personality profile · up to 40 questions · 4 options each'):at('ફક્ત પ્રશ્નો · Participant લખીને જવાબ આપશે · કોઈ વિકલ્પ નહીં','सिर्फ प्रश्न · Participant लिखकर जवाब देगा · कोई विकल्प नहीं','Written questions · participants will write answers · no multiple-choice options'))+'</p>'+(readable?'<p class="muted">'+c.questions.length+' '+at('પ્રશ્ન ઉમેર્યા છે','प्रश्न जोड़े हैं','questions added')+'</p>':'')+(editable?'<button onclick="openAssignment('+a.id+')">'+at('સામગ્રી ઉમેરો / બદલો','सामग्री जोड़ें / बदलें','Add / edit content')+'</button> ':'')+(readable?'<button class="ghost" onclick="previewAssignment('+a.id+')">'+at('Preview જુઓ','Preview देखें','Preview')+'</button>':'<p>'+at('સામગ્રી Owner તૈયાર કરી રહ્યા છે.','Owner सामग्री तैयार कर रहा है।','The owner is preparing this assignment.')+'</p>')+'</section>'}).join('')+'</div>'}
function assignmentLanguages(id){return Number(id)===1?['gu','en','hi','mr']:['hi','en']}
function openAssignment(id){if(!owner())return;assignmentId=id;const content=templates().find(a=>a.id===id).content;const languages=assignmentLanguages(id);assignmentLanguage=[lang,'hi','en'].find(l=>languages.includes(l)&&content[l]?.questions?.length)||(languages.includes(lang)?lang:languages[0]);assignmentDraft=JSON.parse(JSON.stringify(content[assignmentLanguage]||emptyContent(id)));assignmentEditor()}
function changeAssignmentLanguage(l){if(!assignmentLanguages(assignmentId).includes(l))return;assignmentLanguage=l;assignmentDraft=JSON.parse(JSON.stringify(templates().find(a=>a.id===assignmentId).content[l]||emptyContent(assignmentId)));assignmentEditor()}
 function assignmentEditor(){if(!owner()||!assignmentDraft)return;let d=assignmentDraft;$('app').innerHTML='<div class="sectionhead"><h2>Assignment '+assignmentId+' · '+at('સામગ્રી તૈયાર કરો','सामग्री तैयार करें','Prepare content')+'</h2><button class="ghost" onclick="go(\'assignmentSetup\')">← '+at('ચારેય Assignments','चारों Assignments','All assignments')+'</button></div><div class="notice">'+at('ભાષા કે વિભાગ બદલતાં પહેલાં Draft સાચવો. લખેલી સામગ્રીનો આપમેળે અનુવાદ થતો નથી.','भाषा या विभाग बदलने से पहले Draft सेव करें। लिखी सामग्री का अपने आप अनुवाद नहीं होता।','Save the draft before changing language or section. Authored content is not translated automatically.')+'</div><section class="card"><div class="row"><label>'+at('સામગ્રીની ભાષા','सामग्री की भाषा','Content language')+'<select onchange="changeAssignmentLanguage(this.value)">'+assignmentLanguages(assignmentId).map(l=>'<option value="'+l+'" '+(assignmentLanguage===l?'selected':'')+'>'+({hi:'हिन्दी',en:'English',gu:'ગુજરાતી',mr:'मराठी'}[l]||l)+'</option>').join('')+'</select></label><label>'+at('Assignmentનું નામ','Assignment का नाम','Assignment title')+'<input maxlength="150" value="'+esc(d.title)+'" oninput="assignmentDraft.title=this.value"></label></div><label>'+at('સૂચનાઓ / શું કરવાનું છે?','निर्देश / क्या करना है?','Instructions / what to do')+'<textarea rows="4" maxlength="6000" oninput="assignmentDraft.instructions=this.value">'+esc(d.instructions)+'</textarea></label>'+(assignmentId===1?'<p class="small">'+at('મૂળ 20 Strengths અને 20 Weaknessesના પ્રશ્નો, વિકલ્પો અને તેમનો અર્થ અહીં ભરી શકશો. પસંદ કરેલી કેટેગરીમાં એક પોઇન્ટ ગણાય છે.','यहां मूल 20 Strengths और 20 Weaknesses के प्रश्न, विकल्प और उनका अर्थ भर सकते हैं। चुनी हुई श्रेणी में एक अंक जुड़ता है।','Add the original 20 strength and 20 weakness questions, options and their explanations here. The supplied profile scores one point per selected category.')+'</p>':'<p class="small">'+at('આ Assignmentમાં વિકલ્પો નહીં હોય; ફક્ત પ્રશ્નો અને લખીને જવાબ આપવાની ગોઠવણ છે.','इस Assignment में विकल्प नहीं होंगे; सिर्फ प्रश्न और लिखकर जवाब देने की जगह होगी।','This assignment has written questions and answer space only, without multiple-choice options.')+'</p>')+'</section><div class="stack" style="margin:20px 0">'+d.questions.map((q,i)=>questionEditor(q,i)).join('')+(d.questions.length?'':'<div class="card empty">'+at('હજી પ્રશ્નો ઉમેર્યા નથી. નીચેનું Button દબાવો.','अभी प्रश्न नहीं जोड़े हैं। नीचे का Button दबाएं।','No questions yet. Add the first question below.')+'</div>')+'</div><div class="toolbar" style="position:sticky;bottom:0;background:#f1f5f9;padding:12px 0"><button class="ghost" onclick="addAssignmentQuestion()">+ '+at('પ્રશ્ન ઉમેરો','प्रश्न जोड़ें','Add question')+'</button><button onclick="saveAssignmentDraft()">'+at('Draft સાચવો','Draft सेव करें','Save draft')+'</button><button class="ghost" onclick="previewAssignment(assignmentId,true)">'+at('Preview જુઓ','Preview देखें','Preview')+'</button></div>'}
function questionEditor(q,i){return '<section class="card"><div class="sectionhead"><h3>'+at('પ્રશ્ન','प्रश्न','Question')+' '+(i+1)+'</h3><button class="ghost" onclick="assignmentDraft.questions.splice('+i+',1);assignmentEditor()">'+at('આ Draftમાંથી દૂર કરો','इस Draft से हटाएं','Remove from draft')+'</button></div><label>'+at('પ્રશ્નનું લખાણ','प्रश्न का पाठ','Question text')+'<textarea maxlength="2000" rows="2" oninput="assignmentDraft.questions['+i+'].prompt=this.value">'+esc(q.prompt)+'</textarea></label>'+(assignmentId===1?'<label>'+at('વિભાગ','विभाग','Section')+'<select onchange="assignmentDraft.questions['+i+'].section=this.value"><option value="strength" '+(q.section==='strength'?'selected':'')+'>Strength</option><option value="weakness" '+(q.section==='weakness'?'selected':'')+'>Weakness</option></select></label><div class="grid">'+q.options.map((o,j)=>'<div><label>'+at('વિકલ્પ','विकल्प','Option')+' '+(j+1)+'<input maxlength="300" value="'+esc(o.text)+'" oninput="assignmentDraft.questions['+i+'].options['+j+'].text=this.value"></label><label>'+at('અર્થ / સમજ','अर्थ / समझ','Meaning / explanation')+'<textarea maxlength="1000" oninput="assignmentDraft.questions['+i+'].options['+j+'].description=this.value">'+esc(o.description)+'</textarea></label></div>').join('')+'</div>':'<p class="muted">'+at('Participant અહીં પોતાનો જવાબ લખશે.','Participant यहां अपना जवाब लिखेगा।','A participant will write their answer here.')+'</p>')+'</section>'}
function addAssignmentQuestion(){if(!owner()||!assignmentDraft)return;let max=assignmentId===1?40:50;if(assignmentDraft.questions.length>=max){toast(at('પ્રશ્નોની મર્યાદા પૂરી થઈ છે.','प्रश्नों की सीमा पूरी हो गई है।','The question limit has been reached.'));return}assignmentDraft.questions.push(assignmentId===1?{prompt:'',section:assignmentDraft.questions.filter(q=>q.section==='strength').length<20?'strength':'weakness',options:Array.from({length:4},()=>({text:'',description:''}))}:{prompt:''});assignmentEditor()}
async function saveAssignmentDraft(){if(!owner()||!assignmentDraft)return;await save('assignmentTemplate',{id:assignmentId,language:assignmentLanguage,content:assignmentDraft})}
function previewAssignment(id,fromEditor=false){if(!['owner','head'].includes(D.me.role)||!accessTeams().includes('during'))return;let a=templates().find(a=>a.id===id),c=fromEditor?assignmentDraft:(a.content[lang]||emptyContent(id));modal('<h2>'+esc(c.title)+'</h2><p class="notice">'+at('ફક્ત Preview · જવાબો Save થતા નથી.','सिर्फ Preview · जवाब Save नहीं होते।','Preview only · answers are not saved.')+'</p><p style="white-space:pre-wrap">'+esc(c.instructions)+'</p>'+c.questions.map((q,i)=>'<section style="border-top:1px solid #dce4ee;padding:15px 0"><h3>'+(i+1)+'. '+esc(q.prompt||at('પ્રશ્નનું લખાણ બાકી','प्रश्न का पाठ बाकी','Question text pending'))+'</h3>'+(id===1?q.options.map(o=>'<label style="padding:8px;border:1px solid #dce4ee;border-radius:8px"><input type="radio" disabled> '+esc(o.text||'—')+'<br><span class="muted">'+esc(o.description)+'</span></label>').join(''):'<textarea disabled rows="3" aria-label="'+at('જવાબ','जवाब','Answer')+'" placeholder="'+at('લખીને જવાબ આપવાની જગ્યા','लिखकर जवाब देने की जगह','Written answer space')+'"></textarea>')+'</section>').join('')+(c.questions.length?'':'<p>'+at('પ્રશ્નો ઉમેરવાના બાકી છે.','प्रश्न जोड़ना बाकी है।','Questions have not been added yet.')+'</p>'))}

function callingRegion(member){if(['india','international'].includes(member?.region))return member.region;const leader=D?.users?.find(x=>x.id===member?.leader);return /international/i.test(member?.name||'')||leader?.region==='international'||/international/i.test(leader?.name||'')?'international':'india'}
function regionName(region){return region==='international'?'🌍 International':region==='india'?at('🇮🇳 ભારત','🇮🇳 भारत','🇮🇳 India'):at('દેશ ચકાસવાનો બાકી','देश जांचना बाकी','Country not confirmed')}
function regionBadge(region){return '<span class="pill '+(region==='international'?'tone-purple':region==='india'?'tone-blue':'tone-orange')+'">'+regionName(region)+'</span>'}
function participantCountryForm(c){return owner()?'<hr><h3>'+at('દેશ / Calling group','देश / Calling group','Country / calling group')+'</h3><p class="small">'+at('International Participant ફક્ત International Memberને ફાળવાશે. Group બદલતાં ખોટી ફાળવણી હોય તો દૂર થશે.','International Participant सिर्फ International Member को मिलेगा। Group बदलने से गलत आवंटन हट जाएगा।','International participants can only be assigned to international members. Changing the group removes incompatible assignments.')+'</p><form id="countryform"><label>'+at('દેશનું નામ','देश का नाम','Country')+'<input name="country" maxlength="100" value="'+esc(c.country||'')+'"></label><label>Calling group<select name="region"><option value="unknown">'+regionName('unknown')+'</option><option value="india" '+(c.region==='india'?'selected':'')+'>'+regionName('india')+'</option><option value="international" '+(c.region==='international'?'selected':'')+'>'+regionName('international')+'</option></select></label><button>'+tr('સાચવો')+'</button></form>':''}
function openFullDemo(){startOverviewExample()}
function maybeOpenFullDemo(){if(previewRole||D?.me.role!=='owner'||D.contacts.length||D.users.some(u=>u.sourceRosterId)||!D.users.some(u=>u.role==='member'))return;try{if(localStorage.getItem('paw-full-demo-intro-v1')==='seen')return;localStorage.setItem('paw-full-demo-intro-v1','seen')}catch{}startOverviewExample()}

function translateShell(){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement?.closest('script,style'))continue;n.textContent=tr(n.textContent)}}function accessTeams(){return D?.accessibleTeams||(D?.me?.team==='both'?['mission','during']:[D?.me?.team]).filter(Boolean)}
function lockLabel(locked){return ({gu:locked?'🔒 બંધ':'🔓 ખુલ્લું',hi:locked?'🔒 बंद':'🔓 खुला',en:locked?'🔒 Locked':'🔓 Open'}[lang])}
function lockedScreen(){const i={gu:0,hi:1,en:2}[lang];$('teams').innerHTML='';$('nav').innerHTML='<button onclick="go(\'guide\')">'+tr('મદદ / દરેક Button')+'</button>';$('title').textContent=['વિભાગ હજી ખુલ્યો નથી','विभाग अभी खुला नहीं है','This section is locked'][i];$('app').innerHTML='<div class="card"><h2>🔒 '+['Ownerની મંજૂરીની રાહ છે','Owner की अनुमति की प्रतीक्षा है','Waiting for owner access'][i]+'</h2><p>'+['તમારા વિભાગને Owner ખોલશે ત્યારે જ Callingનું કામ અને ડેટા દેખાશે. અત્યારે કોઈ Participantની વિગતો ઉપલબ્ધ નથી.','Owner आपका विभाग खोलेगा तभी Calling का काम और डेटा दिखेगा। अभी किसी Participant की जानकारी उपलब्ध नहीं है।','Your calling work and data will appear when the owner unlocks your section. Participant details are currently unavailable.'][i]+'</p></div>';if(view==='guide')guide()}
function accessSettings(){if(!owner())return;const i={gu:0,hi:1,en:2}[lang];const locks=D.teamLocks||{mission:true,during:true};$('app').innerHTML='<div class="notice">'+['Lock / Unlock ફક્ત તમારા મુખ્ય Owner Loginથી જ થાય છે. Ownerને બંને વિભાગ દેખાય છે. ટીમને ફક્ત ખુલેલો અને સોંપાયેલો વિભાગ દેખાય છે.','Lock / Unlock सिर्फ मुख्य Owner Login से होगा। Owner को दोनों विभाग दिखेंगे। टीम को सिर्फ खुला और सौंपा गया विभाग दिखेगा।','Only the main owner login can lock or unlock sections. The Owner retains access. Staff see only open sections assigned to them.'][i]+'</div><div class="grid">'+['mission','during'].map(t=>'<section class="card"><h2>'+tn(t)+'</h2><span class="pill">'+lockLabel(locks[t])+'</span><p>'+ (t==='mission'?['Workshopના ૧–૨ મહિના પહેલાં Registration Calling માટે ખોલો.','Workshop से 1–2 महीने पहले Registration Calling के लिए खोलें।','Open for registration calling 1–2 months before the workshop.'][i]:['Welcome Calls અને Workshopના Assignment Follow-up માટે જરૂર પડે ત્યારે ખોલો.','Welcome Calls और Workshop के Assignment Follow-up के लिए जरूरत पर खोलें।','Open when needed for welcome calls and workshop assignment follow-ups.'][i])+'</p><button '+(!D.canManageLocks||previewRole?'disabled':'')+' onclick="changeLock(\''+t+'\','+(!locks[t])+')">'+(locks[t]?['Unlock કરો','Unlock करें','Unlock'][i]:['Lock કરો','Lock करें','Lock'][i])+'</button></section>').join('')+'</div><p class="muted">'+['બંને વિભાગ શરૂઆતમાં Lock છે. આ બદલાવથી અગાઉના Calls, ફાળવણી અને Assignments કાઢી નખાતા નથી.','शुरुआत में दोनों विभाग Lock हैं। बदलाव से पुराने Calls, आवंटन और Assignments नहीं मिटते।','Both sections start locked. Changing a lock preserves existing calls, assignments and allocations.'][i]+'</p>'}
async function changeLock(t,locked){if(!owner()||!D.canManageLocks||previewRole)return;await save('teamLock',{team:t,locked})}


function showBatchLoginLinks(encoded){
 if(!owner()||previewRole)return;
 const batchId=encoded===undefined?(D.batchId||activeBatch):decodeURIComponent(encoded);
 const batch=D.batches?.find(item=>item.id===batchId);
 if(!batch)return;
 const fields=['member','leader','head'].map(key=>'<label>'+esc(role[key])+' password<input name="'+key+'" type="password" minlength="12" maxlength="128" autocomplete="new-password" required></label>').join('');
 modal('<h2>'+at('સોફ્ટવેર લૉગિન અને પાસવર્ડ','सॉफ्टवेयर लॉगिन और पासवर्ड','Software login & passwords')+' · '+esc(batch.name)+'</h2>'+batchLoginLinkFields(batch)+
  '<hr><h3>'+at('બૅચના ICL પાસવર્ડ','बैच के ICL पासवर्ड','Batch ICL passwords')+'</h3>'+
  '<p class="small">'+at('દરેક રોલ માટે એક પાસવર્ડ રાખો. દરેક વ્યક્તિ પોતાની નોંધાયેલી ઈમેઇલ અને પોતાના રોલનો પાસવર્ડ વાપરે. ત્રણેય પાસવર્ડ અલગ રાખો.','हर भूमिका का एक पासवर्ड रखें। हर व्यक्ति अपना पंजीकृत ईमेल और अपनी भूमिका का पासवर्ड इस्तेमाल करे। तीनों पासवर्ड अलग रखें।','Set one password per role. Each person signs in with their registered email and the password for their role. Use three different passwords.')+'</p>'+
  '<form id="batchRoleLoginForm">'+fields+'<button type="submit">'+at('ત્રણેય પાસવર્ડ સાચવો','तीनों पासवर्ड सेव करें','Save role passwords')+'</button></form>'+
  (D.me.email?'<hr><button type="button" class="ghost" onclick="setOwnerLoginPassword(\''+encodeURIComponent(D.me.email).replace(/'/g,'%27')+'\')">'+at('મારો Owner પાસવર્ડ સેટ કરો','मेरा Owner पासवर्ड सेट करें','Set my Owner password')+'</button>':'')+
  (encoded!==undefined?'<p><button class="ghost" onclick="manageBatchesForm()">'+at('બૅચની યાદી','बैच सूची','Back to batches')+'</button></p>':''));
 $('batchRoleLoginForm').onsubmit=async event=>{
  event.preventDefault();
  const form=event.currentTarget,button=form.querySelector('button[type="submit"]');
  button.disabled=true;
  try{await save('batchRoleLoginPasswords',{batchId:batch.id,passwords:Object.fromEntries(new FormData(form))});}
  finally{button.disabled=false;}
 };
}
function batchLoginLinkFields(batch){
 const url=location.origin+'/member-login';
 return '<p class="small">'+at('આ જ લિંક બધાને મોકલો. લૉગિન પેજ પર દરેક વ્યક્તિ ICL Member, Leader, Head અથવા Owner પસંદ કરી શકે છે.','यही लिंक सबको भेजें। लॉगिन पेज पर हर व्यक्ति ICL Member, Leader, Head या Owner चुन सकता है।','Share this one link. Everyone can select ICL Member, Leader, Head, or Owner on the login page.')+'</p>'+
  '<label>'+at('સોફ્ટવેર લૉગિન લિંક','सॉफ्टवेयर लॉगिन लिंक','Software login link')+'<input type="url" id="batchLoginLink" readonly value="'+esc(url)+'"></label>'+
  '<div class="toolbar"><button class="ghost" type="button" onclick="copyBatchLoginLink()">'+at('લિંક કૉપી કરો','लिंक कॉपी करें','Copy link')+'</button>'+
  '<a href="'+esc(url)+'" target="_blank" rel="noopener">'+at('લૉગિન પેજ ખોલો','लॉगिन पेज खोलें','Open login page')+'</a></div>';
}
async function copyBatchLoginLink(){
 const field=$('batchLoginLink');
 if(!owner()||!field)return;
 try{await navigator.clipboard.writeText(field.value);toast(at('લિંક કૉપી થઈ.','लिंक कॉपी हुई।','Link copied.'))}
 catch{field.focus();field.select();toast(at('પસંદ કરેલી લિંક કૉપી કરો.','चुनी हुई लिंक कॉपी करें।','Copy the selected link.'))}
}
function batchHistory(selected=activeBatch){
 if(!owner()||previewRole)return;
 const batches=[...D.batches,...(D.removedBatches||[]).map(b=>({...b,removed:true}))];
 modal('<h2>'+at('બૅચ ઇતિહાસ','बैच इतिहास','Batch history')+'</h2><p>'+at('ફક્ત જોવા માટે. બૅચ રિસ્ટોર કે ચાલુ નહીં થાય.','केवल देखने के लिए। बैच वापस या चालू नहीं होगा।','Read only. Viewing a batch does not restore or activate it.')+'</p>'+
 '<select aria-label="History batch" id="historyBatch">'+batches.map(b=>'<option value="'+esc(b.id)+'" '+(b.id===selected?'selected':'')+'>'+esc(b.name)+' · '+(b.removed?'Deleted':(D.batchMemberAccess?.[b.id]??b.active)?'Active':'Off')+'</option>').join('')+'</select><div id="historyReport"></div>');
 const picker=$('historyBatch'),report=$('historyReport');
 let request=0;
 picker.onchange=async()=>{
  const token=++request;
  report.textContent='Loading…';
  try{
   const res=await fetch('/api/batch-history?id='+encodeURIComponent(picker.value),{cache:'no-store'});
   if(!res.ok)throw Error();
   const data=await res.json();
   if(report.isConnected&&token===request)renderHistory(report,data);
  }catch{if(token===request)report.textContent='Cannot load this batch. Close and try again.'}
 };
 picker.onchange();
}
function renderHistory(report,data){
 const date=v=>v&&Number.isFinite(Date.parse(v))?new Date(v).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):v||'—';
 const people=new Map(data.users.map(u=>[u.id,u.name]));
 report.innerHTML='<p>'+esc((data.dates||[]).join(' · '))+(data.archivedAt?' · Deleted '+esc(date(data.archivedAt))+' IST':'')+'</p>'+
 '<div class="toolbar"><select aria-label="Phase"><option value="">Mission + During</option><option value="mission">Mission</option><option value="during">During</option></select><select aria-label="Show records"><option>Participants</option><option>Team</option><option>Call history</option></select><input type="search" placeholder="Search name, phone, remark"></div><p></p><div style="overflow:auto;max-height:47vh"></div><div class="toolbar"><button>Previous</button><span></span><button>Next</button></div>';
 const [phase,mode]=report.querySelectorAll('select'),search=report.querySelector('input'),[prev,next]=report.querySelectorAll('button');
 let page=0;
 function draw(){
  const match=r=>!phase.value||r.team===phase.value||r.team==='both';
  const contacts=data.contacts.filter(match),users=data.users.filter(match);
  const team=mode.selectedIndex===1,log=mode.selectedIndex===2;
  const headers=team?['Name','Phone','Role','Leader','Team','Region','Access']:log?['Participant','Phone','Team','Member','Time (IST)','Status','Remark','Follow-up']:['Participant','Phone','Team','Member','Calls','Status','Remark','Next','Assignments done','City','Registration ID','Registered (IST)','Email','Region','Type','Welcome'];
  const rows=team?users.map(u=>[u.name,u.phone,u.role,people.get(u.leader),u.team,u.region,u.active?'Active':'Off']):log?contacts.flatMap(c=>c.callLog.map(l=>[c.name,c.phone,c.team,l.memberName,date(l.at),l.placed===false?'Not placed':l.status,l.notes,l.next])):contacts.map(c=>[c.name,c.phone,c.team,people.get(c.member),c.calls||0,c.status,[c.notes,c.afterCallRemark,c.registrationRemark].filter(Boolean).join(' · '),c.next,[1,2,3,4].filter(n=>c.assignments?.[n-1]).join(', '),c.city,c.cflRegistrationId,date(c.cflRegisteredAt),c.registrationEmail,c.region,c.kind,c.team==='during'?(c.welcome?'Yes':'No'):'']);
  const q=search.value.trim().toLowerCase(),hits=rows.filter(r=>!q||r.join(' ').toLowerCase().includes(q));
  report.querySelectorAll('p')[1].textContent=contacts.length+' records · '+registrationCohort(contacts).length+' registrations · '+contacts.filter(c=>c.member).length+' assigned · '+contacts.reduce((n,c)=>n+(Number(c.calls)||0),0)+' calls · '+users.length+' staff';
  report.querySelector('div[style]').innerHTML=hits.length?'<table style="white-space:nowrap"><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+hits.slice(page*40,page*40+40).map(r=>'<tr>'+r.map(v=>'<td style="min-width:100px;max-width:280px;white-space:normal;overflow-wrap:anywhere">'+esc(String(v??'')||'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'No matching records';
  prev.disabled=!page;next.disabled=(page+1)*40>=hits.length;
  report.querySelector('span').textContent=hits.length+' results · '+(page+1)+' / '+Math.max(1,Math.ceil(hits.length/40));
 }
 phase.onchange=mode.onchange=search.oninput=()=>{page=0;draw()};
 prev.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};draw();
}
function manageBatchesForm(){
 if(!owner()||previewRole)return;
 const rows=[...(D.batches||[]).map(b=>({...b,removed:false})),...(D.removedBatches||[]).map(b=>({...b,removed:true}))];
 modal('<h2>'+at('Batches સંભાળો','Batches प्रबंधित करें','Manage batches')+'</h2>'+
  rows.map(b=>{
   const id=encodeURIComponent(b.id).replace(/'/g,'%27');
   return '<article class="batch-manager-row"><div><b>'+
    esc(b.name)+'</b>'+(b.removed?'<small>'+at('કાઢેલી','हटाया गया','Deleted')+'</small>':'')+
    '</div><div class="toolbar"><button data-id="'+id+'" onclick="batchHistory(decodeURIComponent(this.dataset.id))">'+at('વિગતો જુઓ','विवरण देखें','View details')+'</button>'+(b.removed?'':'<button class="ghost" onclick="showBatchLoginLinks(\''+id+'\')">'+
      at('લૉગિન લિંક્સ','लॉगिन लिंक','Login links')+'</button>')+
    '<button class="ghost" onclick="'+(b.removed?'restoreListedBatch':'deleteListedBatch')+'(\''+esc(b.id)+'\')">' +(b.removed?'Restore':'Delete')+'</button>'+
    (b.removed&&b.id!=='main'?'<button class="ghost" onclick="purgeListedBatch(\''+id+'\')">'+at('કાયમ માટે ડિલીટ કરો','हमेशा के लिए हटाएँ','Permanently delete')+'</button>':'')+'</div></article>';
  }).join(''));
}
async function setLiveMemberBatch(encoded,currentlyActive,button){
 if(!owner()||previewRole||button.disabled)return;
 const id=decodeURIComponent(encoded);button.disabled=true;
 try{
  const response=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json','X-Paw-Batch':activeBatch},body:JSON.stringify({action:'setBatchMemberAccess',id,active:!currentlyActive})}),result=await response.json();
  if(!response.ok){toast(result.error);return}
  if(result.batchAccessRevision>=(D.batchAccessRevision||D.revision||0)){
   D.batchMemberAccess=result.batchMemberAccess;D.batchAccessRevision=result.batchAccessRevision;D.revision=Math.max(D.revision||0,result.revision);
   for(const b of D.batches||[])b.active=result.batchMemberAccess[b.id]===true;
   if(liveData){liveData.batchMemberAccess=D.batchMemberAccess;liveData.batchAccessRevision=D.batchAccessRevision;liveData.revision=D.revision;}
   render();
  }
  toast(result.message);
 }catch{toast(at('જોડાણ તૂટ્યું. Refresh કરીને સ્થિતિ તપાસો.','कनेक्शन टूटा। Refresh करके स्थिति देखें।','Connection interrupted. Refresh to check the batch state.'))}
 finally{button.disabled=false}
}

function deleteListedBatch(id){if(!owner()||previewRole)return;const b=(D.batches||[]).find(x=>x.id===id);if(!b)return;modal('<h2>Delete batch?</h2><p><b>'+esc(b.name)+'</b></p><p>'+at('Teamનો પ્રવેશ બંધ થશે. Team, Calls અને Files સચવાશે. Manage batchesમાંથી Restore કરી શકશો.','Team का प्रवेश बंद होगा। Team, Calls और Files सुरक्षित रहेंगे। Manage batches से Restore कर सकते हैं।','Team access will stop. Team, calls and files are retained. Restore this batch from Manage batches.')+'</p><button onclick="save(\'batchArchive\',{id:\''+esc(id)+'\'})">Confirm delete</button> <button class="ghost" onclick="manageBatchesForm()">Cancel</button>')}
async function restoreListedBatch(id){if(!owner()||previewRole)return;await save('batchRestore',{id})}
function purgeListedBatch(encoded){
 if(!owner()||previewRole)return;
 const batch=(D.removedBatches||[]).find(b=>b.id===decodeURIComponent(encoded)&&b.id!=='main');
 if(!batch)return;
 modal('<h2>'+at('બૅચ કાયમ માટે ડિલીટ કરવો છે?','बैच हमेशा के लिए हटाएँ?','Permanently delete batch?')+'</h2>'+
  '<p><strong>'+esc(batch.name)+'</strong></p><p>'+at('આ બૅચની ટીમ, કૉલ્સ, અસાઇનમેન્ટ અને ફાઇલો કાઢી નાખવામાં આવશે. Restore શક્ય નહીં હોય.','इस बैच की टीम, कॉल, असाइनमेंट और फ़ाइलें हट जाएँगी। Restore संभव नहीं होगा।','The batch team, calls, assignments and files will be removed. You cannot restore this batch.')+'</p>'+
  '<form id="purgeBatch"><label>'+at('ખાતરી કરવા બૅચનું નામ લખો','पुष्टि के लिए बैच का नाम लिखें','Type the batch name to confirm')+
  '<input name="confirmation" required maxlength="100" autocomplete="off"></label><button type="submit">'+at('કાયમ માટે ડિલીટ કરો','हमेशा के लिए हटाएँ','Permanently delete')+'</button> <button class="ghost" type="button" onclick="manageBatchesForm()">Cancel</button></form>');
 $('purgeBatch').onsubmit=async event=>{
  event.preventDefault();
  const form=event.target,button=form.querySelector('button[type="submit"]');
  const confirmation=new FormData(form).get('confirmation');
  if(confirmation!==batch.name){toast(at('બૅચનું નામ બરાબર લખો.','बैच का सही नाम लिखें।','Type the exact batch name.'));return}
  button.disabled=true;
  try{await save('batchPurge',{id:batch.id,confirmation},manageBatchesForm)}finally{button.disabled=false}
 };
}
function batchRemovalForm(){manageBatchesForm()}
function removedBatchesForm(){manageBatchesForm()}


${navigation}
${teamUI}
${dailyPostsUI}
function showHomeShortcut(){
 if(typeof window==='undefined'||typeof navigator==='undefined'||typeof matchMedia!=='function')return;
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 if(standalone||!['/','/member-login','/owner-login','/blessings'].includes(location.pathname))return;
 if(window.top!==window.self)return;
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(navigator.userAgent);
 const desktop=!apple&&!android;
 const guide=$('home-shortcut');
 const add=$('home-shortcut-add');
 const close=$('home-shortcut-close');
 let prompt;
 const remember=()=>{try{localStorage.setItem('paw-home-shortcut-seen','yes')}catch{}};
 $('home-shortcut-title').textContent=desktop
  ?at('PAWનો ડેસ્કટોપ શૉર્ટકટ બનાવો','PAW का डेस्कटॉप शॉर्टकट बनाएँ','Create a PAW desktop shortcut')
  :at('PAW હોમ સ્ક્રીન પર ઉમેરો','PAW को होम स्क्रीन पर जोड़ें','Add PAW to Home Screen');
 $('home-shortcut-steps').textContent=apple
  ?at('Safariમાં Share → Add to Home Screen → Add. પછી PAW Hub આઇકન ટૅપ કરો.','Safari में Share → Add to Home Screen → Add चुनें। फिर PAW Hub आइकन दबाएँ।','In Safari, tap Share → Add to Home Screen → Add. Then tap the PAW Hub icon.')
  :android?at('Chromeમાં ⋮ → Add to Home screen પસંદ કરો. પછી PAW Hub આઇકન ટૅપ કરો.','Chrome में ⋮ → Add to Home screen चुनें। फिर PAW Hub आइकन दबाएँ।','In Chrome, tap ⋮ → Add to Home screen. Then tap the PAW Hub icon.')
  :at('Chrome: ⋮ → Cast, save and share → Create shortcut. Edge: ⋯ → Apps → Install this site as an app, પછી Create desktop shortcut. Mac Safari: File → Add to Dock.',
      'Chrome: ⋮ → Cast, save and share → Create shortcut। Edge: ⋯ → Apps → Install this site as an app, फिर Create desktop shortcut। Mac Safari: File → Add to Dock।',
      'Chrome: ⋮ → Cast, save and share → Create shortcut. Edge: ⋯ → Apps → Install this site as an app, then Create desktop shortcut. Mac Safari: File → Add to Dock.');
 add.textContent=desktop
  ?at('PAW Hub ઉમેરો','PAW Hub जोड़ें','Add PAW Hub')
  :at('હોમ સ્ક્રીન પર ઉમેરો','होम स्क्रीन पर जोड़ें','Add to Home Screen');
 close.textContent=at('હમણાં નહીં','अभी नहीं','Not now');
 guide.hidden=false;
 guide.open=false
 close.onclick=()=>{remember();guide.open=false};
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  prompt=event;
  add.hidden=false;
 });
 add.onclick=async()=>{
  if(!prompt)return;
  const installation=prompt;
  prompt=null;
  add.hidden=true;
  try{
   await installation.prompt();
   if((await installation.userChoice).outcome==='accepted'){remember();guide.hidden=true}
  }catch{}
 };
 window.addEventListener('appinstalled',()=>{remember();guide.hidden=true});
}
if(document.documentElement.dataset?.blessingsApp==='true')document.title='PAW Blessings';translateShell();showHomeShortcut();controls();if(location.pathname==='/assignments')participantPortal();else if(location.pathname==='/member-login')openTeamLogin();else if(location.pathname==='/owner-login')showOwnerLogin();else load();if(typeof setInterval==='function')setInterval(()=>{if(D?.me.role==='member'&&$('modal').open){refreshCallingHeader();return}if(D&&!previewRole&&!$('modal').open&&!(view==='assignmentSetup'&&owner()))load()},30000);document.addEventListener?.('visibilitychange',()=>{if(!document.hidden&&D?.me.role==='member'&&$('modal').open){refreshCallingHeader();return}if(!document.hidden&&D&&!previewRole&&!$('modal').open&&!(view==='assignmentSetup'&&owner()))load()});
const pawAuthFetchWithRoleScope=teamAuthFetch;teamAuthFetch=async function(url,body){if(url==='/api/member-auth/login'&&body&&!body.role){const scope=storedMemberLoginScope();if(scope)body={...body,...scope}}return pawAuthFetchWithRoleScope(url,body)};const pawAuthShell=authShell;authShell=function(title,html){pawAuthShell(title,html);simplifyHindiPage()};const pawLoadWithRoleScope=load;load=async function(batch){const loaded=await pawLoadWithRoleScope(batch);if(typeof enforceMemberLinkScope==='function'&&D)enforceMemberLinkScope(D);return loaded};if(typeof enforceMemberLinkScope==='function'&&D)enforceMemberLinkScope(D);
const pawShowMemberLogin=showMemberLogin;
showMemberLogin=function(){if(location.pathname!=='/member-login'&&!memberLoginScope()){showLoginChooser();return}return pawShowMemberLogin()};
</script></html>
`;
