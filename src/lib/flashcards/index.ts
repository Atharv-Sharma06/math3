/**
 * Flashcard pool, scheduling queries and decks.
 *
 * The pool is: built-in cards + formula-recall cards derived from the formula
 * library + the student's custom cards. Scheduling state lives in
 * `state.cards` (never-reviewed cards simply have no entry).
 */
import { BUILTIN_CARDS } from "@/content/flashcards";
import { FORMULAS } from "@/content/formulas";
import { LESSON_ORDER, UNIT_IDS, getUnit, primaryLessonForSkill, type SkillGroup } from "@/lib/curriculum";
import type { Formula } from "@/lib/formulas/types";
import { DAY } from "@/lib/srs/scheduler";
import type { CardState } from "@/lib/srs/types";
import type { StudyState } from "@/lib/store/types";
import { CARD_TYPES, CARD_TYPE_LABELS, DEFAULT_NEW_PER_DAY, type CardType, type Deck, type Flashcard } from "./types";

export * from "./types";

export const FORMULA_CARD_PREFIX = "formula:";

export function formulaCardId(formulaId: string): string {
  return `${FORMULA_CARD_PREFIX}${formulaId}`;
}

/** Formula-recall card: asks for the formula by name + when to use it; the back has LaTeX, variables, conditions. */
export function formulaCard(f: Formula): Flashcard {
  const vars = f.variables.map((v) => `- $${v.symbol}$: ${v.meaning}`).join("\n");
  const parts = [`$$${f.latex}$$`];
  if (vars) parts.push(vars);
  parts.push(`**Use it when:** ${f.whenToUse}`);
  if (f.conditions) parts.push(`**Conditions:** ${f.conditions}`);
  return {
    id: formulaCardId(f.id),
    type: "formula",
    unitId: f.unitId,
    skillIds: f.skillIds,
    front: `**${f.name}**\n\nWrite the formula from memory, say what each variable means, and name when you would use it.`,
    back: parts.join("\n\n"),
    why: f.mistakes[0] ? `**Watch for:** ${f.mistakes[0]}` : undefined,
    source: "formula",
    tags: f.tags,
  };
}

const FORMULA_CARDS: Flashcard[] = FORMULAS.map(formulaCard);
const STATIC_CARDS: Flashcard[] = [...BUILTIN_CARDS, ...FORMULA_CARDS];

const unitRank = (u: SkillGroup) => {
  const i = (UNIT_IDS as readonly string[]).indexOf(u);
  return i < 0 ? -1 : i; // foundations first
};

/** Course order key: unit, then the teacher's lesson order of the card's first skill, then pool position. */
const courseOrder = new Map<string, number>();
function orderKey(c: Flashcard, index: number): number {
  const sk = c.skillIds[0];
  const lesson = sk ? primaryLessonForSkill(sk) : undefined;
  const lo = lesson ? (LESSON_ORDER.get(lesson.id) ?? 0) : 0;
  return (unitRank(c.unitId) + 1) * 1e8 + lo * 1e4 + index;
}
STATIC_CARDS.forEach((c, i) => courseOrder.set(c.id, orderKey(c, i)));

function rank(c: Flashcard, fallback: number): number {
  return courseOrder.get(c.id) ?? 9e8 + fallback;
}

const staticById = new Map(STATIC_CARDS.map((c) => [c.id, c]));

/** Every card available to the student, in course order (custom cards last). */
export function allCards(state: StudyState): Flashcard[] {
  return [...STATIC_CARDS, ...state.customCards];
}

export function getCard(state: StudyState, id: string): Flashcard | undefined {
  return staticById.get(id) ?? state.customCards.find((c) => c.id === id);
}

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Number of cards whose very first review happened today (local day). */
export function newIntroducedToday(state: StudyState, now: number): number {
  const start = startOfDay(now);
  const first = new Map<string, number>();
  for (const r of state.reviewLog) {
    const t = first.get(r.cardId);
    if (t === undefined || r.ts < t) first.set(r.cardId, r.ts);
  }
  let n = 0;
  for (const t of first.values()) if (t >= start && t <= now) n++;
  return n;
}

export type CardStatus = "new" | "learning" | "relearning" | "review" | "suspended";

export function cardStatus(cs: CardState | undefined): CardStatus {
  if (!cs) return "new";
  if (cs.suspended) return "suspended";
  return cs.phase;
}

function isNewState(cs: CardState | undefined): boolean {
  return !cs || (cs.phase === "new" && !cs.suspended);
}

export interface FilterOpts {
  unitIds?: SkillGroup[];
  types?: CardType[];
  cardIds?: string[];
}

function passes(c: Flashcard, o?: FilterOpts, ids?: Set<string>): boolean {
  if (!o) return true;
  if (o.unitIds && o.unitIds.length && !o.unitIds.includes(c.unitId)) return false;
  if (o.types && o.types.length && !o.types.includes(c.type)) return false;
  if (ids && !ids.has(c.id)) return false;
  return true;
}

export interface CardCounts {
  /** Learning/review cards due now (excludes new). */
  due: number;
  /** New cards available today (never reviewed, under the daily cap). */
  new: number;
  /** Cards in (re)learning. */
  learning: number;
  /** Graduated review cards. */
  review: number;
  /** All non-suspended cards. */
  total: number;
  suspended: number;
}

