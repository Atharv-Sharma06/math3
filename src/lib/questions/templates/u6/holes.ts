/**
 * u6.holes-va — decided by multiplicity AFTER cancelling: a factor that cancels
 * completely is a hole; a factor left in the denominator is a vertical asymptote.
 */
import { Frac, frac } from "@/lib/math/frac";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Diagram, Distractor, QuestionTemplate, SolutionStep } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import { type Fact, factPlain, factPoly, factTex, fracPlain, linRoot, ptTex, safeDistractors, search, setSpec, uniqSorted, valsPlain, valsTex } from "./_kit";
import { type Func, type FuncSpec, buildFunc, featuresOf, showFunc } from "./_func";

const flip = (vs: Frac[]) => vs.map((v) => v.neg());
const denRoots = (df: Fact): Frac[] => uniqSorted(df.fs.map(linRoot));

function specFor(rng: Rng, level: number): { spec: FuncSpec; expanded: boolean } {
  switch (level) {
    case 1:
      return { spec: { zeros: 1, vas: 2, hi: 6 }, expanded: false };
    case 2:
      return { spec: { zeros: 1, vas: 2, hi: 7 }, expanded: true };
    case 3:
      return { spec: { zeros: 1, vas: 1, holes: 1, hi: 7 }, expanded: false };
    case 4:
      return { spec: { zeros: 1, vas: 1, holes: 1, trap: true, hi: 6 }, expanded: false };
    default:
      return { spec: { zeros: 1, vas: 1, trap: true, kN: rng.pick([2, 3]), hi: 6 }, expanded: true };
  }
}

