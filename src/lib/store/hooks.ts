"use client";

/**
 * Shared derived-state hooks. Every page computes mastery the same way: from
 * the real attempt log (never from fabricated numbers), memoized per change.
 */
import { useEffect, useMemo, useState } from "react";
import { computeAllMastery, type MasteryMap } from "@/lib/mastery";
import { useStudy } from "./store";

/** Current time, refreshed every `intervalMs` (default 1 min) so "due" states update. */
export function useNow(intervalMs = 60_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Skill mastery for every skill, recomputed when the attempt log changes. */
export function useMasteries(): MasteryMap {
  const attempts = useStudy((s) => s.attempts);
  const now = useNow();
  // Bucket time to the minute so memoization holds between renders.
  const minute = Math.floor(now / 60_000);
  return useMemo(() => computeAllMastery(attempts, minute * 60_000), [attempts, minute]);
}

/** Open (unresolved) mistakes count. */
export function useOpenMistakeCount(): number {
  const mistakes = useStudy((s) => s.mistakes);
  return useMemo(() => Object.values(mistakes).filter((m) => !m.resolved).length, [mistakes]);
}
