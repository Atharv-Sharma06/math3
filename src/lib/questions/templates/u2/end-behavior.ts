import { term } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { ChoiceOption, QuestionTemplate } from "../../types";
import { Retry, choiceSpec, withRetry } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "u2.end-behavior";

type Sgn = 1 | -1;

export interface BPoly {
  tex: string;
  deg: number;
  sgn: Sgn;
  /** How the sign and degree were found, for solutions. */
  how: string;
  /** Plain-text expression of the same polynomial (used by verify()). */
  plain: string;
}

export interface ParityClass {
  /** 0 = even degree, 1 = odd degree */
  parity: 0 | 1;
  sgn: Sgn;
}

const end = (s: Sgn) => (s > 0 ? "+\\infty" : "-\\infty");
const ends = (deg: number, sgn: Sgn): { left: Sgn; right: Sgn } => ({ left: (deg % 2 === 0 ? sgn : -sgn) as Sgn, right: sgn });

export function behaviorLabel(left: Sgn, right: Sgn): string {
  return `$x \\to -\\infty,\\ f(x) \\to ${end(left)}$ and $x \\to +\\infty,\\ f(x) \\to ${end(right)}$`;
}

const classKey = (c: ParityClass) => `${c.parity === 0 ? "even" : "odd"}${c.sgn > 0 ? "Pos" : "Neg"}`;
const parityWord = (deg: number) => (deg % 2 === 0 ? "even" : "odd");

function ruleText(deg: number, sgn: Sgn): string {
  const par = deg % 2 === 0 ? "even" : "odd";
  const sg = sgn > 0 ? "positive" : "negative";
  const { left, right } = ends(deg, sgn);
  const lr = (s: Sgn) => (s > 0 ? "rises" : "falls");
  return `${par} degree with a ${sg} leading coefficient: the left end ${lr(left)} and the right end ${lr(right)}`;
}

/** Random "a" whose size is irrelevant but whose sign matters. */
function randA(rng: Rng, sgn: Sgn): { tex: string; val: number } {
  const opts: [number, string][] = [
    [1, ""],
    [2, "2"],
    [3, "3"],
    [0.5, "\\frac{1}{2}"],
    [0.75, "\\frac{3}{4}"],
    [0.2, "0.2"],
    [0.01, "0.01"],
    [0.05, "\\frac{1}{20}"],
    [5, "5"],
  ];
  const [val, t] = rng.pick(opts);
  return { tex: sgn < 0 ? `-${t}` : t, val: sgn * val };
}

