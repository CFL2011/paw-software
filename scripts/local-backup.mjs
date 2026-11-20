import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const appDirectory = fileURLToPath(new URL('../', import.meta.url));
const destination = process.argv[2]
  ? resolve(process.argv[2])
  : join(appDirectory, 'local-backups');
const source = new DatabaseSync(join(appDirectory, 'local-data', 'paw.sqlite'), { readOnly: true });
let snapshotDirectory;
try {
  mkdirSync(destination, { recursive: true, mode: 0o700 });
  snapshotDirectory = mkdtempSync(join(destination, 'paw-'));
  const snapshot = join(snapshotDirectory, 'paw.sqlite');
  await backup(source, snapshot);
  const saved = new DatabaseSync(snapshot, { readOnly: true });
  try {
    if (saved.prepare('PRAGMA quick_check').get().quick_check !== 'ok') {
      throw new Error('Backup integrity check failed.');
    }
  } finally {
    saved.close();
  }
  console.log('PAW backup saved: ' + snapshot);
} catch (error) {
  if (snapshotDirectory) rmSync(snapshotDirectory, { recursive: true, force: true });
  throw error;
} finally {
  source.close();
}
