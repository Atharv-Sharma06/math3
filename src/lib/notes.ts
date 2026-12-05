/**
 * Outline and helpers for "Notes from scratch". The outline (titles, order)
 * comes from the curriculum and the foundations list, so it is small enough
 * for client components; the note bodies live in src/content/notes and are
 * only loaded by the server page that renders one note.
 */
import { UNITS, lessonsForUnit } from "@/lib/curriculum";
import { FOUNDATION_TOPICS } from "@/lib/curriculum/foundations";
import type { NoteBlock, NoteUnitId, TopicNotes } from "@/lib/content/notes-types";

export interface NoteOutlineItem {
  id: string;
  unitId: NoteUnitId;
  title: string;
  summary: string;
  /** The interactive lesson this note explains (course topics only). */
  lessonId?: string;
  /** "Day 4", "Investigation"… (course topics only). */
  day?: string;
}

export interface NoteOutlineGroup {
  unitId: NoteUnitId;
  /** "Start here", "Unit 1"… */
  label: string;
  title: string;
  items: NoteOutlineItem[];
}

export const NOTE_GROUPS: NoteOutlineGroup[] = [
  {
    unitId: "f",
    label: "Start here",
    title: "Math from zero",
    items: FOUNDATION_TOPICS.map((t) => ({ id: t.id, unitId: "f" as const, title: t.title, summary: t.summary })),
  },
  ...UNITS.map((u) => ({
    unitId: u.id,
    label: `Unit ${u.number}`,
    title: u.title,
    items: lessonsForUnit(u.id).map((l) => ({ id: l.id, unitId: u.id, title: l.title, summary: l.summary, lessonId: l.id, day: l.day })),
  })),
];

export const NOTE_ORDER: NoteOutlineItem[] = NOTE_GROUPS.flatMap((g) => g.items);

const byId = new Map(NOTE_ORDER.map((n) => [n.id, n]));

export function noteOutline(id: string): NoteOutlineItem | undefined {
  return byId.get(id);
}

export function noteGroup(unitId: NoteUnitId): NoteOutlineGroup | undefined {
  return NOTE_GROUPS.find((g) => g.unitId === unitId);
}

export function noteHref(id: string): string {
  return `/notes/${id}`;
}

/** Previous and next note in course order, limited to notes that exist. */
export function adjacentNotes(id: string, existing: ReadonlySet<string>): { prev?: NoteOutlineItem; next?: NoteOutlineItem } {
  const list = NOTE_ORDER.filter((n) => existing.has(n.id));
  const i = list.findIndex((n) => n.id === id);
  if (i < 0) return {};
  return { prev: list[i - 1], next: list[i + 1] };
}

/** Every block in a note, in reading order (sections, then their subsections). */
export function allBlocks(note: TopicNotes): NoteBlock[] {
  return note.sections.flatMap((s) => [...s.blocks, ...(s.subsections ?? []).flatMap((sub) => sub.blocks)]);
}

export type EquationBlock = Extract<NoteBlock, { type: "equation" }>;

/** The equations on a page, in order, without exact repeats (same LaTeX). */
export function collectEquations(note: TopicNotes): EquationBlock[] {
  const seen = new Set<string>();
  const out: EquationBlock[] = [];
  for (const b of allBlocks(note)) {
    if (b.type !== "equation") continue;
    const key = b.latex.replace(/\s+/g, "");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(b);
  }
  return out;
}

/**
 * Anchor ids used on the notes page. Section and subsection ids are kebab-case
 * (checked by the notes test), so `s-…` anchors can never equal a fixed anchor,
 * a subsection's `--` never appears in a section id, and `__h` heading ids never
 * equal an anchor.
 */
export const noteAnchors = {
  video: "video",
  before: "read-first",
  equations: "all-equations",
  summary: "summary-table",
  section: (id: string) => `s-${id}`,
  subsection: (sectionId: string, id: string) => `s-${sectionId}--${id}`,
  heading: (anchor: string) => `${anchor}__h`,
};
