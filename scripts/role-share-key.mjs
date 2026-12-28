import { randomBytes, randomUUID } from 'node:crypto';
import { closeSync, constants, fstatSync, fsyncSync, linkSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function decodeKey(text) {
  const value = text.trim();
  if (!/^[A-Za-z0-9+/]{43}=?$/.test(value)) return undefined;
  const encoded = Buffer.from(value, 'base64').toString('base64');
  return encoded === value || encoded.slice(0, -1) === value ? encoded : undefined;
}

function readPrivateKey(file) {
  const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.size > 64 || (stat.mode & 0o077) || stat.uid !== process.geteuid()) return undefined;
    return decodeKey(readFileSync(fd, 'utf8'));
  } finally {
    closeSync(fd);
  }
}

export function loadRoleShareKey(directory, configured) {
  try {
    // Never silently replace a misconfigured or damaged key.
    if (configured !== undefined) return decodeKey(configured);
    const file = join(directory, '.paw-role-share-key');
    try {
      return readPrivateKey(file);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    // Publish a complete file without replacing another process's winning key.
    const temp = file + '.' + randomUUID();
    const fd = openSync(temp, 'wx', 0o600);
    try {
      try {
        writeFileSync(fd, randomBytes(32).toString('base64'));
        fsyncSync(fd);
      } finally {
        closeSync(fd);
      }
      try {
        linkSync(temp, file);
      } catch (error) {
        if (error.code !== 'EEXIST') throw error;
      }
    } finally {
      unlinkSync(temp);
    }
    return readPrivateKey(file);
  } catch {
    // Storage issues disable password sharing only. Never print secrets.
    return undefined;
  }
}
