import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {transformSync} from 'esbuild';
import {topics} from './topics.mjs';
const here=dirname(fileURLToPath(import.meta.url));
const root=resolve(process.argv[2]??resolve(here,'out'));
const folder='DSA-JavaScript';
const phase=16;
const groupOrder=['Foundations','Arrays','Strings','Hashing','Searching','Sorting','Patterns','Recursion','Backtracking','Linked Lists','Stacks & Queues','Trees','Advanced Trees','Heaps','Graphs','Greedy','Dynamic Programming','String Algorithms','Mathematics','Bit Manipulation'];
const ordered=groupOrder.flatMap(group=>topics.filter(t=>t.group===group));
if(ordered.length!==topics.length||new Set(ordered.map(t=>t.slug)).size!==topics.length)throw Error('Duplicate or ungrouped topic');
const css=readFileSync(resolve(here,'lesson.css'),'utf8'),visual=readFileSync(resolve(here,'visual.js'),'utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const json=x=>JSON.stringify(x);
const safeJson=x=>json(x).replaceAll('<','\\u003c');
const save=(path,data)=>{const p=resolve(root,path);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,data.endsWith('\n')?data:data+'\n');};
const saveJson=(p,x)=>save(p,JSON.stringify(x,null,2));
const copy=x=>JSON.parse(JSON.stringify(x));
const show=x=>typeof x==='string'?JSON.stringify(x):JSON.stringify(x);
const codeblock=(code,language='javascript')=>'<div class="codeblock"><div class="codebar">'+esc(language)+'</div><pre tabindex="0"><code>'+esc(code)+'</code></pre></div>';
const wrap=(title,body,extra='')=>'<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'"><title>'+esc(title)+'</title><style>'+css+'</style></head><body><main><article class="content" aria-label="'+esc(title)+'">'+body+'</article></main>'+extra+'</body></html>';
const prereq={
 Foundations:'Basic JavaScript expressions, numbers, variables and functions.',
 Arrays:'Array indexing, loops, mutation versus copying and complexity.',
 Strings:'Strings, loops and comparison contracts; distinguish code units and code points.',
 Hashing:'Arrays, loops, equality and basic Map/Set usage.',
 Searching:'Array indexes, comparison operators, sortedness and complexity.',
 Sorting:'Array traversal, numeric comparison, swapping and complexity.',
 Patterns:'Arrays, loops, complexity, Maps/Sets when relevant and pointer/index bounds.',
 Recursion:'Functions, returns, base cases and execution stack.',
 Backtracking:'Recursion, mutable paths, index boundaries and base cases.',
 'Linked Lists':'Object references, null, mutation and pointer invariants.',
 'Stacks & Queues':'Arrays, indexes, LIFO/FIFO and complexity.',
 Trees:'Linked structures, recursion and basic BFS/DFS traversal.',
 'Advanced Trees':'Binary trees, recursion, aggregation, logarithmic search and indexing.',
 Heaps:'Array encoding of complete binary trees and comparator contracts.',
 Graphs:'Arrays, Sets, adjacency lists, stacks/queues and complexity.',
 Greedy:'Sorting, invariants, exchange arguments and counterexamples.',
 'Dynamic Programming':'Recursion, distinct state definitions, complexity and loop order.',
 'String Algorithms':'String indexing, prefix/suffix concepts, arrays and modular arithmetic.',
 Mathematics:'Safe integers, remainder, multiplication and complexity.',
 'Bit Manipulation':'Binary representation, integer ranges and JS bitwise operators.'
};
function trace(t,input,expected){
 const frames=[{note:'Initial input',state:{input:copy(input)},focus:[]}];
 const result=t.fn(copy(input),(note,state,focus=[])=>frames.push({note,state:copy(state),focus:copy(focus)}));
 if(json(result)!==json(expected))throw Error(t.slug+' fixture expected '+json(expected)+' got '+json(result));
 frames.push({note:'Algorithm completed',state:{result:copy(result)},focus:[]});return frames;
}
function rngSeed(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};}
function shuffle(a,rng){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function distinct(values){const out=[],seen=new Set(); for(let v of values){v=String(v).trim();const key=v.toLowerCase();if(v&&!seen.has(key)){seen.add(key);out.push(v);}}return out;}
function alterations(x){
 if(typeof x==='number')return [x+1,x-1,x===0?2:0,x*2];
 if(typeof x==='boolean')return [!x,null,0];
 if(x===null)return [-1,0,false];
 if(typeof x==='string')return [x+'0',x.slice(0,-1),x.split('').reverse().join(''),'',null];
 if(Array.isArray(x)){
   const modified=copy(x);if(modified.length){const f=modified[0];modified[0]=typeof f==='number'?f+1:typeof f==='boolean'?!f:null;}
   return [[...x].reverse(),x.slice(0,-1),modified,[],[...x,null],[0]];
 }
 if(typeof x==='object'){
   const keys=Object.keys(x),k=keys[0];
   return [{...x,[k]:alterations(x[k])[0]??null},{...x,[k]:null},{},null];
 }
 return [null,0,false];
}
function alternatives(value,related=[]){
 const correct=show(value);
 const wrong=distinct([...related.map(show),...alterations(value).map(show),'The function throws an error','undefined','No value is produced']).filter(x=>x.toLowerCase()!==correct.toLowerCase());
 if(wrong.length<3)throw Error('Insufficient options');
 return wrong.slice(0,3);
}
function makeBank(t,entry,frames,code){
 const raw=[];
 const source=tpath=>({path:tpath,section:'Concept and worked example',evidence:t.invariant});
 const add=(prompt,correct,wrong,explanation,difficulty,kind,evidence,extras={})=>{
   correct=String(correct).trim();wrong=distinct(wrong).filter(x=>x.toLowerCase()!==correct.toLowerCase()).slice(0,3);
   if(wrong.length!==3)throw Error(t.slug+' invalid options '+prompt);
   raw.push({prompt:t.title+': '+prompt,correct,wrong,explanation,difficulty,kind,source:{...source(entry.lessonPaths[0]),evidence},...extras});
 };
 // Four manually written checks per topic. Common misconceptions are explicit.
 t.questions.forEach(([q,answer,...wrong],i)=>add(q,answer,wrong,'Correct: '+answer+'. '+(i%2===0?t.invariant:t.why),'beginner','concept',t.why));
 const complexityOptions=['O(1) — independent of input length','O(log n) — logarithmic growth','O(n) — linear growth','O(n log n) — linearithmic growth','O(n²) — quadratic growth','O(2^n) — exponential growth','O(n!) — factorial growth','O(n³) — cubic growth','O(V+E) — graph traversal','O(nW) — capacity-indexed table'];
 const compPrefix=t.complexity.match(/O\([^)]*\)/)?.[0]??'implementation-dependent';
 const timeWrong=complexityOptions.filter(x=>!t.complexity.includes(x.split(' — ')[0])&&!x.startsWith(compPrefix));
 add('Which time-complexity description matches the implementation and its stated contract?',t.complexity,timeWrong,'Time analysis: '+t.complexity+'. '+t.invariant,'intermediate','application',t.complexity);
 const spaceOptions=['O(1) — constant working state and no output copy','O(log n) — only logarithmic stack','O(n) — one value per input','O(n²) — full square table','O(V+E) — adjacency graph storage','O(n!) — store every permutation','O(2^n) — store all subsets','O(W) — one capacity table'];
 const spaceWrong=spaceOptions.filter(x=>!t.space.includes(x.split(' — ')[0]));
 add('Which space-complexity description matches the example, including its stated output/storage convention?',t.space,spaceWrong,'Space analysis: '+t.space+'. Trace recording is excluded from algorithm analysis.','intermediate','application',t.space);
 // Four executed code-result problems with distinct examples and exact validated outputs.
 t.cases.forEach(([input,expected],i)=>{
   const others=t.cases.filter((_,j)=>j!==i).map(x=>x[1]);
   const evalCode=code+'\nconst input = '+json(input)+';\nconsole.log(JSON.stringify(solve(input)));';
   add('What JSON value is printed for example '+(i+1)+'?',show(expected),alternatives(expected,others),
      'Running the actual algorithm on '+show(input)+' returns '+show(expected)+'. '+t.invariant,i===0?'intermediate':'advanced','code-output','Executed fixture: '+show(input)+' → '+show(expected),{code:evalCode,language:'javascript'});
 });
 // Six output/state questions from the real traces; never invent a state.
 const targets=[];
 const interesting=new Set(['array','queue','stack','tree','matrix','dp','output','path','left','right','mid','index','sum','best','result','count','distance','remaining','acc','current','tails','lps','z','prefix','parent','heap','visited','order','low','indegree','remainder','capacity','groups','value','matched','balance','lazy','difference']);
 frames.forEach((traceFrames,ci)=>{
   traceFrames.forEach((f,k)=>{
     if(k===0||k===traceFrames.length-1)return;
     Object.entries(f.state).forEach(([field,value])=>{
       if(!interesting.has(field)||json(value).length>500||field==='input')return;
       const previous=traceFrames[k-1]?.state?.[field];
       if(json(previous)===json(value))return;
       targets.push({ci,k,field,value,note:f.note,weight:ci===0?3:1});
     });
   });
 });
 const chosen=[],used=new Set(),useCases=new Map(),useFields=new Map();
 while(chosen.length<6&&targets.length){
   targets.sort((a,b)=>(b.weight-2*(useCases.get(b.ci)||0)-2*(useFields.get(b.field)||0))-(a.weight-2*(useCases.get(a.ci)||0)-2*(useFields.get(a.field)||0)));
   const target=targets.shift(),key=target.ci+':'+target.k+':'+target.field;
   if(used.has(key))continue;used.add(key);chosen.push(target);
   useCases.set(target.ci,(useCases.get(target.ci)||0)+1);useFields.set(target.field,(useFields.get(target.field)||0)+1);
 }
 for(const {ci,k,field,value,note} of chosen){
   const neighboring=frames[ci].filter((_,j)=>j!==k).map(f=>f.state[field]).filter(x=>x!==undefined&&json(x).length<500);
   add('For example '+(ci+1)+' with input '+show(t.cases[ci][0])+', at animated step '+(k+1)+' (“'+note+'”), what is '+field+'?',
       show(value),alternatives(value,neighboring),'Step '+(k+1)+' records '+field+' = '+show(value)+'. '+t.invariant,'intermediate','workflow','Actual trace state: '+field+' = '+show(value));
 }
 // Sparse or immediately terminating examples are tested by their actual boundary behavior.
 for(let i=0;chosen.length<6&&i<4;i++){
   const f=frames[i];const n=f.length-2;
   add('How many instrumented algorithm operations are recorded, excluding initial/final frames, in example '+(i+1)+' ('+show(t.cases[i][0])+')?',String(n),alternatives(n,frames.filter((_,j)=>j!==i).map(x=>x.length-2)),
     'The executed fixture records '+n+' internal operation frame(s). Frame count is an illustration count, not a general time bound.','intermediate','workflow','Executed frame count: '+n);
   chosen.push(null);
 }
 for(let i=0;chosen.length<6&&i<4;i++){
   const f=frames[i], note=f[1].note;
   const field=Object.keys(f[1].state)[0];
   const value=f[1].state[field];
   add('Immediately after the first recorded step after initialization in example '+(i+1)+' (“'+note+'”), what is '+field+'?',show(value),alternatives(value),
       'The actual frame records '+field+' = '+show(value)+'. '+t.invariant,'intermediate','workflow','Recorded boundary state: '+show(value));
   chosen.push(null);
 }
 if(chosen.length!==6)throw Error(t.slug+' insufficient trace questions');
 // Four independent compound checks, based on two authored questions at a time.
 for(let i=0;i<4;i++){
   const a=t.questions[i],b=t.questions[(i+1)%4],truthA=i%2===0,truthB=i<2;
   const opts=['Both A and B','A only','B only','Neither A nor B'];
   const correct=truthA?(truthB?opts[0]:opts[1]):(truthB?opts[2]:opts[3]);
   add('Evaluate both proposed answers.\nA. '+a[0]+' Proposed: '+a[truthA?1:2]+'\nB. '+b[0]+' Proposed: '+b[truthB?1:3]+'\nWhich proposed answers are correct?',
     correct,opts.filter(o=>o!==correct),'A: '+a[1]+'. B: '+b[1]+'. '+t.pitfall,'advanced','reasoning',t.invariant);
 }
 if(raw.length!==20)throw Error(t.slug+' quiz count '+raw.length);
 const rng=rngSeed(entry.topicNumber*7919);const positions=shuffle(Array.from({length:20},(_,i)=>i%4),rng);
 return {schemaVersion:1,id:entry.id,subject:entry.subject,phase:entry.phase,topicNumber:entry.topicNumber,title:entry.title,questionCount:20,lessonPaths:entry.lessonPaths,qaPaths:entry.qaPaths,
  questions:raw.map(({correct,wrong,...q},i)=>{
    const answerIndex=positions[i],options=shuffle(wrong,rng);options.splice(answerIndex,0,correct);
    return {...q,id:entry.id+'/'+String(i+1).padStart(2,'0'),options,answerIndex};
  })
 };
}
const entries=[],trackerTopics=[],moduleRows=[];
let currentModule='';
for(const [i,t] of ordered.entries()){
 const number=i+1,id=String(number).padStart(2,'0'),name=id+'-'+t.slug,lesson=folder+'/'+name+'.html',qa=folder+'/qa/'+name+'.html',quiz=folder+'/quiz/'+name+'.json';
 const entry={id:folder+'/'+id,subject:folder,phase,topicNumber:number,title:t.title,path:quiz,questionCount:20,lessonPaths:[lesson],qaPaths:[qa]};
 const traces=t.cases.map(([input,expected])=>trace(t,input,expected));
 const code=transformSync('const solve = '+t.fn.toString()+';', {loader:'js',target:'es2022',format:'esm',minify:false,legalComments:'none'}).code.trim();
 const demo=code+'\n\nconst input = '+json(t.cases[0][0])+';\nconsole.log(JSON.stringify(solve(input)));';
 const actions=traces[0].length>9?[...traces[0].slice(0,7),traces[0].at(-1)]:traces[0];
 const traceRows=actions.map(f=>{const k=traces[0].indexOf(f)+1;return '<tr><td>'+k+'</td><td>'+esc(f.note)+'</td><td><code>'+esc(json(f.state))+'</code></td></tr>';}).join('');
 const testRows=t.cases.map(([input,expected],j)=>'<tr><td>'+(j+1)+'</td><td><code>'+esc(json(input))+'</code></td><td><code>'+esc(json(expected))+'</code></td><td class="status-ok">Pass</td></tr>').join('');
 const data={cases:t.cases};
 const widget='<div class="visual" id="diagram"><h3>Interactive execution trace</h3><p>Select an example, run the actual function, then step through its recorded operations.</p><label for="example">Example input</label><select id="example">'+t.cases.map(([input],j)=>'<option value="'+j+'">Example '+(j+1)+' — '+esc(json(input).slice(0,110))+'</option>').join('')+'</select><div class="controls"><button class="primary" type="button" data-action="run">Run example</button><button type="button" data-action="play">Play</button><button type="button" data-action="pause">Pause</button><button type="button" data-action="prev">Previous Step</button><button type="button" data-action="next">Next Step</button><button type="button" data-action="reset">Reset</button></div><canvas aria-label="Algorithm state visualization" role="img"></canvas><p role="status" class="canvas-note"></p><pre class="trace-state" aria-label="Current complete state" tabindex="0"></pre><pre class="trace-output" aria-label="Example execution result" tabindex="0"></pre></div>';
 const qaDetails=t.questions.map(([q,a,...wrong])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'. '+esc(t.invariant)+'</p><p><strong>Avoid this misconception:</strong> '+esc(wrong[0])+'.</p></details>').join('');
 const body='<h2>'+esc(t.title)+'</h2><p><strong>Module:</strong> '+esc(t.group)+'</p><h2>1. Definition and intuition</h2><p>'+esc(t.why)+'</p><div class="concept"><h3>Prerequisites</h3><p>'+esc(prereq[t.group])+'</p><h3>Core invariant / correctness</h3><p>'+esc(t.invariant)+'</p></div><h2>2. Understand the algorithm step by step</h2>'+widget+'<p>Worked input: <code>'+esc(json(t.cases[0][0]))+'</code>. Expected result: <code>'+esc(json(t.cases[0][1]))+'</code>. The following is a recorded dry run of the same executable function; animated controls expose every frame.</p><div class="table-wrap"><table><thead><tr><th>Step</th><th>Operation</th><th>State immediately after operation</th></tr></thead><tbody>'+traceRows+'</tbody></table></div>'+(actions.length<traces[0].length?'<p>Intermediate rows omitted in this compact table; all '+traces[0].length+' frames are available in the animation.</p>':'')+'<h2>3. Modern JavaScript implementation</h2><p>The function accepts one input argument. Its optional second argument is a tracing callback; omit it in normal code. Copy the entire example into Node.js or a browser console. All sample cases were executed with Node.js; the visualizer runs this same algorithm.</p>'+codeblock(demo)+'<h2>4. Complexity and trade-offs</h2><div class="concept"><h3>Time complexity</h3><p>'+esc(t.complexity)+'</p><h3>Space complexity</h3><p>'+esc(t.space)+'</p><p>Complexities refer to the algorithm, excluding animation snapshots, debug printing and fixture validation. Examples use small bounded inputs; production code should validate input size, numeric range and stated preconditions.</p></div><h2>5. Edge cases and common mistakes</h2><p>'+esc(t.pitfall)+'</p><div class="table-wrap"><table><thead><tr><th>Example</th><th>Input</th><th>Expected output</th><th>Executed</th></tr></thead><tbody>'+testRows+'</tbody></table></div><h2>6. Interview practice</h2><div class="interview">'+qaDetails+'</div><h2>7. Coding practice</h2><div class="practice"><h3>Try without looking at code</h3><ol><li>Predict all four example outputs by hand; explain each update using the invariant.</li><li>Reimplement the function without the tracing callback and verify the four fixtures.</li><li>Construct a new nontrivial valid input and an edge case for the stated contract, then compare against a straightforward baseline or hand calculation.</li><li>Explain '+esc(t.pitfall)+' and analyze the time and space costs before proposing an optimization.</li></ol></div><p><a href="qa/'+name+'.html">Interview Q&amp;A</a> · <a href="ROADMAP.html">DSA roadmap</a></p>';
 const extra='<script type="application/json" id="lesson-data">'+safeJson(data)+'</script><script>'+code.replaceAll('</script','<\\/script')+'\n'+visual+'</script>';
 save(lesson,wrap(t.title,body,extra));
 const qaBody='<h2>'+esc(t.title)+' — Interview Q&amp;A</h2><h2>Conceptual questions</h2><div class="interview">'+qaDetails+'<details><summary>What is the invariant that proves correctness?</summary><p>'+esc(t.invariant)+'</p></details><details><summary>What are the time and space costs?</summary><p>'+esc(t.complexity)+'</p><p>'+esc(t.space)+'</p></details><details><summary>Which edge cases and mistakes must you mention?</summary><p>'+esc(t.pitfall)+'</p></details></div><h2>Code-output and dry-run questions</h2>'+t.cases.map(([input,expected],j)=>'<details><summary>Example '+(j+1)+': what does solve('+esc(json(input))+') return?</summary><p><strong>Answer:</strong> <code>'+esc(json(expected))+'</code>.</p><p>'+esc(traces[j].slice(1,-1).slice(0,5).map(f=>f.note+': '+json(f.state)).join(' → ')||'The boundary case returns immediately under its contract.')+'</p></details>').join('')+'<h2>Reference implementation</h2>'+codeblock(demo)+'<p><a href="../'+name+'.html">Back to full lesson and animation</a></p>';
 save(qa,wrap(t.title+' — Interview Q&A',qaBody));
 saveJson(quiz,makeBank(t,entry,traces,code));
 entries.push(entry);
 trackerTopics.push({number,topic:t.title,module:t.group,notes:[lesson],qa:[qa],status:'notes-ready'});
 if(currentModule!==t.group){moduleRows.push({group:t.group,items:[]});currentModule=t.group;}
 moduleRows.at(-1).items.push({id,title:t.title,lesson:name+'.html',qa:'qa/'+name+'.html',quiz:'quiz/'+name+'.json'});
}
const roadmap='<h2>DSA JavaScript — complete learning roadmap</h2><p>Start from JavaScript foundations and progress through data structures, algorithms and interview patterns. All '+entries.length+' listed lessons include executable examples, an interactive Canvas trace, separate interview Q&amp;A and 20 MCQs.</p><p>Content-ready means the files exist and the bundled fixtures passed; it does not mean you have mastered the topics, nor that every possible algorithm in computer science is included.</p>'+moduleRows.map(m=>'<h2>'+esc(m.group)+' ('+m.items.length+')</h2><ol start="'+Number(m.items[0].id)+'">'+m.items.map(x=>'<li><a href="'+x.lesson+'">'+esc(x.title)+'</a> — <span class="status-ok">Notes, animation, Q&amp;A and quiz ready</span> · <a href="'+x.qa+'">Q&amp;A</a> · <a href="'+x.quiz+'">Quiz JSON</a></li>').join('')+'</ol>').join('')+'<h2>Practice projects</h2><div class="practice"><h3>Algorithm visualizer</h3><p>Build an interactive search/sort visualizer with step controls, verified invariants and test inputs.</p><h3>Graph path explorer</h3><p>Represent a grid and weighted graph; compare BFS, Dijkstra and Bellman-Ford. Test unreachable nodes and invalid weight contracts.</p><h3>Interview problem journal</h3><p>For each module record solved problems, complexity, failed assumptions and corrected test cases. Implement a baseline before optimizing.</p></div>';
save(folder+'/ROADMAP.html',wrap('DSA JavaScript Roadmap',roadmap));
saveJson(folder+'/ROADMAP.json',{schemaVersion:1,subject:folder,topicCount:entries.length,questionsPerTopic:20,questionCount:entries.length*20,modules:moduleRows,topics:trackerTopics});
saveJson(folder+'/QUIZ-MANIFEST.json',{schemaVersion:1,questionsPerTopic:20,topics:entries,topicCount:entries.length,questionCount:entries.length*20});
const guide={phase,name:'Data Structures and Algorithms with Modern JavaScript',topics:trackerTopics,projects:[],projectGuide:folder+'/ROADMAP.html'};
saveJson(folder+'/phase-tracker.json',guide);
console.log('Generated '+entries.length+' DSA topics, '+entries.length*20+' questions, '+entries.length*4+' passing fixtures.');
