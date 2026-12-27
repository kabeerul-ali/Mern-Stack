import { createGitHubContent } from '../../src/github-content.js';
const content = createGitHubContent({token: process.env.GITHUB_TOKEN || ''});
export const handler = async event => {
  const headers = {'Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'};
  const reply = (statusCode, data, extra = {}) => ({statusCode,headers:{...headers,...extra},body:JSON.stringify(data)});
  if (event.httpMethod !== 'GET') return reply(405,{message:'Method not allowed'});
  const q = event.queryStringParameters || {};
  try {
    if (q.action === 'catalog') return reply(200,await content.getCatalog(),{'Cache-Control':'public, max-age=30'});
    if (q.action === 'lesson') return reply(200,await content.getLesson(q.path,q.revision),{'Cache-Control':'public, max-age=60'});
    if (q.action === 'quiz') return reply(200,await content.getQuiz(q.subject,q.topic,q.revision),{'Cache-Control':'public, max-age=60'});
    return reply(400,{message:'Invalid action'});
  } catch (error) {
    return reply(error.status || 502,{message:error.status ? error.message : 'Content unavailable',retryAfter:error.retryAfter},{'Cache-Control':'no-store'});
  }
};
