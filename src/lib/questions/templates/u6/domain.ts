/**
 * u6.rational-domain — excluded values come from EVERY ORIGINAL denominator
 * (and, after flipping a divisor, from the divisor's numerator too), never
 * from the simplified form.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, Question, QuestionTemplate, SolutionStep } from "../../types";
import {
  type Fact,
  bruteZeros,
  exceptParts,
  fact,
  factPlain,
  factPoly,
  factTex,
  fracTex,
  intervalPlain,
  intervalTex,
  lin,
  linRoot,
  pickLins,
  safeDistractors,
  search,
  setSpec,
  uniqSorted,
  valsPlain,
  valsTex,
} from "./_kit";

interface DomainCase {
  /** LaTeX of the whole expression (without "f(x) ="). */
  tex: string;
  excluded: Frac[];
  /** Polynomials (plain text) whose zeros make the expression undefined. */
  zeroExprs: string[];
  /** Numerator zeros that are NOT excluded (decoys). */
  decoys: Frac[];
  /** Excluded values that would be found from the simplified form only. */
  simplifiedOnly: Frac[] | null;
  /** The denominators as displayed, factored. */
  denFacts: Fact[];
  /** Remaining denominators that are zero because of a divisor's numerator. */
  divisorNumerator: Fact | null;
}

function lowestRoots(fs: Fact[]): Frac[] {
  return uniqSorted(fs.flatMap((f) => f.fs.map(linRoot)));
}

function makeCase(rng: Rng, level: number): DomainCase {
  // Level 1: c/(x - a)  or  (x + m)/(x - a)
  if (level <= 1) {
    const [a, m] = pickLins(rng, 2, { hi: 9 });
    const den = fact(1, [a!]);
    const numP = rng.chance(0.5) ? new Poly([rng.nonZero(9)]) : new Poly([m!.b, 1]);
    const decoys = numP.degree() === 1 ? [linRoot(m!)] : [];
    return {
      tex: fracTex(numP, den),
      excluded: lowestRoots([den]),
      zeroExprs: [factPlain(den)],
      decoys,
      simplifiedOnly: null,
      denFacts: [den],
      divisorNumerator: null,
    };
  }
  if (level === 2) {
    const kind = rng.pick(["trinomial", "nonmonic", "x-times"] as const);
    let den: Fact;
    if (kind === "trinomial") {
      const [a, b] = pickLins(rng, 2, { hi: 8 });
      den = fact(1, [a!, b!]);
    } else if (kind === "nonmonic") {
      den = fact(1, pickLins(rng, 1, { hi: 6, nonMonic: 1 }));
    } else {
      den = fact(1, [{ a: 1, b: 0 }, ...pickLins(rng, 1, { hi: 8 })]);
    }
    const [m] = pickLins(rng, 1, { hi: 8, avoid: lowestRoots([den]) });
    const numP = rng.chance(0.5) ? new Poly([rng.nonZero(9)]) : new Poly([m!.b, 1]);
    const showDen = kind === "trinomial" ? factPoly(den) : den;
    return {
      tex: fracTex(numP, showDen),
      excluded: lowestRoots([den]),
      zeroExprs: [factPlain(den)],
      decoys: numP.degree() === 1 ? [linRoot(m!)] : [],
      simplifiedOnly: null,
      denFacts: [den],
      divisorNumerator: null,
    };
  }
  if (level === 3) {
    const kind = rng.pick(["squares", "nonmonic-quad", "cubic"] as const);
    let den: Fact;
    if (kind === "squares") {
      const s = rng.int(2, 9);
      den = fact(1, [lin(s), lin(-s)]);
    } else if (kind === "nonmonic-quad") {
      den = fact(1, pickLins(rng, 2, { hi: 6, nonMonic: 1 }));
    } else {
      den = fact(1, [{ a: 1, b: 0 }, ...pickLins(rng, 2, { hi: 6 })]);
    }
    const pool = pickLins(rng, 2, { hi: 8, avoid: lowestRoots([den]) });
    const numF = fact(rng.pick([1, 2, 3]), pool);
    return {
      tex: fracTex(factPoly(numF), factPoly(den)),
      excluded: lowestRoots([den]),
      zeroExprs: [factPlain(den)],
      decoys: lowestRoots([numF]),
      simplifiedOnly: null,
      denFacts: [den],
      divisorNumerator: null,
    };
  }
  if (level === 4) {
    // A factor cancels — it is still excluded from the ORIGINAL expression.
    const [c, u, v] = pickLins(rng, 3, { hi: 7, nonMonic: rng.chance(0.4) ? 1 : 0 });
    const nf = fact(1, [c!, u!]);
    const df = fact(1, [c!, v!]);
    return {
      tex: fracTex(factPoly(nf), factPoly(df)),
      excluded: lowestRoots([df]),
      zeroExprs: [factPlain(df)],
      decoys: [linRoot(u!)],
      simplifiedOnly: lowestRoots([fact(1, [v!])]),
      denFacts: [df],
      divisorNumerator: null,
    };
  }
  // Level 5: (N1/D1) ÷ (N2/D2) — the divisor's numerator also restricts x.
  const [p, q, r, s, t, w] = pickLins(rng, 6, { hi: 7 });
  const n1 = fact(1, [p!, q!]);
  const d1 = fact(1, [r!, s!]);
  const n2 = fact(1, [t!]);
  const d2 = fact(1, [w!]);
  const excluded = lowestRoots([d1, d2, n2]);
  return {
    tex: `${fracTex(factPoly(n1), factPoly(d1))} \\div ${fracTex(factPoly(n2), factPoly(d2))}`,
    excluded,
    zeroExprs: [factPlain(d1), factPlain(d2), factPlain(n2)],
    decoys: lowestRoots([n1]),
    simplifiedOnly: null,
    denFacts: [d1, d2],
    divisorNumerator: n2,
  };
}

