import { LESSONS, UNITS, lessonsForUnit } from "@/lib/curriculum";
import type { StudyState } from "@/lib/store/types";
import { isIndependent } from "@/lib/mastery/model";
import { activeDays, computeStreak } from "./streak";
import { computePoints } from "./points";

export type BadgeTier = "bronze" | "silver" | "gold" | "platinum";
export const TIERS: readonly BadgeTier[] = ["bronze", "silver", "gold", "platinum"];
export const TIER_LABEL: Record<BadgeTier, string> = { bronze: "Bronze", silver: "Silver", gold: "Gold", platinum: "Platinum" };

/** Numbers every badge is judged from. All of them only ever go up, so a badge is never lost. */
export interface BadgeStats {
  correct: number;
  bestRun: number;
  streakLongest: number;
  points: number;
  lessonsCompleted: number;
  unitsCompleted: number;
  reviews: number;
  mistakesFixed: number;
  examsDone: number;
  topMarks: number;
  topLevelSkills: number;
  daysActive: number;
}

export type BadgeIcon = "target" | "zap" | "flame" | "star" | "book" | "trophy" | "layers" | "wrench" | "clipboard" | "medal" | "gem" | "calendar";

export interface BadgeFamily {
  id: string;
  name: string;
  icon: BadgeIcon;
  /** Sentence for the family, e.g. "Answer questions correctly." */
  blurb: string;
  /** What the number counts, for the progress line ("12 of 25 answers"). */
  unit: string;
  value: (s: BadgeStats) => number;
  /** Four tiers, bronze to platinum. */
  tiers: readonly { goal: number; name: string }[];
}

/** Singular wording for a goal of exactly one ("1 correct answer", not "1 correct answers"). */
const UNIT_ONE: Record<string, string> = {
  "correct answers": "correct answer",
  "lessons finished": "lesson finished",
  "units finished": "unit finished",
  skills: "skill",
  reviews: "review",
  "mistakes fixed": "mistake fixed",
  "exams finished": "exam finished",
  "exams at 90%+": "exam at 90%+",
  points: "point",
  "days studied": "day studied",
  "days in a row": "day in a row",
};

/** A count with its unit: "1 lesson finished", "25 correct answers". */
export function countWithUnit(family: Pick<BadgeFamily, "unit">, n: number): string {
  const unit = n === 1 ? (UNIT_ONE[family.unit] ?? family.unit) : family.unit;
  return `${n.toLocaleString("en-US")} ${unit}`;
}

export const BADGE_FAMILIES: readonly BadgeFamily[] = [
  { id: "answers", name: "Problem solver", icon: "target", blurb: "Get answers right.", unit: "correct answers", value: (s) => s.correct,
    tiers: [{ goal: 1, name: "First answer" }, { goal: 25, name: "Warming up" }, { goal: 100, name: "Century" }, { goal: 500, name: "Problem solver" }] },
  { id: "run", name: "On a roll", icon: "zap", blurb: "Get answers right in a row, with no hints.", unit: "in a row", value: (s) => s.bestRun,
    tiers: [{ goal: 5, name: "On a roll" }, { goal: 10, name: "Locked in" }, { goal: 20, name: "Unstoppable" }, { goal: 40, name: "Flawless" }] },
  { id: "streak", name: "Daily habit", icon: "flame", blurb: "Study on days in a row.", unit: "days in a row", value: (s) => s.streakLongest,
    tiers: [{ goal: 3, name: "Three days" }, { goal: 7, name: "One week" }, { goal: 14, name: "Two weeks" }, { goal: 30, name: "A whole month" }] },
  { id: "points", name: "Points", icon: "star", blurb: "Collect points for everything you do.", unit: "points", value: (s) => s.points,
    tiers: [{ goal: 100, name: "Rising" }, { goal: 500, name: "Climbing" }, { goal: 2500, name: "Soaring" }, { goal: 10000, name: "Summit" }] },
  { id: "lessons", name: "Lesson learner", icon: "book", blurb: "Finish lessons.", unit: "lessons finished", value: (s) => s.lessonsCompleted,
    tiers: [{ goal: 1, name: "First lesson" }, { goal: 10, name: "Ten down" }, { goal: 32, name: "Halfway" }, { goal: 64, name: "Whole course" }] },
  { id: "units", name: "Unit finisher", icon: "trophy", blurb: "Finish every lesson in a unit.", unit: "units finished", value: (s) => s.unitsCompleted,
    tiers: [{ goal: 1, name: "One unit" }, { goal: 3, name: "Three units" }, { goal: 5, name: "Five units" }, { goal: 8, name: "All eight" }] },
  { id: "skills", name: "Top level", icon: "gem", blurb: "Answer the hardest questions (difficulty 5) on your own, twice, in a skill.", unit: "skills", value: (s) => s.topLevelSkills,
    tiers: [{ goal: 1, name: "Sharp" }, { goal: 5, name: "Skilled" }, { goal: 15, name: "Expert" }, { goal: 40, name: "Master" }] },
  { id: "cards", name: "Card sharp", icon: "layers", blurb: "Review flashcards.", unit: "reviews", value: (s) => s.reviews,
    tiers: [{ goal: 10, name: "First flips" }, { goal: 100, name: "Regular" }, { goal: 500, name: "Dedicated" }, { goal: 2000, name: "Memory pro" }] },
  { id: "fixer", name: "Fixer", icon: "wrench", blurb: "Turn mistakes into things you know.", unit: "mistakes fixed", value: (s) => s.mistakesFixed,
    tiers: [{ goal: 1, name: "Learned from it" }, { goal: 10, name: "Fixer" }, { goal: 25, name: "Detective" }, { goal: 50, name: "No repeats" }] },
  { id: "exams", name: "Test taker", icon: "clipboard", blurb: "Finish exams and practice tests.", unit: "exams finished", value: (s) => s.examsDone,
    tiers: [{ goal: 1, name: "First exam" }, { goal: 3, name: "Getting used to it" }, { goal: 8, name: "Veteran" }, { goal: 15, name: "Exam pro" }] },
  { id: "marks", name: "Top marks", icon: "medal", blurb: "Score 90% or more on an exam.", unit: "exams at 90%+", value: (s) => s.topMarks,
    tiers: [{ goal: 1, name: "A+" }, { goal: 3, name: "Three A+" }, { goal: 5, name: "Five A+" }, { goal: 10, name: "Ten A+" }] },
  { id: "days", name: "Showing up", icon: "calendar", blurb: "Study on different days, not just in a row.", unit: "days studied", value: (s) => s.daysActive,
    tiers: [{ goal: 3, name: "Three days" }, { goal: 10, name: "Ten days" }, { goal: 30, name: "Thirty days" }, { goal: 100, name: "A hundred days" }] },
];

