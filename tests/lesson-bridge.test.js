import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { createLessonBridge } from '../src/lesson-bridge.js';

function harness({withResizeObserver=true}={}) {
  const reports=[];
  const events=new Map();
  const timers=[];
  let size=725;
  const properties = new Map(), attributes = new Set();
  let observe;
  const main={getBoundingClientRect:()=>({height:size}),get scrollHeight(){return size;}};
  const article={};
  const parent={postMessage(data){reports.push(data)}};
  const document={
    documentElement:{style:{setProperty:(key,value)=>properties.set(key,value)},toggleAttribute:(key,enabled)=>enabled?attributes.add(key):attributes.delete(key)},
    querySelector:selector=>selector==='main'?main:article,
    addEventListener(){},
  };
  const window={innerWidth:980,addEventListener:(name,callback)=>events.set(name,callback)};
  const globals={parent,document,window,setTimeout(fn,ms){timers.push({fn,ms});return timers.length;}};
  if(withResizeObserver)globals.ResizeObserver=class{constructor(fn){observe=fn;}observe(){}};
  // Deliberately omit requestAnimationFrame: hidden/offscreen frames can
  // receive no animation callbacks but must still report their geometry.
  vm.runInNewContext(createLessonBridge('test-token'),globals);
  const request=(type='measure',token='test-token',source=parent,width)=>events.get('message')({source,data:{channel:'mern-lesson-parent',token,type,width}});
  return {reports,timers,request,properties,attributes,setSize(n){size=n;},resize(){observe?.();}};
}
test('lesson reports height synchronously, even without animation frames',()=>{
  const h=harness();
  assert.equal(h.reports.length,1);
  assert.equal(h.reports[0].type,'resize');
  assert.equal(h.reports[0].height,727);
});
test('lost initial message can be recovered by an explicit measurement request',()=>{
  const h=harness();
  h.request();
  assert.equal(h.reports.length,2);
  assert.equal(h.reports[1].height,727);
  h.request('measure','wrong-token');
  h.request('measure','test-token',{});
  assert.equal(h.reports.length,2);
});
test('sends a retry until acknowledgement, and reports later layout changes',()=>{
  const h=harness();
  h.timers.find(x=>x.ms===150).fn();
  assert.equal(h.reports.length,2);
  h.request('ack');
  h.timers.find(x=>x.ms===600).fn();
  assert.equal(h.reports.length,2);
  h.setSize(1100);
  h.resize();
  h.timers.find(x=>x.ms===40).fn();
  assert.equal(h.reports.at(-1).height,1102);
});
test('initial measurement and requests also work without ResizeObserver',()=>{
  const h=harness({withResizeObserver:false});
  h.request();
  assert.equal(h.reports.length,2);
});

test('parent width overrides an oversized mobile iframe and follows rotation',()=>{
  const h=harness();
  assert.equal(h.properties.get('--mern-frame-width'),'980px');
  h.request('measure','test-token',undefined,320);
  assert.equal(h.properties.get('--mern-frame-width'),'320px');
  assert.ok(h.attributes.has('data-mern-compact'));
  assert.ok(h.attributes.has('data-mern-phone'));
  assert.ok(h.attributes.has('data-mern-small'));
  h.request('measure','test-token',undefined,744);
  assert.equal(h.properties.get('--mern-frame-width'),'744px');
  assert.ok(h.attributes.has('data-mern-compact'));
  assert.ok(!h.attributes.has('data-mern-phone'));
  assert.ok(!h.attributes.has('data-mern-small'));
  h.request('measure','test-token',undefined,1100);
  assert.equal(h.properties.get('--mern-frame-width'),'1100px');
  assert.ok(!h.attributes.has('data-mern-compact'));
});
test('untrusted sender cannot force iframe to an arbitrary width',()=>{
  const h=harness();
  h.request('measure','wrong-token',undefined,320);
  h.request('measure','test-token',{},320);
  assert.equal(h.properties.get('--mern-frame-width'),'980px');
});
