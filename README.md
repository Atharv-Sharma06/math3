<img src="assets/icon.svg" width="64" height="64" alt="">

# NC Math 3 Mastery

An interactive study platform for **NC Math 3 Honors**, built around Mr. Gloade's
course at Voyager Academy: lessons in the teacher's order, unlimited procedurally
generated practice with real answer checking, adaptive mastery tracking, exam
simulations (unit tests, midterm, final and NC Math 3 EOC-style), spaced-repetition
flashcards, a formula library, a knowledge map of how concepts connect, and a
laboratory of interactive math tools.

Everything runs in the browser. Progress is stored locally (IndexedDB). There is no
account, no subscription and no required API. In production builds a service worker
makes the app work **offline**: the main screens are saved on the first visit, any page
you open is saved as you go, and Settings → Offline access → **Download the whole
course** saves every lesson, notes page and lab tool for studying without internet
(about 99 MB on the device; much less to download, because pages are sent compressed).
Videos need a connection.
The app can also be installed to the home screen.

> All questions are **original, unofficial practice**. They are not affiliated with
> NCDPI or Voyager Academy. Links point back to the teacher's lesson pages.

## What's inside

| Area | What it does |
| --- | --- |
| **Overview** (`/`) | What to study next: recommendations, today's plan, course and unit mastery, weakest concepts, mistake patterns, flashcards due, accuracy history, upcoming exams with readiness. All numbers come from your own activity. |
| **Curriculum** (`/curriculum`) | All 8 units and 64 lessons in the teacher's order with status (Not started → Mastered), search and filters. |
| **Notes from scratch** (`/notes`) | 82 notes pages, one for every topic, written for someone starting from zero: 1–3 videos from The Organic Chemistry Tutor (170 in all, each checked to play), every key word defined, every equation read in plain words with each symbol explained, worked examples, "try it" checks, a summary review table and a printable copy. 18 "Math from zero" topics (numbers through statistics) come before Unit 1, and every lesson opens with a "Start here" video and a link to its notes. |
| **Achievements** (`/achievements`) | Points, a streak flame, 48 badges (12 kinds in bronze, silver, gold and platinum) and four skill levels with their own icons: Attempted, Familiar, Proficient, Mastered. Everything is worked out from what you actually did, so nothing can be claimed or faked. The streak and points show in the top bar, new badges pop up, and the levels appear beside every skill in the curriculum and in practice. |
| **Lessons** (`/learn/<id>`) | Objectives, an intuitive explanation, vocabulary, step-by-step sections with interactive visuals, 3+ worked examples revealed one step at a time, checkpoints, common mistakes, practice, a mastery check, and links to the teacher's materials. Focus mode included. |
| **Practice** (`/practice`) | Unlimited questions from ~360 templates across every skill and five difficulty levels, keyboard-first (Enter, H, S, N), adaptive difficulty, hints, full solutions, a contextual tutor and **Fix my weaknesses** mode. |
| **Exams** (`/exams`) | Unit tests, midterm (Units 1–3), final (configurable; defaults to all 8 units), NC Math 3 EOC-style practice (50 items, domain-weighted), custom exams; timer, navigator, flags, results by unit/skill, time analysis and targeted retakes. |
| **Diagnostic** (`/diagnostic`) | An optional ~30-question check across all units that estimates starting mastery, finds prerequisite gaps and builds a study plan. |
| **Flashcards** (`/flashcards`) | Spaced repetition (Again/Hard/Good/Easy), built-in, formula and custom cards. |
| **Formula library** (`/formulas`) | Searchable formulas with every variable defined, conditions, examples, mistakes; bookmarks and a printable sheet. |
| **Knowledge map** (`/map`) | The skill graph colored by your mastery; click a concept to see its prerequisites and what it unlocks. |
| **Math laboratory** (`/lab`) | 35 interactive tools, including the unit circle, transformations, inverses, polynomial roots, synthetic division, rational functions, 3D solids with cross sections, circle theorems, triangle centers, sinusoids, a Ferris wheel, and sampling and margin-of-error simulators. |
| **Mistake notebook** (`/mistakes`) | Every wrong answer with the explanation and likely misconception; resolved by independent success on new variations. |
| **Study planner** (`/planner`) | A day-by-day plan to an exam date from your weaknesses, prerequisites and available time. |
| **Sources & notes** (`/sources`) | What was read from the teacher's site, documented errors in the source materials, supplemental topics and official EOC facts. |

## Getting started

