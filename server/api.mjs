import { ContentError, createGitHubContent } from './github-content.mjs';

function send(res,status,body,type='application/json; charset=utf-8',extra={}) {
  const output=type.startsWith('application/json')?JSON.stringify(body):body;
  res.writeHead(status,{
    'Content-Type':type,
    'Content-Length':Buffer.byteLength(output),
    'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'",
    ...extra,
  });
  res.end(output);
}
export function createApi({token,service=createGitHubContent({token})}={}) {
  return async function handleApi(req,res,next) {
    const url=new URL(req.url ?? '/', 'http://localhost');
    if (!url.pathname.startsWith('/api/')) {if(next)return next();return send(res,404,{error:'Not found.'});}
    if (req.method!=='GET') return send(res,405,{error:'Method not allowed.'},undefined,{Allow:'GET'});
    try{
      if (url.pathname==='/api/catalog') {
        return send(res,200,await service.getCatalog());
      }
      if (url.pathname==='/api/lesson') {
        const path=url.searchParams.get('path');
        const revision=url.searchParams.get('revision');
        const html=await service.getLesson(path,revision);
        // Never execute lesson HTML at the API endpoint; the React app renders it in a sandbox.
        return send(res,200,html,'text/plain; charset=utf-8');
      }
      return send(res,404,{error:'API route not found.'});
    }catch(error){
      const known=error instanceof ContentError;
      return send(res,known?error.status:500,{error:known?error.message:'Unable to load learning content.'},undefined,error.retryAfter?{'Retry-After':String(error.retryAfter)}:{});
    }
  };
}
