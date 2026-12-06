"use client";

import { useMemo } from "react";
import { useNow } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { activeDays, computeStreak, type StreakInfo } from "./streak";
import { computePoints, type PointsSummary } from "./points";
import { BADGE_TOTAL, computeBadgeStats, evaluateBadges, earnedKeys, type BadgeStats, type FamilyResult } from "./badges";

export interface Gamification {
  hydrated: boolean;
  points: PointsSummary;
  /** Points earned today (answers, flashcards, finished lessons and exams, fixed mistakes). */
  pointsToday: number;
  streak: StreakInfo;
  days: ReadonlySet<number>;
  stats: BadgeStats;
  badges: FamilyResult[];
  earned: string[];
  earnedTotal: number;
  badgeTotal: number;
}

/** Points, streak and badges, worked out from the saved history (nothing extra is stored). */
export function useGamification(): Gamification {
  const hydrated = useStudy((s) => s.hydrated);
  const attempts = useStudy((s) => s.attempts);
  const lessons = useStudy((s) => s.lessons);
  const reviewLog = useStudy((s) => s.reviewLog);
  const mistakes = useStudy((s) => s.mistakes);
  const exams = useStudy((s) => s.exams);
  const activity = useStudy((s) => s.activity);
  const now = useNow();
  const minute = Math.floor(now / 60_000);

  return useMemo(() => {
    const t = minute * 60_000;
    const slice = { attempts, lessons, reviewLog, mistakes, exams, activity };
    const points = computePoints(slice);
    const days = activeDays(slice);
    const streak = computeStreak(days, t);
    const stats = computeBadgeStats(slice, t);
    const badges = evaluateBadges(stats);
    const earned = earnedKeys(badges);
    const today = new Date(t);
    const pointsToday = points.byDay.get(new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) ?? 0;
    return { hydrated, points, pointsToday, streak, days, stats, badges, earned, earnedTotal: earned.length, badgeTotal: BADGE_TOTAL };
  }, [hydrated, attempts, lessons, reviewLog, mistakes, exams, activity, minute]);
}
