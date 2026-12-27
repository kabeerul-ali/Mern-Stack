import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGitHubContent } from '../src/github-content.js';
import { tracker, revision, sampleHtml } from './fixtures/mock-tracker.js';

function fixture({token='fixture-token',status=null}={}){
  const requests=[];
  let clock=100;
  let current=revision;
  let currentTracker=tracker;
  const service=createGitHubContent({token,ttlMs:1000,now:()=>clock,fetchImpl:async(url,options)=>{
    requests.push({url,headers:options.headers,mode:options.mode,credentials:options.credentials});
    if(status)return new Response('upstream private message',{status,headers:status===429?{'retry-after':'10'}:{}});
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:current}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return new Response(JSON.stringify(currentTracker));
    return new Response(sampleHtml);
  }});
  return {service,requests,advance:()=>{clock+=1100;},changeRevision:()=>{current='b'.repeat(40);},changeTracker:value=>{currentTracker=value;}};
}
test('authenticate direct requests, pin content, cache and coalesce requests',async()=>{
  const {service,requests,advance,changeRevision}=fixture();
  const [catalog,same]=await Promise.all([service.getCatalog(),service.getCatalog()]);
  assert.deepEqual(catalog,same);assert.equal(requests.length,2);
  assert.equal(catalog.source.revision,revision);
  assert.equal(catalog.source.branch,'main');
  assert.ok(requests[0].url.endsWith('/git/ref/heads/main'));
  assert.equal(catalog.subjects.length,16);
  const path=catalog.subjects[0].topics[0].notes[0];
  assert.equal(await service.getLesson(path,revision),sampleHtml);
  assert.equal(await service.getLesson(path,revision),sampleHtml);
  assert.equal(requests.length,3);
  assert.ok(requests.every(req=>req.headers.Authorization==='Bearer fixture-token'&&req.url.startsWith('https://api.github.com/repos/kabeerul-ali/Mern-Stack/')&&req.mode==='cors'&&req.credentials==='omit'));
  assert.match(requests[2].url,new RegExp('ref='+revision+'$'));
  assert.ok(!JSON.stringify(catalog).includes('fixture-token'));
  await assert.rejects(service.getLesson('../README.html',revision),{status:400});
  await assert.rejects(service.getLesson('README.html',revision),{status:404});
  assert.equal(requests.length,3);
  advance();await service.getCatalog();assert.equal(requests.length,4);
  changeRevision();advance();
  assert.equal((await service.getCatalog()).source.revision,'b'.repeat(40));
  assert.equal(requests.length,6);
  assert.equal(await service.getLesson(path,revision),sampleHtml);
});
test('public API mode omits Authorization header',async()=>{
  const {service,requests}=fixture({token:''});
  await service.getCatalog();
  assert.ok(requests.every(req=>!('Authorization' in req.headers)));
});
test('rate limit and access errors do not leak upstream response bodies',async()=>{
  const limited=fixture({status:429});
  await assert.rejects(limited.service.getCatalog(),error=>error.status===429&&error.retryAfter===10&&!error.message.includes('upstream private'));
  const denied=fixture({status:401});
  await assert.rejects(denied.service.getCatalog(),error=>error.status===502&&!error.message.includes('fixture-token'));
});

test('reject invalid trackers and HTML returned by GitHub',async()=>{
  const f=fixture();
  f.changeTracker({...tracker,counts:{roadmapTopics:0}});
  await assert.rejects(f.service.getCatalog(),{status:502});
  const service=createGitHubContent({fetchImpl:async url=>{
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:revision}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return new Response(JSON.stringify(tracker));
    return new Response('<html>invalid document</html>');
  }});
  const catalog=await service.getCatalog();
  await assert.rejects(service.getLesson(catalog.subjects[0].topics[0].notes[0],revision),{status:502});
});
