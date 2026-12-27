import { execFileSync } from 'node:child_process';
import { mkdir, writeFile, rename, rm, mkdtemp } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeCatalog, contentPaths } from './content-model.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 16 * 1024 * 1024 });
const source = 'refs/remotes/origin/clear-clean-explain';
console.log('Fetching canonical content branch...');
git('fetch', '--no-tags', 'origin', 'refs/heads/clear-clean-explain:' + source);
const revision = git('rev-parse', source).toString().trim();
const tracker = JSON.parse(git('show', revision + ':ROADMAP-CONTENT-TRACKER.json').toString());
const catalog = makeCatalog(tracker, revision);
const paths = contentPaths(catalog);
const publicDir = resolve(root, 'public');
const staged = await mkdtemp(join(publicDir, '.content-sync-'));
const current = join(publicDir, 'content');
const backup = join(staged, 'previous');
const next = join(staged, 'next');
let backedUp = false;
let installed = false;
try {
  for (const path of paths) {
    const bytes = git('show', revision + ':' + path);
    if (!/^\s*<!doctype html>/i.test(bytes.toString('utf8'))) throw new Error('Expected HTML document: ' + path);
    const output = join(next, path);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, bytes);
  }
  try { await rename(current, backup); backedUp = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await rename(next, current);
  installed = true;
  const data = join(root, 'src', 'data', 'catalog.json');
  const tempData = data + '.tmp';
  await writeFile(tempData, JSON.stringify(catalog, null, 2) + '\n');
  await rename(tempData, data);
  console.log('Synced ' + paths.length + ' documents from ' + revision.slice(0, 12));
} catch (error) {
  if (installed) await rm(current, { recursive: true, force: true });
  if (backedUp) await rename(backup, current);
  throw error;
} finally { await rm(staged, { recursive: true, force: true }); }
