import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeCatalog} from '../src/content-model.js';
import {makeQuizIndex, validateQuiz, quizScore, restoreAttempt, emptyAttempt} from '../src/quiz-model.js';
import {createGitHubContent} from '../src/github-content.js';
import {resolveSelection, parseHash, toHash, stepSelection, selectionForPath} from '../src/navigation.js';
import {tracker, revision, sampleHtml} from './fixtures/mock-tracker.js';

function fixture(withDSA = false) {
  // Two distinct roadmap topics can deliberately share their HTML documents.
  const source=structuredClone(tracker);
  source.phases[1].topics[1].notes=source.phases[1].topics[0].notes;
  source.phases[1].topics[1].qa=source.phases[1].topics[0].qa;
  if(withDSA) {
    source.phases.push({phase:16,name:'DSA JavaScript',projectGuide:'DSA-JavaScript/ROADMAP.html',topics:Array.from({length:128},(_,i)=>{
      const id=String(i+1).padStart(2,'0');
      return {number:i+1,topic:'DSA '+(i+1),module:'Algorithms',status:'notes-ready',notes:['DSA-JavaScript/'+id+'-fixture.html'],qa:['DSA-JavaScript/qa/'+id+'-fixture.html']};
    })});
    source.counts.roadmapTopics+=128;
  }
  const catalog=makeCatalog(source,revision);
  const topics=source.phases.flatMap(phase=>phase.topics.map(t=>{
    const dir=t.notes[0].split('/')[0];
    const topicId=String(t.number).padStart(2,'0');
    return {id:dir+'/'+topicId,subject:dir,phase:phase.phase,topicNumber:t.number,title:t.topic,
      path:dir+'/quiz/'+topicId+'-fixture.json',questionCount:20,lessonPaths:t.notes,qaPaths:t.qa};
  }));
  const manifest={schemaVersion:1,questionsPerTopic:20,topics,topicCount:topics.length,questionCount:20*topics.length};
  function bank(entry) {
    const {path,...data}=entry;
    return {schemaVersion:1,...data,questions:Array.from({length:20},(_,i)=>({
      id:entry.id+'/'+String(i+1).padStart(2,'0'),prompt:'Question '+(i+1),options:['One','Two','Three','Four'],
      answerIndex:i%4,explanation:'Explanation',difficulty:'beginner',kind:'concept',
      source:{path:entry.lessonPaths[0],section:'Section',evidence:'Evidence'},
    }))};
  }
  return {source,catalog,manifest,bank};
}
test('quiz route round trips, project route stays supported, next/previous topic goes to lesson',()=>{
  const {catalog}=fixture();
  const selection={subject:'html',topic:'02',view:'quiz'};
  assert.deepEqual(resolveSelection(catalog,parseHash(toHash(selection))),selection);
  assert.deepEqual(stepSelection(catalog,selection,1),{subject:'html',topic:'03',view:'notes'});
  assert.deepEqual(resolveSelection(catalog,{...selection,view:'project'}),{...selection,view:'project'});
});
test('exact quiz index distinguishes shared lesson paths',()=>{
  const {catalog,manifest,bank}=fixture();
  const index=makeQuizIndex(manifest,catalog);
  assert.equal(index.size,48);
  const a=index.get('html/01'),b=index.get('html/02');
  assert.deepEqual(a.lessonPaths,b.lessonPaths);
  assert.notEqual(a.path,b.path);
  assert.equal(validateQuiz(bank(b),b).id,'Phase-1/02');
  assert.throws(()=>validateQuiz(bank(a),b));
});
test('manifest rejects missing topics, duplicate paths, traversal and mismatched titles',()=>{
  const {catalog,manifest}=fixture();
  for(const edit of [
    m=>m.topics.pop(),
    m=>m.topics[1].path=m.topics[0].path,
    m=>m.topics[0].path='Phase-0/quiz/../01-fixture.json',
    m=>m.topics[0].title='Different title',
    m=>m.topics[0].topicNumber=9
  ]){
    const invalid=structuredClone(manifest);edit(invalid);
    assert.throws(()=>makeQuizIndex(invalid,catalog));
  }
});
test('quiz rejects malformed questions, duplicate IDs, answer bounds, wrong source and incomplete banks',()=>{
  const {manifest,bank}=fixture();
  const entry=manifest.topics[0];
  for(const edit of [
    b=>b.questions.pop(),
    b=>b.questions[0].answerIndex=4,
    b=>b.questions[0].options=['a','a','b','c'],
    b=>b.questions[1].id=b.questions[0].id,
    b=>b.questions[0].source.path='Other.html',
    b=>b.questions[0].explanation='',
    b=>b.questions[0].code=123
  ]){
    const invalid=bank(entry); edit(invalid);
    assert.throws(()=>validateQuiz(invalid,entry));
  }
});
test('score, empty attempt and session restore are consistent',()=>{
  const {manifest,bank}=fixture();
  const quiz=bank(manifest.topics[0]);
  const correct=quiz.questions.map(q=>q.answerIndex);
  const mixed=correct.map((answer,i)=>i<5?(answer+1)%4:answer);
  assert.deepEqual(quizScore(quiz,mixed),{correct:15,incorrect:5,answered:20,total:20,percent:75});
  assert.deepEqual(restoreAttempt(quiz,{index:80,answers:[null],submitted:true}),emptyAttempt(quiz));
  assert.equal(restoreAttempt(quiz,{index:2,answers:correct,submitted:true}).submitted,true);
  assert.equal(restoreAttempt(quiz,{index:3,answers:correct.map((a,i)=>i===0?null:a),submitted:true}).submitted,false);
});
test('GitHub fetches quiz manifest lazily, pins revision, caches and coalesces, rejects unlisted topics',async()=>{
  const {source,manifest,bank}=fixture();
  const urls=[];
  const service=createGitHubContent({fetchImpl:async url=>{
    urls.push(url);
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:revision}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return Response.json(source);
    if(url.includes('QUIZ-MANIFEST.json'))return Response.json(manifest);
    const path=decodeURIComponent(new URL(url).pathname.split('/contents/')[1]);
    if(path.endsWith('.html'))return new Response(sampleHtml);
    const entry=manifest.topics.find(t=>t.path===path);
    return entry?Response.json(bank(entry)):new Response('',{status:404});
  }});
  const catalog=await service.getCatalog();
  assert.equal(urls.length,2);
  const [a,b,c]=await Promise.all([service.getQuiz('html','01',revision),service.getQuiz('html','01',revision),service.getQuiz('html','02',revision)]);
  assert.equal(a.id,b.id);assert.notEqual(a.id,c.id);
  assert.equal(urls.filter(u=>u.includes('QUIZ-MANIFEST')).length,1);
  assert.equal(urls.filter(u=>u.includes('/quiz/')).length,2);
  assert.ok(urls.filter(u=>u.includes('/contents/')).every(u=>u.endsWith('ref='+revision)));
  await service.getQuiz('html','01',revision);
  assert.equal(urls.length,5);
  await assert.rejects(service.getQuiz('html','99',revision),{status:404});
  await assert.rejects(service.getQuiz('../','01',revision),{status:400});
  await assert.rejects(service.getQuiz('html','01','main'),{status:400});
  await assert.rejects(service.getQuiz('html','01','b'.repeat(40)),{status:409});
  assert.equal(await service.getLesson(catalog.subjects[0].topics[0].notes[0],revision),sampleHtml);
});
test('quiz fetch failure is retryable without breaking lessons',async()=>{
  const {source,manifest,bank}=fixture();
  let failed=true;
  const service=createGitHubContent({fetchImpl:async url=>{
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:revision}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return Response.json(source);
    if(url.includes('QUIZ-MANIFEST.json'))return failed?new Response('',{status:503}):Response.json(manifest);
    const path=decodeURIComponent(new URL(url).pathname.split('/contents/')[1]);
    if(path.endsWith('.html'))return new Response(sampleHtml);
    return Response.json(bank(manifest.topics.find(t=>t.path===path)));
  }});
  const catalog=await service.getCatalog();
  await assert.rejects(service.getQuiz('html','01',revision),{status:502});
  assert.equal(await service.getLesson(catalog.subjects[0].topics[0].notes[0],revision),sampleHtml);
  failed=false;
  assert.equal((await service.getQuiz('html','01',revision)).id,'Phase-1/01');
});

