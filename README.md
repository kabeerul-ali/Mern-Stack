# MERN Stack by Kabeerul

A responsive React + Vite learning platform backed by the live GitHub content API. The canonical lessons are fetched from the `clear-clean-explain` branch of `kabeerul-ali/Mern-Stack`.

## Run locally

Use Node.js 22 LTS or newer (or Node 20.19+).

```powershell
git clone -b mern-stack-platform --single-branch https://github.com/kabeerul-ali/Mern-Stack.git
cd Mern-Stack
npm ci
Copy-Item .env.example .env
notepad .env
npm run dev
```

Open http://localhost:5173 (or the port Vite prints). The React app and API run together; no separate dev server or database is needed.

## GitHub token

Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) with access to the Mern-Stack repository and **Contents: Read-only** permission. Put it in your local `.env`:

```dotenv
GITHUB_TOKEN=your_personal_access_token
PORT=4173
```

Do not share the token, commit `.env`, or prefix the token variable with `VITE_`. The server uses the token in its Authorization header; browser responses do not include it. Because the content repository is public, an empty token also works in unauthenticated mode, but with lower API rate limits. No secret is included in this repository.

## Live content architecture

```text
React UI
   ↓ same-origin /api/catalog and /api/lesson
Node.js API (server-side token, fixed repository allowlist)
   ↓ GitHub REST API
clear-clean-explain branch
   ├── ROADMAP-CONTENT-TRACKER.json
   └── HTML lessons / interview Q&A / project guides
```

The API reads the latest source branch commit and tracker. On selection, it requests only the needed HTML files at that commit SHA. It holds a short-lived catalog and bounded HTML cache in server memory to avoid excess API calls. No local lesson snapshot or bundled catalog is used. Source updates become visible on reload after the catalog cache expires (up to 60 seconds). If GitHub is unreachable, the app shows a retryable error rather than serving an outdated local copy.

The API checks requested paths against the loaded tracker. Returned HTML is served as text and rendered in an isolated, sandboxed iframe with its original CSP, Canvas animations and browser code labs.

## Learning experience

- All roadmap subjects and their topics appear in roadmap order, using friendly names rather than filenames.
- The first visit begins at the first Web Foundations topic. Selecting a new subject opens its first topic.
- The selected subject, topic and content view restore via URL hash and browser storage.
- Previous/Next controls appear after the lesson and are disabled at the first/last topic of a subject.
- Interview Q&A and the phase project guide remain available within their own views.
- The top navigation stays sticky, the desktop sidebar fixed, and mobile topics open in a drawer.

## Production

```bash
npm test
npm run check:content
npm run build
npm start
```

Open http://localhost:4173, or set `PORT` on your host. Deploy to a Node.js-capable host with `GITHUB_TOKEN` configured as a server environment variable. Unlike a static-only deployment, a running backend is required to keep the token private.

`npm run check:content` checks the real GitHub catalog and loads a sample lesson; it uses the configured token if present. `npm test` uses mocked GitHub responses and tests routing, authentication headers, cache, and input validation, without consuming GitHub quota.

## Project structure

```text
src/
  App.jsx                 Learning layout and live catalog
  api.js                  Same-origin frontend requests
  LessonFrame.jsx         Sandbox lesson renderer
  lesson-document.js      Height/navigation bridge
  navigation.js           Topic routing
server/
  github-content.mjs      GitHub API requests, validation and cache
  content-model.mjs       Roadmap mapping
  api.mjs                 HTTP API endpoints
  index.mjs               Production server
  config.mjs              Server-only environment and source repository
scripts/
  check-content.mjs       Live source check
tests/
  github-api.test.js      API tests
  navigation.test.js      Topic navigation tests
```

Content availability does not mean learner mastery or proof that phase projects have been built/deployed. Server/database examples still require the environment described in each lesson.
