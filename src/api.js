const base = import.meta.env.BASE_URL + 'api/';
async function request(path,signal,format) {
  const res = await fetch(base+path,{signal,cache:'no-store'});
  if (!res.ok) {
    const error = await res.json().catch(()=>({}));
    throw new Error(error.error || 'Content API is unavailable ('+res.status+').');
  }
  return format==='json'?res.json():res.text();
}
export const loadCatalog = signal => request('catalog',signal,'json');
export function loadLesson(path,revision,signal) {
  return request('lesson?'+new URLSearchParams({path,revision}),signal,'text');
}
