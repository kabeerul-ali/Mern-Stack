# MERN Stack by Kabeerul

A responsive React + Vite study platform for the complete MERN learning roadmap. The subject selector is sticky at the top, the desktop topic sidebar is fixed on the left, and the lesson is the only main scrollable document. On mobile, topics open in an accessible drawer.

## Start

Use Node.js 22 LTS or newer (at least Node 20.19).

```bash
git clone -b mern-stack-platform --single-branch https://github.com/kabeerul-ali/Mern-Stack.git
cd Mern-Stack
npm ci
npm run dev
```

Open http://localhost:5173 (Vite prints the actual port). No API keys, database or backend are needed to read the notes. Run server/React/MongoDB examples in the separate environments described in the lessons.

## Learning experience

- All 16 roadmap subjects and 226 topic entries are indexed in roadmap order, with friendly names rather than filenames.
- The first visit begins at the first Web Foundations topic. Selecting a subject opens its first topic.
- The URL hash and browser storage preserve the active subject, topic, and content view.
- Previous/Next controls are positioned after all lesson sections. They stay within the current subject and are disabled at the corresponding endpoints.
- Interview Q&A is a dedicated view. The project guide is available on the final topic of its phase.
- Original lesson documents are served locally and rendered in sandboxed, height-synchronized iframes. Their Canvas diagrams and browser code labs retain their original scripts; arbitrary server-dependent snippets require local tools. Copy buttons have a selection fallback.
- Mobile users get the same scrollable subject navigation and an optional topic drawer instead of a persistent sidebar.

## Project structure

```text
src/
  App.jsx               Platform navigation and layout
  LessonFrame.jsx       Load and display an isolated lesson
  lesson-document.js    Sandbox height and navigation bridge
  navigation.js         Routing and topic selection
  styles.css            Desktop/mobile layouts
  data/catalog.json     Generated subject/topic index
public/
  content/              Synchronized HTML lesson snapshot
scripts/
  sync-content.mjs      Read-only sync from the content branch
  check-content.mjs     Verify all referenced documents
  content-model.mjs     Validate the roadmap and generate the index
tests/
  navigation.test.js    Topic routing and boundary tests
```

## Update learning content

The canonical content remains on the `clear-clean-explain` branch. This platform contains a verified, local snapshot, so normal browsing does not require GitHub network requests.

From this branch, after the source lessons have been updated and committed:

```bash
npm run sync:content
npm run check:content
npm test
npm run build
```

The sync fetches the source branch and reads its `ROADMAP-CONTENT-TRACKER.json`. It replaces only the generated snapshot and catalog after checking that the mapped documents exist. Review and commit those changes on `mern-stack-platform`; it does not push or edit the source branch.

## Production

```bash
npm run check:content
npm test
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. The app uses hash-based routes and relative assets, so there is no client-route rewrite or backend requirement.

Content availability is not learner mastery or proof that phase projects have been built or deployed.
