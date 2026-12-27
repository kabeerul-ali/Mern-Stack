import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createApi } from './server/api.mjs';

export default defineConfig(({mode}) => {
  // loadEnv without a prefix is used only in this server-side config.
  // Never pass the resulting object into Vite define or frontend code.
  const env=loadEnv(mode,process.cwd(),'');
  const api=createApi({token:process.env.GITHUB_TOKEN ?? env.GITHUB_TOKEN});
  return {
    plugins: [
      react(),
      {
        name:'github-content-api',
        configureServer(server){server.middlewares.use((req,res,next)=>{void api(req,res,next);});},
        configurePreviewServer(server){server.middlewares.use((req,res,next)=>{void api(req,res,next);});},
      },
    ],
    base:'./',
    server:{host:'127.0.0.1',port:5173},
    preview:{host:'127.0.0.1',port:4173},
  };
});