type StatsInput = Pick<StudyState, "attempts" | "lessons" | "reviewLog" | "mistakes" | "exams" | "activity">;

export function computeBadgeStats(state: StatsInput, now: number): BadgeStats {
  const attempts = state.attempts;
  let correct = 0;
  let bestRun = 0;
  let run = 0;
  const topPerSkill = new Map<string, number>();
  const ordered = attempts.every((a, i) => i === 0 || attempts[i - 1].ts <= a.ts) ? attempts : [...attempts].sort((a, b) => a.ts - b.ts);
  for (const a of ordered) {
    if (a.correct) correct++;
    if (a.correct && isIndependent(a)) {
      run++;
      if (run > bestRun) bestRun = run;
    } else {
      run = 0;
    }
    if (a.correct && isIndependent(a) && a.difficulty === 5) topPerSkill.set(a.skillId, (topPerSkill.get(a.skillId) ?? 0) + 1);
  }
  let topLevelSkills = 0;
  for (const n of topPerSkill.values()) if (n >= 2) topLevelSkills++;

  const done = (lessonId: string) => !!state.lessons[lessonId]?.completedAt;
  const lessonsCompleted = LESSONS.filter((l) => done(l.id)).length;
  const unitsCompleted = UNITS.filter((u) => {
    const ls = lessonsForUnit(u.id);
    return ls.length > 0 && ls.every((l) => done(l.id));
  }).length;

  const days = activeDays(state);
  const submitted = state.exams.filter((e) => e.status === "submitted");
  return {
    correct,
    bestRun,
    streakLongest: computeStreak(days, now).longest,
    points: computePoints(state).total,
    lessonsCompleted,
    unitsCompleted,
    reviews: state.reviewLog.length,
    mistakesFixed: Object.values(state.mistakes).filter((m) => m.resolved).length,
    examsDone: submitted.length,
    topMarks: submitted.filter((e) => (e.result?.score ?? 0) >= 0.9).length,
    topLevelSkills,
    daysActive: days.size,
  };
}

export interface TierResult {
  tier: BadgeTier;
  goal: number;
  name: string;
  earned: boolean;
  /** "Get 25 answers right" style line, with the family's unit. */
  description: string;
}

export interface FamilyResult {
  family: BadgeFamily;
  value: number;
  tiers: TierResult[];
  earnedCount: number;
  /** The next tier to earn, or null when all four are earned. */
  next: TierResult | null;
  /** 0..1 progress toward the next tier (1 when complete). */
  progress: number;
}

export function evaluateBadges(stats: BadgeStats): FamilyResult[] {
  return BADGE_FAMILIES.map((family) => {
    const value = family.value(stats);
    const tiers: TierResult[] = family.tiers.map((t, i) => ({
      tier: TIERS[i],
      goal: t.goal,
      name: t.name,
      earned: value >= t.goal,
      description: countWithUnit(family, t.goal),
    }));
    const earnedCount = tiers.filter((t) => t.earned).length;
    const next = tiers.find((t) => !t.earned) ?? null;
    const prevGoal = earnedCount > 0 ? tiers[earnedCount - 1].goal : 0;
    const progress = next ? Math.max(0, Math.min(1, (value - prevGoal) / (next.goal - prevGoal))) : 1;
    return { family, value, tiers, earnedCount, next, progress };
  });
}

export const BADGE_TOTAL = BADGE_FAMILIES.length * TIERS.length;

export const badgeKey = (familyId: string, tierIndex: number) => `${familyId}:${tierIndex}`;

/** Keys of every earned badge, e.g. "answers:0". */
export function earnedKeys(results: readonly FamilyResult[]): string[] {
  return results.flatMap((r) => r.tiers.flatMap((t, i) => (t.earned ? [badgeKey(r.family.id, i)] : [])));
}

/** Look up one badge by key, for toasts. */
export function describeBadge(key: string): { family: BadgeFamily; tier: BadgeTier; name: string; description: string } | null {
  const [id, idx] = key.split(":");
  const family = BADGE_FAMILIES.find((f) => f.id === id);
  const i = Number(idx);
  if (!family || !Number.isInteger(i) || i < 0 || i >= family.tiers.length) return null;
  const t = family.tiers[i];
  return { family, tier: TIERS[i], name: t.name, description: countWithUnit(family, t.goal) };
}
