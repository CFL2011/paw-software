import assert from 'node:assert/strict';
import {assignmentLanguageCodes, assignmentTemplates, tallyPersonalityProfile} from './worker/workshop-system.js';

const templates=assignmentTemplates({});
const profile=templates.find(x=>x.id===1);
assert.deepEqual(assignmentLanguageCodes(1),['gu','en','hi','mr']);
assert.deepEqual(assignmentLanguageCodes(2),['hi','en']);
assert.deepEqual(assignmentLanguageCodes(3),['hi','en']);
assert.deepEqual(assignmentLanguageCodes(4),['hi','en']);

for(const language of assignmentLanguageCodes(1)){
  const questions=profile.content[language].questions;
  assert.equal(questions.length,40,`${language}: Assignment 1 must have 40 questions`);
  assert.equal(questions.filter(q=>q.section==='strength').length,20,`${language}: 20 strengths`);
  assert.equal(questions.filter(q=>q.section==='weakness').length,20,`${language}: 20 weaknesses`);
  assert(questions.every(q=>q.options.length===4),`${language}: every question must have 4 options`);
}

const english=profile.content.en.questions;
for(const language of ['gu','hi','mr']){
  const translated=profile.content[language].questions;
  assert.deepEqual(translated.map(q=>q.id),english.map(q=>q.id),`${language}: question IDs changed`);
  assert.deepEqual(translated.map(q=>q.section),english.map(q=>q.section),`${language}: question sections changed`);
  assert.deepEqual(translated.map(q=>q.options.map(o=>o.category)),english.map(q=>q.options.map(o=>o.category)),`${language}: option order/category changed`);
}

const scores={};
for(const language of assignmentLanguageCodes(1)){
  const answers=Object.fromEntries(profile.content[language].questions.map((q,index)=>[q.id,index%4]));
  scores[language]=tallyPersonalityProfile(profile.content[language].questions,answers);
}
assert.deepEqual(scores.gu,scores.en);
assert.deepEqual(scores.hi,scores.en);
assert.deepEqual(scores.mr,scores.en);

for(const id of [2,3,4]){
  const assignment=templates.find(x=>x.id===id);
  assert.deepEqual(Object.keys(assignment.content).sort(),['en','hi'],`Assignment ${id}: only Hindi and English`);
  assert(assignment.content.hi.questions.length>0);
  assert(assignment.content.en.questions.length>0);
}

console.log('Passed: Assignment 1 four-language option alignment and identical same-index scores; Assignments 2–4 Hindi/English-only content.');