function domainSteps(c: DomainCase): SolutionStep[] {
  const steps: SolutionStep[] = [];
  const dens = c.denFacts.map(factTex);
  if (c.divisorNumerator) {
    steps.push({
      text: "Dividing means multiplying by the reciprocal, so the divisor's numerator ends up in a denominator. Zero is forbidden for all three of these: both denominators and the divisor's numerator.",
      math: `${dens.join(" \\ne 0,\\quad ")} \\ne 0,\\quad ${factTex(c.divisorNumerator)} \\ne 0`,
    });
  } else {
    steps.push({
      text: "An expression is not defined where a denominator is zero. Factor the denominator completely.",
      math: dens.map((d) => `${d} \\ne 0`).join(",\\quad "),
    });
  }
  steps.push({
    text: "Set each factor equal to zero and solve. Use the ORIGINAL denominators, before any cancelling.",
    math: [...c.denFacts, ...(c.divisorNumerator ? [c.divisorNumerator] : [])]
      .flatMap((d) => d.fs.map((l) => (l.a === 1 && l.b === 0 ? "x = 0" : `${factTex(fact(1, [l]))} = 0 \\Rightarrow x = ${linRoot(l).toTex()}`)))
      .join(",\\quad "),
  });
  if (c.simplifiedOnly) {
    steps.push({
      text: "The common factor cancels when simplifying, but its zero is still excluded from the original expression.",
    });
  }
  steps.push({ text: "Collect the excluded values.", math: `x \\ne ${valsTex(c.excluded)}` });
  return steps;
}

function verifyDomain(q: Question): string[] {
  const p = q.params as { zeroExprs: string[]; excluded: number[] };
  const found = [...new Set(p.zeroExprs.flatMap((e) => bruteZeros(e)))].sort((a, b) => a - b);
  const want = [...p.excluded].sort((a, b) => a - b);
  const problems: string[] = [];
  if (found.length !== want.length || found.some((v, i) => Math.abs(v - want[i]!) > 1e-9)) {
    problems.push(`brute-force zeros ${found.join(",")} != excluded ${want.join(",")}`);
  }
  return problems;
}

/* ------------------------------------------------------------------ */

