import type { StudyState } from "@/lib/store/types";
import { addDays, startOfDay } from "@/lib/mastery/dates";

/** Every local day (start-of-day ms) on which the student did something. */
export function activeDays(state: Pick<StudyState, "attempts" | "lessons" | "reviewLog" | "activity" | "exams">): Set<number> {
  const days = new Set<number>();
  const add = (ts: number | undefined) => {
    if (typeof ts === "number" && Number.isFinite(ts) && ts > 0) days.add(startOfDay(ts));
  };
  for (const a of state.attempts) add(a.ts);
  for (const r of state.reviewLog) add(r.ts);
  for (const l of Object.values(state.lessons)) {
    add(l.firstOpened);
    add(l.lastOpened);
    add(l.completedAt);
  }
  for (const e of state.exams) {
    add(e.startedAt);
    add(e.submittedAt);
  }
  for (const [key, ms] of Object.entries(state.activity)) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
    if (m && ms > 0) add(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime());
  }
  return days;
}

export interface StreakInfo {
  /** Days in a row, counting today if there was activity today, otherwise counting back from yesterday. */
  current: number;
  longest: number;
  /** Something was done today. */
  todayDone: boolean;
  /** There is a streak, but today has no activity yet: do something today to keep it. */
  atRisk: boolean;
  /** Total number of days with activity. */
  daysActive: number;
}

export function computeStreak(days: ReadonlySet<number>, now: number): StreakInfo {
  const today = startOfDay(now);
  const todayDone = days.has(today);
  let cursor = todayDone ? today : addDays(today, -1);
  let current = 0;
  while (days.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }
  let longest = 0;
  let run = 0;
  let prev: number | null = null;
  for (const d of [...days].sort((a, b) => a - b)) {
    run = prev !== null && addDays(prev, 1) === d ? run + 1 : 1;
    if (run > longest) longest = run;
    prev = d;
  }
  return { current, longest, todayDone, atRisk: current > 0 && !todayDone, daysActive: days.size };
}

export interface CalendarDay {
  ts: number;
  active: boolean;
  isToday: boolean;
  isFuture: boolean;
}

/** The last `weeks` weeks as columns of Monday..Sunday, ending with the current week. */
export function recentWeeks(days: ReadonlySet<number>, now: number, weeks: number): CalendarDay[][] {
  const today = startOfDay(now);
  const mondayOffset = (new Date(today).getDay() + 6) % 7; // Monday = 0
  const thisMonday = addDays(today, -mondayOffset);
  const out: CalendarDay[][] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const col: CalendarDay[] = [];
    for (let d = 0; d < 7; d++) {
      const ts = addDays(thisMonday, -7 * w + d);
      col.push({ ts, active: days.has(ts), isToday: ts === today, isFuture: ts > today });
    }
    out.push(col);
  }
  return out;
}
