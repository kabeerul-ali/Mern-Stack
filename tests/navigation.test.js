import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCatalog } from '../server/content-model.mjs';
import { tracker, revision } from './fixtures/mock-tracker.js';
import { defaultSelection, resolveSelection, parseHash, toHash, subjectSelection, stepSelection, selectionForPath } from '../src/navigation.js';
const catalog = makeCatalog(tracker,revision);
test('catalog maps all mock topics and 16 subjects', () => {
  assert.equal(catalog.subjects.length,16);
  assert.equal(catalog.subjects.reduce((sum,s)=>sum+s.topics.length,0),48);
});
test('default and invalid routes use the first topic', () => {
  assert.deepEqual(defaultSelection(catalog),{subject:'web-foundations',topic:'01',view:'notes'});
  assert.deepEqual(resolveSelection(catalog,{subject:'bad',topic:'100'}),defaultSelection(catalog));
  assert.deepEqual(resolveSelection(catalog,{subject:'css',topic:'999'}),subjectSelection(catalog,'css'));
});
test('every topic route and both boundary states are correct', () => {
  for (const subject of catalog.subjects) {
    assert.equal(subjectSelection(catalog,subject.id).topic,subject.topics[0].id);
    subject.topics.forEach((topic,i)=>{
      const a={subject:subject.id,topic:topic.id,view:'notes'};
      assert.deepEqual(resolveSelection(catalog,parseHash(toHash(a))),a);
      assert.deepEqual(stepSelection(catalog,a,-1),i===0?null:{...a,topic:subject.topics[i-1].id});
      assert.deepEqual(stepSelection(catalog,a,1),i===subject.topics.length-1?null:{...a,topic:subject.topics[i+1].id});
      assert.deepEqual(selectionForPath(catalog,topic.notes[0],a),a);
      assert.deepEqual(selectionForPath(catalog,topic.qa[0],a),{...a,view:'qa'});
    });
  }
});
