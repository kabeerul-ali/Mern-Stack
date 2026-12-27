import { loadServerEnv } from '../server/config.mjs';
import { createGitHubContent } from '../server/github-content.mjs';
import { contentPaths } from '../server/content-model.mjs';

const env=loadServerEnv();
const service=createGitHubContent({token:env.GITHUB_TOKEN});
try{
  const catalog=await service.getCatalog();
  const paths=contentPaths(catalog);
  // Check one lesson without requesting hundreds of files or consuming quota.
  const first=catalog.subjects[0].topics[0].notes[0];
  const lesson=await service.getLesson(first,catalog.source.revision);
  console.log('GitHub source:',catalog.source.repository+' / '+catalog.source.branch+' @ '+catalog.source.revision.slice(0,12));
  console.log('Catalog:',catalog.subjects.length+' subjects, '+catalog.subjects.reduce((sum,s)=>sum+s.topics.length,0)+' topics, '+paths.length+' referenced documents.');
  console.log('Sample HTML loaded:',first,'('+Buffer.byteLength(lesson)+' bytes)');
}catch(error){console.error(error.message);process.exitCode=1;}