test('DSA module, roadmap links and quizzes support 128 topics without breaking existing subjects', async()=>{
  const {source,catalog,manifest,bank}=fixture(true);
  assert.equal(catalog.subjects.length,17);
  const subject=catalog.subjects.at(-1);
  assert.equal(subject.id,'dsa-javascript');
  assert.equal(subject.topics.at(-1).id,'128');
  assert.equal(subject.topics[0].module,'Algorithms');
  const selection={subject:subject.id,topic:'128',view:'quiz'};
  assert.deepEqual(resolveSelection(catalog,parseHash(toHash(selection))),selection);
  assert.deepEqual(selectionForPath(catalog,'DSA-JavaScript/quiz/128-fixture.json',selection),selection);
  assert.deepEqual(selectionForPath(catalog,'DSA-JavaScript/ROADMAP.html',selection),{...selection,view:'project'});
  assert.equal(stepSelection(catalog,selection,1),null);
  const index=makeQuizIndex(manifest,catalog);
  assert.equal(index.size,176);
  const service=createGitHubContent({fetchImpl:async url=>{
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:revision}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return Response.json(source);
    if(url.includes('QUIZ-MANIFEST.json'))return Response.json(manifest);
    const path=decodeURIComponent(new URL(url).pathname.split('/contents/')[1]);
    const entry=manifest.topics.find(t=>t.path===path);
    return entry?Response.json(bank(entry)):new Response('',{status:404});
  }});
  assert.equal((await service.getCatalog()).subjects.length,17);
  for (const id of ['99','100','128']) assert.equal((await service.getQuiz('dsa-javascript',id,revision)).topicNumber,Number(id));
  await assert.rejects(service.getQuiz('dsa-javascript','1000',revision),{status:400});
  assert.equal((await service.getQuiz('html','01',revision)).id,'Phase-1/01');
});
