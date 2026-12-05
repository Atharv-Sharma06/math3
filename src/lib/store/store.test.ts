import { beforeEach, describe, expect, it, vi } from "vitest";
import { applyAttempt, RESOLVE_TARGET, reviewCard } from "./reducers";
import { emptyState } from "./types";
import { loadState, saveState, _resetDbForTests, clearState } from "./persist";
import { parseImport, serializeState } from "./schema";
import type { NewAttempt } from "./reducers";

const base: NewAttempt = {
  questionId: "u1.inverse-algebraic.linear#2#1",
  templateId: "u1.inverse-algebraic.linear",
  skillId: "u1.inverse-algebraic",
  unitId: "u1",
  difficulty: 2,
  seed: 1,
  mode: "practice",
  correct: false,
  score: 0,
  response: "(x+3)/2",
  hintsUsed: 0,
  revealed: false,
  timeMs: 20000,
};

describe("mistake notebook reducers", () => {
  it("collects incorrect answers automatically", () => {
    const { state } = applyAttempt(emptyState(0), base, 1000);
    expect(Object.keys(state.mistakes)).toHaveLength(1);
    expect(state.mistakes[base.questionId]!.resolved).toBe(false);
  });

  it("resolves only after independent success on NEW variations", () => {
    let s = applyAttempt(emptyState(0), base, 1000).state;
    // Re-answering the same question doesn't count.
    s = applyAttempt(s, { ...base, correct: true, score: 1 }, 2000).state;
    expect(s.mistakes[base.questionId]!.resolveProgress).toBe(0);
    // Hinted answers don't count.
    s = applyAttempt(s, { ...base, questionId: "q2", seed: 2, correct: true, score: 1, hintsUsed: 1 }, 3000).state;
    expect(s.mistakes[base.questionId]!.resolveProgress).toBe(0);
    for (let i = 0; i < RESOLVE_TARGET; i++) {
      s = applyAttempt(s, { ...base, questionId: `new${i}`, seed: 10 + i, correct: true, score: 1 }, 4000 + i).state;
    }
    expect(s.mistakes[base.questionId]!.resolved).toBe(true);
  });

  it("a fresh miss on the same template resets progress", () => {
    let s = applyAttempt(emptyState(0), base, 1000).state;
    s = applyAttempt(s, { ...base, questionId: "n1", seed: 5, correct: true, score: 1 }, 2000).state;
    expect(s.mistakes[base.questionId]!.resolveProgress).toBe(1);
    s = applyAttempt(s, { ...base, questionId: "n2", seed: 6 }, 3000).state;
    expect(s.mistakes[base.questionId]!.resolveProgress).toBe(0);
  });

  it("logs study time per day", () => {
    const s = applyAttempt(emptyState(0), base, Date.UTC(2026, 10, 5, 15)).state;
    expect(Object.values(s.activity)[0]).toBe(20000);
  });
});

describe("flashcard reviews", () => {
  it("creates state on first review and logs it", () => {
    const s = reviewCard(emptyState(0), "card1", "good", 1000);
    expect(s.cards.card1!.phase).toBe("learning");
    expect(s.reviewLog).toHaveLength(1);
  });
});

describe("persistence (IndexedDB)", () => {
  beforeEach(async () => {
    _resetDbForTests();
    await clearState();
  });
  it("round-trips the full state", async () => {
    const s = applyAttempt(emptyState(5), base, 1000).state;
    await saveState(s);
    _resetDbForTests();
    const loaded = await loadState();
    expect(loaded).toEqual({ status: "ok", state: s });
  });
  it("reports empty when nothing saved", async () => {
    expect(await loadState()).toEqual({ status: "empty" });
  });
  it("treats data from a newer version as unreadable (never as empty)", async () => {
    await saveState({ ...emptyState(5), version: 2 } as unknown as ReturnType<typeof emptyState>);
    _resetDbForTests();
    expect(await loadState()).toEqual({ status: "error", reason: "newer-version" });
  });
});

describe("hydration never overwrites saved progress it couldn't read", () => {
  beforeEach(async () => {
    _resetDbForTests();
    await clearState();
    vi.resetModules();
  });
  it("keeps newer-version data untouched and blocks saving", async () => {
    const newer = { ...emptyState(5), version: 2, attempts: [{ id: "keep-me" }] } as unknown as ReturnType<typeof emptyState>;
    await saveState(newer);
    _resetDbForTests();
    const { useStudy, flushSave } = await import("./store");
    await useStudy.getState().hydrate();
    expect(useStudy.getState().hydrated).toBe(true);
    expect(useStudy.getState().storageError).toBe("newer-version");
    // Using the app must not write over the unreadable data.
    useStudy.getState().recordAttempt({ ...base, questionId: "new" });
    useStudy.getState().updateSettings({ name: "x" });
    await flushSave();
    _resetDbForTests();
    const after = (await import("./persist")).loadState;
    const raw = await after();
    expect(raw).toEqual({ status: "error", reason: "newer-version" });
  });
});

describe("export / import", () => {
  it("round-trips through JSON", () => {
    const s = applyAttempt(emptyState(5), base, 1000).state;
    const res = parseImport(serializeState(s));
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.state.attempts).toHaveLength(1);
  });
  it("rejects invalid files without throwing", () => {
    expect(parseImport("not json").ok).toBe(false);
    expect(parseImport(JSON.stringify({ state: { version: 2 } })).ok).toBe(false);
    expect(parseImport(JSON.stringify({ hello: "world" })).ok).toBe(false);
  });
});
