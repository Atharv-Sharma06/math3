# Architecture

NC Math 3 Mastery is a **local-first** Next.js application. Every page is a static
shell; all study data lives in the browser (IndexedDB). There is no account, no
database and no required server API. The only server code is an optional AI tutor
route that is disabled unless the site owner sets `ANTHROPIC_API_KEY`.

```
src/
  app/                     Routes (App Router). Server components render static shells;
                           interactive UI lives in "use client" components.
    api/tutor/route.ts     Optional server-side AI tutor (501 when not configured).
  components/
    ui/                    Design-system primitives (Button, Badge, Slider, Dialog, …)
    math/                  KaTeX rendering: <Tex>, <MathText> (markdown-lite + $math$)
    shell/                 Sidebar, top bar, command palette (⌘K), focus mode, shortcuts
    practice/              The shared problem surface: QuestionCard, AnswerInput (every
                           answer kind), hints, step-by-step solutions, feedback,
                           MathLive bridge (latex-to-plain)
    viz/
      plot/                SVG coordinate-plane engine (Plot, FnCurve, draggable PlotPoint…)
      diagram/             Renderers for serializable question diagrams (graph, geometry,
                           solid, unit circle, stat, number line, mapping, table, synthetic)
      interactive/         35 interactive tools (lazy-loaded, one chunk each)
      three/               React Three Fiber scene helpers (only loaded by 3D tools)
      registry.tsx         next/dynamic registry generated from lib/content/visuals.ts
    lesson/, curriculum/, practice-session/, mistakes/, tutor/, exam/, flashcards/,
    formulas/, map/, dashboard/, planner/   Page-level feature components
  content/
    lessons/<unit>/        64 lesson files (LessonContent) in the teacher's order
    formulas/<unit>.ts     Formula library entries
    flashcards/<unit>.ts   Built-in flashcards
  lib/
    curriculum/            Units, lessons (generated from research/), skill graph
    questions/
      types.ts             Question / AnswerSpec / Diagram contracts
      templates/<unit>/    Procedural question templates (one file per skill group)
      validate/            Answer validation engine (safe parser + comparators)
      registry.ts          Deterministic generation: (templateId, difficulty, seed) → Question
      testing.ts           Verification harness every template must pass
      misconceptions.ts    Misconception taxonomy → remediation skills
    mastery/               Skill mastery model, diagnosis, recommendations, adaptive
                           selection, readiness, knowledge-graph layout
    planner/               Study-plan generation and adjustment
    exams/                 Presets (unit/midterm/final/EOC), exam building, scoring,
                           retakes, diagnostic
    srs/                   SM-2 (Anki-style) spaced-repetition scheduler
    flashcards/            Deck building (built-in + formula + custom cards), due counts
    tutor/                 Deterministic Socratic tutor + optional AI client
    store/                 Zustand store, pure reducers, IndexedDB persistence, zod
                           import schema, derived-state hooks
    math/                  Seeded RNG, exact fractions, polynomials, LaTeX builders
    viz-math/              Pure math behind the visualizations (tested)
research/                  Curriculum research manifests from the teacher's site
docs/                      This file, curriculum notes
e2e/                       Playwright browser tests
```

## Data flow

1. **Curriculum.** `research/units/*.json` were produced by reading every page and
   linked file of the teacher's site. A build script turns them into
   `lib/curriculum/lessons.generated.ts` (order, titles, URLs, resources with
   `inspected` flags) and `source-notes.generated.ts` (documented errors and coverage
   gaps). `lib/curriculum/skills.ts` is the skill graph (prerequisites + related links).
2. **Questions.** A `QuestionTemplate` turns `(rng, difficulty)` into a complete
   question: prompt, optional diagram, an `AnswerSpec` computed from the same
   parameters, progressive hints, step-by-step solution, and distractors (known wrong
   answers tagged with misconceptions). `generateQuestion(templateId, difficulty, seed)`
   is deterministic, so a question id (`template#difficulty#seed`) fully reproduces a
   question — exams and the mistake notebook store only ids.
3. **Grading.** `gradeResponse` validates by value, never by string: numbers by exact
   value or correctly rounded decimals, expressions by evaluation at many sample points,
   implicit equations up to a non-zero scale factor, sets unordered (± expansion,
   complex values, "no solution"), intervals after normalization (interval, inequality
   or set-builder notation), with separate *form* checks (exact form, lowest terms,
   expanded/factored, simplified radicals, condensed/expanded logs, cancelled rational
   expressions). Wrong answers that match a distractor are tagged with a misconception.
4. **Attempts.** Every first graded submission is appended to the attempt log
   (`StudyState.attempts`). The log is the single source of truth: mastery, lesson
   status, readiness, recommendations, the knowledge map, the planner and the dashboard
   are all *derived* from it. Nothing is stored as a precomputed percentage.
5. **Mastery.** `lib/mastery/model.ts` estimates each skill from recency- and
   difficulty-weighted evidence with a prior, gives hinted answers partial credit and
   revealed-solution answers none, decays with time (spaced review), and distinguishes
   *insufficient data* from *weak*. A skill is never "mastered" after one correct
   answer. Misconception tags are aggregated across skills to explain *why* a student
   is struggling and route them to targeted foundation drills.
6. **Persistence.** `lib/store` applies pure reducers and debounces writes of the whole
   state to IndexedDB (flushed on page hide). Export/import uses a zod-validated JSON
   file; an invalid file never overwrites local progress.

## Notes from scratch

`/notes` has one structured notes page per topic for a student who is assumed to know
no math: the 18 "Math from zero" foundation topics (`lib/curriculum/foundations.ts`,
supplemental) followed by every lesson in Mr. Gloade's order. The layout follows a
structured-notes site: topic list on the left, notes in the middle, "On this page" on
the right.