/** Generate a polynomial whose end behavior class is `want` (random if omitted). */
export function genBehaviorPoly(rng: Rng, level: 1 | 2 | 3 | 4 | 5, want?: ParityClass): BPoly {
  const cls: ParityClass = want ?? { parity: rng.pick([0, 1] as const), sgn: rng.sign() };
  if (level <= 2) {
    const degs = cls.parity === 0 ? (level === 1 ? [2, 4] : [2, 4, 6]) : level === 1 ? [3, 5] : [3, 5, 7];
    const deg = rng.pick(degs);
    const lead = cls.sgn * rng.int(1, level === 1 ? 5 : 9);
    const exps = new Set<number>();
    const extra = Math.min(deg, level === 1 ? rng.int(0, 1) : rng.int(1, 3));
    while (exps.size < extra) exps.add(rng.int(0, deg - 1));
    const rest = [...exps].sort((a, b) => b - a).map((e) => ({ e, c: rng.nonZero(9) }));
    const all = [{ e: deg, c: lead }, ...rest];
    const shown = level === 1 ? all : rng.shuffle(all);
    const tex = shown.map((t, k) => term(t.c, "x", t.e, k === 0)).join("");
    return {
      tex,
      plain: all.map((t) => `(${t.c})*x^${t.e}`).join("+"),
      deg,
      sgn: cls.sgn,
      how: `The highest power is $x^{${deg}}$, so the degree is $${deg}$ (${parityWord(deg)}). The leading coefficient is $${lead}$ (${cls.sgn > 0 ? "positive" : "negative"}).`,
    };
  }
  // Factored forms.
  const flipsAllowed = level >= 4;
  for (let attempt = 0; attempt < 200; attempt++) {
    const nf = level === 3 ? rng.int(2, 3) : level === 4 ? rng.int(2, 4) : rng.int(3, 4);
    const roots = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], nf);
    const factors = roots.map((r) => ({
      r,
      m: rng.int(1, level === 3 ? 3 : 4),
      flip: flipsAllowed && rng.chance(0.4),
    }));
    let quad: { k: number; m: number } | null = null;
    if (level === 5 && rng.chance(0.6)) quad = { k: rng.int(1, 9), m: rng.int(1, 2) };
    const deg = factors.reduce((s, f) => s + f.m, 0) + (quad ? 2 * quad.m : 0);
    if (deg % 2 !== cls.parity || deg > 9) continue;
    const flipSign = factors.reduce((s, f) => s * (f.flip && f.m % 2 === 1 ? -1 : 1), 1);
    const aSgn = (cls.sgn * flipSign) as Sgn;
    // A factor written (c - x) contributes a factor of -1 to the leading coefficient for each odd power.
    const a = randA(rng, aSgn);
    const fTex = factors
      .map((f) => {
        const inner = f.flip ? `${f.r} - x` : f.r < 0 ? `x + ${-f.r}` : `x - ${f.r}`;
        return `(${inner})${f.m > 1 ? `^{${f.m}}` : ""}`;
      })
      .join("");
    const qTex = quad ? `(x^{2} + ${quad.k})${quad.m > 1 ? `^{${quad.m}}` : ""}` : "";
    const tex = `${a.tex}${fTex}${qTex}`;
    const plain =
      `(${a.val})*` +
      factors.map((f) => `(${f.flip ? `${f.r}-x` : `x-(${f.r})`})^${f.m}`).join("*") +
      (quad ? `*(x^2+${quad.k})^${quad.m}` : "");
    const flipped = factors.filter((f) => f.flip);
    const how =
      `Add the exponents to get the degree: $${factors.map((f) => f.m).concat(quad ? [2 * quad.m] : []).join(" + ")} = ${deg}$ (${parityWord(deg)}). ` +
      (flipped.length
        ? `The sign of the leading coefficient is the sign of $a$ times $-1$ for each odd power of a factor written as $(c - x)$; that gives a ${cls.sgn > 0 ? "positive" : "negative"} leading coefficient.`
        : `The leading coefficient has the sign of $a$, which is ${cls.sgn > 0 ? "positive" : "negative"}.`);
    return { tex, plain, deg, sgn: cls.sgn, how };
  }
  throw new Retry();
}

function optionFeedback(deg: number, sgn: Sgn, optL: Sgn, optR: Sgn): string {
  const t = ends(deg, sgn);
  if (optL === t.left && optR !== t.right) return `The left end is right, but the degree is ${parityWord(deg)}, so the ends ${deg % 2 === 0 ? "point the same way" : "point opposite ways"}.`;
  if (optR === t.right && optL !== t.left) return `The right end depends only on the sign of the leading coefficient (${sgn > 0 ? "positive: rises" : "negative: falls"}); check what the degree's parity does to the left end.`;
  return `Both ends are the opposite of what they should be: the leading coefficient is ${sgn > 0 ? "positive" : "negative"}, so the graph's right end ${sgn > 0 ? "rises" : "falls"}.`;
}

/** Independent check: the sign of f at very negative / very positive x. */
function numericEnds(plain: string): { left: Sgn; right: Sgn } {
  const e = parseExpression(plain, ["x"]);
  const at = (x: number) => {
    const v = evaluate(e, { x });
    return (typeof v === "number" && v < 0 ? -1 : 1) as Sgn;
  };
  return { left: at(-60), right: at(60) };
}

/* ------------------------------------------------------------------ */

