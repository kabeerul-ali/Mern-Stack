import React, { useEffect, useRef, useState } from 'react';
import { makeLessonDocument } from './lesson-document.js';

export function LessonFrame({ path, title, displayedTitle, onNavigate, onCopy }) {
  const iframe = useRef(null);
  const callbacks = useRef({ onNavigate, onCopy });
  callbacks.current = { onNavigate, onCopy };
  const [state, setState] = useState({ document: null, error: null, token: null });
  const [height, setHeight] = useState(350);
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const token = globalThis.crypto?.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    setState({document:null,error:null,token});
    setReady(false);
    setHeight(350);
    const url = import.meta.env.BASE_URL + 'content/' + path.split('/').map(encodeURIComponent).join('/');
    fetch(url,{signal: controller.signal})
      .then(response => {
        if (!response.ok) throw new Error('Lesson file is unavailable (' + response.status + ').');
        return response.text();
      })
      .then(html => {
        if (!controller.signal.aborted) setState({document:makeLessonDocument(html,token,displayedTitle),error:null,token});
      })
      .catch(error => {
        if (!controller.signal.aborted) setState({document:null,error:error.message,token});
      });
    return () => controller.abort();
  },[path,attempt,displayedTitle]);
  useEffect(() => {
    function receive(event) {
      if (event.source !== iframe.current?.contentWindow || event.data?.channel !== 'mern-lesson' || event.data?.token !== state.token) return;
      const {type,height:nextHeight,href,text,offset} = event.data;
      if (type === 'resize' && Number.isFinite(nextHeight) && nextHeight > 0 && nextHeight < 200000) {
        setHeight(Math.ceil(nextHeight));
        setReady(true);
      } else if (type === 'navigate' && typeof href === 'string') {
        callbacks.current.onNavigate(path,href);
      } else if (type === 'anchor' && Number.isFinite(offset)) {
        const top = iframe.current.getBoundingClientRect().top + window.scrollY + offset;
        const header = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
        window.scrollTo({top:Math.max(0,top-header-16),behavior:'auto'});
      } else if (type === 'copy' && typeof text === 'string' && text.length < 200000) {
        callbacks.current.onCopy(text);
      } else if (type === 'ready') {
        setReady(true);
      }
    }
    window.addEventListener('message',receive);
    return () => window.removeEventListener('message',receive);
  },[state.token,path]);
  // If the document cannot initialize, offer a sensible standalone fallback.
  useEffect(() => {
    if (!state.document || ready) return;
    const timeout = setTimeout(() => setState(s => ({...s,error:'The interactive lesson did not initialize.'})),8000);
    return () => clearTimeout(timeout);
  },[state.document,ready]);
  if (state.error) return (
    <div className="lesson-error" role="alert">
      <h2>Could not load this lesson</h2><p>{state.error}</p>
      <button className="primary" type="button" onClick={() => setAttempt(n => n+1)}>Try again</button>
      <a href={import.meta.env.BASE_URL + 'content/' + path.split('/').map(encodeURIComponent).join('/')} target="_blank" rel="noreferrer">Open original HTML</a>
    </div>
  );
  return (
    <section className="lesson-frame-wrap" aria-label={title} aria-busy={!ready}>
      {!ready && <div className="lesson-loading" role="status"><span className="loading-dot" /> Loading lesson…</div>}
      {state.document && <iframe
        ref={iframe} className="lesson-frame" title={title}
        srcDoc={state.document}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        allow="clipboard-write" referrerPolicy="no-referrer"
        style={{height:height+'px',visibility:ready?'visible':'hidden'}}
      />}
    </section>
  );
}
