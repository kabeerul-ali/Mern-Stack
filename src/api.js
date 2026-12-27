import { createGitHubContent } from './github-content.js';

// Local-use-only: VITE_ values are part of the browser bundle.
// Use a fine-grained, read-only token, and never publish a token-bearing build.
const content = createGitHubContent({token: import.meta.env.VITE_GITHUB_TOKEN || ''});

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