export const domainExcluded: QuestionTemplate = {
  id: "u6.rational-domain.excluded",
  skillId: "u6.rational-domain",
  title: "Find the excluded values",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const c = makeCase(rng, difficulty);
    const answer = setSpec(c.excluded, `x \\ne ${valsTex(c.excluded)}`);
    const flipped = c.excluded.map((v) => v.neg());
    const distractors: Distractor[] = [
      {
        value: valsPlain(flipped),
        misconception: "sign-error",
        feedback: "Solve each factor = 0 carefully: $x + 3 = 0$ gives $x = -3$, not $3$.",
      },
    ];
    if (c.decoys.length) {
      distractors.push({
        value: valsPlain(uniqSorted([...c.decoys])),
        misconception: "domain-restriction",
        feedback: "Those are zeros of the NUMERATOR. A zero numerator just makes the value 0 — only a zero denominator makes the expression not defined.",
      });
    }
    if (c.simplifiedOnly) {
      distractors.push({
        value: valsPlain(c.simplifiedOnly),
        misconception: "domain-restriction",
        feedback: "Excluded values come from the original denominator, before cancelling. A cancelled factor is still excluded.",
      });
    }
    if (c.excluded.length > 1) {
      distractors.push({
        value: c.excluded[0]!.toString(),
        misconception: "missed-solution",
        feedback: "You found only one excluded value. Every factor of every denominator can be zero.",
      });
    }
    return {
      prompt:
        difficulty === 5
          ? `State every value of $x$ that must be excluded from the domain of\n\n$$${c.tex}$$\n\nList the excluded values separated by commas.`
          : `Find all values of $x$ that are excluded from the domain of\n\n$$f(x) = ${c.tex}$$\n\nList the excluded values separated by commas.`,
      answer,
      answerDisplay: `x \\ne ${valsTex(c.excluded)}`,
      inputHint: "Type the excluded values separated by commas, like -3, 2",
      hints: [
        "A rational expression is not defined exactly when a denominator equals 0.",
        difficulty === 5
          ? "After flipping the divisor, its numerator is a denominator too. Collect zeros from all three polynomials."
          : "Factor the denominator completely, then set each factor equal to 0.",
        difficulty === 4
          ? "Use the original denominator — a factor that cancels later is still excluded."
          : `The excluded value${c.excluded.length > 1 ? "s are" : " is"} $${valsTex(c.excluded)}$.`,
      ],
      solution: domainSteps(c),
      distractors: safeDistractors(answer, distractors),
      misconceptions: ["domain-restriction"],
      params: { zeroExprs: c.zeroExprs, excluded: c.excluded.map((v) => v.toNumber()) },
    };
  },
  verify: (q) => verifyDomain(q),
};

/* ------------------------------------------------------------------ */

