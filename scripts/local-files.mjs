// Keep the original local_files rows intact. Each large file is stored in
// bounded rows so a normal SQLite snapshot also backs up its contents.
import { statfsSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';

const partSize = 4 * 1024 ** 2;
const staleAfter = 24 * 60 * 60 * 1000;

function fail(message, status = 400) {
  throw Object.assign(new Error(message), { status });
}

export function createLocalFiles(db, directory) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS local_files (key TEXT PRIMARY KEY, body BLOB NOT NULL, uploaded TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS local_uploads (
      id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, size INTEGER NOT NULL,
      metadata TEXT NOT NULL, touched INTEGER NOT NULL, uploaded TEXT
    );
    CREATE TABLE IF NOT EXISTS local_parts (
      upload TEXT NOT NULL REFERENCES local_uploads(id) ON DELETE CASCADE,
      number INTEGER NOT NULL, etag TEXT NOT NULL, body BLOB NOT NULL,
      PRIMARY KEY (upload, number)
    );
    CREATE INDEX IF NOT EXISTS local_pending ON local_uploads(touched) WHERE uploaded IS NULL;
  `);

  // No await inside a transaction. Concurrent retries cannot replace a part
  // between checking its digest and publishing the completed object.
  function write(work) {
    try {
      db.exec('BEGIN IMMEDIATE');
      const result = work();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      if (db.isTransaction) db.exec('ROLLBACK');
      if (error.errcode === 13) fail('Storage is full. Free up server space and retry.', 507);
      throw error;
    }
  }

  const finished = key => db.prepare('SELECT * FROM local_uploads WHERE key=? AND uploaded IS NOT NULL').get(key);
  const info = row => ({ ...JSON.parse(row.metadata), size: row.size });
  // Preserve working space for calls and registrations on the shared volume.
  function checkSpace(bytes) {
    if (!directory) return;
    const {bavail, bsize} = statfsSync(directory);
    if (bavail * bsize < 128 * 1024 ** 2 + 2 * bytes)
      fail('Server storage is low. Free up space before uploading.', 507);
  }

  function expireUploads() {
    const cutoff = Date.now() - staleAfter;
    db.prepare('DELETE FROM local_uploads WHERE uploaded IS NULL AND touched < ?').run(cutoff);
    // A crash between completing an object and saving its workshop_files
    // record must not leave the unlinked bytes in the database forever.
    db.prepare(`DELETE FROM local_uploads WHERE uploaded IS NOT NULL AND uploaded < ?
      AND key NOT IN (SELECT object_key FROM workshop_files)`).run(new Date(cutoff).toISOString());
  }

  function resumeMultipartUpload(key, uploadId) {
    function find() {
      const row = db.prepare('SELECT * FROM local_uploads WHERE id=? AND key=?').get(uploadId, key);
      if (!row) fail('Upload not found or expired. Select the file and retry.', 404);
      return row;
    }

    return {
      async uploadPart(partNumber, data) {
        checkSpace(data.byteLength);
        const bytes = new Uint8Array(data);
        const etag = createHash('sha256').update(bytes).digest('hex');
        return write(() => {
          const row = find();
          if (row.uploaded) fail('Upload already completed.', 409);
          const remaining = row.size - (partNumber - 1) * partSize;
          if (!Number.isSafeInteger(partNumber) || partNumber < 1 || remaining <= 0 ||
              bytes.length !== Math.min(partSize, remaining)) fail('Incorrect upload part size.');
          const previous = db.prepare('SELECT etag FROM local_parts WHERE upload=? AND number=?').get(uploadId, partNumber);
          if (previous && previous.etag !== etag) fail('Upload part changed. Please restart the upload.', 409);
          if (!previous) db.prepare('INSERT INTO local_parts VALUES (?,?,?,?)').run(uploadId, partNumber, etag, bytes);
          db.prepare('UPDATE local_uploads SET touched=? WHERE id=?').run(Date.now(), uploadId);
          return { partNumber, etag };
        });
      },
      async complete(parts) {
        return write(() => {
          const row = find();
          const stored = db.prepare('SELECT number,etag,length(body) AS bytes FROM local_parts WHERE upload=? ORDER BY number').all(uploadId);
          if (stored.length !== Math.ceil(row.size / partSize) || stored.length !== parts.length ||
              stored.some(({number,etag}, i) => number !== i + 1 || parts[i]?.partNumber !== number || parts[i]?.etag !== etag) ||
              stored.reduce((sum, part) => sum + part.bytes, 0) !== row.size) fail('Upload parts are incomplete or changed.');
          if (!row.uploaded) db.prepare('UPDATE local_uploads SET uploaded=? WHERE id=?').run(new Date().toISOString(), uploadId);
          return info(row);
        });
      },
      async abort() {
        db.prepare('DELETE FROM local_uploads WHERE id=? AND key=? AND uploaded IS NULL').run(uploadId, key);
      },
    };
  }

  return {
    partSize,
    async createMultipartUpload(key, metadata) {
      const size = Number(metadata.customMetadata.size);
      if (!Number.isSafeInteger(size) || size < 1 || size > 4 * 1024 ** 3) fail('Invalid file size.');
      const uploadId = randomUUID();
      expireUploads();
      return write(() => {
        if (key.startsWith('submission/')) {
          const prefix = key.slice(0, key.lastIndexOf('/') + 1);
          const pending = db.prepare('SELECT count(*) AS n FROM local_uploads WHERE uploaded IS NULL AND instr(key,?)=1').get(prefix);
          if (pending.n >= 8) fail('Finish pending notebook uploads before adding more.', 409);
        }
        db.prepare('INSERT INTO local_uploads (id,key,size,metadata,touched) VALUES (?,?,?,?,?)')
          .run(uploadId, key, size, JSON.stringify(metadata), Date.now());
        return { uploadId };
      });
    },
    resumeMultipartUpload,
    async put(key, data) {
      checkSpace(data.byteLength);
      write(() => db.prepare('INSERT OR REPLACE INTO local_files VALUES (?,?,?)')
        .run(key, new Uint8Array(data), new Date().toISOString()));
    },
    async head(key) {
      const row = finished(key);
      return row ? info(row) : db.prepare('SELECT length(body) AS size FROM local_files WHERE key=?').get(key) ?? null;
    },
    async get(key, { range } = {}) {
      const row = finished(key);
      if (!row) return db.prepare('SELECT body FROM local_files WHERE key=?').get(key) ?? null;
      // Read only the requested bytes. Notebook verification reads a 16-byte
      // prefix, and browser downloads apply backpressure between parts.
      let offset = range?.offset ?? 0;
      const end = Math.min(row.size, offset + (range?.length ?? row.size));
      const read = db.prepare('SELECT substr(body,?,?) AS bytes FROM local_parts WHERE upload=? AND number=?');
      const body = new ReadableStream({
        pull(controller) {
          if (offset >= end) return controller.close();
          const start = offset % partSize;
          const count = Math.min(partSize - start, end - offset);
          const part = read.get(start + 1, count, row.id, Math.floor(offset / partSize) + 1);
          if (part?.bytes.length !== count) throw Error('File part unavailable.');
          offset += count;
          controller.enqueue(part.bytes);
          if (offset === end) controller.close();
        },
      }, { highWaterMark: 0 });
      return { ...info(row), body, arrayBuffer: () => new Response(body).arrayBuffer() };
    },
    async delete(keys) {
      write(() => {
        for (const key of Array.isArray(keys) ? keys : [keys]) {
          db.prepare('DELETE FROM local_files WHERE key=?').run(key);
          db.prepare('DELETE FROM local_uploads WHERE key=?').run(key);
        }
      });
    },
    async list({ limit = 500, cursor = '' } = {}) {
      const entries = db.prepare(`
        SELECT key,length(body) AS size,uploaded FROM local_files WHERE key>?
        UNION ALL SELECT key,size,uploaded FROM local_uploads WHERE key>? AND uploaded IS NOT NULL
        ORDER BY key LIMIT ?
      `).all(cursor, cursor, limit + 1);
      const objects = entries.slice(0, limit);
      return { objects, truncated: entries.length > limit, cursor: objects.at(-1)?.key };
    },
  };
}
