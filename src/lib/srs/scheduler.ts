/**
 * Anki-style SM-2 scheduler.
 *
 * - New/learning cards step through short learning steps (1 min, 10 min) before
 *   graduating to a 1-day interval ("good") or 4 days ("easy").
 * - Review cards: Again → lapse (relearning, interval shrinks, ease −0.20);
 *   Hard → interval × 1.2, ease −0.15; Good → interval × ease; Easy → interval × ease × 1.3, ease +0.15.
 * - Intervals are fuzzed deterministically (±5%) by card id so cards reviewed
 *   together don't all come due together, without breaking reproducibility.
 */
import { hashString } from "@/lib/math/rng";
import type { CardState, Grade } from "./types";

export const MINUTE = 60_000;
export const DAY = 86_400_000;
export const LEARNING_STEPS_MIN = [1, 10];
export const RELEARNING_STEPS_MIN = [10];
export const GRADUATING_DAYS = 1;
export const EASY_DAYS = 4;
export const MIN_EASE = 1.3;
export const MAX_INTERVAL_DAYS = 365;

export function newCard(cardId: string, now: number): CardState {
  return { cardId, phase: "new", ease: 2.5, intervalDays: 0, step: 0, due: now, reps: 0, lapses: 0 };
}

function fuzz(cardId: string, reps: number, days: number): number {
  if (days < 3) return days;
  const h = hashString(`${cardId}:${reps}`) / 4294967295; // 0..1
  return days * (0.95 + 0.1 * h);
}

function clampInterval(d: number): number {
  return Math.min(MAX_INTERVAL_DAYS, Math.max(1, d));
}

export function schedule(card: CardState, grade: Grade, now: number): CardState {
  const next: CardState = { ...card, reps: card.reps + 1, lastReviewed: now };
  const inLearning = card.phase === "new" || card.phase === "learning" || card.phase === "relearning";

  if (inLearning) {
    const steps = card.phase === "relearning" ? RELEARNING_STEPS_MIN : LEARNING_STEPS_MIN;
    switch (grade) {
      case "again":
        next.phase = card.phase === "relearning" ? "relearning" : "learning";
        next.step = 0;
        next.due = now + steps[0]! * MINUTE;
        return next;
      case "hard": {
        next.phase = card.phase === "relearning" ? "relearning" : "learning";
        const cur = steps[Math.min(card.step, steps.length - 1)]!;
        const nxt = steps[Math.min(card.step + 1, steps.length - 1)]!;
        next.due = now + ((cur + nxt) / 2) * MINUTE;
        return next;
      }
      case "good": {
        if (card.step + 1 < steps.length) {
          next.phase = card.phase === "relearning" ? "relearning" : "learning";
          next.step = card.step + 1;
          next.due = now + steps[card.step + 1]! * MINUTE;
          return next;
        }
        // graduate
        next.phase = "review";
        next.step = 0;
        next.intervalDays = card.phase === "relearning" ? Math.max(1, card.intervalDays) : GRADUATING_DAYS;
        next.due = now + next.intervalDays * DAY;
        return next;
      }
      case "easy": {
        next.phase = "review";
        next.step = 0;
        next.intervalDays = card.phase === "relearning" ? Math.max(2, card.intervalDays * 1.5) : EASY_DAYS;
        next.ease = card.ease + 0.15;
        next.due = now + next.intervalDays * DAY;
        return next;
      }
    }
  }

  // Review phase.
  const overdueDays = Math.max(0, (now - card.due) / DAY);
  const base = Math.max(1, card.intervalDays);
  switch (grade) {
    case "again":
      next.phase = "relearning";
      next.lapses = card.lapses + 1;
      next.ease = Math.max(MIN_EASE, card.ease - 0.2);
      next.intervalDays = Math.max(1, Math.round(base * 0.5));
      next.step = 0;
      next.due = now + RELEARNING_STEPS_MIN[0]! * MINUTE;
      return next;
    case "hard":
      next.ease = Math.max(MIN_EASE, card.ease - 0.15);
      next.intervalDays = clampInterval(fuzz(card.cardId, next.reps, Math.max(base + 1, base * 1.2)));
      break;
    case "good":
      next.intervalDays = clampInterval(fuzz(card.cardId, next.reps, Math.max(base + 1, (base + overdueDays / 2) * card.ease)));
      break;
    case "easy":
      next.ease = card.ease + 0.15;
      next.intervalDays = clampInterval(fuzz(card.cardId, next.reps, Math.max(base + 2, (base + overdueDays) * card.ease * 1.3)));
      break;
  }
  next.phase = "review";
  next.due = now + next.intervalDays * DAY;
  return next;
}

/** Human-readable preview of the next interval for each grade (shown on the buttons). */
export function previewIntervals(card: CardState, now: number): Record<Grade, string> {
  const out = {} as Record<Grade, string>;
  for (const g of ["again", "hard", "good", "easy"] as Grade[]) {
    const ms = schedule(card, g, now).due - now;
    out[g] = formatInterval(ms);
  }
  return out;
}

export function formatInterval(ms: number): string {
  if (ms < 60 * MINUTE) return `${Math.max(1, Math.round(ms / MINUTE))}m`;
  if (ms < DAY) return `${Math.round(ms / (60 * MINUTE))}h`;
  const d = ms / DAY;
  if (d < 30) return `${Math.round(d)}d`;
  if (d < 365) return `${Math.round(d / 30)}mo`;
  return `${(d / 365).toFixed(1)}y`;
}

export function isDue(card: CardState | undefined, now: number): boolean {
  if (!card) return true; // never-seen cards are available as "new"
  return !card.suspended && card.due <= now;
}
