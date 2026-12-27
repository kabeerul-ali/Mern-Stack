/* Executed only in the isolated lesson document. The algorithm and test cases are
   embedded by the generator; no network, eval, or external scripts are needed. */
(() => {
 const root=document.getElementById('diagram');
 const dataNode=document.getElementById('lesson-data');
 if(!root||!dataNode)return;
 const data=JSON.parse(dataNode.textContent);
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
 const select=root.querySelector('select'),stateLine=root.querySelector('.trace-state'),note=root.querySelector('.canvas-note'),output=root.querySelector('.trace-output');
 const prev=root.querySelector('[data-action=prev]'),next=root.querySelector('[data-action=next]'),play=root.querySelector('[data-action=play]'),pause=root.querySelector('[data-action=pause]');
 let frames=[],index=0,timer=null,currentInput=null;
 const stringify=x=>JSON.stringify(x);
 function clone(v){return JSON.parse(JSON.stringify(v));}
 function trace(caseIndex){
   stop();const [input,expected]=data.cases[caseIndex];currentInput=clone(input);
   frames=[{note:'Initial input',state:{input:clone(input)},focus:[]}];
   try{
     const result=solve(clone(input),(message,state,focus=[])=>{
       frames.push({note:message,state:clone(state),focus:Array.isArray(focus)?focus:[]});
     });
     frames.push({note:'Algorithm completed',state:{result:clone(result)},focus:[]});
     output.textContent='Output: '+stringify(result)+'\nExpected: '+stringify(expected)+'\n'+(stringify(result)===stringify(expected)?'PASS — example matches expected result.':'Unexpected result — review the code.');
   }catch(err){output.textContent='Execution error: '+err.message;}
   index=0;render();
 }
 function stop(){if(timer!==null){clearInterval(timer);timer=null;}play.disabled=false;pause.disabled=true;}
 function go(i){index=Math.max(0,Math.min(i,frames.length-1));if(index===frames.length-1)stop();render();}
 function drawText(text,x,y,size=13,color='#29463f',align='left',weight=600){
   ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui,sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(text),x,y);
 }
 function ellipsis(v,max=15){let s=typeof v==='string'?v:stringify(v);if(s===undefined)s='undefined';return s.length>max?s.slice(0,max-1)+'…':s;}
 function rect(x,y,w,h,fill,stroke='#c9ddd6',radius=8){ctx.beginPath();ctx.roundRect(x,y,w,h,radius);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
 function line(a,b,color='#9fbeb3',width=1.5){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
 function node(x,y,v,active=false,r=17){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=active?'#12675b':'#e7f3ed';ctx.fill();ctx.strokeStyle=active?'#12574d':'#b7d9cc';ctx.lineWidth=1.2;ctx.stroke();drawText(ellipsis(v,8),x,y,Math.min(13,r*.9),active?'#fff':'#21443a','center',700);}
 function graph(s,w,h,focus){
   const n=s.nodes,edges=s.edges;if(!Number.isInteger(n)||!Array.isArray(edges)||n<=0||n>20)return false;
   const cx=w/2,cy=h/2+4,rx=Math.max(20,w/2-35),ry=Math.max(25,h/2-38);
   const pts=Array.from({length:n},(_,i)=>({x:cx+Math.cos(-Math.PI/2+i*2*Math.PI/n)*rx,y:cy+Math.sin(-Math.PI/2+i*2*Math.PI/n)*ry}));
   for(const [u,v,weight] of edges){if(!pts[u]||!pts[v])continue;const a=pts[u],b=pts[v];if(u===v){ctx.beginPath();ctx.arc(a.x+12,a.y-12,12,0,Math.PI*2);ctx.strokeStyle='#9fbeb3';ctx.stroke();continue;}line(a,b);
      if(!edges.some(edge=>edge[0]===v&&edge[1]===u)){const ang=Math.atan2(b.y-a.y,b.x-a.x),tip={x:b.x-19*Math.cos(ang),y:b.y-19*Math.sin(ang)};line(tip,{x:tip.x-8*Math.cos(ang-.55),y:tip.y-8*Math.sin(ang-.55)});line(tip,{x:tip.x-8*Math.cos(ang+.55),y:tip.y-8*Math.sin(ang+.55)});}
      if(weight!==undefined)drawText(weight,(a.x+b.x)/2+3,(a.y+b.y)/2-8,11,'#425f55','center');
   }
   const active=Array.isArray(s.current)?s.current:[s.current];
   for(let i=0;i<n;i++)node(pts[i].x,pts[i].y,i,active.includes(i)||focus.includes(i),Math.min(19,Math.max(11,w/(n+4))));
   if(Array.isArray(s.distance)){drawText('Distances: '+s.distance.map(x=>x===null?'∞':x).join('  '),12,h-13,11,'#48655c');}
   return true;
 }
 function tree(s,w,h,focus){
   const a=s.tree;if(!Array.isArray(a)||a.length<1||a.length>31||a.some(x=>x!==null&&typeof x==='object'))return false;
   const levels=Math.floor(Math.log2(a.length))+1;
   const pts=a.map((v,i)=>{const d=Math.floor(Math.log2(i+1)),first=2**d-1,pos=i-first;return{x:(pos+.5)*w/(2**d),y:27+d*(h-54)/Math.max(1,levels-1)}});
   for(let i=1;i<a.length;i++){const p=Math.floor((i-1)/2);if(a[i]!==null&&a[p]!==null)line(pts[p],pts[i]);}
   for(let i=0;i<a.length;i++)if(a[i]!==null)node(pts[i].x,pts[i].y,a[i],focus.includes(i),Math.max(10,Math.min(18,w/(2**(levels-1)*2.3))));
   return true;
 }
 function chess(s,w,h){
   if(!Array.isArray(s.queens)||!Number.isInteger(currentInput)||currentInput<1||currentInput>12)return false;
   const n=currentInput,side=Math.min(w-24,h-24),cell=side/n,x=(w-side)/2,y=(h-side)/2;
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){ctx.fillStyle=(i+j)%2?'#d1e6dc':'#f2f8f4';ctx.fillRect(x+j*cell,y+i*cell,cell,cell);if(s.queens.some(([r,c])=>r===i&&c===j))drawText('Q',x+(j+.5)*cell,y+(i+.5)*cell,Math.min(22,cell*.7),'#125a4e','center',800);}
   return true;
 }
 function matrix(s,w,h){
   let a=s.matrix;if(!Array.isArray(a)||!a.length||!a.every(Array.isArray))return false;
   const cols=Math.max(1,...a.map(row=>row.length)),rows=a.length;
   if(cols>18||rows>18)return false;
   const dim=Math.min((w-30)/cols,(h-24)/rows,48),x=(w-cols*dim)/2,y=(h-rows*dim)/2;
   a.forEach((row,r)=>row.forEach((v,c)=>{
     const active=r===s.row&&c===s.column;rect(x+c*dim+1,y+r*dim+1,dim-2,dim-2,active?'#12675b':'#e9f4ee',active?'#12675b':'#c6dfd3',4);drawText(ellipsis(v===null?'·':v,6),x+(c+.5)*dim,y+(r+.5)*dim,Math.max(9,Math.min(13,dim*.42)),active?'white':'#244b40','center');
   }));return true;
 }
 function arrayRows(s,w,h,focus){
   // Prioritize algorithm arrays; additional state is printed under the canvas.
   const preferred=['array','heap','stack','queue','deque','dp','prefix','tails','z','lps','bit','buffer','difference','left','right','less','equal','greater','output','path','visited','order','parent','counts','result','input','list','values','points','factors'];
   const entries=[];
   for(const key of [...preferred,...Object.keys(s)])if(!entries.some(x=>x[0]===key)&&Array.isArray(s[key])&&s[key].length<=36)entries.push([key,s[key]]);
   if(!entries.length)return false;
   const rows=entries.slice(0,3),rh=Math.min(72,(h-15)/rows.length);
   rows.forEach(([key,values],j)=>{
     const y=11+j*rh;drawText(key,y?12:12,y+9,12,'#5d796f');
     if(!values.length){drawText('empty',12,y+34,12,'#648078');return;}
     const maxCells=Math.max(3,Math.floor((w-24)/34));
     let display=values.map((v,i)=>({v,i}));
     if(display.length>maxCells){const f=focus.find(i=>i>=0&&i<values.length);const start=Math.max(0,Math.min(values.length-maxCells,(f??0)-Math.floor(maxCells/2)));display=display.slice(start,start+maxCells);}
     const cell=Math.min(67,(w-24)/display.length),cw=cell-4;
     display.forEach(({v,i},col)=>{const x=12+col*cell,active=focus.includes(i)||(key==='array'&&[s.mid,s.index,s.left,s.right].includes(i));rect(x,y+20,cw,31,active?'#12675b':'#e9f4ee',active?'#12675b':'#c3ddd0',6);drawText(ellipsis(v,Math.floor(cw/7)),x+cw/2,y+35,Math.max(10,Math.min(13,cw*.32)),active?'white':'#225046','center',700);drawText(i,x+cw/2,y+58,10,'#6c8379','center');});
   });return true;
 }
 function cards(s,w,h){
   const entries=Object.entries(s).slice(0,8);
   const cols=w<420?2:3,gap=8,cw=(w-24-gap*(cols-1))/cols,rows=Math.max(1,Math.ceil(entries.length/cols)),ch=Math.min(64,(h-24-gap*(rows-1))/rows);
   entries.forEach(([key,v],i)=>{const x=12+(i%cols)*(cw+gap),y=12+Math.floor(i/cols)*(ch+gap);rect(x,y,cw,ch,'#eaf5ef');drawText(ellipsis(key,Math.floor(cw/7)),x+8,y+Math.min(17,ch*.28),11,'#57796b');drawText(ellipsis(v,Math.floor(cw/7.5)),x+8,y+ch*.67,12,'#1c5547','left',750);});
 }
 function render(){
   const f=frames[index];if(!f)return;
   const w=Math.max(1,Math.floor(canvas.getBoundingClientRect().width)),h=230,dpr=Math.min(2,devicePixelRatio||1);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#f6faf8';ctx.fillRect(0,0,w,h);
   const s=f.state||{};
   if(!graph(s,w,h,f.focus)&&!tree(s,w,h,f.focus)&&!chess(s,w,h)&&!matrix(s,w,h)&&!arrayRows(s,w,h,f.focus))cards(s,w,h);
   note.textContent=(index+1)+' / '+frames.length+' — '+f.note;
   stateLine.textContent=JSON.stringify(s,null,2);
   prev.disabled=index===0;next.disabled=index>=frames.length-1;
 }
 root.querySelector('[data-action=run]').addEventListener('click',()=>trace(Number(select.value)));
 select.addEventListener('change',()=>trace(Number(select.value)));
 prev.addEventListener('click',()=>{stop();go(index-1);});
 next.addEventListener('click',()=>{stop();go(index+1);});
 root.querySelector('[data-action=reset]').addEventListener('click',()=>{stop();go(0);});
 play.addEventListener('click',()=>{if(index===frames.length-1)go(0);stop();play.disabled=true;pause.disabled=false;timer=setInterval(()=>go(index+1),850);});
 pause.addEventListener('click',stop);
 if(typeof ResizeObserver==='function')new ResizeObserver(render).observe(canvas);
 else window.addEventListener('resize',render);
 trace(0);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
})();
