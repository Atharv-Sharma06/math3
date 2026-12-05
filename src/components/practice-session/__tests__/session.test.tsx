// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Question } from "@/lib/questions/types";

const gen = vi.hoisted(() => ({ last: null as unknown }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/practice",
}));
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

import { ActiveSession } from "../session";
import { buildConfig, pickNext, fixPhase, type SessionConfig } from "../config";
import { computeAllMastery } from "@/lib/mastery";
import { TEMPLATES, generateQuestion, templatesForSkill } from "@/lib/questions/registry";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Element.prototype.scrollIntoView ??= () => {};
});
beforeEach(() => {
  useStudy.setState({ ...emptyState(), hydrated: true });
  gen.last = null;
});
afterEach(cleanup);

function integerTemplate() {
  for (const t of TEMPLATES) {
    let ok = true;
    for (let seed = 1; seed <= 40 && ok; seed++) {
      try {
        const a = generateQuestion(t.id, 2, seed).answer;
        ok = a.kind === "numeric" && Number.isInteger(a.value) && !a.unit && !a.places && !a.form;
      } catch {
        ok = false;
      }
    }
    if (ok) return t;
  }
  throw new Error("no integer template");
}
const TPL = integerTemplate();
const SKILL = TPL.skillId;

function config(over: Partial<SessionConfig> = {}): SessionConfig {
  const r = buildConfig({ template: TPL.id, length: "10", difficulty: "2" }, { masteries: computeAllMastery([], Date.now()), settings: emptyState().settings }, "k");
  if (!r.ok) throw new Error(r.error);
  return { ...r.config, ...over };
}

describe("practice session", () => {
  it("records exactly one attempt per question and a new one for the next question", async () => {
    render(<ActiveSession config={config()} onRestart={() => {}} />);
    const first = gen.last as Question;
    expect(first.skillId).toBe(SKILL);
    const input = screen.getByRole("textbox", { name: /your answer/i });
    fireEvent.change(input, { target: { value: "98765" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(useStudy.getState().attempts).toHaveLength(1);
    const a = useStudy.getState().attempts[0]!;
    expect(a.mode).toBe("practice");
    expect(a.questionId).toBe(first.id);
    expect(a.sessionId).toBeTruthy();

    // Further interaction with the answered question does not record again.
    fireEvent.click(screen.getByRole("button", { name: /show solution|step-by-step solution/i }));
    expect(useStudy.getState().attempts).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: /next question/i }));
    await waitFor(() => expect((gen.last as Question).id).not.toBe(first.id));
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "87654" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    const attempts = useStudy.getState().attempts;
    expect(attempts).toHaveLength(2);
    expect(attempts[1]!.sessionId).toBe(attempts[0]!.sessionId);
    expect(screen.getByText("Answered").nextSibling?.textContent).toBe("2 of 10");
  });

  it("shows the end-of-session summary", () => {
    render(<ActiveSession config={config()} onRestart={() => {}} />);
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "98765" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    fireEvent.click(screen.getByRole("button", { name: /end session/i }));
    expect(screen.getByText("Session summary")).toBeTruthy();
    expect(screen.getByText("Accuracy")).toBeTruthy();
  });
});

describe("question selection", () => {
  it("adaptive mode chooses a template that belongs to the skill", () => {
    const r = buildConfig({ skill: SKILL }, { masteries: {}, settings: emptyState().settings }, "k");
    if (!r.ok) throw new Error(r.error);
    const c = r.config;
    expect(c.templateId).toBeUndefined();
    const chosen = pickNext({ config: c, phase: 1, masteries: computeAllMastery([], Date.now()), attempts: [], seedKey: "s" });
    expect(chosen).not.toBeNull();
    expect(templatesForSkill(SKILL).map((t) => t.id)).toContain(chosen!.templateId);
    expect(chosen!.skillId).toBe(SKILL);
  });

  it("template mode always uses that template with new seeds", () => {
    const t = templatesForSkill(SKILL)[0]!;
    const r = buildConfig({ template: t.id }, { masteries: {}, settings: emptyState().settings }, "k");
    if (!r.ok) throw new Error(r.error);
    const seeds = new Set<number>();
    for (let i = 0; i < 5; i++) {
      const c = pickNext({ config: r.config, phase: 1, masteries: computeAllMastery([], Date.now()), attempts: [], seedKey: "s", avoid: [...seeds].map((seed) => ({ templateId: t.id, seed })) });
      expect(c!.templateId).toBe(t.id);
      expect(seeds.has(c!.seed)).toBe(false);
      seeds.add(c!.seed);
    }
  });

  it("fix mode moves from foundation drills to the original skills", () => {
    const c = config({ fix: { diagnosisId: "d", title: "t", explanation: "e", foundationSkillIds: ["f.integer-signs"], originalSkillIds: [SKILL] } });
    expect(fixPhase(c, [])).toBe(1);
    expect(fixPhase(c, [{ correct: true }, { correct: true }, { correct: false }])).toBe(2);
  });
});
