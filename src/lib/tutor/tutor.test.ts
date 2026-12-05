import { describe, expect, it, vi } from "vitest";
import katex from "katex";
import { SKILLS, UNITS } from "@/lib/curriculum";
import { createRng, hashString } from "@/lib/math/rng";
import { makeFakeEnv } from "@/lib/exams/test-env";
import { TEMPLATES, generateQuestion } from "@/lib/questions/registry";
import { gradeResponse } from "@/lib/questions/validate/validate";
import type { Question } from "@/lib/questions/types";
import { WHY_LIBRARY, whyForSkill } from "./why";
import { TUTOR_ACTIONS, type TutorAction, type TutorContext } from "./types";
import { tutorRespond } from "./respond";
import { askTutor, buildAiRequest } from "./client";
import { describeDiagram } from "./diagram";
import { DEFAULT_SETTINGS } from "@/lib/store/types";

const env = makeFakeEnv();
const gen = env.generate;

function fakeQuestion(skillId = "u3.log-properties", d: 1 | 2 | 3 = 2, seed = 11): Question {
  const t = env.templates.find((x) => x.skillId === skillId)!;
  return {
    ...gen(t.id, d, seed),
    hints: ["Think about what the question asks.", "Which rule applies here?", "Apply the rule to both parts."],
  };
}

function checkRich(text: string) {
  expect(text.trim().length).toBeGreaterThan(0);
  for (const bad of ["NaN", "undefined", "[object Object]"]) expect(text.includes(bad), text).toBe(false);
  const clean = text.replace(/\\\$/g, "");
  expect((clean.match(/\$/g) ?? []).length % 2, text).toBe(0);
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) katex.renderToString((m[1] ?? m[2])!, { throwOnError: true, strict: "ignore" });
}

describe("why library", () => {
  it("is valid LaTeX, references real skills and covers every unit", () => {
    const ids = new Set(SKILLS.map((s) => s.id));
    for (const e of WHY_LIBRARY) {
      for (const s of e.skillIds) expect(ids.has(s), `${e.id}: ${s}`).toBe(true);
      expect(e.paragraphs.length).toBeGreaterThan(0);
      [e.title, ...e.paragraphs, e.check].forEach(checkRich);
    }
    for (const u of UNITS) expect(WHY_LIBRARY.some((e) => e.skillIds.some((s) => s.startsWith(u.id + "."))), u.id).toBe(true);
    expect(whyForSkill("u1.quadratic-solve")!.paragraphs.join(" ")).toMatch(/completing the square/i);
    expect(whyForSkill("u3.log-properties")!.paragraphs.join(" ")).toMatch(/exponent/);
    expect(whyForSkill("u7.sinusoid-features")!.paragraphs.join(" ")).toContain("2\\pi");
    expect(whyForSkill("u4.pyramid-cone")!.paragraphs.join(" ")).toContain("\\frac13");
    expect(whyForSkill("u5.central-inscribed-angles")!.paragraphs.join(" ")).toMatch(/half|\\frac12/);
    expect(whyForSkill("u8.margin-of-error")!.paragraphs.join(" ")).toContain("\\sqrt n");
  });
});

