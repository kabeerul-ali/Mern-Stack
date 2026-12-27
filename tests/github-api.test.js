import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createGitHubContent } from '../server/github-content.mjs';
import { createApi } from '../server/api.mjs';
import { tracker, revision, sampleHtml } from './fixtures/mock-tracker.js';

function fixture({token='fixture-token',status=null}={}){
  const requests=[];
  let clock=100;
  let current=revision;
  let currentTracker=tracker;
  const service=createGitHubContent({token,ttlMs:1000,now:()=>clock,fetchImpl:async(url,options)=>{
    requests.push({url,headers:options.headers});
    if(status)return new Response('upstream private message',{status,headers:status===429?{'retry-after':'10'}:{}});
    if(url.includes('/git/ref/heads/'))return Response.json({object:{sha:current}});
    if(url.includes('ROADMAP-CONTENT-TRACKER.json'))return new Response(JSON.stringify(currentTracker));
    return new Response(sampleHtml);
  }});
  return {service,requests,advance:()=>{clock+=1100;},changeRevision:()=>{current='b'.repeat(40);},changeTracker:value=>{currentTracker=value;}};
}
test('authenticate on server, request pinned content, cache and coalesce requests',async()=>{
  const {service,requests,advance,changeRevision}=fixture();
  const [catalog,same]=await Promise.all([service.getCatalog(),service.getCatalog()]);
  assert.deepEqual(catalog,same);assert.equal(requests.length,2);
  assert.equal(catalog.source.revision,revision);
  assert.equal(catalog.subjects.length,16);
  const path=catalog.subjects[0].topics[0].notes[0];
  assert.equal(await service.getLesson(path,revision),sampleHtml);
  assert.equal(await service.getLesson(path,revision),sampleHtml);
  assert.equal(requests.length,3);
  assert.ok(requests.every(req=>req.headers.Authorization==='Bearer fixture-token'&&req.url.startsWith('https://api.github.com/repos/kabeerul-ali/Mern-Stack/')));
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
test('HTTP API returns catalog and sandbox-source text, rejects unknown paths and writes', async ()=>{
  const {service}=fixture();
  const server=createServer(createApi({service}));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  try{
    const catalog=await fetch(base+'/api/catalog').then(r=>r.json());
    const path=catalog.subjects[0].topics[0].notes[0];
    const response=await fetch(base+'/api/lesson?'+new URLSearchParams({path,revision}));
    assert.equal(response.status,200);
    assert.match(response.headers.get('content-type'),/^text\/plain/);
    assert.equal(await response.text(),sampleHtml);
    assert.equal((await fetch(base+'/api/lesson?'+new URLSearchParams({path:'../x.html',revision}))).status,400);
    assert.equal((await fetch(base+'/api/catalog',{method:'POST'})).status,405);
    assert.equal((await fetch(base+'/api/nope')).status,404);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