export const statements: QuestionTemplate = {
  id: `${SKILL}.statements`,
  skillId: SKILL,
  title: "Choose the end behavior",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 60,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const p = genBehaviorPoly(rng, difficulty);
      const t = ends(p.deg, p.sgn);
      const combos: [Sgn, Sgn][] = [
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
      ];
      const spec = choiceSpec(
        rng,
        behaviorLabel(t.left, t.right),
        combos
          .filter(([l, r]) => !(l === t.left && r === t.right))
          .map(([l, r]) => ({ label: behaviorLabel(l, r), misconception: "end-behavior" as const, feedback: optionFeedback(p.deg, p.sgn, l, r) })),
        4,
      );
      return {
        prompt: `Which statement describes the end behavior of $f(x) = ${p.tex}$?`,
        answer: spec,
        answerDisplay: `x \\to -\\infty,\\ f(x) \\to ${end(t.left)} \\quad\\text{and}\\quad x \\to +\\infty,\\ f(x) \\to ${end(t.right)}`,
        hints: [
          "End behavior depends on only two things: whether the degree is even or odd, and whether the leading coefficient is positive or negative.",
          "Even degree: both ends go the same direction. Odd degree: the ends go opposite directions. A positive leading coefficient means the right end rises.",
          `The degree is $${p.deg}$ (${parityWord(p.deg)}) and the leading coefficient is ${p.sgn > 0 ? "positive" : "negative"}.`,
        ],
        solution: [
          { text: p.how },
          { text: `That is an ${ruleText(p.deg, p.sgn)}.` },
          { text: "Write it as limit-style statements.", math: `x \\to -\\infty,\\ f(x) \\to ${end(t.left)} \\quad\\text{and}\\quad x \\to +\\infty,\\ f(x) \\to ${end(t.right)}` },
        ],
        misconceptions: ["end-behavior"],
        params: { deg: p.deg, sgn: p.sgn, plain: p.plain },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const t = numericEnds(p.plain);
    const right = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    return right.label === behaviorLabel(t.left, t.right) ? [] : ["wrong correct option"];
  },
};

/* ------------------------------------------------------------------ */

const LETTERS = ["A", "B", "C", "D", "E"];

const ALL_CLASSES: ParityClass[] = [
  { parity: 0, sgn: 1 },
  { parity: 0, sgn: -1 },
  { parity: 1, sgn: 1 },
  { parity: 1, sgn: -1 },
];

