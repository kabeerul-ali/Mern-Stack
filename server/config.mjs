import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export function loadServerEnv() {
  const path = resolve(process.cwd(), '.env');
  if (existsSync(path)) process.loadEnvFile(path);
  return process.env;
}

export const githubSource = Object.freeze({
  owner: 'kabeerul-ali',
  repo: 'Mern-Stack',
  branch: 'clear-clean-explain',
});
