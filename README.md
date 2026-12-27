# MERN Stack by Kabeerul

A **React + Vite learning platform**. Subjects, topics, HTML lessons, interview Q&A, project guides and quizzes load from the GitHub REST API for the `main` branch of `kabeerul-ali/Mern-Stack`. Local development uses public GitHub requests. Netlify production uses a same-origin serverless function to keep optional GitHub credentials private.

## Run locally

Use Node.js 22 LTS or newer (or Node 20.19+).

```powershell
git clone -b mern-stack-platform --single-branch https://github.com/kabeerul-ali/Mern-Stack.git
cd Mern-Stack
npm ci
npm run dev
```

Open http://localhost:5173 (or the port Vite prints). No Express server, database, or local content snapshot is required.

## GitHub token (optional, server-side only)

The source repository is public, so local Vite uses unauthenticated GitHub requests. Netlify can authenticate through its existing serverless function. If required, create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) restricted to **Mern-Stack**, with **Contents: Read-only** permission, then set `GITHUB_TOKEN` in the Netlify Functions environment.

Never prefix a private token with `VITE_`, commit it, or embed it in the frontend build. Rotate any token that was previously included in a public client bundle.

## Direct GitHub data

```text
React + Vite frontend
  ↓ public GitHub REST API (local) / Netlify function (production)
  ↓ main branch commit SHA
ROADMAP-CONTENT-TRACKER.json → subjects/topics
Selected HTML documents → native phone/tablet reader or sandboxed desktop lesson
QUIZ-MANIFEST.json → selected roadmap topic quiz (lazy-loaded)
```

The frontend reads the latest branch revision and tracker, then fetches only the selected documents at the same commit SHA. A short-lived catalog and bounded in-memory cache avoid redundant requests; reloading the page requests the current branch revision. No token or HTML is saved in browser storage. Subject, topic and view selection are persisted in local storage. Quiz attempts are saved in session storage, scoped to their topic and content revision. If GitHub is unreachable, the app displays an error with retry controls.

On phones and tablets (up to 1023px), the main reading content is native, full-width DOM inside a Shadow DOM, not an iframe. The reader uses a strict tag/attribute allow-list and local styles: no repository scripts, remote styles, inline handlers, or active elements execute in the app. Paragraphs, code blocks, tables, Q&A, and practice content scroll with the main page. Canvas diagrams and editable code labs retain independent sandboxed frames in their original positions. The handcrafted CSS introduction exposes its section-specific interactive exercises on demand, keeping its explanatory text native. Desktop keeps the original sandboxed full-lesson view.

The iframe layout handshake automatically retries delayed reports. The frame uses its measured container width and updates on phone rotation and desktop layout changes. If an interactive frame cannot automatically fit, its own scrollable fallback remains available; it cannot shrink the main reading content.

## Learning experience

- Sticky, horizontally scrollable subject navigation.
- Fixed desktop topic sidebar with topic search; tablet drawer and phone bottom-sheet topic picker.
- Phone-friendly compact sticky navigation, full-width reading area, safe-area padding, horizontally scrollable code/tables, and stacked code editor/live output. Landscape mode uses a single-row header.
- Topic names and learning content, not raw Markdown/HTML filenames.
- Previous/Next buttons at the end of content, disabled at subject boundaries.
- Interview Q&A and phase project guides.
- Quiz tab and Start Quiz at the end of lessons and Q&A: 20 questions per roadmap topic.
- Question navigation, progress, submission after all 20 responses, score, correct/incorrect answer review and explanations, and retry.
- Quiz mapping uses the exact roadmap topic, including when topics share an HTML file. The manifest and selected quiz are fetched lazily at the catalog’s pinned commit SHA.
- URL hash and browser storage restore subject, topic and view.

## Checks

```bash
npm test
npm run check:content
npm run build
npm run preview
```

`npm run check:content` uses the same GitHub client to verify the live source catalog and a sample HTML lesson and quiz. Unit tests mock GitHub responses and verify routing, authorization, cache, validation and errors without consuming GitHub quota.

## Project structure

```text
src/
  App.jsx                 Learning layout and live catalog
  api.js                  Frontend GitHub client entry
  github-content.js       GitHub requests and revision-pinned memory cache
  QuizPanel.jsx           Quiz questions, progress and answer review
  quiz-model.js           Quiz mapping/validation, attempt and score logic
  quiz.css                Responsive native quiz styles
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
  quiz.test.js            Quiz mapping, validation, routes, scoring and API tests
```

Content availability does not imply learner mastery, executed backend/database examples, or completed phase projects.
