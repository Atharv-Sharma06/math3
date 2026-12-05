/**
 * "Notes from scratch" integrity. Check one unit with:
 *   NOTES_UNIT=u3 npx vitest run src/content/notes
 * or one file (before it is in the index) with:
 *   NOTES_FILE=src/content/notes/u3/u3-d5-compound-interest.ts npx vitest run src/content/notes
 * NOTES_VIDEO_CACHE=<verify-cache.json> checks videos against a video-check
 * cache instead of videos.verified.json (used while notes are being written).
 * Without NOTES_UNIT / NOTES_FILE every note is checked and every topic must have notes.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import katex from "katex";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { FOUNDATION_TOPICS } from "@/lib/curriculum/foundations";
import { VISUALS } from "@/lib/content/visuals";
import type { NoteBlock, TopicNotes } from "@/lib/content/notes-types";
import { NOTE_ORDER, allBlocks, noteOutline } from "@/lib/notes";
import { getTemplate } from "@/lib/questions/registry";
import { getFormula } from "@/content/formulas";
import { getLessonContent } from "@/content/lessons";
import VERIFIED from "./videos.verified.json";
import { NOTES } from "./index";

const ONLY = process.env.NOTES_UNIT;
const FILE = process.env.NOTES_FILE;
const inScope = (unitId: string) => !ONLY || ONLY === unitId;
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function tex(s: string, where: string) {
  try {
    katex.renderToString(s, { throwOnError: true, strict: "ignore", macros: { "\\R": "\\mathbb{R}" } });
  } catch (e) {
    throw new Error(`Invalid LaTeX in ${where}: ${s}\n${(e as Error).message}`);
  }
}

function rich(s: string | undefined, where: string) {
  expect(s, `${where} missing`).toBeTruthy();
  const text = s!;
  for (const bad of ["NaN", "undefined", "[object Object]", "TODO", "Lorem", "TBD"]) expect(text.includes(bad), `${where} contains ${bad}`).toBe(false);
  const clean = text.replace(/\\\$/g, "");
  expect((clean.match(/\$/g) ?? []).length % 2, `${where}: unbalanced $`).toBe(0);
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) tex((m[1] ?? m[2])!, where);
}

function checkBlock(b: NoteBlock, where: string) {
  switch (b.type) {
    case "text":
      rich(b.text, where);
      break;
    case "list":
      expect(b.items.length, `${where} empty list`).toBeGreaterThan(0);
      b.items.forEach((it, i) => {
        if (typeof it === "string") rich(it, `${where} item ${i}`);
        else {
          rich(it.text, `${where} item ${i}`);
          expect(it.sub.length, `${where} item ${i} sub`).toBeGreaterThan(0);
          it.sub.forEach((s, j) => rich(s, `${where} item ${i}.${j}`));
        }
      });
      break;
    case "term":
      expect(b.term.trim(), `${where} term`).toBeTruthy();
      rich(b.meaning, `${where} term meaning`);
      if (b.example) rich(b.example, `${where} term example`);
      break;
    case "equation":
      expect(b.name.trim(), `${where} equation name`).toBeTruthy();
      tex(b.latex, `${where} equation ${b.name}`);
      rich(b.inWords, `${where} equation ${b.name} in words`);
      expect(b.symbols.length, `${where} equation ${b.name}: explain every symbol`).toBeGreaterThan(0);
      b.symbols.forEach((s, i) => {
        tex(s.symbol, `${where} equation ${b.name} symbol ${i}`);
        rich(s.meaning, `${where} equation ${b.name} symbol ${i} meaning`);
      });
      if (b.use) rich(b.use, `${where} equation ${b.name} use`);
      if (b.example) rich(b.example, `${where} equation ${b.name} example`);
      if (b.formulaId) expect(getFormula(b.formulaId), `${where}: unknown formula ${b.formulaId}`).toBeDefined();
      break;
    case "example":
      expect(b.title.trim(), `${where} example title`).toBeTruthy();
      rich(b.problem, `${where} example problem`);
      rich(b.answer, `${where} example answer`);
      expect(b.steps.length, `${where} example steps`).toBeGreaterThanOrEqual(2);
      b.steps.forEach((s, i) => {
        rich(s.text, `${where} example step ${i}`);
        if (s.math) tex(s.math, `${where} example step ${i} math`);
      });
      break;
    case "table":
      expect(b.headers.length, `${where} table headers`).toBeGreaterThan(1);
      b.headers.forEach((h, i) => rich(h, `${where} table header ${i}`));
      expect(b.rows.length, `${where} table rows`).toBeGreaterThan(0);
      b.rows.forEach((r, i) => {
        expect(r.length, `${where} table row ${i} width`).toBe(b.headers.length);
        r.forEach((c, j) => rich(c, `${where} table cell ${i},${j}`));
      });
      if (b.caption) rich(b.caption, `${where} table caption`);
      break;
    case "callout":
      expect(["remember", "tip", "warning", "why"]).toContain(b.tone);
      rich(b.text, `${where} callout`);
      break;
    case "visual":
      if (b.visual.kind === "diagram") expect(b.visual.diagram?.type, `${where} diagram type`).toBeTruthy();
      else expect(VISUALS[b.visual.kind], `${where}: unknown visual ${b.visual.kind}`).toBeDefined();
      if (b.visual.caption) rich(b.visual.caption, `${where} visual caption`);
      break;
    case "try":
      rich(b.prompt, `${where} try prompt`);
      rich(b.answer, `${where} try answer`);
      if (b.hint) rich(b.hint, `${where} try hint`);
      break;
    default:
      throw new Error(`${where}: unknown block type ${(b as { type: string }).type}`);
  }
}

function loadVerified(): Record<string, { title: string; seconds: number }> {
  const cachePath = process.env.NOTES_VIDEO_CACHE;
  if (!cachePath) return VERIFIED as Record<string, { title: string; seconds: number }>;
  const raw = JSON.parse(readFileSync(cachePath, "utf8")) as Record<string, { ok?: boolean; title?: string; lengthSeconds?: number }>;
  const out: Record<string, { title: string; seconds: number }> = {};
  for (const [id, v] of Object.entries(raw)) if (v.ok && v.title && v.lengthSeconds) out[id] = { title: v.title, seconds: v.lengthSeconds };
  return out;
}

const verified = loadVerified();

function checkNote(n: TopicNotes) {
  const w = n.id;
  const outline = noteOutline(n.id);
  expect(outline, `${w} is not a known topic`).toBeDefined();
  expect(n.unitId, `${w} unit`).toBe(outline!.unitId);
  expect(n.title.trim(), `${w} title`).toBeTruthy();
  rich(n.subtitle, `${w} subtitle`);
  rich(n.bigIdea, `${w} big idea`);

  // Read-first links point to earlier topics only.
  const pos = NOTE_ORDER.findIndex((o) => o.id === n.id);
  for (const b of n.before) {
    const i = NOTE_ORDER.findIndex((o) => o.id === b);
    expect(i, `${w}: unknown "before" note ${b}`).toBeGreaterThanOrEqual(0);
    expect(i < pos, `${w}: "before" note ${b} must come earlier in the course`).toBe(true);
  }

  // Videos: 1-3, real ids from the verified list (public, playable, embeddable).
  expect(n.videos.length, `${w} videos`).toBeGreaterThanOrEqual(1);
  expect(n.videos.length, `${w} videos`).toBeLessThanOrEqual(3);
  expect(new Set(n.videos.map((v) => v.youtubeId)).size, `${w} duplicate videos`).toBe(n.videos.length);
  for (const v of n.videos) {
    expect(v.youtubeId, `${w} video id`).toMatch(/^[A-Za-z0-9_-]{11}$/);
    const ok = verified[v.youtubeId];
    expect(ok, `${w}: video ${v.youtubeId} is not in videos.verified.json`).toBeDefined();
    expect(v.title, `${w}: video ${v.youtubeId} title must match YouTube`).toBe(ok!.title);
    // The embedded player reports length to within a second or so between loads.
    expect(Math.abs(v.seconds - ok!.seconds), `${w}: video ${v.youtubeId} length ${v.seconds}s must match YouTube (${ok!.seconds}s)`).toBeLessThanOrEqual(2);
    rich(v.why, `${w} video ${v.youtubeId} why`);
    if (v.start !== undefined) expect(v.start >= 0 && v.start < v.seconds, `${w} video start`).toBe(true);
  }

  // Sections.
  const lesson = getLesson(n.id);
  const review = lesson?.kind === "review";
  expect(n.sections.length, `${w} sections`).toBeGreaterThanOrEqual(review ? 2 : 3);
  const ids = new Set<string>();
  for (const s of n.sections) {
    expect(s.id, `${w} section id`).toMatch(KEBAB);
    expect(ids.has(s.id), `${w} duplicate section ${s.id}`).toBe(false);
    ids.add(s.id);
    expect(s.title.trim(), `${w} section title`).toBeTruthy();
    rich(s.title, `${w} section title`);
    expect(s.blocks.length + (s.subsections?.length ?? 0), `${w} section ${s.id} is empty`).toBeGreaterThan(0);
    s.blocks.forEach((b, i) => checkBlock(b, `${w} §${s.id} block ${i}`));
    const subIds = new Set<string>();
    for (const sub of s.subsections ?? []) {
      expect(sub.id, `${w} subsection id`).toMatch(KEBAB);
      expect(subIds.has(sub.id), `${w} duplicate subsection ${sub.id}`).toBe(false);
      subIds.add(sub.id);
      rich(sub.title, `${w} subsection title`);
      expect(sub.blocks.length, `${w} subsection ${sub.id} is empty`).toBeGreaterThan(0);
      sub.blocks.forEach((b, i) => checkBlock(b, `${w} §${s.id}/${sub.id} block ${i}`));
    }
  }

  // Teaching from scratch: define words, work examples, let the student try.
  const blocks = allBlocks(n);
  const count = (t: NoteBlock["type"]) => blocks.filter((b) => b.type === t).length;
  expect(count("term"), `${w}: define at least 3 key words`).toBeGreaterThanOrEqual(3);
  expect(count("example"), `${w}: at least 2 worked examples`).toBeGreaterThanOrEqual(2);
  expect(count("try"), `${w}: at least 2 "try it" checks`).toBeGreaterThanOrEqual(2);

  // Every formula the matching lesson uses appears as an explained equation.
  const content = getLessonContent(n.id);
  if (content) {
    const covered = new Set(blocks.flatMap((b) => (b.type === "equation" && b.formulaId ? [b.formulaId] : [])));
    const missing = content.formulaIds.filter((f) => !covered.has(f));
    expect(missing, `${w}: lesson formulas without an explained equation`).toEqual([]);
  }

  // Summary review table.
  expect(n.summary.headers.length, `${w} summary headers`).toBeGreaterThan(1);
  expect(n.summary.rows.length, `${w} summary rows`).toBeGreaterThanOrEqual(3);
  n.summary.headers.forEach((h, i) => rich(h, `${w} summary header ${i}`));
  n.summary.rows.forEach((r, i) => {
    expect(r.length, `${w} summary row ${i} width`).toBe(n.summary.headers.length);
    r.forEach((c, j) => rich(c, `${w} summary cell ${i},${j}`));
  });
  if (n.summary.caption) rich(n.summary.caption, `${w} summary caption`);

  for (const t of n.practice ?? []) expect(getTemplate(t), `${w}: unknown practice template ${t}`).toBeDefined();
}

describe.runIf(FILE)("one notes file", () => {
  it(`${FILE} is complete and valid`, async () => {
    const abs = path.resolve(process.cwd(), FILE!);
    const mod = (await import(/* @vite-ignore */ abs)) as { notes?: TopicNotes };
    expect(mod.notes, `${FILE} must export const notes`).toBeDefined();
    const expectedId = path.basename(abs, ".ts");
    expect(mod.notes!.id, "note id must match the file name").toBe(expectedId);
    expect(path.basename(path.dirname(abs)), "file must be in its unit folder").toBe(mod.notes!.unitId);
    checkNote(mod.notes!);
  });
});

describe.skipIf(FILE)("notes from scratch", () => {
  it("note ids are unique", () => {
    expect(new Set(NOTES.map((n) => n.id)).size).toBe(NOTES.length);
  });

  if (!ONLY) {
    it("every foundation topic and every lesson has notes", () => {
      const have = new Set(NOTES.map((n) => n.id));
      expect(NOTE_ORDER.filter((o) => !have.has(o.id)).map((o) => o.id)).toEqual([]);
      expect(FOUNDATION_TOPICS.length).toBeGreaterThanOrEqual(15);
    });
  }

  for (const n of NOTES) {
    if (!inScope(n.unitId)) continue;
    it(`${n.id} is complete and valid`, () => checkNote(n));
  }
});