Requirements: **Node.js 20.9+** (developed on Node 26) and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm run start        # http://localhost:3000
```

### Optional AI tutor

The built-in tutor works without any credentials. To also allow AI explanations,
set a server-side key (never exposed to the browser):

```bash
# .env.local
ANTHROPIC_API_KEY=sk-ant-...
# optional: TUTOR_MODEL=claude-opus-5-5
```

The student must then turn on the AI tutor **and** give consent in Settings. Only the
current problem and their attempts are sent; a progress summary is sent only with a
separate opt-in.

## Testing

```bash
npm run typecheck    # TypeScript (strict)
npm run lint         # ESLint (Next.js + React compiler rules)
npm test             # Vitest: validation, generators, engines, components
npm run test:e2e     # Playwright: every route at desktop / tablet / mobile
npm run notes:index  # rebuild src/content/notes/index.ts after adding a notes file
npm run notes:videos # re-check every notes video on YouTube (needs network)
```

Current status: TypeScript clean, ESLint 0 errors / 0 warnings, **2,273 Vitest tests
passing** (79 files), **90 Playwright tests passing** across desktop, tablet and mobile,
including the offline flow (3 are skipped by design: the keyboard-shortcut test on mobile,
and the offline test on tablet and mobile because it runs once, on desktop). The production build prerenders
206 pages. App updates with a saved offline copy were also tested across two real
deploys (see [Offline mode](#offline-mode)).

Content at a glance: 8 units, 64 lessons (316 worked examples, 332 checkpoints),
124 skills, **368 question templates** across 16 answer formats and 5 difficulty levels
(365 with an independent `verify()`), 194 formulas, 339 built-in flashcards, 35
interactive tools, 82 notes pages, and 48 badges.

- **Notes.** Every notes page is checked for valid LaTeX, unique section ids, enough
  key words, worked examples and "try it" checks, a full summary table, an explained
  equation for every formula its lesson uses, and videos that match
  `src/content/notes/videos.verified.json`. Each page was written, math-checked and
  reviewed for beginners by separate agents. Every page also renders in the test suite
  and was loaded at phone and desktop width.

- **Question templates.** Every template is generated with 150 seeds at every
  supported difficulty and checked: the canonical answer is accepted, every
  distractor is rejected, LaTeX renders, hints and solutions exist, generation is
  deterministic and varied, and `verify()` re-derives the answer independently.
- **Answer validation.** Equivalent forms (½ = 0.5 = 2/4 = 50%), expressions by
  evaluation, unordered sets, ±, complex numbers, intervals in interval, inequality
  or set-builder notation, required forms, and safe parsing.
- **Engines.** Mastery thresholds and decay, misconception diagnosis, recommendations,
  planner, exam building and scoring, SM-2 scheduling, persistence and import/export.
- **Audit dump.** `AUDIT_UNIT=u3 AUDIT_OUT=./u3.md npx vitest run src/lib/questions/audit.test.ts`
  writes readable sample questions for human review.

## Offline mode

- Works only in production builds (`npm run build && npm run start`) on `https` or
  `localhost`; in `npm run dev` any old service worker is removed so you never see stale
  pages while developing.
- `npm run build` runs `scripts/build-offline-manifest.mjs` afterwards, which writes
  `public/offline-manifest.json` (every page and hashed asset, plus the "core" set saved
  on install). Each build gets a new id, so a deploy installs a new worker and the app
  shows "A new version is ready — Reload".
- Practice, exams, flashcards, the planner and the mistake notebook work fully offline:
  questions are generated and graded on the device and progress is saved locally. The
  optional AI tutor needs a connection (the built-in tutor does not).
- After an update, the previous offline copy keeps working until the new version has
  re-saved everything it covered, and a "whole course" download is restored
  automatically. This was tested across two real deploys.
- If saved progress exists but can't be read (or came from a newer version of the app),
  the app shows a warning and stops saving, rather than overwriting it.
- Safari may clear data for sites you haven't visited in a while; install the app to the
  home screen, use Settings → Offline access → Protect my data, and export a backup.

## Deployment

The app is a standard Next.js 16 project:

- **Vercel / any Node host:** `npm run build && npm run start`. Set `ANTHROPIC_API_KEY`
  only if you want the optional AI tutor.
- Every page is statically prerendered; the only server route is `/api/tutor`, which
  returns 501 when no key is configured.

## Project layout

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the architecture, data flow and
key decisions, and [docs/CURRICULUM.md](docs/CURRICULUM.md) for curriculum sources,
coverage and limitations.
