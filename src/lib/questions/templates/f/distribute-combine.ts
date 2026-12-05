/** f.distribute-combine — distributing (including negatives) and combining like terms. */
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { polyPlain, term, termPlain } from "@/lib/math/tex";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, choiceSpec, close, ev, lin, safe, type Opt } from "../u1/util";
import { itemsPoly, itemsTex, wrongExpansions, type Item } from "./algebra-util";

const S = "f.distribute-combine";

const mono = (c: number, n = 1): Poly => new Poly([...Array.from({ length: n }, () => 0), c]);

function makeItems(rng: Rng, level: number): Item[] {
  if (level === 1) return [{ k: rng.pick([-1, 2, 3, 4, 5, 6, -2, -3]), p: lin(rng.nonZero(4, 2), rng.nonZero(9)) }];
  if (level === 2) {
    const a = rng.nonZero(6);
    const inner = { k: rng.pick([2, 3, 4, -2, -3]), p: lin(rng.nonZero(4, 1), rng.nonZero(8)) };
    return rng.chance(0.5) ? [{ k: 1, p: mono(a) }, inner] : [inner, { k: 1, p: new Poly([rng.nonZero(9)]) }];
  }
  if (level === 3) {
    if (rng.chance(0.4)) return [{ k: -1, p: lin(rng.nonZero(5, 2), rng.nonZero(8)) }, { k: -1, p: lin(rng.nonZero(3, 1), rng.nonZero(8)) }];
    return [{ k: 1, p: mono(rng.nonZero(8)) }, { k: -rng.int(2, 5), p: lin(rng.nonZero(5, 2), rng.nonZero(8)) }, { k: 1, p: new Poly([rng.nonZero(9)]) }];
  }
  const quad = (): Poly => new Poly([rng.nonZero(6), rng.nonZero(5), rng.nonZero(3, 1)]);
  return [{ k: -rng.int(2, 4), p: quad() }, { k: rng.pick([-1, 2, 3, -2]), p: quad() }];
}

