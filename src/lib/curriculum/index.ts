import { LESSONS } from "./lessons.generated";
import { SKILLS as RAW_SKILLS } from "./skills";
import { UNITS, COURSE_SOURCES } from "./units";
import type { Lesson, Skill, SkillGroup, Unit, UnitId } from "./types";

export * from "./types";
export { UNITS, LESSONS, COURSE_SOURCES };

/** Skills with lessonIds derived from the lesson manifest (single source of truth). */
export const SKILLS: Skill[] = RAW_SKILLS.map((skill) => ({
  ...skill,
  lessonIds: LESSONS.filter((l) => l.skillIds.includes(skill.id)).map((l) => l.id),
}));

const unitById = new Map(UNITS.map((u) => [u.id, u]));
const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
const skillById = new Map(SKILLS.map((s) => [s.id, s]));

export function getUnit(id: string): Unit | undefined {
  return unitById.get(id as UnitId);
}
export function getLesson(id: string): Lesson | undefined {
  return lessonById.get(id);
}
export function getSkill(id: string): Skill | undefined {
  return skillById.get(id);
}
export function requireSkill(id: string): Skill {
  const s = skillById.get(id);
  if (!s) throw new Error(`Unknown skill ${id}`);
  return s;
}

export function lessonsForUnit(unitId: UnitId): Lesson[] {
  return LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
}

export function skillsForUnit(group: SkillGroup): Skill[] {
  return SKILLS.filter((s) => s.group === group);
}

export function skillsForLesson(lessonId: string): Skill[] {
  return (getLesson(lessonId)?.skillIds ?? []).map((id) => skillById.get(id)).filter((s): s is Skill => !!s);
}

/** The unit a skill "belongs" to (foundation skills return undefined). */
export function unitOfSkill(skillId: string): UnitId | undefined {
  const g = skillById.get(skillId)?.group;
  return g && g !== "f" ? g : undefined;
}

/** The first lesson (in course order) that teaches a skill. */
export function primaryLessonForSkill(skillId: string): Lesson | undefined {
  const ids = skillById.get(skillId)?.lessonIds ?? [];
  const lessons = ids.map((id) => lessonById.get(id)).filter((l): l is Lesson => !!l && l.kind !== "review");
  return lessons[0] ?? (ids[0] ? lessonById.get(ids[0]) : undefined);
}

/** All transitive prerequisites of a skill (nearest first). */
export function prerequisiteClosure(skillId: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>([skillId]);
  const queue = [...(skillById.get(skillId)?.prerequisites ?? [])];
  while (queue.length) {
    const id = queue.shift()!;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    queue.push(...(skillById.get(id)?.prerequisites ?? []));
  }
  return out;
}

/** Skills that directly list `skillId` as a prerequisite. */
export function dependentsOf(skillId: string): Skill[] {
  return SKILLS.filter((s) => s.prerequisites.includes(skillId));
}

/** Course order index for lessons (0-based across all units). */
export const LESSON_ORDER: Map<string, number> = new Map(
  UNITS.flatMap((u) => u.lessonIds).map((id, i) => [id, i] as const),
);

export const GROUP_LABELS: Record<SkillGroup, string> = {
  f: "Foundations",
  u1: "Unit 1",
  u2: "Unit 2",
  u3: "Unit 3",
  u4: "Unit 4",
  u5: "Unit 5",
  u6: "Unit 6",
  u7: "Unit 7",
  u8: "Unit 8",
};
