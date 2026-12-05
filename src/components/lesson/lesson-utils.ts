import type { Checkpoint, LessonContent } from "@/lib/content/types";
import type { Lesson } from "@/lib/curriculum";
import { UNITS, getUnit } from "@/lib/curriculum";
import { generateQuestion, getTemplate } from "@/lib/questions/registry";
import type { Difficulty, Question } from "@/lib/questions/types";
import type { NewAttempt } from "@/lib/store/reducers";
import type { GradedInfo } from "@/components/practice";
import { useStudy } from "@/lib/store/store";

/** Deterministic positive 31-bit seed from string parts (FNV-1a). */
export function stableSeed(...parts: (string | number)[]): number {
  let h = 0x811c9dc5;
  const s = parts.join("|");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 2_147_483_647 || 1;
}

/** Anchor ids used by the table of contents. */
export const anchors = {
  objectives: "l-objectives",
  intuition: "l-intuition",
  vocabulary: "l-vocabulary",
  teacher: "l-teacher",
  mistakes: "l-mistakes",
  beyond: "l-beyond",
  corrections: "l-corrections",
  practice: "l-practice",
  mastery: "l-mastery",
  sources: "l-sources",
  section: (id: string) => `l-sec-${id}`,
  example: (id: string) => `l-ex-${id}`,
  checkpoint: (id: string) => `l-chk-${id}`,
};

export type TocEntry = { type: "group"; label: string } | { type: "link"; id: string; label: string; level: 0 | 1 };

export function buildToc(lesson: Lesson, content: LessonContent | undefined): TocEntry[] {
  const out: TocEntry[] = [];
  const link = (id: string, label: string, level: 0 | 1 = 0) => out.push({ type: "link", id, label, level });
  link(anchors.objectives, "Objectives");
  if (!content) {
    link(anchors.practice, "Practice");
    link(anchors.sources, "Sources");
    return out;
  }
  link(anchors.intuition, "The idea");
  if (content.vocabulary.length) link(anchors.vocabulary, "Vocabulary");
  if (content.sections.length) {
    out.push({ type: "group", label: "Explanation" });
    for (const s of content.sections) {
      link(anchors.section(s.id), s.title, 1);
      for (const c of content.checkpoints.filter((c) => c.afterSection === s.id)) {
        link(anchors.checkpoint(c.id), "Check your understanding", 1);
      }
    }
  }
  const orphans = content.checkpoints.filter((c) => !content.sections.some((s) => s.id === c.afterSection));
  for (const c of orphans) link(anchors.checkpoint(c.id), "Check your understanding", 1);
  if (content.examples.length) {
    out.push({ type: "group", label: "Worked examples" });
    for (const e of content.examples) link(anchors.example(e.id), e.title, 1);
  }
  if (content.teacherNotes) link(anchors.teacher, "How Mr. Gloade does it");
  if (content.misconceptions.length) link(anchors.mistakes, "Common mistakes");
  if (content.supplemental?.length) link(anchors.beyond, "Beyond the class notes");
  if (content.corrections?.length) link(anchors.corrections, "Corrections");
  link(anchors.practice, "Practice");
  link(anchors.mastery, "Mastery check");
  link(anchors.sources, "Sources");
  return out;
}

/** Ordered lesson ids across the whole course. */
export function courseLessonIds(): string[] {
  return UNITS.flatMap((u) => u.lessonIds);
}

export interface QuestionMeta {
  questionId: string;
  templateId: string;
  skillId: string;
  unitId: NewAttempt["unitId"];
  difficulty: Difficulty;
  seed: number;
}

export function metaOf(q: Question): QuestionMeta {
  return { questionId: q.id, templateId: q.templateId, skillId: q.skillId, unitId: q.unitId as NewAttempt["unitId"], difficulty: q.difficulty, seed: q.seed };
}

/** A full Question for a checkpoint (hand-written or from a template) with a stable seed. */
export function checkpointQuestion(lesson: Lesson, cp: Checkpoint): Question | null {
  const seed = stableSeed(lesson.id, cp.id);
  const spec = cp.question;
  if ("templateId" in spec) {
    if (!getTemplate(spec.templateId)) return null;
    return generateQuestion(spec.templateId, spec.difficulty, seed);
  }
  const skillId = lesson.skillIds[0] ?? "";
  const templateId = `lesson-check.${lesson.id}.${cp.id}`;
  const difficulty: Difficulty = 2;
  return {
    ...spec,
    id: `${templateId}#${difficulty}#${seed}`,
    templateId,
    skillId,
    unitId: lesson.unitId,
    difficulty,
    seed,
    title: "Check your understanding",
    calculator: "optional",
  };
}

export function attemptFromGraded(mode: NewAttempt["mode"], lessonId: string, q: Question, info: GradedInfo): NewAttempt {
  return {
    ...metaOf(q),
    mode,
    correct: info.result.correct,
    score: info.result.score,
    response: info.responseText,
    hintsUsed: info.hintsUsed,
    revealed: info.revealed,
    timeMs: info.timeMs,
    misconception: info.result.misconception,
    formIssue: info.result.formIssue ? true : undefined,
    lessonId,
  };
}

export function unitLabel(lesson: Lesson): string {
  const u = getUnit(lesson.unitId);
  return u ? `Unit ${u.number}` : lesson.unitId;
}

/** Record an attempt, waiting for the store to hydrate so it is never overwritten by the load. */
export function recordAttemptSafe(a: NewAttempt): void {
  const s = useStudy.getState();
  if (s.hydrated) s.recordAttempt(a);
  else void s.hydrate().then(() => useStudy.getState().recordAttempt(a));
}
