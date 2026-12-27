import React, { useEffect, useState } from 'react';
import { loadLesson } from './api.js';
import { SandboxedLesson } from './SandboxedLesson.jsx';
import { NativeLesson } from './NativeLesson.jsx';

const mobileQuery = '(max-width: 1023px)';
function useNativeReading() {
  const [native,setNative] = useState(() => matchMedia(mobileQuery).matches);
  useEffect(() => {
    const query = matchMedia(mobileQuery);
    const sync = () => setNative(query.matches);
    sync();
    query.addEventListener?.('change',sync);
    if (!query.addEventListener) query.addListener(sync);
    return () => {
      query.removeEventListener?.('change',sync);
      if (!query.removeEventListener) query.removeListener(sync);
    };
  },[]);
  return native;
}

export function LessonFrame({path,revision,title,displayedTitle,onNavigate,onCopy}) {
  const [state,setState] = useState({html:null,error:null});
  const [attempt,setAttempt] = useState(0);
  const native = useNativeReading();
  useEffect(() => {
    const controller = new AbortController();
    setState({html:null,error:null});
    loadLesson(path,revision,controller.signal).then(html => {
      if(controller.signal.aborted) return;
      // Validate before mounting either layout. The native reader only imports
      // allow-listed static nodes; the original scripts run in the sandbox.
      if (!new DOMParser().parseFromString(html,'text/html').querySelector('main article.content'))
        throw new Error('Invalid lesson document');
      setState({html,error:null});
    }).catch(error => {
      if(!controller.signal.aborted) setState({html:null,error:error.message});
    });
    return () => controller.abort();
  },[path,revision,attempt]);

  if (state.error) return <div className="lesson-error" role="alert">
    <h2>Could not load this lesson</h2><p>{state.error}</p>
    <button className="primary" type="button" onClick={()=>setAttempt(n=>n+1)}>Try again</button>
    <a href={'https://github.com/kabeerul-ali/Mern-Stack/blob/'+revision+'/'+path.split('/').map(encodeURIComponent).join('/')} target="_blank" rel="noreferrer">View source on GitHub</a>
  </div>;
  if (!state.html) return <div className="lesson-loading" role="status"><span className="loading-dot"/> Loading lesson…</div>;
  const props = {html:state.html,path,title,displayedTitle,onNavigate,onCopy};
  return native ? <NativeLesson {...props}/> : <SandboxedLesson {...props}/>;
}
