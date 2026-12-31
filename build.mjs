import { strict as assert } from 'node:assert';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spreadsheetAssets } from './worker/spreadsheet-assets.js';

const readWorker = name => readFileSync('worker/' + name + '.js', 'utf8');
const page = readWorker('page').replace('export const page=', 'const page=')
  .replace("import {navigation} from './navigation.js';", () => readWorker('navigation').replace('export const','const'))
  .replace("import {teamUI} from './team-ui.js';", () => readWorker('team-ui').replace('export const', 'const').replace("import {personalityScoreCard} from './personality-result.js';", ''))
  .replace("import {dailyPostsUI} from './daily-posts.js';", () => readWorker('daily-posts').replace('export const', 'const'));

const modules = [
  ['hydrateCallingRuntime,serializeCallingRoot', 'calling-runtime'],
  ['memberCallingSnapshot,callingSnapshotMetrics', 'calling-state'],
  ['persistCallWrite', 'call-writes'],
  ['mergeCflRegistrations,syncCflRegistrations,fetchCflFeed,connectCflBatch,cflBatchSummary,persistCflRoot,removeCflBatchData', 'cfl-sync'],
  ['dailyVideo', 'daily-video'],
  ['coachForLifeLogo', 'coach-for-life-logo'],
  ['pawTeamHubLogo', 'paw-team-hub-logo'],
  ['homeShortcutAsset', 'home-shortcut'],
  ['pawBrandAsset', 'paw-brand-assets'],
  ['changeBlessings,blessingStandings,blessingPublic,personalBlessing,blessingInvite,blessingReferralPath,blessingCongratulations', 'blessings'],
  ['backupExport', 'backup'],
  ['staffRosterService', 'staff-roster-import'],
  ['participantApi,workshopStaffApi,assignmentTemplates,assignmentOneDemo,assignmentLanguageCodes', 'workshop-system'],
  ['resolveMemberSession,memberAuthPublic,memberAccountsOwner,memberAuthBootstrap,memberLogoutResponse,staffPlacementOptions,createBatchPassword,sealBatchRolePassword,liveMemberBatch,batchMemberAccess,memberBatchActive,initializeBatchMemberAccess,staffBatchAllowed,accountForMember,resolveOwnerSession,ownerPasswordAuth', 'member-auth'],
  ['ocrAssets', 'ocr-assets'],
  ['addTeamRoster', 'team-roster'],
  ['masterIngest,masterOwnerApi,masterSummary,masterManagedContacts,masterLedger,persistMasterChanges,missionNumberUsage', 'master'],
  ['CFL_SOURCES,readCflCache,refreshCflCache,cflEventBoard', 'events'],
  ['spreadsheetAssets', 'spreadsheet-assets'],
  ['chartAssets', 'chart-assets'],
];

let server = readWorker('index').replace("import {page} from './page.js';", () => page);
for (const [imports, name] of modules) {
  const source = readWorker(name)
    .replace("import {hasCallingRuntime} from './calling-runtime.js';", '')
    .replace(/import \{(?:callingAuthRoot|rememberCallingWrite)\} from '\.\/calling-state\.js';/g, '')
    .replace(/import \{(?:hydrateCallingRuntime(?:,serializeCallingRoot)?|hasCallingRuntime,persistRuntimeCall)\} from '\.\/calling-runtime\.js';/g, '')
    .replace("import {personalityScoreCard} from './personality-result.js';", () =>
      name==='workshop-system'?readWorker('personality-result').replace(/^export /gm, ''):'')
    .replace("import {personalityProfile} from './personality-profile.js';", () => readWorker('personality-profile').replace(/^export /gm, ''))
    .replace("import {provisionMemberAccount} from './member-auth.js';", '')
    .replace("import {transliterateNameText} from './name-transliteration.js';",
      () => readWorker('name-transliteration').replace(/^export /gm, ''))
    .replace(/^export /gm, '');
  // Return literal source so JavaScript replacement tokens in embedded code stay intact.
  server = server.replace("import {" + imports + "} from './" + name + ".js';", () => source);
}

mkdirSync('dist/server', { recursive: true });
mkdirSync('dist/.openai', { recursive: true });
writeFileSync('dist/server/index.js', server);

const { default: worker } = await import('./dist/server/index.js');
const response = await worker.fetch(new Request('https://paw.test/spreadsheet-reader.js'), {});
assert.equal(response.status, 200);
const servedReader = await response.text();
assert.ok(servedReader === spreadsheetAssets, 'The deployed Excel reader must match the source asset.');
const reader = await import('data:application/javascript;base64,' + Buffer.from(servedReader).toString('base64'));
assert.equal(typeof reader.readCallingWorkbook, 'function');
copyFileSync('.openai/hosting.json', 'dist/.openai/hosting.json');
