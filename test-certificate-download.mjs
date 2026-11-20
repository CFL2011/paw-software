import assert from 'node:assert/strict';
import vm from 'node:vm';
import { test } from 'node:test';
import { teamUI } from './worker/team-ui.js';

test('only completed During participants can download a certificate with saved assets', async () => {
  const panel = { innerHTML: '' };
  const button = { isConnected: true };
  const text = [];
  const files = [];
  const link = { click() { files.push(this.download); } };
  const canvas = {
    getContext: () => ({ drawImage() {}, fillText(value) { text.push(value); } }),
    toBlob(callback, type) {
      assert.equal(type, 'image/png');
      callback(new Blob(['test'], { type }));
    },
  };
  const fetched = [];
  const context = vm.createContext({
    D: { contacts: [
      { name: 'મિતલ પટેલ', team: 'during', assignments: [true, true, true, true] },
      { name: 'Pending', team: 'during', assignments: [true, false, true, true] },
      { name: 'Mission only', team: 'mission', assignments: [true, true, true, true] },
    ] },
    activeBatch: 'batch-one', previewRole: null, owner: () => true, esc: x => x,
    $: id => ({ certificateDownload: panel, downloadParticipantCertificate: button, certificateParticipant: { value: '0' } })[id],
    document: { createElement: tag => tag === 'canvas' ? canvas : link },
    fetch: async (url, options) => {
      assert.equal(options.headers['X-Paw-Batch'], 'batch-one');
      fetched.push(url);
      return { ok: true, blob: async () => new Blob() };
    },
    createImageBitmap: async () => ({ width: 1000, height: 700, close() {} }),
    URL, setTimeout: callback => callback(), toast: message => assert.fail(message),
  });
  vm.runInContext(teamUI, context);
  vm.runInContext(`savedCertificateSetup={
    setup:{templates:{participant:'blank'}, facilitatorIds:['f1']},
    workshopDates:['2027-02-13','','','2027-02-19'],
    facilitators:[{id:'f1',name:'Facilitator One',signature:'signature'}]
  }; renderParticipantCertificateDownload();`, context);
  assert.match(panel.innerHTML, /મિતલ પટેલ/);
  assert.doesNotMatch(panel.innerHTML, /Pending|Mission only/);
  await button.onclick({ currentTarget: button });
  assert.deepEqual(text, ['મિતલ પટેલ', '13 Feb 2027 – 19 Feb 2027', 'Facilitator One']);
  assert.deepEqual(fetched, ['/api/certificate-file?id=blank', '/api/certificate-file?id=signature']);
  assert.deepEqual(files, ['PAW-certificate-મિતલ-પટેલ.png']);
  assert.equal(button.disabled, false);
});
