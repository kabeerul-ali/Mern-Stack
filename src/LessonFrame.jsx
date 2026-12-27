import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { makeLessonDocument } from './lesson-document.js';
import { loadLesson } from './api.js';

export function LessonFrame({ path, revision, title, displayedTitle, onNavigate, onCopy }) {
  const iframe = useRef(null);
  const container = useRef(null);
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
    const width = container.current?.clientWidth;
    iframe.current?.contentWindow?.postMessage({channel:'mern-lesson-parent',token,type,
      ...(type === 'measure' && width > 0 ? {width} : {})},'*');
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

  // Always send the actual available width, including when the phone rotates
  // or the desktop sidebar appears/disappears. Some mobile browsers delay
  // iframe resize events or choose a larger intrinsic iframe viewport.
  useLayoutEffect(() => {
    if (!state.document || !container.current) return;
    const node = container.current;
    let lastWidth = 0;
    const sync = () => {
      const width = node.clientWidth;
      if (width > 0 && width !== lastWidth) {
        lastWidth = width;
        send('measure',state.token);
      }
    };
    sync();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(sync) : null;
    observer?.observe(node);
    window.addEventListener('resize',sync);
    window.addEventListener('orientationchange',sync);
    const visible = () => {
      if (!document.hidden) send('measure',state.token);
    };
    document.addEventListener('visibilitychange',visible);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize',sync);
      window.removeEventListener('orientationchange',sync);
      document.removeEventListener('visibilitychange',visible);
    };
  },[state.document,state.token]);

  // If layout communication is delayed, still give the user a full readable
  // frame and keep retrying at a slower rate until it recovers automatically.
  useEffect(() => {
    if (!state.document || phase === 'ready') return;
    const request = () => send('measure',state.token);
    request();
    const interval = setInterval(request,phase === 'fallback' ? 1800 : 400);
    const timeout = phase === 'loading' ? setTimeout(() => {
      setPhase(previous => previous === 'ready' ? previous : 'fallback');
    },3500) : undefined;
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
    <section ref={container} className="lesson-frame-wrap" aria-label={title} aria-busy={!ready&&!fallback} data-layout={phase}>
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
        style={ready?{height:height+'px'}:undefined}
      />}
    </section>
  );
}
