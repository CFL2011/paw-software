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

test('feed artwork draws the official logo and each card’s portrait at 1080 × 1350', () => {
  const render = vm.runInContext('drawDailyPost', context);
  const logo = {naturalWidth: 512, naturalHeight: 172};
  const portraits = {naturalWidth: 2048, naturalHeight: 1536};
  const {posts} = edition(new Date('2026-12-19T18:30:00Z'), 'gu');
  const collection = vm.runInContext('paw30Posts', context);
  for (const [language, cards] of [['gu', posts], ...['en','hi','gu'].map(code => [code, collection(code)])]) {
    assert.equal(cards.length, 3);
    const crops = new Set();
    for (const [tile, post] of cards.entries()) {
      const images = [];
      const printed = [];
      const graphics = {
        beginPath() {}, roundRect() {}, fill() {}, clip() {},
        fillRect() {}, save() {}, restore() {},
        drawImage(image, ...geometry) { images.push({image, geometry}); },
        measureText(text) { return {width: text.length * 16}; },
        fillText(text) { printed.push(text); },
      };
      const canvas = {getContext: () => graphics};
      render(canvas, post, language, [logo, portraits], tile);
      assert.equal(canvas.width, 1080);
      assert.equal(canvas.height, 1350);
      assert.equal(images[0].image, logo);
      assert.equal(images[1].image, portraits);
      assert.equal(images.length, 2);
      crops.add(images[1].geometry.slice(0, 2).join(','));
      assert.doesNotMatch(printed.join(" "), /રજિસ્ટર|https:|QR/);
      for (const line of [post.scene, post.practice, post.reflection,post.closing]) assert(printed.join(' ').includes(line));
    }
    assert.equal(crops.size, 3);
  }
});

test('portraits rotate on every refresh and on a new IST day without skipping on a language change', () => {
  const select = vm.runInContext('dailyPostPortraitSelection', context);
  const day = '2026-12-23';
  let current = select(day, null);
  const sets = new Set([current.set]);
  for (let i = 0; i < 7; i++) {
    const refreshed = select(day, current, true);
    assert.notEqual(refreshed.set, current.set);
    sets.add(refreshed.set);
    current = refreshed;
  }
  assert.equal(sets.size, 8);
  assert.notEqual(select(day, current, true).set, current.set);
  assert.equal(select(day, current).set, current.set);
  const tomorrow = select('2026-12-24', current);
  assert.notEqual(tomorrow.set, current.set);
  assert.equal(select(tomorrow.date, tomorrow).set, tomorrow.set);
  assert.notEqual(select('2027-01-01', current).set, current.set);
});

test('refresh changes each headline and its supporting copy in all three languages', () => {
  const now = new Date('2026-12-23T15:00:00+05:30');
  const tomorrow = new Date('2026-12-24T00:00:00+05:30');
  for (const language of ['en', 'hi', 'gu']) {
    const setCount = vm.runInContext('dailyPostPortraitSetCount', context);
    const seenQuotes = new Set();
    for (let set = 0; set < setCount; set++) {
      const current = edition(now, language, set);
      const next = (set + 1) % setCount;
      const refreshed = edition(now, language, next);
      const nextDay = edition(tomorrow, language, next);
      assert.equal(refreshed.date, current.date);
      for (const [index, post] of current.posts.entries()) {
        assert(!seenQuotes.has(post.scene));
        seenQuotes.add(post.scene);
        assert.notEqual(post.practice, refreshed.posts[index].practice);
        assert.notEqual(post.reflection, refreshed.posts[index].reflection);
        assert(!nextDay.posts.some(nextPost => nextPost.scene === post.scene));
      }
    }
  }
});

test('each card has a matching topic, two questions and a takeaway with three distinct topics per set',()=>{
 const topics=vm.runInContext('postTopics',context);
 for(const [i,language] of ['en','hi','gu'].entries()){
  for(const topic of topics){
   assert.equal(topic.titles.length,8);
   assert.equal(topic.questions.length,13);
   assert(topic.closing.length>=3);
  }
  const check=posts=>{
   assert.equal(new Set(posts.map(p=>p.heading)).size,3);
   for(const post of posts){
    const topic=topics.find(t=>t.heading[i]===post.heading);
    assert(topic.titles.some(row=>row[i]===post.scene));
    for(const question of [post.practice,post.reflection]){
     assert(topic.questions.some(row=>row[i]===question));
     assert.match(question,/\?$/);
    }
    assert.notEqual(post.practice,post.reflection);
    assert(topic.closing.some(row=>row[i]===post.closing));
   }
  };
  check(vm.runInContext('paw30Posts',context)(language));
  for(let set=0;set<8;set++)check(edition(new Date('2026-12-30T00:00:00Z'),language,set).posts);
 }
});

test('daily video supports playback, seeking and invalid ranges',async()=>{
 const {default:worker}=await import('./worker/index.js');
 const get=range=>worker.fetch(new Request('https://paw.test/paw-reel-v1-0.mp4',{headers:range?{range}:{}}),{});
 const file=await get();
 assert.equal(file.headers.get('content-type'),'video/mp4');
 assert.equal((await get('bytes=99999999-')).status,416);
 const chunk=await get('bytes=4-7');
 assert.equal(chunk.status,206);
 assert.equal(await chunk.text(),'ftyp');
});

test('two reels change at IST midnight and all 14 play in a week',async()=>{
 const {default:worker}=await import('./worker/index.js');
 const reels=vm.runInContext('dailyReels',context);
 const date=vm.runInContext('dailyPostDate',context);
 const start=Date.parse('2026-12-30T00:00:00+05:30');
 const seen=new Set();
 for(let i=0;i<7;i++){
  const time=start+i*86400000;
  const pair=reels(date(new Date(time)));
  assert.equal(pair.length,2);
  assert.deepEqual(pair,reels(date(new Date(time+86399999))));
  for(const src of pair){
   assert(!seen.has(src));seen.add(src);
   const r=await worker.fetch(new Request('https://paw.test'+src,{headers:{Range:'bytes=4-7'}}),{});
   assert.equal(await r.text(),'ftyp');
  }
 }
 assert.equal(seen.size,14);
});
