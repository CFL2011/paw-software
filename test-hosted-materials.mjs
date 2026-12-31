import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync, rmSync} from 'node:fs';
import {request} from 'node:http';
import {createServer} from 'node:net';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

test('hosted Materials remains unavailable after restart, while assignment settings remain accessible', async () => {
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

    for(let pass=0;pass<2;pass++){
      if(pass){await stop();await start()}
      await call(begin,file,404);
      await call('/api/workshop-file?batch=main&id=retired',undefined,404);
      const config=await call('/api/workshop-admin');
      assert(!('materialUpload' in config||'files' in config));
      assert(Array.isArray(config.settings));
    }
  } finally {
    await stop();
    rmSync(dir, {recursive: true, force: true});
  }
});