export function cardCounts(state: StudyState, now: number, opts: FilterOpts & { newPerDay?: number } = {}): CardCounts {
  const ids = opts.cardIds ? new Set(opts.cardIds) : undefined;
  const out: CardCounts = { due: 0, new: 0, learning: 0, review: 0, total: 0, suspended: 0 };
  let unseen = 0;
  for (const c of allCards(state)) {
    if (!passes(c, opts, ids)) continue;
    const cs = state.cards[c.id];
    if (cs?.suspended) {
      out.suspended++;
      continue;
    }
    out.total++;
    if (isNewState(cs)) {
      unseen++;
      continue;
    }
    if (cs!.phase === "review") out.review++;
    else out.learning++;
    if (cs!.due <= now) out.due++;
  }
  const remaining = Math.max(0, (opts.newPerDay ?? DEFAULT_NEW_PER_DAY) - newIntroducedToday(state, now));
  out.new = Math.min(unseen, remaining);
  return out;
}

export interface DueOpts extends FilterOpts {
  includeNew?: boolean;
  limit?: number;
  newPerDay?: number;
}

/**
 * Cards to study now, ordered: overdue (re)learning first, then reviews by due
 * date, then new cards in course order (capped per day).
 */
export function dueCards(state: StudyState, now: number, opts: DueOpts = {}): Flashcard[] {
  const ids = opts.cardIds ? new Set(opts.cardIds) : undefined;
  const learning: { c: Flashcard; due: number }[] = [];
  const review: { c: Flashcard; due: number }[] = [];
  const fresh: Flashcard[] = [];
  allCards(state).forEach((c) => {
    if (!passes(c, opts, ids)) return;
    const cs = state.cards[c.id];
    if (cs?.suspended) return;
    if (isNewState(cs)) {
      fresh.push(c);
      return;
    }
    if (cs!.due > now) return;
    (cs!.phase === "review" ? review : learning).push({ c, due: cs!.due });
  });
  learning.sort((a, b) => a.due - b.due);
  review.sort((a, b) => a.due - b.due);
  const out = [...learning.map((x) => x.c), ...review.map((x) => x.c)];
  if (opts.includeNew !== false) {
    const cap = Math.max(0, (opts.newPerDay ?? DEFAULT_NEW_PER_DAY) - newIntroducedToday(state, now));
    fresh.sort((a, b) => rank(a, 0) - rank(b, 0));
    out.push(...fresh.slice(0, cap));
  }
  return opts.limit !== undefined ? out.slice(0, opts.limit) : out;
}

/** Decks: one per unit, one per card type, "Bookmarked formulas", and "Mistakes". */
export function decks(state: StudyState): Deck[] {
  const cards = allCards(state);
  const out: Deck[] = [];
  for (const u of ["f" as SkillGroup, ...UNIT_IDS]) {
    const ids = cards.filter((c) => c.unitId === u).map((c) => c.id);
    if (ids.length) out.push({ id: `unit:${u}`, title: u === "f" ? "Foundations" : `Unit ${u.slice(1)}: ${getUnit(u)?.shortTitle ?? ""}`, description: "All cards from this unit.", cardIds: ids });
  }
  for (const t of CARD_TYPES) {
    const ids = cards.filter((c) => c.type === t).map((c) => c.id);
    if (ids.length) out.push({ id: `type:${t}`, title: CARD_TYPE_LABELS[t], description: `Every ${CARD_TYPE_LABELS[t].toLowerCase()} card.`, cardIds: ids });
  }
  const bm = new Set(state.bookmarks.formulas.map(formulaCardId));
  out.push({ id: "bookmarked", title: "Bookmarked formulas", description: "Formula cards you bookmarked in the library.", cardIds: cards.filter((c) => bm.has(c.id)).map((c) => c.id) });
  const weak = new Set<string>();
  for (const m of Object.values(state.mistakes)) if (!m.resolved) weak.add(m.skillId);
  out.push({
    id: "mistakes",
    title: "Mistakes",
    description: "Common-mistake cards, plus cards for skills where you have unresolved mistakes.",
    cardIds: cards.filter((c) => c.type === "mistake" || c.skillIds.some((s) => weak.has(s))).map((c) => c.id),
  });
  return out;
}

export interface ForecastDay {
  /** Local midnight of the day. */
  day: number;
  count: number;
}

/** Reviews coming due on each of the next `days` days (today includes everything overdue). New cards are not included. */
export function forecast(state: StudyState, now: number, days = 7): ForecastDay[] {
  const start = startOfDay(now);
  const out: ForecastDay[] = Array.from({ length: days }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return { day: d.getTime(), count: 0 };
  });
  const valid = new Set(allCards(state).map((c) => c.id));
  for (const cs of Object.values(state.cards)) {
    if (cs.suspended || isNewState(cs) || !valid.has(cs.cardId)) continue;
    const idx = Math.max(0, Math.round((startOfDay(cs.due) - start) / DAY));
    if (idx < days) out[idx]!.count++;
  }
  return out;
}

export interface ReviewStats {
  reviewsToday: number;
  /** Consecutive local days with at least one review (today may still be pending). */
  streak: number;
  /** Share of the last 30 days' non-"again" answers. null when no data. */
  retention: number | null;
}

export function reviewStats(state: StudyState, now: number): ReviewStats {
  const start = startOfDay(now);
  const days = new Set<number>();
  let today = 0;
  let recent = 0;
  let recentOk = 0;
  for (const r of state.reviewLog) {
    days.add(startOfDay(r.ts));
    if (r.ts >= start) today++;
    if (r.ts >= start - 30 * DAY && r.prevIntervalDays > 0) {
      recent++;
      if (r.grade !== "again") recentOk++;
    }
  }
  let streak = 0;
  const cursor = new Date(start);
  if (!days.has(cursor.getTime())) cursor.setDate(cursor.getDate() - 1);
  while (days.has(cursor.getTime())) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return { reviewsToday: today, streak, retention: recent ? recentOk / recent : null };
}

/** Session ordering helper for cram / browse: course order. */
export function inCourseOrder(cards: Flashcard[]): Flashcard[] {
  return [...cards].sort((a, b) => rank(a, 0) - rank(b, 0));
}
