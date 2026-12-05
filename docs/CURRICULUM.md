# Curriculum sources, coverage and limitations

## Primary source

Mr. Gloade's NC Math 3 site:
<https://sites.google.com/a/voyageracademy.net/gloade/home/common-core-math-3>

The site's navigation defines the course order used everywhere in the app:

Unit 1 Functions and their Inverses → Unit 2 Polynomials → Unit 3 Exponential and
Logarithmic Functions → **Midterm** → Unit 4 Circles, Surface Area and Volume →
Unit 5 Circles and Triangles → Unit 6 Rational Expressions → Unit 7 Unit Circle →
Unit 8 Statistical Sampling → **Final**.

Note: some URL slugs and file names use older unit numbers. Unit 3's URL is
`unit-2-functions-equations-and-graphs`, and the polynomial files are named "u3…" or
"Unit 3 Review Packet". The navigation order and page titles were treated as
authoritative.

### What was read

- All **79** Math 3 pages: the course page, the syllabus, midterm and final review
  pages, project pages, 8 unit pages and every daily lesson page.
- **~260** linked Drive files were downloaded: guided notes, notes keys, homework,
  homework keys, practice, review packets and keys, hints sheets, slides, and released
  EOC forms. Their text was extracted.
- Most notes and homework **keys are handwritten scans** with no extractable text.
  Research agents read them visually, page by page.
- Per-lesson resource inventory: **238 resources inspected** (144 from text, 86
  visually, 8 both) and **45 not inspected**. Each not-inspected resource has a
  stated reason:
  - 31 lesson videos (not transcribed)
  - old binary `.ppt` decks whose slides are images
  - two external articles that were not downloaded
  - one file that returns a Google Drive 404
  - two image-only unit-circle templates

The full per-lesson inventory with `inspected` flags is in
`src/lib/curriculum/lessons.generated.ts` and is shown on the **Sources & notes**
page. The research manifests are in `research/units/*.json` and `*.md`.

### The "NC Math 3 Honors Study Guide"

The student's guide was provided after the first build and is saved at
`research/study-guide/nc-math-3-honors-study-guide.txt`. It was read in full and
audited; the guide itself is never edited. The findings are data in
`src/lib/curriculum/study-guide-audit.ts`, shown on the **Sources & notes** page and,
for each affected lesson, as a "Correction to source material" block citing the guide.

- **Arithmetic:** all 22 numeric worked examples and practice answers were recomputed
  and are correct.
- **34 findings** after two independent reviewers tried to refute each one:
  2 statements wrong as written, 20 missing conditions, 5 ambiguities, 5 places where
  the guide differs from Mr. Gloade's materials, and 2 typos/format slips.
- **Wrong as written:** "an asymptote is a line the graph never reaches" (graphs can
  cross horizontal and slant asymptotes) and "top degree bigger → slant asymptote"
  (only when it is exactly one higher).
- **Required qualifications checked:** period 2π/**|b|** (the guide writes 2π/b,
  assuming b > 0); inverses need one-to-one behavior or a restriction (the guide
  states this correctly); slant height depends on the solid (cone correct; the pyramid
  formula and "half the base" hold for regular, square-based pyramids); holes need a
  factor to cancel *completely* (the guide's table says so, its glossary and flashcard
  do not); margin of error 1/√n assumes a random, large-enough sample and measures
  sampling error only.
- **Differences from class:** systems by substitution/elimination (the teacher uses
  graphing), log product/quotient rules (the teacher uses the power rule),
  "Trig applications" as SOH-CAH-TOA (the teacher's lesson is sinusoidal modeling),
  and "Final covers everything" (the teacher's final review packet has no Unit 8 items).
- **Coverage added from the guide** (labeled supplemental): right-triangle trig,
  quadratic inequalities, function operations, choosing a linear/quadratic/exponential
  model from a table, and linear inequalities — each with practice templates.

## Discrepancies found in the teacher's materials

Research agents recorded **116** issues across the 8 units: 38 errors, 25 missing
qualifications, 29 ambiguities and 24 typos. Examples:

- A range given as (4, ∞) that should be (5, ∞).
- A quadratic in a test key with the wrong signs.
- A cube-root conjugate written incorrectly.
- "Oblique" used for a rational function with no oblique asymptote.

None were silently changed. Each relevant lesson has a **"Correction to source
material"** block that cites the file and page, and the full list is on the Sources
& notes page (`src/lib/curriculum/source-notes.generated.ts`).

## Coverage and supplemental material

Topics the student asked for that the teacher's materials don't teach (54 noted gaps)
are taught as clearly labeled **"Beyond the class notes"** sections, with matching
skills marked supplemental. Examples:

- Systems by substitution and elimination (the teacher solves systems by graphing)
- The Rational Root Theorem and an explicit Remainder/Factor Theorem
- Log product/quotient rules
- Reference angles, quadrant signs, coterminal angles and the Pythagorean identity
- Composite solids beyond a few homework items
- Control groups, blinding and conditions for confidence intervals

Foundation skills (signed numbers, distributing, fractions, exponent rules, solving
linear equations, factoring, radicals, the Pythagorean theorem) are supplemental
prerequisites. They power **Fix my weaknesses**: repeated sign errors route to sign
and distribution drills, not to a whole unit.

## Notes from scratch and videos

The **Notes** section (`/notes`, content in `src/content/notes/`) has one page per
topic, written for a student who knows no math:

- 18 **"Math from zero"** pages (`src/lib/curriculum/foundations.ts`), from what a
  number is through basic statistics. They are supplemental: the teacher's materials
  assume this background and don't teach it.
- One page for each of the 64 lessons. Each page follows its lesson and the
  teacher's notes, but starts from definitions and goes more slowly.

Every equation on a notes page is shown with its name, a plain-English reading,
what each symbol means, when to use it and a worked example. Each page also lists
all of its equations in one place, and ends with a summary review table.

Each page links 1–3 videos from **The Organic Chemistry Tutor**, a third-party YouTube
channel that is not affiliated with the teacher or NCDPI. How they were chosen:

- Picked from the channel's full upload list by title match to the topic.
- Each one is checked by `npm run notes:videos`. A video passes only if YouTube's
  oEmbed endpoint lists the channel as its author and it actually starts playing in
  an embedded player. That rules out private, removed, non-embeddable and
  members-only videos. The script writes `src/content/notes/videos.verified.json`,
  and the notes test checks every video's title and length against that list.
- The videos were not watched. The sentence under each video, saying why it's there,
  is based on its title and description. A video can teach a method in a different
  order or with different names from the class, so the notes page is the reference.

Videos load only when the student presses play, using `youtube-nocookie.com`. They
need internet; the notes work offline.

## Exams

- **Midterm:** Units 1–3. This follows the student's study guide as described in the
  request, and the teacher's Midterm Review page (Unit 1, polynomial and exp/log review
  packets). It is configurable.
- **Final:** defaults to all 8 units, per the request. The teacher's final review
  packet and mastery checks cover Units 1–7 with no Unit 8 items, so the app notes this
  and offers a Units 1–7 scope.
- **EOC-style practice:** follows verified NCDPI test specifications:
  - 50 operational items, all calculator-active
  - four-option multiple choice, numeric entry and technology-enhanced items
  - about 180 minutes estimated (240 maximum)
  - domain weights: Number & Quantity + Algebra 32–36%, Functions 32–36%, Geometry
    20–24%, Statistics & Probability 8–12%

  Sources and unverified items (allowed calculator models, current cut scores,
  per-standard weights) are listed in `research/nc-standards-and-eoc.md`. All exam
  questions are original and labeled unofficial practice.