- **Content** lives in `src/content/notes/<unit>/<id>.ts` as `TopicNotes`
  (`lib/content/notes-types.ts`): headed sections and subsections made of blocks
  (text, lists, key-word definitions, equations, worked examples, tables, callouts,
  visuals and "try it" checks), a summary review table and 1–3 videos.
  `npm run notes:index` regenerates `src/content/notes/index.ts`.
- **Equations.** Each equation block has the equation read in words and every symbol
  explained. The page gathers them into "Every equation on this page". For a course
  topic, the test requires every formula the interactive lesson uses (`formulaIds`)
  to appear as an explained equation.
- **Videos** are by The Organic Chemistry Tutor on YouTube. `npm run notes:videos`
  (`scripts/verify-note-videos.mjs`, needs network and Playwright's Chromium) checks
  each id used: it must be public, by that channel, playable without a membership and
  embeddable. It writes `src/content/notes/videos.verified.json` with the checked
  title and length. The test rejects any video that isn't in that list, or whose
  title or length (within 2 s) doesn't match. The player shows only the thumbnail until the
  student presses play, then loads `youtube-nocookie.com`; offline it says videos need
  a connection while the notes keep working.
- **Loading.** The server page passes one note to the client view, so a notes page
  never ships the other notes. Lesson pages receive only the main video and the note
  id for their "Start here" box.

## Points, streaks, badges and levels

`lib/gamify` is a game layer over the study history. It stores **nothing of its own**: points,
streaks, badges and levels are all computed from `attempts`, `lessons`, `reviewLog`, `mistakes`,
`exams` and `activity`, so the saved-data format did not change and old progress already counts.

- **Levels** (`levels.ts`) map the existing mastery status to Not started, Attempted (weak or not
  enough data), Familiar (developing), Proficient, Mastered, and Needs review (mastered or
  proficient but overdue). The mastery model itself is untouched.
- **Points** (`points.ts`) are a pure function of the history. A correct answer on your own earns
  10 to 18 by difficulty, half with a hint, nothing after viewing the solution; lessons,
  flashcards, fixed mistakes and exams add smaller amounts. The practice feedback uses the same
  `attemptPoints`, so what you see is what is counted.
- **Streaks** (`streak.ts`) count consecutive local days with any activity. Today is not required,
  so a streak stays alive until a whole day is missed. Day arithmetic is DST-safe.
- **Badges** (`badges.ts`) are 12 families of 4 tiers. Every goal uses a total that can only go up
  (correct answers, best run, longest streak, lessons finished…), so a badge is never lost when
  the history changes.
- **Pop-ups.** `BadgeWatcher` compares the earned badges with a list kept in `localStorage`
  (`m3-badges-seen`). The first time it runs it records what is already earned without announcing
  it. This is the only thing the game layer saves, and the app works the same if it can't.

## Offline support

`public/sw.js` (registered as `/sw.js?build=<id>` in production only):

| Request | Strategy |
| --- | --- |
| Page navigations | Network first (4 s, then the saved copy), saved by path; unsaved pages get `/offline` |
| RSC fetches (`RSC: 1` / `_rsc`) | Network only; a 503 when offline makes the router do a full navigation, which is then served from the cache |
| `/_next/static/*` (content-hashed) | Cache first; pruned to the current build on activate |
| `/api/*`, non-GET | Never intercepted |
| Other same-origin files | Stale-while-revalidate |

The install step saves the "core" screens listed in `public/offline-manifest.json`
(generated after `next build`, including the transitive closure of lazily imported
chunks and the `.woff2` fonts the CSS references); the Settings panel can save the
whole course. The worker never touches IndexedDB, so study progress is independent of
the offline copy.

Update safety (each rule is exercised by a real two-deploy test):

- The page always registers the build the **server** reports in the manifest, never the
  build of the page itself (which may be an older saved copy); offline it leaves the
  registration alone. A worker that finds the server on a newer build refuses to
  install and never deletes anything.
- A new worker waits for the student ("A new version is ready — Reload").
- An older build's saved pages stay — and are still served offline — until the new
  build has saved every page they covered. A full download is remembered and restored
  automatically after an update; only then are the old pages and unused hashed assets
  removed.
- Cache writes are best effort: a full disk never turns a successful page load into an
  error, and downloads report "out of storage" separately from network failures.
`experimental.useOffline` is deliberately off: it would make offline navigations wait
for the network instead of falling back to the saved page.

## Key decisions

- **Local-first, no auth.** The student's data stays on their device; export/import
  moves it between devices.
- **Cache Components disabled** (`next.config.ts`): there is no server data to cache,
  and the classic static model keeps prerendering of 64 lesson pages and 35 lab pages
  predictable.
- **Custom SVG for 2-D math** instead of JSXGraph: tighter design control, smaller
  bundles, dark-mode tokens, keyboard-draggable points, and pure, unit-tested geometry
  helpers. React Three Fiber is used only for the 3-D solids, lazy-loaded so no other
  page downloads three.js.
- **Plain calculator-style input by default, MathLive optional.** Typed input shows a
  live "reads as" KaTeX preview; the MathLive visual editor is a setting and its LaTeX
  is converted with a brace-aware converter before validation.
- **mathjs behind a safe parser.** Only whitelisted node types/functions/symbols are
  evaluated; school conventions (log = base 10, ln = natural) are enforced; implicit
  multiplication like `2x(x+1)` and `xy` is tokenized explicitly.
- **AI is optional and server-side.** Without a key the deterministic tutor answers all
  seven actions. With a key, requests go through `/api/tutor` only when the student has
  enabled the AI tutor and given consent; progress data is included only with a separate
  opt-in.
