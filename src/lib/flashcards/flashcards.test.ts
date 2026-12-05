import { describe, expect, it } from "vitest";
import { FORMULAS } from "@/content/formulas";
import { BUILTIN_CARDS } from "@/content/flashcards";
import { newCard, schedule, DAY, MINUTE } from "@/lib/srs/scheduler";
import { emptyState } from "@/lib/store/types";
import { reviewCard } from "@/lib/store/reducers";
import { allCards, cardCounts, decks, dueCards, forecast, formulaCardId, reviewStats } from "./index";

const NOW = new Date(2026, 10, 10, 15, 0, 0).getTime();

describe("allCards", () => {
  it("combines built-in, formula-derived and custom cards", () => {
    const s = emptyState(NOW);
    s.customCards = [{ id: "custom_1", type: "concept", unitId: "u1", skillIds: [], front: "f", back: "b", source: "custom" }];
    const cards = allCards(s);
    expect(cards.length).toBe(BUILTIN_CARDS.length + FORMULAS.length + 1);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
    expect(cards.at(-1)!.id).toBe("custom_1");
  });
  it("derives a formula card per formula", () => {
    const f = FORMULAS[0]!;
    const c = allCards(emptyState(NOW)).find((x) => x.id === formulaCardId(f.id))!;
    expect(c.id).toBe(`formula:${f.id}`);
    expect(c.type).toBe("formula");
    expect(c.source).toBe("formula");
    expect(c.front).toContain(f.name);
    expect(c.back).toContain(f.latex);
    for (const v of f.variables) expect(c.back).toContain(v.meaning);
    if (f.conditions) expect(c.back).toContain(f.conditions);
  });
});

describe("counts and ordering", () => {
  it("empty state: everything new, new capped at 20", () => {
    const s = emptyState(NOW);
    const n = cardCounts(s, NOW);
    expect(n.due).toBe(0);
    expect(n.new).toBe(20);
    expect(n.total).toBe(allCards(s).length);
    expect(dueCards(s, NOW)).toHaveLength(20);
    expect(dueCards(s, NOW, { newPerDay: 5 })).toHaveLength(5);
    expect(dueCards(s, NOW, { includeNew: false })).toHaveLength(0);
  });
  it("introducing new cards today consumes the daily cap", () => {
    let s = emptyState(NOW);
    const ids = dueCards(s, NOW).slice(0, 3).map((c) => c.id);
    for (const id of ids) s = reviewCard(s, id, "good", NOW - 1000);
    expect(cardCounts(s, NOW).new).toBe(17);
    expect(cardCounts(s, NOW).learning).toBe(3);
    expect(dueCards(s, NOW).filter((c) => !ids.includes(c.id))).toHaveLength(17);
  });
  it("orders relearning/learning, then review by due date, then new in course order", () => {
    const s = emptyState(NOW);
    const [a, b, c, d] = dueCards(s, NOW, { limit: 4 });
    s.cards[a!.id] = { ...newCard(a!.id, NOW), phase: "review", intervalDays: 5, due: NOW - 5 * DAY };
    s.cards[b!.id] = { ...newCard(b!.id, NOW), phase: "review", intervalDays: 5, due: NOW - 1 * DAY };
    s.cards[c!.id] = { ...newCard(c!.id, NOW), phase: "relearning", due: NOW - 2 * MINUTE };
    s.cards[d!.id] = { ...newCard(d!.id, NOW), phase: "review", intervalDays: 5, due: NOW + DAY };
    const due = dueCards(s, NOW, { limit: 6 });
    expect(due.slice(0, 3).map((x) => x.id)).toEqual([c!.id, a!.id, b!.id]);
    expect(due.map((x) => x.id)).not.toContain(d!.id);
    // new cards come after, in course order (unit 1 before later units)
    expect(due[3]!.unitId).toBe("u1");
  });
  it("suspended cards are never due or counted as new", () => {
    const s = emptyState(NOW);
    const first = dueCards(s, NOW, { limit: 1 })[0]!;
    s.cards[first.id] = { ...newCard(first.id, NOW), suspended: true };
    expect(dueCards(s, NOW).map((c) => c.id)).not.toContain(first.id);
    expect(cardCounts(s, NOW).suspended).toBe(1);
  });
  it("filters by unit and type", () => {
    const s = emptyState(NOW);
    const due = dueCards(s, NOW, { unitIds: ["u7"], types: ["unit-circle"], limit: 50 });
    expect(due.length).toBe(20);
    expect(due.every((c) => c.unitId === "u7" && c.type === "unit-circle")).toBe(true);
  });
});

describe("decks, forecast and stats", () => {
  it("builds unit, type, bookmarked and mistakes decks", () => {
    const s = emptyState(NOW);
    s.bookmarks.formulas = [FORMULAS[0]!.id];
    const d = decks(s);
    expect(d.find((x) => x.id === "unit:u1")!.cardIds.length).toBeGreaterThan(0);
    expect(d.find((x) => x.id === "type:formula")!.cardIds).toHaveLength(FORMULAS.length);
    expect(d.find((x) => x.id === "bookmarked")!.cardIds).toEqual([formulaCardId(FORMULAS[0]!.id)]);
    expect(d.find((x) => x.id === "mistakes")!.cardIds.length).toBeGreaterThan(0);
  });
  it("forecasts upcoming reviews by day, overdue in today", () => {
    const s = emptyState(NOW);
    const [a, b, c] = dueCards(s, NOW, { limit: 3 });
    s.cards[a!.id] = { ...schedule(newCard(a!.id, NOW), "easy", NOW), due: NOW - 3 * DAY };
    s.cards[b!.id] = { ...schedule(newCard(b!.id, NOW), "easy", NOW), due: NOW + 2 * DAY };
    s.cards[c!.id] = { ...schedule(newCard(c!.id, NOW), "easy", NOW), due: NOW + 30 * DAY };
    const f = forecast(s, NOW, 7);
    expect(f).toHaveLength(7);
    expect(f[0]!.count).toBe(1);
    expect(f[2]!.count).toBe(1);
    expect(f.reduce((n, x) => n + x.count, 0)).toBe(2);
  });
  it("computes reviews today and streak from the review log", () => {
    let s = emptyState(NOW);
    s = reviewCard(s, "formula:x", "good", NOW - 2 * DAY);
    s = reviewCard(s, "formula:x", "good", NOW - 1 * DAY);
    s = reviewCard(s, "formula:x", "again", NOW - 1000);
    const st = reviewStats(s, NOW);
    expect(st.reviewsToday).toBe(1);
    expect(st.streak).toBe(3);
  });
});
