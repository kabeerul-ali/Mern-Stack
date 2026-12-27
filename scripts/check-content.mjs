import { loadEnv } from 'vite';
import { createGitHubContent } from '../src/github-content.js';
import { contentPaths } from '../src/content-model.js';

const env=loadEnv('development',process.cwd(),'VITE_');
const service=createGitHubContent({token:process.env.VITE_GITHUB_TOKEN ?? env.VITE_GITHUB_TOKEN});
try{
  const catalog=await service.getCatalog();
  const paths=contentPaths(catalog);
  const first=catalog.subjects[0].topics[0].notes[0];
  const lesson=await service.getLesson(first,catalog.source.revision);
  console.log('GitHub source:',catalog.source.repository+' / '+catalog.source.branch+' @ '+catalog.source.revision.slice(0,12));
  console.log('Catalog:',catalog.subjects.length+' subjects, '+catalog.subjects.reduce((sum,s)=>sum+s.topics.length,0)+' topics, '+paths.length+' referenced documents.');
  console.log('Sample HTML loaded:',first,'('+new TextEncoder().encode(lesson).byteLength+' bytes)');
}catch(error){console.error(error.message);process.exitCode=1;}
