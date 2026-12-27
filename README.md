# MERN Stack by Kabeerul

A local **React + Vite frontend only** learning platform. Subjects, topics, HTML lessons, interview Q&A and project guides load directly from the GitHub REST API for the `main` branch of `kabeerul-ali/Mern-Stack`.

## Run locally

Use Node.js 22 LTS or newer (or Node 20.19+).

```powershell
git clone -b mern-stack-platform --single-branch https://github.com/kabeerul-ali/Mern-Stack.git
cd Mern-Stack
npm ci
Copy-Item .env.example .env.local
notepad .env.local
npm run dev
```

Open http://localhost:5173 (or the port Vite prints). There is no Express, Node API server, database, or local content snapshot.

## GitHub token (optional, local usage only)

The source repository is public, so the app works without a token under GitHub's unauthenticated API rate limit. To authenticate requests, create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) restricted to **Mern-Stack**, with **Contents: Read-only** permission.

In your local `.env.local`:

```dotenv
VITE_GITHUB_TOKEN=your_personal_access_token
```

Restart Vite after changing the file. **VITE_ environment variables are visible to browser code and compiled builds.** The token is not a server-side secret. Do not expose the local dev server to other devices, share a token-bearing bundle, deploy it publicly, or commit/share the token. `.env.local` is Git-ignored. For a public deployment, leave the token blank (public API mode) or use a server-side proxy.

## Direct GitHub data

```text
React + Vite frontend
  ↓ direct GitHub REST API (optional read-only token)
  ↓ main branch commit SHA
ROADMAP-CONTENT-TRACKER.json → subjects/topics
Selected HTML documents → native phone/tablet reader or sandboxed desktop lesson
```

The frontend reads the latest branch revision and tracker, then fetches only the selected documents at the same commit SHA. A short-lived catalog and bounded in-memory cache avoid redundant requests; reloading the page requests the current branch revision. No token or HTML is saved in browser storage. Only subject, topic and view selection is persisted. If GitHub is unreachable, the app displays an error with retry controls.

On phones and tablets (up to 1023px), the main reading content is native, full-width DOM inside a Shadow DOM, not an iframe. The reader uses a strict tag/attribute allow-list and local styles: no repository scripts, remote styles, inline handlers, or active elements execute in the app. Paragraphs, code blocks, tables, Q&A, and practice content scroll with the main page. Canvas diagrams and editable code labs retain independent sandboxed frames in their original positions. The handcrafted CSS introduction exposes its section-specific interactive exercises on demand, keeping its explanatory text native. Desktop keeps the original sandboxed full-lesson view.

The iframe layout handshake automatically retries delayed reports. The frame uses its measured container width and updates on phone rotation and desktop layout changes. If an interactive frame cannot automatically fit, its own scrollable fallback remains available; it cannot shrink the main reading content.

## Learning experience

- Sticky, horizontally scrollable subject navigation.
- Fixed desktop topic sidebar with topic search; tablet drawer and phone bottom-sheet topic picker.
- Phone-friendly compact sticky navigation, full-width reading area, safe-area padding, horizontally scrollable code/tables, and stacked code editor/live output. Landscape mode uses a single-row header.
- Topic names and learning content, not raw Markdown/HTML filenames.
- Previous/Next buttons at the end of content, disabled at subject boundaries.
- Interview Q&A and phase project guides.
- URL hash and browser storage restore subject, topic and view.

## Checks

```bash
npm test
npm run check:content
npm run build
npm run preview
```

`npm run check:content` uses the same GitHub client to verify the live source catalog and a sample HTML lesson. Unit tests mock GitHub responses and verify routing, authorization, cache, validation and errors without consuming GitHub quota.

## Project structure

```text
src/
  App.jsx                 Learning layout and live catalog
  api.js                  Frontend GitHub client entry
  github-content.js       Direct GitHub requests and memory cache
  content-model.js        Roadmap mapping and path validation
  LessonFrame.jsx         Isolated lesson display
  lesson-document.js      Lesson document preparation
  lesson-bridge.js        Retryable iframe height/navigation protocol
  NativeLesson.jsx        Full-width native phone reader and sandbox widget portals
  native-lesson.js        Static content allow-list and widget extraction
  native-lesson.css       Scoped native lesson styles
  SandboxedLesson.jsx     Dimension-controlled isolated document
  navigation.js           Topic selection
  styles.css              Responsive design
scripts/
  check-content.mjs       Live source check
tests/
  github-api.test.js      GitHub client tests
  lesson-bridge.test.js   Dropped-message and resize regression tests
  navigation.test.js      Topic navigation tests
```

Content availability does not imply learner mastery, executed backend/database examples, or completed phase projects.