export const dcDistribute: QuestionTemplate = {
  id: `${S}.distribute`,
  skillId: S,
  title: "Distribute and combine like terms",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    let items: Item[];
    let result: Poly;
    do {
      items = makeItems(rng, difficulty);
      result = itemsPoly(items);
    } while (result.isZero() || result.c.some((c) => !c.isInteger()) || (difficulty >= 3 && result.degree() < 1));
    const answer: AnswerSpec = { kind: "expression", expr: polyPlain(result.high()), variables: ["x"], form: "expanded" };
    const { signSlip, firstOnly } = wrongExpansions(items);
    const expanded = items.map((it) => it.p.scale(it.k).toTex());
    return {
      prompt: `Expand and simplify (combine like terms):\n\n$$${itemsTex(items)}$$`,
      answer,
      answerDisplay: result.toTex(),
      inputHint: "Type the simplified expression, e.g. 3x^2 - 2x + 5",
      hints: [
        "Multiply the number outside each parenthesis by EVERY term inside, keeping its sign with it.",
        "A negative factor changes the sign of every term inside the parentheses.",
        "Then combine like terms: same variable, same exponent.",
      ],
      solution: [
        { text: "Distribute to every term inside each set of parentheses.", math: items.map((it) => (it.p.c.filter((c) => !c.isZero()).length <= 1 ? it.p.scale(it.k).toTex() : `${it.k < 0 ? "(" : ""}${it.k}${it.k < 0 ? ")" : ""}\\left(${it.p.toTex()}\\right) = ${it.p.scale(it.k).toTex()}`)).join(",\\quad ") },
        { text: "Write everything together and combine like terms.", math: `${expanded.join(" + ")} = ${result.toTex()}`.replace(/\+ -/g, "- ") },
      ],
      distractors: safe(answer, [
        D(polyPlain(signSlip.high()), "sign-error", "When you distribute a NEGATIVE, every term inside changes sign, including the last one."),
        D(polyPlain(firstOnly.high()), "distribution", "The number outside multiplies EVERY term inside the parentheses, not just the first."),
        D(polyPlain(result.scale(-1).high()), "sign-error", "Check the overall sign: a leading minus sign belongs to every term it is distributed over."),
      ]),
      misconceptions: ["sign-error", "distribution"],
      params: { items: items.map((it) => ({ k: it.k, p: it.p.c.map((c) => c.toNumber()) })) },
    };
  },
  verify(q) {
    const p = q.params as { items: { k: number; p: number[] }[] };
    if (q.answer.kind !== "expression") return ["not expression"];
    const out: string[] = [];
    for (const x of [-2, 0.5, 3]) {
      const want = p.items.reduce((acc, it) => acc + it.k * it.p.reduce((s, c, i) => s + c * x ** i, 0), 0);
      if (!close(ev(q.answer.expr, { x }), want)) out.push(`mismatch at x=${x}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

type T = [number, string];

function joinTex(ts: T[]): string {
  let out = "";
  for (const [c, v] of ts) {
    if (c === 0) continue;
    out += v === "" ? term(c, "", 0, out === "") : term(c, v, 1, out === "");
  }
  return out === "" ? "0" : out;
}

function joinPlain(ts: T[]): string {
  let out = "";
  for (const [c, v] of ts) {
    if (c === 0) continue;
    out += v === "" ? termPlain(c, "", 0, out === "") : termPlain(c, v, 1, out === "");
  }
  return out === "" ? "0" : out;
}

export const dcCombine: QuestionTemplate = {
  id: `${S}.combine-like-terms`,
  skillId: S,
  title: "Combine like terms",
  difficulties: [1, 2],
  formats: ["expression"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 200; attempt++) {
      const nx = 3;
      const ny = difficulty === 2 ? 2 : 0;
      const nc = 2;
      const terms: T[] = [];
      for (let i = 0; i < nx; i++) terms.push([rng.nonZero(9), "x"]);
      for (let i = 0; i < ny; i++) terms.push([rng.nonZero(9), "y"]);
      for (let i = 0; i < nc; i++) terms.push([rng.nonZero(12), ""]);
      const sum = (v: string) => terms.filter((t) => t[1] === v).reduce((a, t) => a + t[0], 0);
      const [sx, sy, sc] = [sum("x"), sum("y"), sum("")];
      if (sx === 0 || sc === 0 || (ny && sy === 0)) continue;
      const shuffled = rng.shuffle(terms);
      const result: T[] = [[sx, "x"], ...(ny ? ([[sy, "y"]] as T[]) : []), [sc, ""]];
      const answer: AnswerSpec = { kind: "expression", expr: joinPlain(result), variables: ["x", "y"], form: "expanded" };
      const absX = terms.filter((t) => t[1] === "x").reduce((a, t) => a + Math.abs(t[0]), 0);
      const absC = terms.filter((t) => t[1] === "").reduce((a, t) => a + Math.abs(t[0]), 0);
      const absY = terms.filter((t) => t[1] === "y").reduce((a, t) => a + Math.abs(t[0]), 0);
      return {
        prompt: `Simplify by combining like terms:\n\n$$${joinTex(shuffled)}$$`,
        answer,
        answerDisplay: joinTex(result),
        inputHint: ny ? "Type an expression in x and y, e.g. 2x - 3y + 5" : "Type an expression like 4x - 7",
        hints: [
          "Like terms have the same variable part. Group the $x$-terms together" + (ny ? ", the $y$-terms together," : "") + " and the constants together.",
          "Keep the sign in front of each term with that term when you rearrange.",
        ],
        solution: [
          { text: "Group like terms, carrying each sign along.", math: `(${joinTex(shuffled.filter((t) => t[1] === "x"))})${ny ? ` + (${joinTex(shuffled.filter((t) => t[1] === "y"))})` : ""} + (${joinTex(shuffled.filter((t) => t[1] === ""))})` },
          { text: "Add the coefficients within each group.", math: joinTex(result) },
        ],
        distractors: safe(answer, [
          D(joinPlain([[absX, "x"], ...(ny ? ([[absY, "y"]] as T[]) : []), [absC, ""]]), "sign-error", "A subtraction sign belongs to the term after it: $5x - 2x$ is $3x$, not $7x$."),
          ...(ny ? [D(joinPlain([[sx + sy, "x"], [sc, ""]]), "arithmetic", "Only combine terms with the SAME variable: $x$-terms with $x$-terms, $y$-terms with $y$-terms.")] : [D(joinPlain([[sx + sc, "x"]]), "arithmetic", "A number and an $x$-term are not like terms — they cannot be combined.")]),
          D(joinPlain([[-sx, "x"], ...(ny ? ([[-sy, "y"]] as T[]) : []), [-sc, ""]]), "sign-error", "Check the signs when you add the coefficients."),
        ]),
        misconceptions: ["sign-error"],
        params: { terms },
      };
    }
    throw new Error("dcCombine: no parameters");
  },
  verify(q) {
    const p = q.params as { terms: T[] };
    if (q.answer.kind !== "expression") return ["not expression"];
    const out: string[] = [];
    for (const [x, y] of [[1.5, -2], [-3, 0.5]] as const) {
      const want = p.terms.reduce((a, [c, v]) => a + c * (v === "x" ? x : v === "y" ? y : 1), 0);
      if (!close(ev(q.answer.expr, { x, y }), want)) out.push("value mismatch");
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const dcNegatives: QuestionTemplate = {
  id: `${S}.negatives`,
  skillId: S,
  title: "Distributing a negative",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    let items: Item[];
    let result: Poly;
    let ws: { signSlip: Poly; firstOnly: Poly };
    do {
      items = makeItems(rng, difficulty);
      // Make sure at least one factor is negative so the classic slips differ from the truth.
      if (!items.some((it) => it.k < 0 && it.p.c.filter((c) => !c.isZero()).length > 1)) items[0] = { k: -rng.int(1, 4), p: lin(rng.nonZero(4, 1), rng.nonZero(8)) };
      result = itemsPoly(items);
      ws = wrongExpansions(items);
    } while (result.isZero() || ws.signSlip.equals(result) || ws.firstOnly.equals(result) || ws.signSlip.equals(ws.firstOnly));
    const label = (p: Poly) => `$${p.toTex()}$`;
    const correct: Opt = { label: label(result) };
    const wrongs: Opt[] = [
      { label: label(ws.signSlip), misconception: "sign-error", feedback: "A negative factor changes the sign of EVERY term inside the parentheses — including the last one." },
      { label: label(ws.firstOnly), misconception: "distribution", feedback: "The factor outside multiplies every term inside the parentheses, not only the first." },
      { label: label(result.scale(-1)), misconception: "sign-error", feedback: "The signs of all terms are reversed. Check how the negative was distributed." },
    ];
    return {
      prompt: `Which expression is equal to\n\n$$${itemsTex(items)}$$`,
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: result.toTex(),
      hints: ["Distribute to every term inside each set of parentheses.", "Rewrite subtraction of a group as adding the opposite of EACH term in the group."],
      solution: [
        { text: "Distribute, changing the sign of every term inside when the factor is negative.", math: items.map((it) => it.p.scale(it.k).toTex()).join(",\\quad ") },
        { text: "Combine like terms.", math: result.toTex() },
      ],
      misconceptions: ["sign-error", "distribution"],
      params: { n: items.length },
    };
  },
};

export const DISTRIBUTE_COMBINE = [dcDistribute, dcCombine, dcNegatives];
