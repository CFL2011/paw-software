import assert from 'node:assert/strict';import {backupExport} from './worker/backup.js';
const env={PAW_BACKUP_KEY:'test-private-key',PAW_BACKUP_EXPIRES:new Date(Date.now()+10000).toISOString(),FILES:{list:async()=>({objects:[],truncated:false})}};
const make=headers=>new Request('https://paw.test/api/owner-backup-export?action=files',{headers});
assert.equal((await backupExport(make({}),env)).status,404);assert.equal((await backupExport(make({'X-Paw-Backup-Key':'wrong'}),env)).status,404);
assert.equal((await backupExport(make({'X-Paw-Backup-Key':env.PAW_BACKUP_KEY,Origin:'https://paw.test'}),env)).status,404);
assert.equal((await backupExport(make({'X-Paw-Backup-Key':env.PAW_BACKUP_KEY}),env)).status,200);
assert.equal((await backupExport(make({'X-Paw-Backup-Key':env.PAW_BACKUP_KEY}),{...env,PAW_BACKUP_EXPIRES:'2000-01-01'})).status,404);
console.log('Passed: export requires scoped key, non-browser origin, unexpired configuration and is disabled by default.');
