import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join, relative } from 'node:path';
import assert from 'node:assert/strict';
import { contentPaths, safePath } from './content-model.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
const catalog = JSON.parse(await readFile(resolve(root, 'src/data/catalog.json'), 'utf8'));
const paths = contentPaths(catalog);
const content = resolve(root, 'public/content');
for (const path of paths) {
  assert.ok(safePath(path), 'Invalid path: ' + path);
  const html = await readFile(resolve(content, path), 'utf8');
  assert.match(html, /^\s*<!doctype html>/i, path);
}
async function walk(dir) {
  const result = [];
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(file));
    else result.push(relative(content,file).split('\\').join('/'));
  }
  return result.sort();
}
assert.deepEqual(await walk(content), paths, 'Snapshot should contain exactly the catalog documents');
console.log('Content verified: ' + catalog.subjects.length + ' subjects, ' + catalog.subjects.reduce((s,p)=>s+p.topics.length,0) + ' topics, ' + paths.length + ' HTML documents.');
