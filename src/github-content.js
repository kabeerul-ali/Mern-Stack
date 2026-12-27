import { makeCatalog, contentPaths, safePath } from './content-model.js';
const githubSource = Object.freeze({
  owner: 'kabeerul-ali',
  repo: 'Mern-Stack',
  branch: 'clear-clean-explain',
});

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

export function createGitHubContent({ token = '', fetchImpl = globalThis.fetch, ttlMs = 60_000, now = Date.now, maxDocuments = 64 } = {}) {
  const auth = token.trim();
  let current = null;
  let checkedAt = 0;
  let pendingCatalog = null;
  const catalogs = new Map();
  const documents = new Map();
  const inFlight = new Map();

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
      if (response.status === 401 || response.status === 403) throw new ContentError(502, 'GitHub access was denied. Check VITE_GITHUB_TOKEN in .env.local and repository Contents read permission.');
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
    while (catalogs.size > 4) catalogs.delete(catalogs.keys().next().value);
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
  return {getCatalog,getLesson};
}
