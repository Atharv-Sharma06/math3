import { Frac, frac, gcd } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num, polyTex } from "@/lib/math/tex";
import type { ChoiceOption, QuestionTemplate } from "../../types";
import { Retry, aTex, distinctInts, factoredTex, polyFromRoots, root, withRetry, type Root } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "u2.zeros-multiplicity";

const sameSet = (a: string[], b: string[]) => new Set(a).size === new Set(b).size && a.every((x) => b.includes(x));
const listPlain = (vals: Frac[]) => vals.map((v) => v.toString()).join(", ");
const listTex = (vals: Frac[]) => vals.map((v) => v.toTex()).join(",\\ ");

/** A linear factor (px + q)^m with root -q/p. */
interface LinFactor {
  p: number;
  q: number;
  m: number;
}
const linRoot = (f: LinFactor) => frac(-f.q, f.p);
const linTex = (f: LinFactor) => {
  const inner = f.p === 1 && f.q === 0 ? "x" : polyTex([f.p, f.q]);
  const base = f.p === 1 && f.q === 0 ? "x" : `(${inner})`;
  return f.m === 1 ? base : `${base}^{${f.m}}`;
};
const linPlain = (f: LinFactor) => `(${f.p}*x${f.q < 0 ? "-" : "+"}${Math.abs(f.q)})^${f.m}`;

/* ------------------------------------------------------------------ */

