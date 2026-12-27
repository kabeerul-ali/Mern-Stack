import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { loadCatalog } from './api.js';
import { defaultSelection, resolveSelection, parseHash, toHash, subjectSelection, stepSelection, selectionForPath, storageKey } from './navigation.js';
import { LessonFrame } from './LessonFrame.jsx';
import { QuizPanel, QuizStart } from './QuizPanel.jsx';

function Icon({name,size=20,...props}) {
  const paths = {
    menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close:<path d="m6 6 12 12M18 6 6 18"/>,
    left:<path d="m14 6-6 6 6 6"/>,right:<path d="m10 6 6 6-6 6"/>,
    arrowLeft:<path d="M19 12H5m7-7-7 7 7 7"/>,arrowRight:<path d="M5 12h14m-7-7 7 7-7 7"/>,
    code:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></>,
    list:<><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01" strokeWidth="3"/></>,
    book:<><path d="M4 5.5h6a2 2 0 0 1 2 2V20a3 3 0 0 0-3-3H4zM20 5.5h-6a2 2 0 0 0-2 2V20a3 3 0 0 1 3-3h5z"/></>,
    search:<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
function initialSelection(catalog) {
  const fromURL = parseHash(location.hash);
  if (fromURL) return resolveSelection(catalog,fromURL);
  try { return resolveSelection(catalog,JSON.parse(localStorage.getItem(storageKey))); }
  catch { return defaultSelection(catalog); }
}
function Topbar({catalog,selection,onSubject,onMenu,drawerOpen}) {
  const rail = useRef(null);
  const [edges,setEdges] = useState({left:false,right:true});
  const measure = () => {
    const node=rail.current;
    if (node) setEdges({left:node.scrollLeft>2,right:node.scrollLeft+node.clientWidth<node.scrollWidth-2});
  };
  const ensureActive = () => {
    const node = rail.current;
    if (!node) return;
    const active = node.querySelector('[aria-current="true"]');
    if (active) {
      const a = active.getBoundingClientRect(), b = node.getBoundingClientRect();
      if (a.left < b.left+8) node.scrollLeft += a.left-b.left-8;
      else if (a.right > b.right-8) node.scrollLeft += a.right-b.right+8;
    }
    measure();
  };
  useLayoutEffect(ensureActive,[selection.subject]);
  useEffect(() => {
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(ensureActive) : null;
    if (rail.current) observer?.observe(rail.current);
    window.addEventListener('resize',ensureActive);
    return () => { observer?.disconnect(); window.removeEventListener('resize',ensureActive); };
  },[]);
  const slide = direction => rail.current.scrollBy({left:direction*Math.max(160,rail.current.clientWidth*.65),behavior:'smooth'});
  return <header className="topbar">
    <div className="brand-row">
      <div className="brand" aria-label="MERN Stack by Kabeerul">
        <span className="brand-mark"><Icon name="code" size={24}/></span>
        <span><strong>MERN Stack</strong><small>by Kabeerul</small></span>
      </div>
      <button type="button" className="mobile-topics" onClick={onMenu} aria-label="Open topics" aria-expanded={drawerOpen} aria-controls="mobile-topic-drawer"><Icon name="list" size={19}/><span>Topics</span></button>
    </div>
    <div className="subject-strip">
      <button type="button" className="rail-arrow" aria-label="Scroll subjects left" disabled={!edges.left} onClick={()=>slide(-1)}><Icon name="left" size={18}/></button>
      <nav ref={rail} className="subjects" aria-label="Subjects" onScroll={measure}>
        {catalog.subjects.map(subject=><button key={subject.id} type="button" className="subject-tab" aria-current={selection.subject===subject.id?'true':undefined} onClick={()=>onSubject(subject.id)}>{subject.label}</button>)}
      </nav>
      <button type="button" className="rail-arrow" aria-label="Scroll subjects right" disabled={!edges.right} onClick={()=>slide(1)}><Icon name="right" size={18}/></button>
    </div>
  </header>;
}
function Topics({subject,selection,onSelect,mobile=false,visible=true}) {
  const listRef=useRef(null);
  const [query,setQuery]=useState('');
  const value=query.trim().toLowerCase();
  const topics=subject.topics.map((topic,index)=>({...topic,index})).filter(topic=>!value||topic.title.toLowerCase().includes(value)||topic.module?.toLowerCase().includes(value)||String(topic.index+1)===value);
  useEffect(()=>{
    if(!visible)return;
    const frame=requestAnimationFrame(()=>{
      const list=listRef.current;
      const active=list?.querySelector('[aria-current="page"]');
      if(active){
        const a=active.getBoundingClientRect(),b=list.getBoundingClientRect();
        if(a.top<b.top)list.scrollTop-=b.top-a.top+8;
        else if(a.bottom>b.bottom)list.scrollTop+=a.bottom-b.bottom+8;
      }
    });
    return()=>cancelAnimationFrame(frame);
  },[subject.id,selection.topic,visible,value]);
  return <>
    <div className="sidebar-heading">
      <span className="subject-label"><Icon name="book" size={19}/> {subject.label}</span>
      <span className="topic-count">{value?topics.length+' of '+subject.topics.length:subject.topics.length} topics</span>
    </div>
    <div className="topic-search">
      <Icon name="search" size={18}/>
      <input type="search" aria-label={'Search '+subject.label+' topics'} placeholder="Find a topic" value={query} onChange={e=>setQuery(e.target.value)} autoComplete="off"/>
      {query&&<button type="button" className="search-clear" aria-label="Clear topic search" onClick={()=>setQuery('')}><Icon name="close" size={16}/></button>}
    </div>
    <nav className="topic-list" aria-label={subject.label+' topics'} ref={listRef}>
      {topics.map((topic,i)=><React.Fragment key={topic.id}>
        {topic.module && (i===0 || topics[i-1].module!==topic.module) && <div className="topic-module-heading">{topic.module}</div>}
        <button
        type="button" className="topic-item"
        aria-current={topic.id===selection.topic?'page':undefined}
        onClick={()=>{setQuery('');onSelect(topic.id);}}
      ><span className="topic-number">{String(topic.index+1).padStart(2,'0')}</span><span className="topic-text">{topic.title}</span></button></React.Fragment>)}
      {!topics.length&&<div className="no-topics" role="status"><p>No matching topics.</p><button type="button" onClick={()=>setQuery('')}>Clear search</button></div>}
    </nav>
  </>;
}
function MobileDrawer({open,onClose,subject,selection,onSelect}) {
  const ref=useRef(null);
  useLayoutEffect(()=>{
    const dialog=ref.current;
    if(open&&!dialog.open)dialog.showModal();
    if(!open&&dialog.open)dialog.close();
    document.body.classList.toggle('drawer-open',open);
    return ()=>document.body.classList.remove('drawer-open');
  },[open]);
  useEffect(()=>{
    const query=matchMedia('(min-width: 1024px)');
    const handle=e=>{if(e.matches)onClose()};
    query.addEventListener('change',handle);
    return ()=>query.removeEventListener('change',handle);
  },[onClose]);
  return <dialog id="mobile-topic-drawer" className="mobile-drawer" ref={ref} aria-label={subject.label+' topic navigation'} onClose={onClose} onCancel={onClose} onClick={e=>{if(e.target===ref.current)onClose()}}>
    <div className="drawer-panel">
      <div className="drawer-title"><strong>Choose a topic</strong><button type="button" className="icon-button" aria-label="Close topics" onClick={onClose}><Icon name="close"/></button></div>
      {open&&<Topics key={subject.id} subject={subject} selection={selection} onSelect={onSelect} mobile visible={open}/>}
    </div>
  </dialog>;
}
export default function App(){
  const [catalog,setCatalog]=useState(null);
  const [error,setError]=useState('');
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setError('');setCatalog(null);
    loadCatalog(controller.signal).then(data=>{
      if(!data?.subjects?.length||!data?.source?.revision)throw new Error('Invalid GitHub content catalog.');
      if(!controller.signal.aborted)setCatalog(data);
    }).catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    return()=>controller.abort();
  },[attempt]);
  if(!catalog)return <div className="catalog-state">
    <div className="catalog-panel">
      <div className="brand"><span className="brand-mark"><Icon name="code" size={24}/></span><span><strong>MERN Stack</strong><small>by Kabeerul</small></span></div>
      {error?<div role="alert"><h1>Could not connect to GitHub</h1><p>{error}</p><button className="primary" type="button" onClick={()=>setAttempt(n=>n+1)}>Try again</button></div>:<p className="catalog-wait" role="status"><span className="loading-dot"/> Loading subjects from GitHub…</p>}
    </div>
  </div>;
  return <LearningApp key={catalog.source.revision} catalog={catalog}/>;
}
function LearningApp({catalog}){
  const [selection,setSelection]=useState(()=>initialSelection(catalog));
  const [drawer,setDrawer]=useState(false);
  const closeDrawer=useCallback(()=>setDrawer(false),[]);
  const [notice,setNotice]=useState('');
  const heading=useRef(null);
  const timeout=useRef(null);
  const subject=catalog.subjects.find(s=>s.id===selection.subject);
  const index=subject.topics.findIndex(t=>t.id===selection.topic);
  const topic=subject.topics[index];
  const previous=stepSelection(catalog,selection,-1);
  const next=stepSelection(catalog,selection,1);
  const guideLabel=subject.id==='dsa-javascript'?'Roadmap':'Project guide';
  const documents=selection.view==='quiz'?[]:selection.view==='project'?[subject.projectGuide]:selection.view==='qa'?topic.qa:topic.notes;
  const route=toHash(selection);
  useEffect(()=>{
    const readLocation=()=>setSelection(resolveSelection(catalog,parseHash(location.hash)));
    window.addEventListener('popstate',readLocation);
    window.addEventListener('hashchange',readLocation);
    return ()=>{window.removeEventListener('popstate',readLocation);window.removeEventListener('hashchange',readLocation)};
  },[]);
  useLayoutEffect(()=>{
    if(location.hash!==route)history.replaceState(null,'',route);
    try{localStorage.setItem(storageKey,JSON.stringify(selection))}catch{}
    window.scrollTo({top:0,left:0,behavior:'auto'});
    document.title=(selection.view==='quiz'?'Quiz: '+topic.title:selection.view==='project'?guideLabel:topic.title)+' | MERN Stack by Kabeerul';
  },[route]);
  useEffect(()=>()=>clearTimeout(timeout.current),[]);
  function navigate(value) {
    if(!value)return;
    const resolved=resolveSelection(catalog,value);
    const hash=toHash(resolved);
    if(location.hash!==hash)history.pushState(null,'',hash);
    setSelection(resolved);
    setDrawer(false);
    if(hash===route)window.scrollTo({top:0,left:0,behavior:'auto'});
  }
  function onTopic(id){navigate({subject:subject.id,topic:id,view:'notes'});}
  function notification(message){
    setNotice(message);clearTimeout(timeout.current);
    timeout.current=setTimeout(()=>setNotice(''),3000);
  }
  function onLink(path,href){
    try{
      const url=new URL(href,'https://content.invalid/'+path);
      if(url.origin!=='https://content.invalid')return;
      const target=decodeURIComponent(url.pathname.slice(1));
      const resolved=selectionForPath(catalog,target,selection);
      if(resolved)navigate(resolved);
      else notification('This link points to a separate source document.');
    }catch{notification('This lesson link could not be opened.');}
  }
  async function onCopy(text){
    try { await navigator.clipboard.writeText(text); notification('Code copied'); }
    catch { notification('Select the code and use Copy.'); }
  }
  return <>
    <a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();heading.current?.focus();}}>Skip to lesson</a>
    <Topbar catalog={catalog} selection={selection} onSubject={id=>navigate(subjectSelection(catalog,id))} onMenu={()=>setDrawer(true)} drawerOpen={drawer}/>
    <aside className="desktop-sidebar"><Topics key={subject.id} subject={subject} selection={selection} onSelect={onTopic}/></aside>
    <MobileDrawer open={drawer} onClose={closeDrawer} subject={subject} selection={selection} onSelect={onTopic}/>
    <main className="main" id="main-content" tabIndex={-1} ref={heading}>
      <div className="lesson-column">
        <div className="lesson-toolbar">
          <div className="breadcrumb"><span>{subject.label}</span><Icon name="right" size={15}/><span>Topic {index+1} of {subject.topics.length}</span></div>
          <div className="view-tabs" role="group" aria-label="Topic content">
            <button type="button" aria-pressed={selection.view==='notes'} onClick={()=>navigate({...selection,view:'notes'})}>Lesson</button>
            <button type="button" aria-pressed={selection.view==='qa'} onClick={()=>navigate({...selection,view:'qa'})}>Interview Q&amp;A</button>
            <button type="button" aria-pressed={selection.view==='quiz'} onClick={()=>navigate({...selection,view:'quiz'})}>Quiz</button>
            {subject.projectGuide && (subject.id==='dsa-javascript'||index===subject.topics.length-1) && <button type="button" aria-pressed={selection.view==='project'} onClick={()=>navigate({...selection,view:'project'})}>{guideLabel}</button>}
          </div>
        </div>
        <h1 className="current-title">{selection.view==='project'?subject.label+' — '+guideLabel:topic.title}</h1>
        {selection.view==='quiz'?<QuizPanel key={route} subject={subject.id} topic={topic.id} revision={catalog.source.revision} onLesson={()=>navigate({...selection,view:'notes'})}/>:<>
        <div className="lesson-documents" key={route}>
          {documents.map((path,i)=><LessonFrame key={path} path={path} revision={catalog.source.revision} title={(selection.view==='project'?guideLabel:topic.title)+(documents.length>1?' — Part '+(i+1):'')} displayedTitle={i===0&&selection.view==='notes'?topic.title:undefined} onNavigate={onLink} onCopy={onCopy}/>)}
        </div>
        {(selection.view==='notes'||selection.view==='qa')&&<QuizStart onStart={()=>navigate({...selection,view:'quiz'})}/>}
        </>}
        <nav className="lesson-navigation" aria-label="Previous and next topic">
          <button type="button" className="topic-nav previous" disabled={!previous} onClick={()=>navigate(previous)}>
            <span className="nav-arrow"><Icon name="arrowLeft" size={21}/></span><span><small>Previous Topic</small><strong>{previous?subject.topics[index-1].title:'First topic'}</strong></span>
          </button>
          <button type="button" className="topic-nav next" disabled={!next} onClick={()=>navigate(next)}>
            <span><small>Next Topic</small><strong>{next?subject.topics[index+1].title:'Last topic'}</strong></span><span className="nav-arrow"><Icon name="arrowRight" size={21}/></span>
          </button>
        </nav>
      </div>
    </main>
    {notice&&<div className="toast" role="status">{notice}</div>}
  </>;
}
