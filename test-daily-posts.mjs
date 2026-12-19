import assert from 'node:assert/strict';
import { test } from 'node:test';
import vm from 'node:vm';
import { dailyPostsUI } from './worker/daily-posts.js';

const context = vm.createContext({});
vm.runInContext(dailyPostsUI, context);
const edition = vm.runInContext('dailyPostEdition', context);

test('daily posts change at midnight India time and stay consistent within the day', () => {
  const before = edition(new Date('2026-12-19T18:29:59Z'), 'en');
  const after = edition(new Date('2026-12-19T18:30:00Z'), 'en');

  assert.equal(before.date, '2026-12-19');
  assert.equal(after.date, '2026-12-20');
  assert.notDeepEqual(before.posts, after.posts);
  assert.deepEqual(after, edition(new Date('2026-12-20T10:00:00Z'), 'en'));
  const hindi = edition(new Date('2026-12-20T10:00:00Z'), 'hi');
  assert.deepEqual(after.posts.map(post => post.id), hindi.posts.map(post => post.id));
  assert.match(hindi.posts[0].practice, /[\u0900-\u097f]/);
  const gujarati = edition(new Date('2026-12-20T10:00:00Z'), 'gu');
  assert.deepEqual(after.posts.map(post => post.id), gujarati.posts.map(post => post.id));
  for (const {scene, practice, heading, reflection} of gujarati.posts) {
    for (const text of [scene, practice, heading, reflection]) assert.match(text, /[\u0a80-\u0aff]/);
  }
});

test('the edition never reissues a card or full caption', () => {
  const start = Date.UTC(2026, 0, 1);
  const dayLength = 86400000;
  const ids = new Set();
  const captions = { en: new Set(), hi: new Set(), gu: new Set() };

  for (let day = 0; day < 1536; day++) {
    const time = new Date(start + day * dayLength);
    for (const language of Object.keys(captions)) {
      const {posts} = edition(time, language);
      assert.equal(posts.length, 3);
      assert.equal(new Set(posts.map(post => post.scene)).size, 3);
      assert.equal(new Set(posts.map(post => post.practice)).size, 3);
      assert.equal(new Set(posts.map(post => post.layout)).size, 3);
      for (const post of posts) {
        if (language === 'en') {
          assert(!ids.has(post.id));
          ids.add(post.id);
        }
        const caption = [post.scene, post.practice, post.reflection].join('\n');
        assert(!captions[language].has(caption));
        captions[language].add(caption);
      }
    }
  }
  assert.equal(ids.size, 4608);
  assert.equal(edition(new Date(start + 1536 * dayLength), 'en').posts.length, 0);
});
