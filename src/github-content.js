import { makeCatalog, contentPaths, safePath, githubSource } from './content-model.js';
import { makeQuizIndex, validateQuiz } from './quiz-model.js';

export class ContentError extends Error {
  constructor(status, message, retryAfter) {
    super(message);
    this.name = 'ContentError';
    this.status = status;
    this.retryAfter = retryAfter;
  }
}
const validRevision = value => typeof value === 'string' && /^[a-f0-9]{40}$/i.test(value);
const base = 'https://api.github.com/repos/' + githubSource.owner + '/' + githubSource.repo;
const encodedPath = path => path.split('/').map(encodeURIComponent).join('/');
const MAX_BYTES = 2 * 1024 * 1024;
const TRACKER = 'ROADMAP-CONTENT-TRACKER.json';
const QUIZ_MANIFEST = 'QUIZ-MANIFEST.json';

export function createGitHubContent({ token = '', fetchImpl = globalThis.fetch, ttlMs = 60_000, now = Date.now, maxDocuments = 64 } = {}) {
  const auth = token.trim();
  let current = null;
  let checkedAt = 0;
  let pendingCatalog = null;
  const catalogs = new Map();
  const documents = new Map();
  const inFlight = new Map();
  const quizIndexes = new Map();
  const quizIndexInFlight = new Map();
  const quizzes = new Map();
  const quizInFlight = new Map();

  async function githubGet(url, accept) {
    const headers = {
      Accept: accept,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(auth ? { Authorization: 'Bearer ' + auth } : {}),
    };
    let response;
    try {
      response = await fetchImpl(url, { headers, mode: 'cors', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(20_000) });
    } catch (error) {
      throw new ContentError(error?.name === 'TimeoutError' ? 504 : 502, 'Could not connect to GitHub. Check your connection and try again.');
    }
    if (!response.ok) {
      const rateLimited = response.status === 429 || ((response.status === 403) && (response.headers.get('x-ratelimit-remaining') === '0' || response.headers.has('retry-after')));
      if (rateLimited) {
        const retry = Number(response.headers.get('retry-after')) || Math.max(1, Number(response.headers.get('x-ratelimit-reset')) - Math.floor(now()/1000)) || 60;
        throw new ContentError(429, 'GitHub API rate limit reached. Wait before retrying; configure a GitHub token for authenticated access.', Math.min(3600, Math.ceil(retry)));
      }
      if (response.status === 401 || response.status === 403) throw new ContentError(502, 'GitHub access was denied. Check repository access and the server-side GITHUB_TOKEN (if configured).');
      if (response.status === 404) throw new ContentError(502, 'GitHub source content was not found. Check repository access and the content branch.');
      throw new ContentError(502, 'GitHub returned an upstream error. Please try again.');
    }
    const size = Number(response.headers.get('content-length'));
    if (size > MAX_BYTES) throw new ContentError(502, 'GitHub source document exceeds the size limit.');
    const reader = response.body?.getReader();
    if (!reader) throw new ContentError(502, 'GitHub returned an empty response.');
    const decoder = new TextDecoder();
    let text = '';
    let bytes = 0;
    try {
      while (true) {
        const {value, done} = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > MAX_BYTES) {
          await reader.cancel();
          throw new ContentError(502, 'GitHub source document exceeds the size limit.');
        }
        text += decoder.decode(value, { stream: true });
      }
    } catch (error) {
      if (error instanceof ContentError) throw error;
      throw new ContentError(502, 'GitHub response was interrupted. Try again.');
    } finally {reader.releaseLock();}
    return text + decoder.decode();
  }
  async function json(url) {
    const text = await githubGet(url, 'application/vnd.github+json');
    try { return JSON.parse(text); }
    catch { throw new ContentError(502, 'GitHub returned an invalid response.'); }
  }
  async function rawFile(path, revision) {
    return githubGet(base + '/contents/' + encodedPath(path) + '?ref=' + revision, 'application/vnd.github.raw+json');
  }

  async function refresh() {
    const ref = await json(base + '/git/ref/heads/' + encodeURIComponent(githubSource.branch));
    const revision = ref.object?.sha;
    if (!validRevision(revision)) throw new ContentError(502, 'GitHub returned an invalid branch revision.');
    if (current?.source?.revision === revision) {
      checkedAt = now();
      return current;
    }
    const trackerText = await rawFile(TRACKER, revision);
    let catalog;
    try { catalog = makeCatalog(JSON.parse(trackerText), revision); }
    catch { throw new ContentError(502, 'The GitHub roadmap tracker is invalid or incomplete. Update the content branch and retry.'); }
    const allowed = new Set(contentPaths(catalog));
    catalogs.set(revision, {catalog, allowed});
    // Keep a few previous revisions to support tabs opened before a content update.
    while (catalogs.size > 4) {
      const oldest = catalogs.keys().next().value;
      catalogs.delete(oldest);
      quizIndexes.delete(oldest);
      for (const key of quizzes.keys()) if (key.startsWith(oldest + ':')) quizzes.delete(key);
    }
    current = catalog;
    checkedAt = now();
    return catalog;
  }
  async function getCatalog() {
    if (current && now()-checkedAt < ttlMs) return current;
    if (pendingCatalog) return pendingCatalog;
    pendingCatalog = refresh();
    try {return await pendingCatalog;}
    finally {pendingCatalog = null;}
  }
  async function getLesson(path, revision) {
    if (!validRevision(revision) || !safePath(path)) throw new ContentError(400, 'Invalid lesson path or revision.');
    if (!catalogs.has(revision)) await getCatalog();
    const source = catalogs.get(revision);
    if (!source) throw new ContentError(409, 'The catalog version has changed. Reload the platform to get the latest lessons.');
    if (!source.allowed.has(path)) throw new ContentError(404, 'This lesson is not listed in the GitHub roadmap.');
    const key = revision + ':' + path;
    if (documents.has(key)) {
      const cached = documents.get(key);
      documents.delete(key); documents.set(key,cached);
      return cached;
    }
    if (inFlight.has(key)) return inFlight.get(key);
    const pending = (async () => {
      const html = await rawFile(path,revision);
      if (!/^\s*<!doctype html>/i.test(html) || !/<main[\s>]/i.test(html)) throw new ContentError(502, 'GitHub returned an invalid lesson document.');
      documents.set(key,html);
      while (documents.size > maxDocuments) documents.delete(documents.keys().next().value);
      return html;
    })();
    inFlight.set(key,pending);
    try {return await pending;}
    finally {inFlight.delete(key);}
  }
  async function getQuizIndex(revision) {
    if (!catalogs.has(revision)) await getCatalog();
    const source = catalogs.get(revision);
    if (!source) throw new ContentError(409, 'The catalog version has changed. Reload the platform to get the latest quizzes.');
    if (quizIndexes.has(revision)) return quizIndexes.get(revision);
    if (quizIndexInFlight.has(revision)) return quizIndexInFlight.get(revision);
    const pending = (async () => {
      const raw = await rawFile(QUIZ_MANIFEST, revision);
      let index;
      try { index = makeQuizIndex(JSON.parse(raw), source.catalog); }
      catch { throw new ContentError(502, 'The GitHub quiz manifest is invalid or incomplete. Try again after the content is corrected.'); }
      if (catalogs.has(revision)) quizIndexes.set(revision, index);
      return index;
    })();
    quizIndexInFlight.set(revision, pending);
    try { return await pending; }
    finally { quizIndexInFlight.delete(revision); }
  }
  async function getQuiz(subject, topic, revision) {
    if (!validRevision(revision) || typeof subject !== 'string' || !/^[a-z0-9-]{1,40}$/.test(subject) ||
        typeof topic !== 'string' || !/^[0-9]{2,3}$/.test(topic)) {
      throw new ContentError(400, 'Invalid quiz topic or revision.');
    }
    if (!catalogs.has(revision)) await getCatalog();
    const source = catalogs.get(revision);
    if (!source) throw new ContentError(409, 'The catalog version has changed. Reload the platform to get the latest quizzes.');
    if (!source.catalog.subjects.find(s => s.id === subject)?.topics.some(t => t.id === topic))
      throw new ContentError(404, 'This quiz topic is not listed in the GitHub roadmap.');
    const key = revision + ':' + subject + '/' + topic;
    if (quizzes.has(key)) {
      const cached = quizzes.get(key);
      quizzes.delete(key); quizzes.set(key, cached);
      return cached;
    }
    if (quizInFlight.has(key)) return quizInFlight.get(key);
    const pending = (async () => {
      const index = await getQuizIndex(revision);
      const entry = index.get(subject + '/' + topic);
      if (!entry) throw new ContentError(404, 'This topic has no quiz in the GitHub manifest.');
      const raw = await rawFile(entry.path, revision);
      let bank;
      try { bank = validateQuiz(JSON.parse(raw), entry); }
      catch { throw new ContentError(502, 'GitHub returned an invalid quiz. Try again after the content is corrected.'); }
      if (catalogs.has(revision)) {
        quizzes.set(key, bank);
        while (quizzes.size > maxDocuments) quizzes.delete(quizzes.keys().next().value);
      }
      return bank;
    })();
    quizInFlight.set(key, pending);
    try { return await pending; }
    finally { quizInFlight.delete(key); }
  }
  return {getCatalog,getLesson,getQuiz};
}