describe("tutorRespond (synthetic questions)", () => {
  it("returns non-empty valid RichText for every action", () => {
    for (const skill of ["u3.log-properties", "u1.transformations", "f.fractions", "u8.bias"]) {
      const q = fakeQuestion(skill);
      for (const action of TUTOR_ACTIONS) {
        const r = tutorRespond(action, { question: q }, { generate: gen });
        expect(r.source).toBe("deterministic");
        expect(r.messages.length).toBeGreaterThan(0);
        r.messages.forEach(checkRich);
        if (r.followUp) checkRich(r.followUp);
      }
    }
  });

  it("hint ladder: first hint is the nudge, never the answer; ends gracefully", () => {
    const q = fakeQuestion();
    const first = tutorRespond("hint", { question: q });
    const text = first.messages.join("\n");
    expect(text).toContain(q.hints[0]!);
    expect(text).not.toContain(q.hints[2]!);
    expect(text).not.toContain(`$${q.answerDisplay}$`);
    expect(first).toMatchObject({ hintIndex: 0, hintsRemaining: 2 });
    expect(first.followUp).toBeTruthy();
    const mid = tutorRespond("hint", { question: q, hintsShown: 1 });
    expect(mid.messages.join(" ")).toContain(q.hints[1]!);
    const last = tutorRespond("hint", { question: q, hintsShown: 3 });
    expect(last.hintsRemaining).toBe(0);
    expect(last.messages.join(" ")).toMatch(/last hint/);
    expect(last.messages.join(" ")).not.toContain(q.answerDisplay + "$");
  });

  it("hint mentions a parse error on a failed attempt", () => {
    const q = fakeQuestion();
    const attempt = { response: { kind: "text" as const, value: "(((" }, result: gradeResponse(q, { kind: "text", value: "(((" }) };
    const r = tutorRespond("hint", { question: q, attempts: [attempt] });
    expect(r.messages[0]).toMatch(/could not read/);
  });

  it("explain-differently walks one step at a time and only finishes on request", () => {
    const q = fakeQuestion(); // two solution steps
    const s0 = tutorRespond("explain-differently", { question: q, stepsShown: 0 });
    expect(s0.stepsShown).toBe(1);
    expect(s0.messages.join("\n")).toContain(q.solution[0]!.text);
    expect(s0.messages.join("\n")).not.toContain(q.solution[1]!.math!);
    expect(s0.followUp).toMatch(/Try step 1/);
    const s1 = tutorRespond("explain-differently", { question: q, stepsShown: 1 });
    expect(s1.messages.join("\n")).not.toContain(q.solution[1]!.math!);
    expect(s1.messages.join("\n")).toMatch(/last step/);
    const s2 = tutorRespond("explain-differently", { question: q, stepsShown: 2 });
    expect(s2.messages.join("\n")).toContain(q.solution[1]!.math!);
  });

  it("explain-mistake uses misconception info and handles other cases", () => {
    const q: Question = { ...fakeQuestion(), distractors: [{ value: "5", misconception: "sign-error", feedback: "You flipped a sign." }] };
    const bad = { kind: "text" as const, value: "5" };
    // simulate a graded misconception
    const res = { ...gradeResponse(q, bad), misconception: "sign-error" as const, feedback: "You flipped a sign." };
    const r = tutorRespond("explain-mistake", { question: q, attempts: [{ response: bad, result: res }] });
    const t = r.messages.join("\n");
    expect(t).toContain("You flipped a sign.");
    expect(t).toMatch(/Sign errors|Dropping or flipping/);
    expect(t).toContain("Tip:");
    const none = tutorRespond("explain-mistake", { question: q });
    expect(none.messages.join(" ")).toMatch(/do not see an attempt/);
    const good = { response: bad, result: { correct: true, score: 1 } };
    expect(tutorRespond("explain-mistake", { question: q, attempts: [good] }).messages.join(" ")).toMatch(/correct/);
  });

  it("simpler-example is difficulty 1 and does not reveal its last step; similar-question uses a new seed", () => {
    const q = fakeQuestion("u2.long-division", 3, 99);
    const s = tutorRespond("simpler-example", { question: q }, { generate: gen });
    expect(s.generated).toMatchObject({ templateId: q.templateId, difficulty: 1 });
    const simple = gen(s.generated!.templateId, 1, s.generated!.seed);
    expect(s.messages.join("\n")).toContain(simple.prompt);
    expect(s.messages.join("\n")).not.toContain(simple.solution[simple.solution.length - 1]!.math!);
    const sim = tutorRespond("similar-question", { question: q }, { generate: gen });
    expect(sim.generated!.seed).not.toBe(q.seed);
    expect(sim.generated!.difficulty).toBe(3);
    expect(sim.generated).toEqual(tutorRespond("similar-question", { question: q }, { generate: gen }).generated);
    expect(tutorRespond("similar-question", { question: q, variant: 1 }, { generate: gen }).generated!.seed).not.toBe(sim.generated!.seed);
  });

  it("why-formula falls back sensibly when no library entry exists", () => {
    const q = fakeQuestion("u4.cross-sections");
    const r = tutorRespond("why-formula", { question: q });
    expect(r.messages.length).toBeGreaterThan(1);
    expect(r.followUp).toBeTruthy();
    const withEntry = tutorRespond("why-formula", { question: fakeQuestion("u1.quadratic-solve") });
    expect(withEntry.messages.join(" ")).toMatch(/completing the square/i);
  });

  it("explain-graph describes a diagram without leaking values, and suggests graphing otherwise", () => {
    const q: Question = {
      ...fakeQuestion(),
      diagram: { type: "graph", x: [-5, 5], y: [-5, 5], curves: [{ kind: "fn", expr: "x^2-7" }], points: [{ x: 1, y: -6, label: "P" }], vlines: [{ x: 2 }] },
    };
    const r = tutorRespond("explain-graph", { question: q });
    const t = r.messages.join("\n");
    expect(t).toContain("**P**");
    expect(t).not.toContain("x^2-7");
    expect(t).not.toContain("-6");
    expect(describeDiagram(q.diagram!).lookFor.length).toBeGreaterThan(2);
    expect(tutorRespond("explain-graph", { question: fakeQuestion() }).messages.join(" ")).toMatch(/graph/i);
  });

  it("low mastery adds a prerequisite note on the first hint", () => {
    const q = fakeQuestion("u2.long-division");
    const r = tutorRespond("hint", { question: q, mastery: { skill: 0.1 } });
    expect(r.messages.join(" ")).toMatch(/builds on/);
    expect(tutorRespond("hint", { question: q, mastery: { skill: 0.9 } }).messages).toHaveLength(1);
  });
});