export const listZeros: QuestionTemplate = {
  id: `${SKILL}.list-zeros`,
  skillId: SKILL,
  title: "Find the zeros from a factored polynomial",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 75,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let prompt = "";
      let plain = "";
      let zeros: Frac[] = [];
      let solution: { text: string; math?: string }[] = [];
      let wrongSign = true;
      let hints: string[] = [];

      if (difficulty <= 3) {
        const nf = difficulty === 1 ? 2 : 3;
        const rs = rng.sample([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9], nf);
        const factors: LinFactor[] = rs.map(() => ({
          p: 1,
          q: 0,
          m: difficulty === 1 ? 1 : rng.int(1, 3),
        }));
        factors.forEach((f, i) => (f.q = -f.p * rs[i]!));
        // Non-monic factors give fractional zeros: p*x + q with root rs[i] would be an integer; make them fractional.
        if (difficulty === 3) {
          const k = rng.int(0, nf - 1);
          const p = rng.int(2, 4);
          const q = rng.nonZero(9);
          if (gcd(Math.abs(q), p) !== 1) throw new Retry();
          factors[k] = { p, q, m: factors[k]!.m };
        }
        const withX = difficulty === 3 && rng.chance(0.4);
        if (withX) factors.push({ p: 1, q: 0, m: rng.int(1, 2) });
        zeros = factors.map(linRoot);
        if (new Set(zeros.map((z) => z.toString())).size !== zeros.length) throw new Retry();
        const a = difficulty >= 2 ? rng.pick([-3, -2, 2, 3, 5]) : 1;
        const aT = a === 1 ? "" : String(a);
        prompt = `State all of the zeros of $f(x) = ${aT}${factors.map(linTex).join("")}$.`;
        plain = `(${a})*${factors.map(linPlain).join("*")}`;
        hints = [
          "A zero is an $x$-value that makes the whole product $0$. A product is $0$ when one of its factors is $0$.",
          "Set each factor equal to zero and solve. (The number out front never makes the product zero.)",
          `The factor $(x - r)$ gives the zero $x = r$; a factor like $(x + 4)$ gives $x = -4$.`,
        ];
        solution = [
          { text: "A product equals zero exactly when one of its factors equals zero, so set each factor to zero." },
          ...factors.map((f) => ({
            text: f.m > 1 ? `The factor $${linTex(f)}$ appears ${f.m} times (multiplicity ${f.m}), but it gives only one distinct zero.` : `Solve for the zero of this factor.`,
            math: f.p === 1 && f.q === 0 ? "x = 0" : `${polyTex([f.p, f.q])} = 0 \\;\\Rightarrow\\; x = ${linRoot(f).toTex()}`,
          })),
        ];
      } else if (difficulty === 4) {
        // Partially factored: x^k times an expanded trinomial that factors.
        const k = rng.int(1, 2);
        const xk = k === 1 ? "x" : `x^{${k}}`;
        const r1 = rng.nonZero(7);
        const r2 = rng.intExcept(-7, 7, [0, r1]);
        const quad = Poly.fromRoots([r1, r2]);
        const f = new Poly([...Array.from({ length: k }, () => 0), ...quad.c]);
        zeros = [...new Set([0, r1, r2])].sort((x, y) => x - y).map((z) => frac(z));
        prompt = `Find all of the zeros of $f(x) = ${polyTex(f.high())}$.`;
        plain = f.toPlain();
        hints = [
          "Factor out the greatest common factor first.",
          `Factor out $${xk}$, then factor the quadratic that is left.`,
          `To factor the quadratic that is left, find two numbers with sum $${-(r1 + r2)}$ and product $${r1 * r2}$.`,
        ];
        solution = [
          { text: `Factor out the GCF, $${xk}$.`, math: `f(x) = ${xk}\\left(${polyTex(quad.high())}\\right)` },
          { text: "Factor the trinomial.", math: `f(x) = ${xk}${factoredTex(frac(1), [root(r1), root(r2)])}` },
          { text: "Set each factor equal to zero.", math: `x = 0,\\quad x = ${r1},\\quad x = ${r2}` },
        ];
      } else {
        // Real zeros only: a difference of squares, an irreducible quadratic and a linear factor.
        const s = rng.int(2, 6);
        const k = rng.int(1, 9);
        const b = rng.intExcept(-8, 8, [0, s, -s]);
        const poly = Poly.fromRoots([s, -s]).mul(new Poly([k, 0, 1])).mul(new Poly([-b, 1]));
        zeros = [...new Set([-s, s, b])].sort((x, y) => x - y).map((z) => frac(z));
        prompt = `Find all REAL zeros of $f(x) = (x^{2} - ${s * s})(x^{2} + ${k})(x ${b < 0 ? "+" : "-"} ${Math.abs(b)})$.`;
        plain = poly.toPlain();
        wrongSign = true;
        hints = [
          "Set each factor equal to zero separately.",
          `$x^{2} + ${k} = 0$ has no real solution, so that factor adds no real zeros.`,
          `$x^{2} - ${s * s} = 0$ gives TWO zeros, $\\pm ${s}$.`,
        ];
        solution = [
          { text: "Set each factor equal to zero.", math: `x^{2} - ${s * s} = 0,\\quad x^{2} + ${k} = 0,\\quad x ${b < 0 ? "+" : "-"} ${Math.abs(b)} = 0` },
          { text: `$x^{2} - ${s * s} = 0$ gives $x = \\pm ${s}$; $x^{2} + ${k} = 0$ would need $x^{2} = -${k}$, which has no real solution.` },
          { text: "The remaining linear factor gives one more zero.", math: `x = ${-s},\\ ${s},\\ ${b}` },
        ];
      }
      const dedup = zeros.length;
      const wrongNeg = zeros.map((z) => z.neg());
      const distractors = [
        ...(wrongSign && difficulty !== 5
          ? [{ value: listPlain(wrongNeg), misconception: "sign-error" as const, feedback: "Check the signs: the factor $(x + 4)$ is zero when $x = -4$, not $4$." }]
          : []),
        ...(dedup > 1
          ? [{ value: listPlain(zeros.slice(0, dedup - 1)), misconception: "missed-solution" as const, feedback: "You are missing a zero. Every factor that can equal zero gives one." }]
          : []),
      ].filter((d) => !sameSet(d.value.split(", "), zeros.map((z) => z.toString())));
      return {
        prompt,
        answer: { kind: "set", values: zeros.map((z) => z.toNumber()), exact: zeros.map((z) => z.toString()), display: listTex(zeros) },
        answerDisplay: zeros.map((z) => `x = ${z.toTex()}`).join(",\\ "),
        inputHint: "Separate the zeros with commas, like -2, 5",
        hints,
        solution,
        distractors,
        misconceptions: ["sign-error", "missed-solution"],
        params: { plain, zeros: zeros.map((z) => z.toNumber()) },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; zeros: number[] };
    const e = parseExpression(p.plain, ["x"]);
    const problems: string[] = [];
    for (const z of p.zeros) {
      const v = evaluate(e, { x: z });
      if (typeof v !== "number" || Math.abs(v) > 1e-6) problems.push(`f(${z}) = ${JSON.stringify(v)}`);
    }
    // No other real zero: f is non-zero between and beyond the listed zeros.
    const sorted = [...p.zeros].sort((a, b) => a - b);
    const probes = [sorted[0]! - 1.37, sorted[sorted.length - 1]! + 1.37, ...sorted.slice(1).map((z, i) => (z + sorted[i]!) / 2 + 0.013)];
    for (const x of probes) {
      const v = evaluate(e, { x });
      if (typeof v === "number" && Math.abs(v) < 1e-9) problems.push(`extra zero near ${x}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

const BEHAVIOR_RIGHT: ChoiceOption[] = [
  { id: "pass", label: "Passes straight through the $x$-axis" },
  { id: "bounce", label: "Touches the $x$-axis and bounces back" },
  { id: "curve", label: "Flattens out as it crosses the $x$-axis (curves)" },
];

const behaviorOf = (m: number) => (m === 1 ? "pass" : m % 2 === 0 ? "bounce" : "curve");

export const behaviorMatch: QuestionTemplate = {
  id: `${SKILL}.behavior-match`,
  skillId: SKILL,
  title: "Multiplicity and behavior at each zero",
  difficulties: [2, 3, 4, 5],
  formats: ["matching"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nz = difficulty === 2 ? 3 : 4;
      const pool = difficulty === 2 ? [1, 2, 1, 2] : difficulty === 3 ? [1, 2, 3, 2, 1, 3] : difficulty === 4 ? [1, 2, 3, 4, 1, 3] : [1, 2, 3, 4, 5, 6, 7, 8];
      const mults = rng.shuffle(pool).slice(0, nz);
      if (new Set(mults.map(behaviorOf)).size < (difficulty === 2 ? 2 : 3)) throw new Retry();
      const rs = distinctInts(rng, nz, 8);
      const roots: Root[] = rs.map((r, i) => root(r, mults[i]!));
      const sortedRoots = [...roots].sort((p, q) => p.r.compare(q.r));
      const aSgn = difficulty >= 4 ? rng.sign() : 1;
      const a = frac(aSgn * (difficulty >= 4 ? rng.pick([1, 2, 3]) : 1), difficulty >= 4 ? rng.pick([1, 2, 5]) : 1);
      const left: ChoiceOption[] = sortedRoots.map((x, i) => ({ id: `z${i + 1}`, label: `$x = ${x.r.toTex()}$` }));
      const pairs: Record<string, string> = {};
      sortedRoots.forEach((x, i) => (pairs[`z${i + 1}`] = behaviorOf(x.m)));
      const deg = roots.reduce((s, x) => s + x.m, 0);
      return {
        prompt: `Consider $f(x) = ${factoredTex(a, sortedRoots)}$.\n\nMatch each zero with what the graph does there.`,
        answer: { kind: "match", left, right: BEHAVIOR_RIGHT, pairs },
        answerDisplay: sortedRoots.map((x) => `x = ${x.r.toTex()}:\\ \\text{${behaviorOf(x.m)}}`).join(",\\quad "),
        hints: [
          "The multiplicity of a zero is the exponent on its factor (no exponent means 1).",
          "Multiplicity 1: passes straight through. Even multiplicity: touches and bounces. Odd multiplicity of 3 or more: crosses with a flat spot (curves).",
          "Read the zero from the factor with the OPPOSITE sign: $(x + 4)$ means $x = -4$.",
        ],
        solution: [
          { text: "Read each zero and its multiplicity from the factored form.", math: sortedRoots.map((x) => `x = ${x.r.toTex()}\\ (m = ${x.m})`).join(",\\quad ") },
          { text: "Apply the rule: odd multiplicity crosses (1 passes straight; 3 or more flattens out), even multiplicity bounces." },
          { text: `The sum of the multiplicities is the degree: $${sortedRoots.map((x) => x.m).join(" + ")} = ${deg}$.` },
        ],
        misconceptions: ["multiplicity-behavior"],
        params: { roots: sortedRoots.map((x) => [x.r.toNumber(), x.m]) },
      };
    }),
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const pr = (q.params as { roots: [number, number][] }).roots;
    const problems: string[] = [];
    pr.forEach(([, m], i) => {
      const want = m === 1 ? "pass" : m % 2 === 0 ? "bounce" : "curve";
      if ((q.answer as { pairs: Record<string, string> }).pairs[`z${i + 1}`] !== want) problems.push(`z${i + 1}`);
    });
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const countZeros: QuestionTemplate = {
  id: `${SKILL}.degree-and-intercepts`,
  skillId: SKILL,
  title: "Degree, zeros and x-intercepts",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric"],
  calculator: "none",
  seconds: 80,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nz = difficulty === 2 ? 2 : difficulty === 3 ? 3 : 4;
      const rs = distinctInts(rng, nz, 8);
      const roots = rs.map((r) => root(r, rng.int(1, difficulty >= 4 ? 4 : 3)));
      const a = frac(rng.pick([-2, -1, 1, 2, 3]), rng.pick([1, 1, 2]));
      const quad = difficulty === 5 ? { k: rng.int(1, 9), m: rng.int(1, 2) } : null;
      const realDeg = roots.reduce((s, x) => s + x.m, 0);
      const deg = realDeg + (quad ? 2 * quad.m : 0);
      if (deg > 11) throw new Retry();
      const tex = `${aTex(a)}${roots.map((x) => (x.m === 1 ? `(${polyTex([1, -x.r.toNumber()])})` : `(${polyTex([1, -x.r.toNumber()])})^{${x.m}}`)).join("")}${quad ? `(x^{2} + ${quad.k})${quad.m > 1 ? `^{${quad.m}}` : ""}` : ""}`;
      const parts = [
        { id: "deg", label: "Degree of $f$", answer: { kind: "numeric" as const, value: deg, exact: String(deg), display: String(deg) } },
        { id: "xint", label: "Number of distinct $x$-intercepts", answer: { kind: "numeric" as const, value: nz, exact: String(nz), display: String(nz) } },
        ...(difficulty >= 4
          ? [{ id: "bounce", label: "Number of zeros where the graph bounces", answer: { kind: "numeric" as const, value: roots.filter((x) => x.m % 2 === 0).length, exact: String(roots.filter((x) => x.m % 2 === 0).length), display: String(roots.filter((x) => x.m % 2 === 0).length) } }]
          : []),
      ];
      return {
        prompt: `For $f(x) = ${tex}$, find the degree, the number of distinct $x$-intercepts${difficulty >= 4 ? ", and the number of zeros where the graph bounces off the axis" : ""}.${quad ? "\n\nAn $x$-intercept is a REAL zero." : ""}`,
        answer: { kind: "composite", parts, display: parts.map((p) => `${p.label}: ${p.answer.exact}`).join("; ") },
        answerDisplay: parts.map((p) => `${p.id === "deg" ? "\\text{degree}" : p.id === "xint" ? "\\text{x-intercepts}" : "\\text{bounces}"} = ${p.answer.exact}`).join(",\\ "),
        hints: [
          "The degree is the sum of ALL the exponents on the factors (including the factor $x^2 + k$, which has degree 2).",
          "Distinct $x$-intercepts: count the different real zeros, no matter how many times each repeats.",
          difficulty >= 4 ? "The graph bounces where the multiplicity is even." : "Each different real factor gives one $x$-intercept.",
        ],
        solution: [
          { text: `Add the exponents (multiplicities) to get the degree.`, math: `${roots.map((x) => x.m).concat(quad ? [2 * quad.m] : []).join(" + ")} = ${deg}` },
          { text: `There are ${nz} different real zeros: $${rs.join(", ")}$${quad ? "; the factor $x^{2} + " + quad.k + "$ has no real zeros" : ""}.` },
          ...(difficulty >= 4 ? [{ text: `Zeros with even multiplicity: ${roots.filter((x) => x.m % 2 === 0).map((x) => `$${x.r.toTex()}$`).join(", ") || "none"}.` }] : []),
        ],
        misconceptions: ["multiplicity-behavior", "concept-misread"],
        params: { roots: roots.map((x) => [x.r.toNumber(), x.m]), quad },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [number, number][]; quad: { k: number; m: number } | null };
    if (q.answer.kind !== "composite") return ["expected composite"];
    let poly = polyFromRoots(frac(1), p.roots.map(([r, m]) => root(r, m)));
    if (p.quad) poly = poly.mul(new Poly([p.quad.k, 0, 1]).pow(p.quad.m));
    const got = Object.fromEntries(q.answer.parts.map((x) => [x.id, x.answer.kind === "numeric" ? x.answer.value : NaN]));
    const problems: string[] = [];
    if (got.deg !== poly.degree()) problems.push("degree");
    if (got.xint !== p.roots.length) problems.push("xint");
    return problems;
  },
};

export const ZEROS: QuestionTemplate[] = [listZeros, behaviorMatch, countZeros];
void num;
