# MERN Stack by Kabeerul — topic quiz bank

This is the content-only question bank for the roadmap in `ROADMAP-CONTENT-TRACKER.json`. Every roadmap topic has its own JSON document, including topics whose existing lesson file is shared. Existing lessons, interview Q&A and roadmap files are not modified. The frontend integration is a separate change.

## Loading a quiz

1. Fetch `QUIZ-MANIFEST.json` from the content repository.
2. Match the selected subject and **roadmap topic number** (or the stable `id`, such as `HTML/03`), not just the lesson filename.
3. Fetch the JSON at `path`. It contains 20 questions; present choices, record selections and reveal answers/explanations after submission.
4. `answerIndex` is zero-based and refers to the stored `options` order. If shuffling options in the UI, retain the mapping to the original indices.
5. Display optional `code` as escaped, plain-text code, using `language` for syntax highlighting. Do not execute quiz code or inject prompt strings as HTML.

## Schema (version 1)

Each bank contains `id`, `subject`, `phase`, `topicNumber`, `title`, `lessonPaths`, `qaPaths`, and `questions`. Each question has a stable `id`, `prompt`, four `options`, one `answerIndex`, `explanation`, `difficulty`, `kind`, and a `source` reference. Code-based questions additionally include `code` and `language`. Two-claim questions may include a `secondarySource`.

Questions include independently written practice scenarios, code/output questions, lesson vocabulary, process diagrams, interview review, and multi-statement checks. The source references identify associated lesson/QA material; the applied scenarios extend that material with practice examples. The answer position is balanced within each quiz.

## Validation

From the repository root:

```bash
python scripts/validate-quizzes.py
```

The validator checks coverage against the roadmap tracker, 20 questions per topic, unique question IDs, four distinct nonempty choices, answer bounds, explanations, source-path membership, difficulty coverage and answer distribution. This is structural validation, not independent fact-checking of every generated question. The lesson-derived questions were generated from existing notes/Q&A, supplemented with authored practice questions; review wording and any ambiguous choices as you maintain the bank.