describe("tutorRespond (real templates)", () => {
  it("is valid for every real template and never reveals the answer on the first hint", () => {
    const rng = createRng(hashString("tutor-real"));
    for (const t of TEMPLATES) {
      const q = generateQuestion(t.id, t.difficulties[0]!, rng.int(1, 1_000_000));
      for (const action of TUTOR_ACTIONS) {
        const r = tutorRespond(action, { question: q });
        r.messages.forEach(checkRich);
        if (r.followUp) checkRich(r.followUp);
      }
      const first = tutorRespond("hint", { question: q });
      // Single-symbol answers (e.g. "i") legitimately appear in hints; check substantive answers only.
      if (q.answerDisplay.replace(/\s/g, "").length > 2) expect(first.messages.join("\n")).not.toContain(`$${q.answerDisplay}$`);
    }
  });
});

describe("askTutor", () => {
  const q = fakeQuestion();
  const ctx: TutorContext = { question: q, attempts: [{ response: { kind: "text", value: "7" }, result: { correct: false, score: 0 } }], mastery: { skill: 0.3 } };
  const on = { tutor: { aiEnabled: true, consent: true, shareProgress: false } };

  it("uses the deterministic tutor unless AI is enabled with consent", async () => {
    const f = vi.fn();
    for (const settings of [DEFAULT_SETTINGS, { tutor: { aiEnabled: true, consent: false, shareProgress: false } }, { tutor: { aiEnabled: false, consent: true, shareProgress: false } }]) {
      const r = await askTutor({ action: "hint", ctx, settings, fetchImpl: f as unknown as typeof fetch });
      expect(r.source).toBe("deterministic");
    }
    expect(f).not.toHaveBeenCalled();
  });

  it("sends the minimum data and never the answer or solution", async () => {
    const f = vi.fn(async () => Response.json({ messages: ["Think about it."], source: "ai" }));
    const r = await askTutor({ action: "hint", ctx, settings: on, fetchImpl: f as unknown as typeof fetch });
    expect(r).toEqual({ messages: ["Think about it."], source: "ai" });
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body.consent).toBe(true);
    expect(body.mastery).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain("answerDisplay");
    expect(JSON.stringify(body)).not.toContain(q.solution[0]!.text);
    const shared = buildAiRequest("hint", ctx, { tutor: { ...on.tutor, shareProgress: true } });
    expect(shared.mastery).toEqual({ skill: 0.3 });
  });

  it("falls back on 501, errors and bad payloads; skips AI for generated-question actions", async () => {
    const f501 = vi.fn(async () => Response.json({ error: "not-configured" }, { status: 501 }));
    expect((await askTutor({ action: "hint", ctx, settings: on, fetchImpl: f501 as unknown as typeof fetch })).source).toBe("deterministic");
    const fThrow = vi.fn(async () => { throw new Error("offline"); });
    expect((await askTutor({ action: "explain-mistake", ctx, settings: on, fetchImpl: fThrow as unknown as typeof fetch })).source).toBe("deterministic");
    const fBad = vi.fn(async () => Response.json({ nope: 1 }));
    expect((await askTutor({ action: "hint", ctx, settings: on, fetchImpl: fBad as unknown as typeof fetch })).source).toBe("deterministic");
    const f = vi.fn();
    const r = await askTutor({ action: "similar-question", ctx, settings: on, fetchImpl: f as unknown as typeof fetch, tutorOptions: { generate: gen } });
    expect(r.generated).toBeDefined();
    expect(f).not.toHaveBeenCalled();
  });
});

describe("all actions listed", () => {
  it("covers the seven actions", () => {
    const expected: TutorAction[] = ["hint", "explain-differently", "explain-mistake", "simpler-example", "similar-question", "why-formula", "explain-graph"];
    expect([...TUTOR_ACTIONS]).toEqual(expected);
  });
});