export const matchBehavior: QuestionTemplate = {
  id: `${SKILL}.match`,
  skillId: SKILL,
  title: "Match polynomials to end behavior",
  difficulties: [2, 3, 4, 5],
  formats: ["matching"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const level = difficulty as 2 | 3 | 4 | 5;
      const polys = rng.shuffle(ALL_CLASSES).map((c) => ({ c, p: genBehaviorPoly(rng, level, c) }));
      if (new Set(polys.map((x) => x.p.tex)).size < 4) throw new Retry();
      const left: ChoiceOption[] = polys.map((_, i) => ({ id: `p${i + 1}`, label: `Polynomial ${LETTERS[i]}` }));
      const right: ChoiceOption[] = rng.shuffle(ALL_CLASSES).map((c) => {
        const e = ends(c.parity === 0 ? 2 : 3, c.sgn);
        return { id: classKey(c), label: behaviorLabel(e.left, e.right) };
      });
      const pairs: Record<string, string> = {};
      polys.forEach((x, i) => (pairs[`p${i + 1}`] = classKey(x.c)));
      const byLabel: Record<string, string> = {};
      polys.forEach((x, i) => (byLabel[`p${i + 1}`] = x.p.plain));
      return {
        prompt: "Match each polynomial in the table with its end behavior.",
        diagram: { type: "table", headers: ["", "Function"], rows: polys.map((x, i) => [LETTERS[i]!, `$f(x) = ${x.p.tex}$`]) },
        answer: { kind: "match", left, right, pairs },
        answerDisplay: polys.map((x, i) => { const e = ends(x.p.deg, x.p.sgn); return `\\text{${LETTERS[i]}: left ${e.left > 0 ? "rises" : "falls"}, right ${e.right > 0 ? "rises" : "falls"}}`; }).join(",\\ "),
        hints: [
          "For each function, decide: is the degree even or odd? Is the leading coefficient positive or negative?",
          "Even and positive: both ends rise. Even and negative: both fall. Odd and positive: falls left, rises right. Odd and negative: rises left, falls right.",
          "Each of the four behaviors is used exactly once.",
        ],
        solution: polys.map((x, i) => {
          const e = ends(x.p.deg, x.p.sgn);
          return { text: `${LETTERS[i]}, $f(x) = ${x.p.tex}$: ${x.p.how} So the left end ${e.left > 0 ? "rises" : "falls"} and the right end ${e.right > 0 ? "rises" : "falls"}.` };
        }),
        misconceptions: ["end-behavior"],
        params: { byId: byLabel },
      };
    }),
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const ans = q.answer;
    const byId = (q.params as { byId: Record<string, string> }).byId;
    const problems: string[] = [];
    for (const l of ans.left) {
      const t = numericEnds(byId[l.id]!);
      const label = ans.right.find((r) => r.id === ans.pairs[l.id])!.label;
      if (label !== behaviorLabel(t.left, t.right)) problems.push(`${l.id} mismatch`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const reverseMulti: QuestionTemplate = {
  id: `${SKILL}.select-all`,
  skillId: SKILL,
  title: "Which functions fit this end behavior?",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const level = difficulty as 2 | 3 | 4 | 5;
      const target = rng.pick(ALL_CLASSES);
      const nCorrect = rng.int(2, 3);
      const others = ALL_CLASSES.filter((c) => classKey(c) !== classKey(target));
      const pool = [
        ...Array.from({ length: nCorrect }, () => ({ c: target, ok: true })),
        ...Array.from({ length: 5 - nCorrect }, (_, i) => ({ c: others[i % 3]!, ok: false })),
      ];
      const items = rng.shuffle(pool).map((x, i) => ({ ...x, p: genBehaviorPoly(rng, level, x.c), id: `o${i + 1}` }));
      if (new Set(items.map((x) => x.p.tex)).size < 5) throw new Retry();
      const te = ends(target.parity === 0 ? 2 : 3, target.sgn);
      const options: ChoiceOption[] = items.map((x, i) => ({
        id: x.id,
        label: `Function ${LETTERS[i]}`,
        ...(x.ok ? {} : { misconception: "end-behavior" as const, feedback: `This one is an ${ruleText(x.p.deg, x.p.sgn)}, which is not the required behavior.` }),
      }));
      const wording = `As $x \\to -\\infty$, $f(x) \\to ${end(te.left)}$, and as $x \\to +\\infty$, $f(x) \\to ${end(te.right)}$.`;
      return {
        prompt: `Select ALL of the functions in the table whose end behavior is:\n\n${wording}`,
        diagram: { type: "table" as const, headers: ["", "Function"], rows: items.map((x, i) => [LETTERS[i]!, `$f(x) = ${x.p.tex}$`]) },
        answer: { kind: "multi", options, correct: items.filter((x) => x.ok).map((x) => x.id) },
        answerDisplay: items.filter((x) => x.ok).map((x) => `f(x) = ${x.p.tex}`).join(" \\quad\\text{and}\\quad "),
        hints: [
          `The graph has its left end ${te.left > 0 ? "up" : "down"} and its right end ${te.right > 0 ? "up" : "down"}. Check each function's degree parity and the sign of its leading coefficient.`,
          `You need ${target.parity === 0 ? "an even" : "an odd"} degree and a ${target.sgn > 0 ? "positive" : "negative"} leading coefficient.`,
          `Exactly ${nCorrect} of the five functions fit.`,
        ],
        solution: [
          { text: `${target.parity === 0 ? "Both ends match, so the degree must be even" : "The ends are opposite, so the degree must be odd"}; the right end ${te.right > 0 ? "rises, so the leading coefficient is positive" : "falls, so the leading coefficient is negative"}.` },
          ...items.map((x, i) => ({ text: `${LETTERS[i]}, $f(x) = ${x.p.tex}$: ${x.p.how} ${x.ok ? "This fits." : "This does not fit."}` })),
        ],
        misconceptions: ["end-behavior"],
        params: { target: classKey(target), items: items.map((x) => [x.p.plain, x.ok]) },
      };
    }),
  verify(q) {
    const p = q.params as { target: string; items: [string, boolean][] };
    const problems: string[] = [];
    for (const [plain, ok] of p.items) {
      const t = numericEnds(plain);
      const key = classKey({ parity: t.left === t.right ? 0 : 1, sgn: t.right });
      if ((key === p.target) !== ok) problems.push(`class mismatch ${plain}`);
    }
    return problems;
  },
};

export const END_BEHAVIOR: QuestionTemplate[] = [statements, matchBehavior, reverseMulti];
