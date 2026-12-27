import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { makeLessonDocument } from './lesson-document.js';
import { loadLesson } from './api.js';

export function LessonFrame({ path, revision, title, displayedTitle, onNavigate, onCopy }) {
  const iframe = useRef(null);
  const callbacks = useRef({ onNavigate, onCopy });
  callbacks.current = { onNavigate, onCopy };
  const [state, setState] = useState({ document: null, error: null, token: null });
  const [height, setHeight] = useState(420);
  const [phase, setPhase] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const ready = phase === 'ready';
  const fallback = phase === 'fallback';

  useEffect(() => {
    const controller = new AbortController();
    const token = globalThis.crypto?.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    setState({document:null,error:null,token});
    setPhase('loading');
    setHeight(420);
    loadLesson(path,revision,controller.signal)
      .then(html => {
        if (!controller.signal.aborted) setState({document:makeLessonDocument(html,token,displayedTitle),error:null,token});
      })
      .catch(error => {
        if (!controller.signal.aborted) setState({document:null,error:error.message,token});
      });
    return () => controller.abort();
  },[path,revision,attempt,displayedTitle]);

  function send(type, token=state.token) {
    if (!token) return;
    iframe.current?.contentWindow?.postMessage({channel:'mern-lesson-parent',token,type},'*');
  }

  // Register before painting the iframe so a fast initial measure is not lost.
  useLayoutEffect(() => {
    if (!state.token) return;
    function receive(event) {
      if (event.source !== iframe.current?.contentWindow || event.data?.channel !== 'mern-lesson' || event.data?.token !== state.token) return;
      const {type,height:nextHeight,href,text,offset} = event.data;
      if (type === 'resize' && Number.isFinite(nextHeight) && nextHeight > 0 && nextHeight < 200000) {
        setHeight(Math.ceil(nextHeight));
        setPhase('ready');
        send('ack',state.token);
      } else if (type === 'navigate' && typeof href === 'string') {
        callbacks.current.onNavigate(path,href);
      } else if (type === 'anchor' && Number.isFinite(offset)) {
        if (!iframe.current) return;
        const top = iframe.current.getBoundingClientRect().top + window.scrollY + offset;
        const header = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
        window.scrollTo({top:Math.max(0,top-header-16),behavior:'auto'});
      } else if (type === 'copy' && typeof text === 'string' && text.length < 200000) {
        callbacks.current.onCopy(text);
      }
    }
    window.addEventListener('message',receive);
    return () => window.removeEventListener('message',receive);
  },[state.token,path]);

  // Request measurements explicitly as well as accepting child-initiated ones.
  // A delayed or dropped message must not make a valid HTML document disappear.
  useEffect(() => {
    if (!state.document || phase !== 'loading') return;
    const request = () => send('measure',state.token);
    request();
    const interval = setInterval(request,400);
    const timeout = setTimeout(() => {
      setPhase(previous => previous === 'ready' ? previous : 'fallback');
    },10000);
    return () => {clearInterval(interval);clearTimeout(timeout);};
  },[state.document,state.token,phase]);

  function retryLayout() {
    setPhase('loading');
    send('measure');
  }

  if (state.error) return (
    <div className="lesson-error" role="alert">
      <h2>Could not load this lesson</h2><p>{state.error}</p>
      <button className="primary" type="button" onClick={() => setAttempt(n => n+1)}>Try again</button>
      <a href={'https://github.com/kabeerul-ali/Mern-Stack/blob/' + revision + '/' + path.split('/').map(encodeURIComponent).join('/')} target="_blank" rel="noreferrer">View source on GitHub</a>
    </div>
  );
  return (
    <section className="lesson-frame-wrap" aria-label={title} aria-busy={!ready&&!fallback}>
      {!state.document && <div className="lesson-loading" role="status"><span className="loading-dot" /> Loading lesson…</div>}
      {fallback && <div className="lesson-layout-notice" role="status">
        <span>The lesson is loaded. Scroll inside it if automatic sizing is unavailable.</span>
        <button type="button" onClick={retryLayout}>Fit lesson</button>
      </div>}
      {state.document && <iframe
        ref={iframe} className="lesson-frame" title={title}
        srcDoc={state.document}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        allow="clipboard-write" referrerPolicy="no-referrer"
        onLoad={()=>send('measure')}
        style={{height:ready?height+'px':'clamp(360px, 70dvh, 700px)'}}
      />}
    </section>
  );
}
