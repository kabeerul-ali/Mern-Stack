import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadServerEnv } from './config.mjs';
import { createApi } from './api.mjs';

const env=loadServerEnv();
const port=Number(env.PORT || 4173);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid PORT.');
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const mime={
  '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8',
  '.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon',
  '.woff2':'font/woff2',
};
const api=createApi({token:env.GITHUB_TOKEN});
function error(res,status,message){res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(message);}
async function staticFile(req,res){
  if(!['GET','HEAD'].includes(req.method))return error(res,405,'Method not allowed');
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const path=resolve(root,pathname==='/'?'index.html':'.'+pathname);
    if(!path.startsWith(resolve(root)+sep))return error(res,404,'Not found');
    if(!Object.hasOwn(mime,extname(path)))return error(res,404,'Not found');
    const info=await stat(path);
    if(!info.isFile())return error(res,404,'Not found');
    res.writeHead(200,{'Content-Type':mime[extname(path)],'Content-Length':info.size,'X-Content-Type-Options':'nosniff','Cache-Control':pathname.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache'});
    if(req.method==='HEAD')return res.end();
    createReadStream(path).on('error',()=>res.destroy()).pipe(res);
  }catch{return error(res,404,'Not found. Run npm run build before npm start.');}
}
try{await stat(resolve(root,'index.html'))}
catch{console.error('Production build missing. Run npm run build first.');process.exit(1);}
createServer((req,res)=>{void api(req,res,()=>staticFile(req,res));}).listen(port,env.HOST||'0.0.0.0',()=>{
  console.log('MERN Stack by Kabeerul — http://localhost:'+port);
  console.log(env.GITHUB_TOKEN?.trim()?'GitHub authenticated API mode':'GitHub public API mode (set GITHUB_TOKEN for authenticated access).');
});
