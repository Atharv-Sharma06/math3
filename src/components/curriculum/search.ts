import { LESSONS, getSkill } from "@/lib/curriculum";
import type { Lesson, LessonKind, UnitId } from "@/lib/curriculum";
import { FORMULAS, getFormula } from "@/content/formulas";
import { getLessonContent } from "@/content/lessons";

export interface LessonIndexEntry {
  lesson: Lesson;
  haystack: string;
  formulaIds: string[];
}

let cache: LessonIndexEntry[] | null = null;

/** Search index over titles, objectives, topics, skill names and formula names. */
export function lessonIndex(): LessonIndexEntry[] {
  if (cache) return cache;
  cache = LESSONS.map((lesson) => {
    const content = getLessonContent(lesson.id);
    const formulaIds = content?.formulaIds ?? [];
    const parts = [
      lesson.title,
      lesson.day,
      lesson.summary,
      ...lesson.objectives,
      ...lesson.topics,
      ...lesson.skillIds.map((id) => getSkill(id)?.name ?? ""),
      ...formulaIds.map((id) => getFormula(id)?.name ?? ""),
      ...(content?.objectives ?? []),
    ];
    return { lesson, haystack: normalize(parts.join(" \n ")), formulaIds };
  });
  return cache;
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/\$/g, "")
    .replace(/\s+/g, " ");
}

/** Formulas that at least one lesson uses, sorted by name. */
export function usedFormulas(): { id: string; name: string }[] {
  const used = new Set(lessonIndex().flatMap((e) => e.formulaIds));
  return FORMULAS.filter((f) => used.has(f.id))
    .map((f) => ({ id: f.id, name: f.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export interface LessonFilters {
  query: string;
  unit: UnitId | "all";
  kind: LessonKind | "all";
  formula: string | "all";
}

export function matchesFilters(entry: LessonIndexEntry, f: LessonFilters): boolean {
  if (f.unit !== "all" && entry.lesson.unitId !== f.unit) return false;
  if (f.kind !== "all" && entry.lesson.kind !== f.kind) return false;
  if (f.formula !== "all" && !entry.formulaIds.includes(f.formula)) return false;
  const tokens = normalize(f.query).split(" ").filter(Boolean);
  return tokens.every((t) => entry.haystack.includes(t));
}