/** Numeric limit test: does |f| blow up near x0? */
function isPole(orig: string, x0: number): boolean {
  const f = parseExpression(orig, ["x"]);
  const near = [x0 - 1e-6, x0 + 1e-6].map((x) => evaluate(f, { x }));
  return near.every((v) => typeof v === "number" && Math.abs(v) > 1e4);
}
function limitAt(orig: string, x0: number): number | null {
  const f = parseExpression(orig, ["x"]);
  const [a, b] = [x0 - 1e-6, x0 + 1e-6].map((x) => evaluate(f, { x }));
  if (typeof a !== "number" || typeof b !== "number" || !Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.abs(a - b) < 1e-3 * Math.max(1, Math.abs(a)) ? (a + b) / 2 : null;
}

function commonNote(f: Func): string {
  const feat = featuresOf(f);
  const parts: string[] = [];
  if (feat.holes.length) parts.push(`the factor${feat.holes.length > 1 ? "s" : ""} ${feat.holes.map((h) => `$(x ${h.x.sign() < 0 ? "+" : "-"} ${h.x.abs().toTex()})$`).join(", ")} cancel${feat.holes.length > 1 ? "" : "s"} completely`);
  if (f.trapL) {
    const r = linRoot(f.trapL);
    parts.push(`$(x ${r.sign() < 0 ? "+" : "-"} ${r.abs().toTex()})$ appears once on top but TWICE on the bottom, so one copy stays in the denominator`);
  }
  return parts.join("; ");
}

function factorSteps(f: Func, expanded: boolean): SolutionStep[] {
  return expanded
    ? [
        { text: "Factor the numerator and the denominator completely.", math: `f(x) = \\frac{${factTex(f.nf)}}{${factTex(f.df)}}` },
      ]
    : [];
}

/* ------------------------------------------------------------------ */

export const vaSet: QuestionTemplate = {
  id: "u6.holes-va.vertical-asymptotes",
  skillId: "u6.holes-va",
  title: "Vertical asymptotes",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const { spec, expanded } = specFor(rng, difficulty);
    const f = buildFunc(rng, spec);
    const feat = featuresOf(f);
    const vas = feat.vas.map((v) => v.x);
    const ans = setSpec(vas, `x = ${valsTex(vas)}`);
    const all = denRoots(f.df);
    const distractors: Distractor[] = [
      { value: valsPlain(flip(vas)), misconception: "sign-error", feedback: "Set the denominator factor equal to 0: $(x + 3) = 0$ gives $x = -3$." },
    ];
    if (feat.holes.length || f.trapL) {
      distractors.push({
        value: valsPlain(all),
        misconception: "asymptote-hole",
        feedback: "Not every zero of the denominator is an asymptote. A factor that cancels COMPLETELY leaves a hole instead.",
      });
    }
    if (f.trapL) {
      distractors.push({
        value: valsPlain(vas.filter((v) => !v.equals(linRoot(f.trapL!)))),
        misconception: "asymptote-hole",
        feedback: "Count the copies: the repeated factor only partly cancels, so one copy remains in the denominator. That makes an asymptote, not a hole.",
      });
    }
    distractors.push({
      value: valsPlain(feat.zeros.map((z) => z.x)),
      misconception: "concept-misread",
      feedback: "Those are the zeros (x-intercepts) from the numerator. Vertical asymptotes come from the denominator.",
    });
    return {
      prompt: `Find the equation of every vertical asymptote of\n\n$$f(x) = ${showFunc(f.nf, f.df, expanded)}$$\n\nList the $x$-values separated by commas.`,
      answer: ans,
      answerDisplay: vas.map((v) => `x = ${v.toTex()}`).join(",\\ "),
      inputHint: "x-values separated by commas, like -2, 5",
      hints: [
        "Vertical asymptotes come from factors in the DENOMINATOR that remain after cancelling.",
        expanded ? "Factor the numerator and denominator completely, then cancel common factors." : "Cancel any factor that appears in both the numerator and the denominator, counting repeats.",
        `After cancelling, the denominator's remaining zeros are $${valsTex(vas)}$.`,
      ],
      solution: [
        ...factorSteps(f, expanded),
        {
          text: commonNote(f) ? `Cancel common factors: ${commonNote(f)}.` : "No factor of the numerator appears in the denominator, so nothing cancels.",
          math: `f(x) = ${fracTexSimple(f)}`,
        },
        { text: "Every zero of the remaining denominator is a vertical asymptote.", math: vas.map((v) => `x = ${v.toTex()}`).join(",\\quad ") },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["asymptote-hole"],
      params: { orig: fracPlain(f.nf, f.df), den: denRoots(f.df).map((v) => v.toNumber()), vas: vas.map((v) => v.toNumber()) },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; den: number[]; vas: number[] };
    const problems: string[] = [];
    for (const r of p.den) {
      const pole = isPole(p.orig, r);
      if (pole !== p.vas.includes(r)) problems.push(`x=${r}: pole=${pole} but listed=${p.vas.includes(r)}`);
    }
    return problems;
  },
};

function fracTexSimple(f: Func): string {
  const feat = featuresOf(f);
  return `\\frac{${factTex(feat.redN)}}{${factTex(feat.redD)}}`;
}

/* ------------------------------------------------------------------ */

export const holePoint: QuestionTemplate = {
  id: "u6.holes-va.hole-coordinates",
  skillId: "u6.holes-va",
  title: "Coordinates of a hole",
  difficulties: [1, 2, 3, 4],
  formats: ["point"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const expanded = difficulty >= 2;
    const spec: FuncSpec =
      difficulty === 1
        ? { zeros: 1, vas: 1, holes: 1, hi: 5 }
        : difficulty === 2
          ? { zeros: 1, vas: 1, holes: 1, hi: 6 }
          : difficulty === 3
            ? { zeros: 1, vas: 1, holes: 1, hi: 6, kN: rng.pick([2, 3, -2]), kD: rng.pick([1, 2]) }
            : { zeros: 1, vas: 2, holes: 1, hi: 6, nonMonic: 1, kN: rng.pick([2, 3, -1]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (ft.holes.length !== 1 || ft.holes[0]!.y.isZero()) return null;
      if (ft.holes[0]!.y.d > 6 || Math.abs(ft.holes[0]!.y.n) > 40) return null;
      return { f: g, feat: ft };
    });
    const h = feat.holes[0]!;
    const ans: AnswerSpec = { kind: "point", x: h.x.toNumber(), y: h.y.toNumber(), display: ptTex(h.x, h.y) };
    const hl = f.holeL[0]!;
    const hr = linRoot(hl);
    const distractors: Distractor[] = [
      { value: `(${hr.toString()}, 0)`, misconception: "concept-misread", feedback: "The $y$-coordinate of the hole is NOT 0 — substitute the $x$-value into the simplified function to find it." },
      { value: `(${hr.neg().toString()}, ${h.y.toString()})`, misconception: "sign-error", feedback: "Check the sign of the $x$-coordinate: set the cancelled factor equal to 0." },
      { value: `(${h.y.toString()}, ${hr.toString()})`, misconception: "concept-misread", feedback: "Write the point as (x, y): the $x$-value of the hole comes first." },
    ];
    const redTex = fracTexSimple(f);
    return {
      prompt: `The function\n\n$$f(x) = ${showFunc(f.nf, f.df, expanded)}$$\n\nhas a hole in its graph. Find the coordinates of the hole as an ordered pair $(x, y)$.`,
      answer: ans,
      answerDisplay: ptTex(h.x, h.y),
      inputHint: "An ordered pair like (2, -3/4)",
      hints: [
        expanded ? "Factor the numerator and denominator. The hole comes from the factor that appears in BOTH." : "The hole comes from the factor that appears in both the numerator and the denominator.",
        `Set the cancelled factor equal to 0: that gives the $x$-coordinate $x = ${hr.toTex()}$.`,
        "To get $y$, substitute that $x$ into the SIMPLIFIED function (after cancelling).",
      ],
      solution: [
        ...factorSteps(f, expanded),
        { text: `The common factor is $(${hr.sign() < 0 ? `x + ${hr.abs().toTex()}` : `x - ${hr.toTex()}`})$. Setting it to 0 gives the $x$-coordinate of the hole.`, math: `x = ${hr.toTex()}` },
        { text: "Cancel the common factor to get the simplified function.", math: `f(x) = ${redTex}` },
        { text: "Substitute $x$ into the simplified function to get the $y$-coordinate.", math: `y = ${h.y.toTex()}` },
        { text: "The hole is the point where the graph is missing.", math: ptTex(h.x, h.y) },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["asymptote-hole", "concept-misread"],
      params: { orig: fracPlain(f.nf, f.df), hx: h.x.toNumber(), hy: h.y.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; hx: number; hy: number };
    const lim = limitAt(p.orig, p.hx);
    if (lim === null) return ["no finite limit at the hole"];
    return Math.abs(lim - p.hy) < 1e-4 * Math.max(1, Math.abs(p.hy)) ? [] : [`limit ${lim} != ${p.hy}`];
  },
};

/* ------------------------------------------------------------------ */

export const classifyFactors: QuestionTemplate = {
  id: "u6.holes-va.classify",
  skillId: "u6.holes-va",
  title: "Hole or vertical asymptote?",
  difficulties: [2, 3, 4],
  formats: ["matching"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 2
        ? { zeros: 1, vas: 1, holes: 1, hi: 7 }
        : difficulty === 3
          ? { zeros: 1, vas: 1, holes: 2, hi: 7 }
          : { zeros: 1, vas: 1, holes: 1, trap: true, hi: 7 };
    const f = buildFunc(rng, spec);
    const feat = featuresOf(f);
    const roots = denRoots(f.df);
    const left: ChoiceOption[] = roots.map((r, i) => ({ id: `r${i}`, label: `$x = ${r.toTex()}$` }));
    const right: ChoiceOption[] = [
      { id: "hole", label: "A hole" },
      { id: "va", label: "A vertical asymptote" },
    ];
    const pairs: Record<string, string> = {};
    roots.forEach((r, i) => {
      pairs[`r${i}`] = feat.vas.some((v) => v.x.equals(r)) ? "va" : "hole";
    });
    return {
      prompt: `Each zero of the denominator of\n\n$$f(x) = ${showFunc(f.nf, f.df, false)}$$\n\nproduces either a hole or a vertical asymptote. Match each value of $x$ to what it produces.`,
      answer: { kind: "match", left, right, pairs, display: roots.map((r, i) => `x = ${r.toTex()}: ${pairs[`r${i}`] === "va" ? "VA" : "hole"}`).join(",\\ ") },
      answerDisplay: roots.map((r, i) => `x = ${r.toTex()}\\ \\text{is a ${pairs[`r${i}`] === "va" ? "vertical asymptote" : "hole"}}`).join(";\\ "),
      hints: [
        "Compare the factors in the numerator with the factors in the denominator.",
        "A factor that cancels COMPLETELY (no copy left in the denominator) is a hole.",
        f.trapL ? "Count carefully: one factor appears twice in the denominator but only once in the numerator." : "A denominator factor with no matching numerator factor is a vertical asymptote.",
      ],
      solution: [
        { text: "Cancel the factors that appear in both the numerator and the denominator, keeping count of repeats.", math: `f(x) = ${fracTexSimple(f)}` },
        { text: `Factors that vanish from the denominator give holes${feat.holes.length ? `: $${feat.holes.map((h) => `x = ${h.x.toTex()}`).join(", ")}$` : ""}. Factors that remain give vertical asymptotes: $${feat.vas.map((v) => `x = ${v.x.toTex()}`).join(", ")}$.` },
      ],
      misconceptions: ["asymptote-hole"],
      params: { orig: fracPlain(f.nf, f.df), den: roots.map((r) => r.toNumber()), vas: feat.vas.map((v) => v.x.toNumber()) },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; den: number[]; vas: number[] };
    const problems: string[] = [];
    for (const r of p.den) if (isPole(p.orig, r) !== p.vas.includes(r)) problems.push(`x=${r} misclassified`);
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const fromGraph: QuestionTemplate = {
  id: "u6.holes-va.from-graph",
  skillId: "u6.holes-va",
  title: "Read holes and asymptotes from a graph",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-interpretation", "set", "point"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const nVas = difficulty === 2 ? 1 : 2;
    const spec: FuncSpec = { zeros: difficulty >= 4 ? 1 : 0, vas: nVas, holes: 1, hi: 5, kN: difficulty >= 4 ? rng.pick([1, 2]) : rng.pick([1, 2, 3]), kD: 1 };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      const h = ft.holes[0];
      if (!h || !h.y.isInteger() || Math.abs(h.y.n) > 6 || h.y.isZero() || !h.x.isInteger()) return null;
      if (ft.vas.some((v) => !v.x.isInteger() || Math.abs(v.x.n) > 6)) return null;
      return { f: g, feat: ft };
    }, 4000);
    const h = feat.holes[0]!;
    const vas = feat.vas.map((v) => v.x);
    const diagram: Diagram = {
      type: "graph",
      x: [-8, 8],
      y: [-8, 8],
      step: 1,
      curves: [{ kind: "fn", expr: fracPlain(f.nf, f.df), tone: "accent" }],
      points: [{ x: h.x.toNumber(), y: h.y.toNumber(), open: true, tone: "accent" }],
      caption: "The open circle marks a point where the graph is missing.",
    };
    const vaPart = setSpec(vas, `x = ${valsTex(vas)}`);
    const holePart: AnswerSpec = { kind: "point", x: h.x.toNumber(), y: h.y.toNumber(), display: ptTex(h.x, h.y) };
    const parts: { id: string; label: string; answer: Exclude<AnswerSpec, { kind: "composite" }>; inputHint?: string }[] = [
      { id: "va", label: "Vertical asymptote(s): all $x$-values", answer: vaPart, inputHint: "x-values separated by commas" },
      { id: "hole", label: "Coordinates of the hole", answer: holePart, inputHint: "like (2, -3)" },
    ];
    return {
      prompt: `The graph of a rational function is shown. Its equation is\n\n$$f(x) = ${showFunc(f.nf, f.df, false)}$$\n\nUse the equation and the graph to identify the vertical asymptote(s) and the hole.`,
      diagram,
      answer: { kind: "composite", parts, display: `${valsTex(vas)};\\ ${ptTex(h.x, h.y)}` },
      answerDisplay: `\\text{VA: } x = ${valsTex(vas)};\\quad \\text{hole: } ${ptTex(h.x, h.y)}`,
      hints: [
        "On the graph, a vertical asymptote is a vertical line the curve climbs or drops along but never touches. A hole is a single open circle.",
        "In the equation, a factor that cancels is the hole; a factor left in the denominator is a vertical asymptote.",
        `The open circle is at $x = ${h.x.toTex()}$; read its height from the grid.`,
      ],
      solution: [
        { text: "Cancel the common factor to find where the hole is.", math: `f(x) = ${fracTexSimple(f)}` },
        { text: `The cancelled factor gives $x = ${h.x.toTex()}$; on the graph the open circle sits at height $${h.y.toTex()}$.`, math: ptTex(h.x, h.y) },
        { text: "The factors left in the denominator are the vertical asymptotes.", math: vas.map((v) => `x = ${v.toTex()}`).join(",\\quad ") },
      ],
      misconceptions: ["asymptote-hole"],
      params: { orig: fracPlain(f.nf, f.df), den: denRoots(f.df).map((v) => v.toNumber()), vas: vas.map((v) => v.toNumber()), hx: h.x.toNumber(), hy: h.y.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; den: number[]; vas: number[]; hx: number; hy: number };
    const problems: string[] = [];
    for (const r of p.den) if (isPole(p.orig, r) !== p.vas.includes(r)) problems.push(`x=${r} misclassified`);
    const lim = limitAt(p.orig, p.hx);
    if (lim === null || Math.abs(lim - p.hy) > 1e-4) problems.push("hole height mismatch");
    return problems;
  },
};

void frac;
void factPoly;
void factPlain;