export const domainInterval: QuestionTemplate = {
  id: "u6.rational-domain.interval",
  skillId: "u6.rational-domain",
  title: "Domain in interval notation",
  difficulties: [2, 3, 4],
  formats: ["interval"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const c = search(rng, () => {
      const k = makeCase(rng, difficulty);
      return k.excluded.every((v) => v.d <= 2) ? k : null;
    });
    const parts = exceptParts(c.excluded);
    const answer = { kind: "interval" as const, parts, display: intervalTex(parts), notation: "interval" as const };
    const distractors: Distractor[] = [];
    if (c.excluded.length > 1) {
      distractors.push({
        value: intervalPlain(exceptParts([c.excluded[0]!])),
        misconception: "domain-restriction",
        feedback: "Remove EVERY excluded value from the real line, not just the first one.",
      });
    }
    distractors.push({
      value: intervalPlain(exceptParts(c.excluded.map((v) => v.neg()))),
      misconception: "sign-error",
      feedback: "Check the signs of the excluded values: set each factor equal to 0 and solve.",
    });
    distractors.push({
      value: c.excluded
        .map((v) => v.toNumber())
        .sort((a, b) => a - b)
        .reduce(
          (acc, v, i, arr) => acc + (i === 0 ? `(-inf, ${v}]` : ` U [${arr[i - 1]}, ${v}]`) + (i === arr.length - 1 ? ` U [${v}, inf)` : ""),
          "",
        ),
      misconception: "interval-notation",
      feedback: "The excluded values must be left out: use parentheses around them, never brackets.",
    });
    if (c.simplifiedOnly) {
      distractors.push({
        value: intervalPlain(exceptParts(c.simplifiedOnly)),
        misconception: "domain-restriction",
        feedback: "The domain of the original expression also excludes the cancelled factor's zero.",
      });
    }
    return {
      prompt: `Write the domain of\n\n$$f(x) = ${c.tex}$$\n\nin interval notation.`,
      answer,
      answerDisplay: intervalTex(parts),
      inputHint: "Interval notation with U for union, like (-inf, 2) U (2, inf)",
      hints: [
        "First find the values of $x$ that make a denominator zero.",
        "Those excluded values cut the number line into pieces; the domain is every piece, joined with $\\cup$.",
        `Excluded: $x \\ne ${valsTex(c.excluded)}$. Use parentheses at each excluded value.`,
      ],
      solution: [
        ...domainSteps(c),
        {
          text: `The excluded value${c.excluded.length > 1 ? "s split" : " splits"} the real line, and every piece is in the domain.`,
          math: intervalTex(parts),
        },
      ],
      distractors: safeDistractors(answer, distractors),
      misconceptions: ["domain-restriction", "interval-notation"],
      params: { zeroExprs: c.zeroExprs, excluded: c.excluded.map((v) => v.toNumber()) },
    };
  },
  verify(q) {
    const problems = verifyDomain(q);
    if (q.answer.kind !== "interval") return ["expected interval"];
    const p = q.params as { excluded: number[] };
    // Each excluded value lies strictly between pieces; every other probe lies inside a piece.
    for (const e of p.excluded) {
      const inside = q.answer.parts.some((pt) => (pt.lo < e || (pt.lo === e && pt.loClosed)) && (e < pt.hi || (pt.hi === e && pt.hiClosed)));
      if (inside) problems.push(`excluded ${e} is inside the interval answer`);
    }
    for (const probe of [-50.5, -3.3, 0.123, 4.7, 50.5]) {
      if (p.excluded.includes(probe)) continue;
      const inside = q.answer.parts.some((pt) => pt.lo < probe && probe < pt.hi);
      if (!inside) problems.push(`probe ${probe} should be in the domain`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const domainSelect: QuestionTemplate = {
  id: "u6.rational-domain.select",
  skillId: "u6.rational-domain",
  title: "Which values are excluded?",
  difficulties: [1, 2, 3],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const c = makeCase(rng, difficulty);
    const f = c.excluded.map((v) => v.toString());
    const candidates = new Map<string, { v: Frac; why: "good" | "numerator" | "flip" | "zero" }>();
    for (const v of c.excluded) candidates.set(v.toString(), { v, why: "good" });
    for (const v of c.decoys) if (!candidates.has(v.toString())) candidates.set(v.toString(), { v, why: "numerator" });
    for (const v of c.excluded) {
      const w = v.neg();
      if (!candidates.has(w.toString())) candidates.set(w.toString(), { v: w, why: "flip" });
    }
    if (!candidates.has("0")) candidates.set("0", { v: frac(0), why: "zero" });
    // Keep every excluded value, fill the rest with decoys up to 5 options total.
    const goods = [...candidates.values()].filter((c2) => c2.why === "good");
    const others = rng.shuffle([...candidates.values()].filter((c2) => c2.why !== "good"));
    const picked = [...goods, ...others.slice(0, Math.max(0, 5 - goods.length))];
    const shuffled = rng.shuffle(picked);
    const options = shuffled.map((c2, i) => ({
      id: "abcdefg"[i]!,
      label: `$x = ${c2.v.toTex()}$`,
      ...(c2.why === "numerator"
        ? { misconception: "domain-restriction" as const, feedback: "This makes the NUMERATOR zero, which is fine — the expression just equals 0 there." }
        : c2.why === "flip"
          ? { misconception: "sign-error" as const, feedback: "Substitute this value: it does not make a denominator zero. Check the sign when solving the factor." }
          : c2.why === "zero"
            ? { misconception: "domain-restriction" as const, feedback: "Substitute $x = 0$ into each denominator: it is not zero, so 0 is allowed." }
            : {}),
    }));
    const correct = shuffled.flatMap((c2, i) => (c2.why === "good" ? ["abcdefg"[i]!] : []));
    return {
      prompt: `Select **all** values of $x$ that are NOT in the domain of\n\n$$f(x) = ${c.tex}$$`,
      answer: { kind: "multi", options, correct, display: `x \\ne ${valsTex(c.excluded)}` },
      answerDisplay: `x \\ne ${valsTex(c.excluded)}`,
      hints: [
        "Which values of $x$ make a denominator equal to 0?",
        "Test each choice by substituting it into the DENOMINATOR only.",
        `The excluded value${f.length > 1 ? "s are" : " is"} $${valsTex(c.excluded)}$.`,
      ],
      solution: domainSteps(c),
      misconceptions: ["domain-restriction"],
      params: { zeroExprs: c.zeroExprs, excluded: c.excluded.map((v) => v.toNumber()) },
    };
  },
  verify(q) {
    const problems = verifyDomain(q);
    if (q.answer.kind !== "multi") return ["expected multi"];
    const p = q.params as { excluded: number[] };
    const chosen = q.answer.options
      .filter((o) => (q.answer as { correct: string[] }).correct.includes(o.id))
      .map((o) => parseLabel(o.label))
      .sort((a, b) => a - b);
    const want = [...p.excluded].sort((a, b) => a - b);
    if (chosen.length !== want.length || chosen.some((v, i) => Math.abs(v - want[i]!) > 1e-9)) {
      problems.push(`selected ${chosen.join(",")} != ${want.join(",")}`);
    }
    return problems;
  },
};

/** Parse "$x = -\frac{3}{2}$" back to a number. */
function parseLabel(label: string): number {
  const m = /x = (-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))/.exec(label);
  if (!m) return NaN;
  const sign = m[1] ? -1 : 1;
  return m[4] !== undefined ? sign * Number(m[4]) : (sign * Number(m[2])) / Number(m[3]);
}
