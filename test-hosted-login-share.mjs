import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {once} from 'node:events';
import {mkdtempSync, rmSync} from 'node:fs';
import {request} from 'node:http';
import {createServer} from 'node:net';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

test('hosted Owner can share a batch password with a member added later, including after restart', async () => {
  const host = 'paw.example.test', origin = 'https://' + host;
  const credentials = {email: 'owner@example.test', password: randomBytes(24).toString('hex')};
  const token = randomBytes(24).toString('hex');
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const {port} = probe.address();
  await new Promise(resolve => probe.close(resolve));

  const dir = mkdtempSync(join(tmpdir(), 'paw-login-share-'));
  let server, ownerCookie;
  async function start() {
    // A normal hosted deployment has no manually provisioned share key.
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
  async function call(path, data, {batch = 'main', cookie = ownerCookie, status = 200, headers = {}} = {}) {
    const body = data && Buffer.from(JSON.stringify(data));
    const response = await new Promise((resolve, reject) => {
      const req = request({
        hostname: '127.0.0.1', port, path, agent: false, method: body ? 'POST' : 'GET',
        headers: {host, 'X-Paw-Batch': batch, ...(cookie && {Cookie:cookie}), ...(body && {
          Origin: origin, 'Content-Length': body.length, 'Content-Type': 'application/json',
        }), ...headers},
      }, resolve);
      req.on('error', reject);
      req.end(body);
    });
    let text = '';
    for await (const chunk of response) text += chunk;
    assert.equal(response.statusCode, status, path + ' ' + (data?.action || '') + ' returned ' + response.statusCode);
    return {data: status === 200 ? JSON.parse(text) : null, headers:response.headers,
      cookie:response.headers['set-cookie']?.[0]?.split(';')[0]};
  }
  const state = async batch => (await call('/api/state', null, {batch})).data;
  const save = async (batch, action, fields) =>
    (await call('/api/action', {action, revision:(await state(batch)).revision, ...fields}, {batch})).data;

  try {
    await start();
    await call('/api/hosted-owner-setup', credentials, {headers:{'X-PAW-Setup-Token': token}});
    ownerCookie = (await call('/api/owner-auth/login', credentials)).cookie;
    const rolePasswords = Object.fromEntries(['member','leader','head'].map(role => [role,randomBytes(16).toString('hex')]));
    const {createdBatchId: batch} = await save('main', 'batchCreate', {
      name:'PAW Login Share', copyTeam:false, rolePasswords,
      schedule:{workshop:{start:'2027-02-13',end:'2027-02-19'},mission:{start:'2027-01-09',end:'2027-01-26'},
        during:{start:'2027-02-06',end:'2027-02-22'}},
    });
    assert.ok(batch);
    await save('main', 'setBatchMemberAccess', {id:batch, active:true});
    await save(batch, 'teamLock', {team:'mission', locked:false});
    await save(batch, 'teamRoster', {team:'mission', reviewed:true, rows:[
      {ref:'lead', role:'leader', name:'Test Leader', region:'india'},
      {ref:'call', role:'member', name:'Test Member', region:'india', leader:'lead'},
    ]});
    const {users} = await state(batch);
    const member = users.find(person => person.role === 'member');
    assert.ok(member?.leader && users.some(person => person.role === 'leader' && person.id === member.leader));
    const identity = {memberId:member.id, email:'member@example.test'};
    await call('/api/member-accounts', {action:'save', ...identity}, {batch});
    const share = {action:'share-password', ...identity};
    async function readShare() {
      const {data} = await call('/api/member-accounts', null, {batch});
      assert.ok(data.rolePasswordsConfigured.member);
      const publicData = JSON.stringify([data, await state(batch)]);
      assert.ok(!Object.values(rolePasswords).some(password => publicData.includes(password)));
      const result = await call('/api/member-accounts', share, {batch});
      assert.equal(result.headers['cache-control'], 'no-store');
      assert.ok(result.data.password === rolePasswords.member, 'Share must return only the saved member password');
      return result.data.password;
    }
    await readShare();
    await stop();
    await start();
    const password = await readShare();
    const login = {username:identity.email, password, role:'member', batch};
    const {cookie} = await call('/api/member-auth/login', login, {cookie:null});
    assert.ok(cookie);
    const signedIn = (await call('/api/state', null, {cookie, batch})).data;
    assert.equal(signedIn.me.id, member.id);
    assert.equal(signedIn.batchId, batch);
    await call('/api/member-accounts', share, {cookie, batch, status:403});
    await call('/api/member-accounts', share, {batch:'main', status:404});
    await call('/api/member-accounts', {...share, email:'wrong@example.test'}, {batch, status:409});
    await call('/api/member-auth/login', {...login, role:'leader'}, {cookie:null, status:401});
    await call('/api/member-auth/login', {...login, batch:'main'}, {cookie:null, status:401});

    // Reproduce both legacy database shapes without touching any real account.
    const enable = {action:'enable-role-sharing', ...identity, role:'member', mode:'verify', password};
    await call('/api/member-accounts', enable, {cookie,batch,status:403});
    for(const shape of ['hashOnly','setupOnly']){
      await stop();
      const db = new DatabaseSync(join(dir,'paw.sqlite'));
      const root = JSON.parse(db.prepare("SELECT value FROM app_state WHERE id='main'").get().value);
      const target = root.batches[batch];
      delete target.roleLoginPasswords.member.share;
      if(shape==='setupOnly'){
        target.roleSetupPasswords = {member:target.roleLoginPasswords.member};
        delete target.roleLoginPasswords.member;
      }
      db.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main'").run(JSON.stringify(root));
      db.close();
      await start();
      const before=(await call('/api/member-accounts',share,{batch})).data;
      assert.equal(before.configured,shape==='hashOnly');
      assert.equal(before.password,null);
      assert.equal(before.canStore,true);
      const request={...enable,mode:shape==='hashOnly'?'verify':'set'};
      if(shape==='setupOnly'){
        await call('/api/member-accounts',request,{batch,status:400});
        request.confirmRoleChange=true;
        await call('/api/member-accounts',{...request,password:rolePasswords.head},{batch,status:400});
      }else{
        await call('/api/member-accounts',{...request,password:'not-the-current-password'},{batch,status:400});
      }
      await call('/api/member-accounts',{...request,role:'head'},{batch,status:409});
      await call('/api/member-accounts',request,{batch});
      await readShare();
      await call('/api/member-auth/login', login, {cookie:null});
    }
  } finally {
    await stop();
    rmSync(dir, {recursive:true, force:true});
  }
});
