// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Question } from "@/lib/questions/types";

const gen = vi.hoisted(() => ({ last: null as unknown }));
vi.mock("@/lib/questions/registry", async (orig) => {
  const a = await orig<typeof import("@/lib/questions/registry")>();
  return {
    ...a,
    generateQuestion: (...args: Parameters<typeof a.generateQuestion>) => {
      const q = a.generateQuestion(...args);
      gen.last = q;
      return q;
    },
  };
});

import { MistakesView } from "../mistakes-view";
import { TEMPLATES, generateQuestion } from "@/lib/questions/registry";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { getSkill } from "@/lib/curriculum";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Element.prototype.scrollIntoView ??= () => {};
});

/** A template whose answers are always plain integers, so tests can answer correctly. */
function integerTemplate() {
  for (const t of TEMPLATES) {
    let ok = true;
    for (let seed = 1; seed <= 40 && ok; seed++) {
      try {
        const q = generateQuestion(t.id, 2, seed);
        const a = q.answer;
        ok = a.kind === "numeric" && Number.isInteger(a.value) && !a.unit && !a.places && !a.form;
      } catch {
        ok = false;
      }
    }
    if (ok) return t;
  }
  throw new Error("no integer template");
}

let tpl: ReturnType<typeof integerTemplate>;
beforeEach(() => {
  tpl = tpl ?? integerTemplate();
  useStudy.setState({ ...emptyState(), hydrated: true });
  const q = generateQuestion(tpl.id, 2, 1000);
  useStudy.getState().recordAttempt({
    questionId: q.id,
    templateId: q.templateId,
    skillId: q.skillId,
    unitId: q.unitId as never,
    difficulty: 2,
    seed: 1000,
    mode: "practice",
    correct: false,
    score: 0,
    response: "12345",
    hintsUsed: 0,
    revealed: false,
    timeMs: 5000,
  });
});
afterEach(cleanup);

describe("mistake notebook", () => {
  it("lists a seeded mistake with counts and shows details when expanded", () => {
    render(<MistakesView />);
    const name = getSkill(tpl.skillId)!.name;
    expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Open").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(name) }));
    expect(screen.getByText("12345")).toBeTruthy();
    expect(screen.getByText("Original problem")).toBeTruthy();
    expect(screen.getByText("Full explanation")).toBeTruthy();
    expect(screen.getByText(/2 more independent correct answers to resolve/)).toBeTruthy();
  });

  it("retrying a similar problem correctly increments resolve progress", async () => {
    render(<MistakesView />);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(getSkill(tpl.skillId)!.name) }));
    fireEvent.click(screen.getByRole("button", { name: /retry a similar problem/i }));
    const q = gen.last as Question;
    expect(q.templateId).toBe(tpl.id);
    expect(q.seed).not.toBe(1000);
    const answer = (q.answer as { value: number }).value;
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: String(answer) } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    const m = Object.values(useStudy.getState().mistakes)[0]!;
    expect(m.resolveProgress).toBe(1);
    await waitFor(() => expect(screen.getByText(/1 more independent correct answer to resolve/)).toBeTruthy());
  });

  it("turns a mistake into a flashcard", () => {
    render(<MistakesView />);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(getSkill(tpl.skillId)!.name) }));
    fireEvent.click(screen.getByRole("button", { name: /turn into flashcard/i }));
    const cards = useStudy.getState().customCards;
    expect(cards).toHaveLength(1);
    expect(cards[0]!.type).toBe("mistake");
    expect(screen.getByRole("button", { name: /remove flashcard/i })).toBeTruthy();
  });

  it("keeps resolved mistakes under the Resolved filter", () => {
    const id = Object.keys(useStudy.getState().mistakes)[0]!;
    useStudy.setState((s) => ({ mistakes: { ...s.mistakes, [id]: { ...s.mistakes[id]!, resolved: true, resolveProgress: 2, resolvedAt: Date.now() } } }));
    render(<MistakesView />);
    expect(screen.getByText("No open mistakes")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /resolved/i }));
    expect(screen.getAllByText("Resolved").length).toBeGreaterThan(0);
  });
});
