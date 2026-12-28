import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { chmodSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';
import { loadRoleShareKey } from './scripts/role-share-key.mjs';

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'paw-share-key-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return { dir, file: join(dir, '.paw-role-share-key') };
}

test('role share key survives restarts and explicit overrides never modify it', t => {
  const {dir,file} = fixture(t);
  const configured = Buffer.alloc(32, 23).toString('base64');
  assert.equal(loadRoleShareKey(dir, configured), configured);
  assert.equal(loadRoleShareKey(dir, configured.slice(0, -1)), configured);
  assert.deepEqual(readdirSync(dir), []);
  const generated = loadRoleShareKey(dir);
  assert.equal(atob(generated).length, 32);
  assert.equal(statSync(file).mode & 0o777, 0o600);
  assert.equal(loadRoleShareKey(dir, configured), configured);
  for (const invalid of ['', 'malformed', 'x'.repeat(99), Buffer.alloc(31).toString('base64')])
    assert.equal(loadRoleShareKey(dir, invalid), undefined);
  assert.ok(loadRoleShareKey(dir) === generated);
});

test('unavailable, damaged, public or symlinked storage leaves sharing disabled', t => {
  const {dir,file} = fixture(t);
  assert.equal(loadRoleShareKey(join(dir, 'missing')), undefined);
  writeFileSync(file, 'incomplete', {mode:0o600});
  assert.equal(loadRoleShareKey(dir), undefined);
  assert.equal(readFileSync(file, 'utf8'), 'incomplete');
  writeFileSync(file, Buffer.alloc(32, 23).toString('base64'));
  chmodSync(file, 0o644);
  assert.equal(loadRoleShareKey(dir), undefined);
  rmSync(file);
  const target = join(dir,'other');
  writeFileSync(target, Buffer.alloc(32, 24).toString('base64'), {mode:0o600});
  symlinkSync(target, file);
  assert.equal(loadRoleShareKey(dir), undefined);
});

test('concurrent hosted startups use the same private file', async t => {
  const {dir} = fixture(t);
  const script = `
    import {loadRoleShareKey} from './scripts/role-share-key.mjs';
    import {readFileSync} from 'node:fs';
    const key = loadRoleShareKey(process.argv[1]);
    if (!key || key !== readFileSync(process.argv[1] + '/.paw-role-share-key', 'utf8')) process.exit(1);
  `;
  const run = promisify(execFile);
  await Promise.all(Array.from({length:5}, () => run(process.execPath, ['--input-type=module','-e',script,dir])));
  assert.deepEqual(readdirSync(dir), ['.paw-role-share-key']);
});
