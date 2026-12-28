import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync, rmSync} from 'node:fs';
import {request} from 'node:http';
import {createServer} from 'node:net';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

test('hosted Materials supports private, retryable uploads over 25 MiB and native downloads after restart', async () => {
  const host = 'paw.example.test', origin = 'https://' + host;
  const credentials = {email: 'owner@example.test', password: 'Synthetic owner password only 123'};
  const token = 'synthetic-setup-token-0123456789abcdef';
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const {port} = probe.address();
  await new Promise(resolve => probe.close(resolve));

  const dir = mkdtempSync(join(tmpdir(), 'paw-materials-'));
  let server, cookie;
  async function start() {
    server = spawn(process.execPath, ['scripts/hosted.mjs'], {
      env: {PORT: String(port), PAW_DATA_DIR: dir, PAW_PUBLIC_ORIGIN: origin,
        PAW_OWNER_EMAIL: credentials.email, PAW_SETUP_TOKEN: token},
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    await Promise.race([
      once(server.stdout, 'data', {signal: AbortSignal.timeout(20000)}),
      once(server, 'exit').then(() => { throw Error('Hosted startup failed'); }),
    ]);
  }
  async function stop() {
    if (server?.exitCode === null && server.signalCode === null) {
      server.kill();
      await once(server, 'exit');
    }
  }
  async function call(path, data, expected = 200, headers = {}, download) {
    const binary = Buffer.isBuffer(data);
    const body = binary ? data : data === undefined ? undefined : Buffer.from(JSON.stringify(data));
    const res = await new Promise((resolve, reject) => {
      const req = request({
        hostname: '127.0.0.1', port, path, agent: false, method: body ? 'POST' : 'GET',
        headers: {host, ...(cookie && {Cookie: cookie}), ...(body && {
          Origin: origin, 'Content-Length': body.length,
          'Content-Type': binary ? 'application/octet-stream' : 'application/json',
        }), ...headers},
      }, resolve);
      req.on('error', reject);
      req.end(body);
    });
    assert.equal(res.statusCode, expected, path + ' returned ' + res.statusCode);
    if (download) {
      assert.equal(Number(res.headers['content-length']), download.length);
      assert.equal(res.headers['content-type'], file.mime);
      assert.equal(res.headers['content-disposition'], "attachment; filename*=UTF-8''" + encodeURIComponent(file.name));
      let offset = 0;
      for await (const chunk of res) {
        assert.ok(chunk.equals(download.subarray(offset, offset + chunk.length)), 'Mismatched byte range at ' + offset);
        offset += chunk.length;
      }
      assert.equal(offset, download.length);
      return;
    }
    let text = '';
    for await (const chunk of res) text += chunk;
    if (path === '/api/owner-auth/login') cookie = res.headers['set-cookie'][0].split(';')[0];
    if (expected === 200) return JSON.parse(text);
  }

  const file = {name: 'Workshop S-1.pptx', size: 26 * 1024 ** 2 + 123,
    mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
  const begin = '/api/workshop-upload?action=start';
  const action = ({id, uploadId}, name) => '/api/workshop-upload?' + new URLSearchParams({id, uploadId, action: name});
  const list = async () => (await call('/api/workshop-admin')).files;
  try {
    await start();
    await call(begin, file, 401);
    await call('/api/hosted-owner-setup', credentials, 200, {'X-PAW-Setup-Token': token});
    await call('/api/owner-auth/login', credentials);
    await call(begin, file, 403, {Origin: 'https://other.example.test'});

    const limit = 4 * 1024 ** 3;
    const limits = (await call('/api/workshop-admin')).materialUpload;
    assert.equal(limits.maxSize,limit);
    await call(begin, {...file, name:'bad.txt', mime:'text/plain'}, 400);
    await call(begin, {...file, size: limit + 1}, 400);
    const boundary = await call(begin, {...file, size: limit});
    await call(action(boundary, 'abort'), {});
    assert.deepEqual(await list(), []);

    const upload = await call(begin, {...file, mime:'application/octet-stream'});
    assert.equal(upload.chunkSize,limits.chunkSize);
    assert.ok(Number.isSafeInteger(upload.chunkSize) && upload.chunkSize > 0 && upload.chunkSize < file.size);
    const bytes = Buffer.alloc(file.size, 'synthetic material payload');
    bytes.write('PK\x03\x04');
    const parts = [];
    for (let offset = 0; offset < bytes.length; offset += upload.chunkSize) {
      const chunk = bytes.subarray(offset, offset + upload.chunkSize);
      const url = action(upload, 'part') + '&part=' + (parts.length + 1);
      const part = await call(url, chunk);
      if (!offset) {
        assert.deepEqual(await call(url, chunk), part);
        assert.deepEqual(await list(), []);
      }
      parts.push(part);
    }
    const finish = () => call(action(upload, 'complete'), {parts});
    assert.equal((await finish()).id, upload.id);
    assert.equal((await finish()).id, upload.id);

    await stop();
    await start();
    const files = await list();
    assert.equal(files.length, 1);
    assert.equal(files[0].id, upload.id);
    assert.equal(files[0].size, file.size);
    assert.equal(files[0].name, file.name);
    const url = '/api/workshop-file?batch=main&id=' + encodeURIComponent(upload.id);
    await call(url, undefined, 401, {Cookie: ''});
    await call(url, undefined, 200, {}, bytes);
  } finally {
    await stop();
    rmSync(dir, {recursive: true, force: true});
  }
});
