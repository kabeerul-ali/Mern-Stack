import { ContentError, createGitHubContent } from './github-content.js';

// Production uses a same-origin server function; local Vite uses public GitHub.
const local = createGitHubContent();
async function request(action, params = {}) {
  const response = await fetch('/.netlify/functions/github-content?' + new URLSearchParams({action,...params}));
  const data = await response.json();
  if (!response.ok) throw new ContentError(response.status,data.message,data.retryAfter);
  return data;
}
const content = import.meta.env.DEV ? local : {
  getCatalog: () => request('catalog'),
  getLesson: (path,revision) => request('lesson',{path,revision}),
  getQuiz: (subject,topic,revision) => request('quiz',{subject,topic,revision}),
};

// Each caller can cancel its wait independently without cancelling shared,
// bounded GitHub requests that may still serve another mounted lesson.
function cancellable(run, signal) {
  if (signal?.aborted) return Promise.reject(signal.reason);
  const pending = run();
  if (!signal) return pending;
  return new Promise((resolve,reject)=>{
    const abort=()=>{signal.removeEventListener('abort',abort);reject(signal.reason);};
    signal.addEventListener('abort',abort,{once:true});
    pending.then(value=>{signal.removeEventListener('abort',abort);resolve(value);},error=>{signal.removeEventListener('abort',abort);reject(error);});
  });
}
export const loadCatalog = signal => cancellable(()=>content.getCatalog(),signal);
export const loadLesson = (path,revision,signal) => cancellable(()=>content.getLesson(path,revision),signal);

export const loadQuiz = (subject,topic,revision,signal) => cancellable(()=>content.getQuiz(subject,topic,revision),signal);
