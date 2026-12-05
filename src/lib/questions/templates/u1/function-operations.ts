/**
 * u1.composition.operations — (f + g)(x), (f − g)(x), (fg)(x) and (f/g)(x),
 * as expressions and evaluated at a value, including the domain restriction
 * of a quotient (g(x) ≠ 0, even for a factor that cancels).
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num, polyPlain } from "@/lib/math/tex";
import type { AnswerSpec, IntervalPart, QuestionTemplate } from "../../types";
import { D, close, compose, ev, intervalAnswer, iv, ivTex, lin, safe, type Iv } from "./util";

const S = "u1.composition";

type OpKey = "+" | "-" | "*" | "/";
const OP_NAME: Record<OpKey, string> = { "+": "f + g", "-": "f - g", "*": "fg", "/": "f/g" };
const OP_TEX: Record<OpKey, string> = { "+": "(f + g)", "-": "(f - g)", "*": "(fg)", "/": "\\left(\\frac{f}{g}\\right)" };

function combine(f: Poly, g: Poly, op: OpKey): Poly {
  return op === "+" ? f.add(g) : op === "-" ? f.sub(g) : f.mul(g);
}

function inParts(parts: IntervalPart[], x: number): boolean {
  return parts.some((p) => (x > p.lo || (x === p.lo && p.loClosed)) && (x < p.hi || (x === p.hi && p.hiClosed)));
}

/** All reals except the listed (sorted, distinct) values. */
function allExcept(roots: Frac[]): Iv[] {
  const sorted = [...roots].sort((a, b) => a.compare(b));
  const out: Iv[] = [];
  let lo: Frac | number = -Infinity;
  for (const r of sorted) {
    out.push(iv(lo, r));
    lo = r;
  }
  out.push(iv(lo, Infinity));
  return out;
}

const exceptTex = (roots: Frac[]): string => [...roots].sort((a, b) => a.compare(b)).map((r) => `x \\ne ${num(r)}`).join(",\\ ");

function numeric(v: Frac): Extract<AnswerSpec, { kind: "numeric" }> {
  return { kind: "numeric", value: v.toNumber(), exact: v.toString(), display: v.toTex(), lowestTerms: true, requireExact: !v.isInteger() };
}

const sameShape = (a: Poly, b: Poly): boolean => a.degree() === b.degree() && a.c.every((c, i) => b.coeff(i).mul(a.leading()).equals(c.mul(b.leading())));

export const functionOperations: QuestionTemplate = {
  id: `${S}.operations`,
  skillId: S,
  title: "Add, subtract, multiply and divide functions",
  difficulties: [1, 2, 3, 4],
  formats: ["expression", "numeric", "fraction", "interval"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const rl = (): Poly => lin(rng.nonZero(5, 1), rng.nonZero(8));
    const rq = (): Poly => new Poly([rng.nonZero(6), rng.int(-5, 5), rng.pick([1, 2, -1, 3, -2])]);
    for (let attempt = 0; attempt < 600; attempt++) {
      let f: Poly;
      let g: Poly;
      let op: OpKey;
      let mode: "expr" | "eval" | "quotient";
      let cancelled: number | null = null;
      let simplified: { n: Poly; d: Poly } | null = null;

      if (difficulty === 1) {
        f = rl();
        g = rl();
        op = rng.pick<OpKey>(["+", "-"]);
        mode = rng.pick(["expr", "eval"] as const);
      } else if (difficulty === 2) {
        const quad = rng.chance(0.5);
        f = rl();
        g = quad ? rq() : rl();
        if (rng.chance(0.5)) [f, g] = [g, f];
        op = rng.pick<OpKey>(["+", "-", "*", "/"]);
        mode = op === "/" ? "eval" : rng.pick(["expr", "eval"] as const);
      } else if (difficulty === 3) {
        g = rl();
        f = rng.chance(0.5) ? rq() : rl();
        op = "/";
        mode = "quotient";
      } else {
        mode = rng.pick(["quotient", "quotient", "eval"] as const);
        op = mode === "eval" ? rng.pick<OpKey>(["-", "*", "/"]) : "/";
        if (mode === "eval") {
          f = rq();
          g = rng.chance(0.5) ? rq() : rl();
        } else if (rng.chance(0.55)) {
          // A shared factor (x - a) cancels in the quotient, but a is still excluded.
          const a = rng.nonZero(5);
          const l1 = rl();
          const l2 = rl();
          if (sameShape(l1, l2)) continue;
          const shared = new Poly([-a, 1]);
          f = shared.mul(l1);
          g = shared.mul(l2);
          cancelled = a;
          simplified = { n: l1, d: l2 };
          if (l2.coeff(0).neg().div(l2.coeff(1)).equals(a)) continue;
        } else {
          // g is a factorable quadratic with two zeros.
          const p1 = rng.int(-5, 5);
          const p2 = rng.int(-5, 5);
          if (p1 === p2) continue;
          const kk = rng.pick([1, 1, 2]);
          g = new Poly([-p1, 1]).mul(new Poly([-p2, 1])).scale(kk);
          f = rng.chance(0.5) ? rq() : rl();
        }
      }
      if (f.degree() < 1 || g.degree() < 1) continue;

      /* ---------------- expression answers ---------------- */
      if (mode === "expr") {
        const r = combine(f, g, op);
        if (r.degree() < 1) continue;
        const spec: AnswerSpec = { kind: "expression", expr: polyPlain(r.high()), variables: ["x"], form: "expanded", labels: [OP_NAME[op], `(${OP_NAME[op]})(x)`, "y"] };
        const gFirst = new Poly([...Array.from({ length: g.degree() }, () => 0), g.leading()]);
        const firstFirst = new Poly([f.coeff(0).mul(g.coeff(0)), ...Array.from({ length: Math.max(f.degree() + g.degree() - 1, 0) }, () => 0), f.leading().mul(g.leading())]);
        const ds =
          op === "-"
            ? [
                D(polyPlain(f.sub(gFirst).add(g.sub(gFirst)).high()), "sign-error", "Subtracting $g$ means subtracting EVERY term of $g$: distribute the negative sign across all of $g(x)$."),
                D(polyPlain(f.add(g).high()), "sign-error", "That is $f + g$. Subtract: $f(x) - g(x)$."),
                D(polyPlain(g.sub(f).high()), "order-of-operations", "The order matters: $(f - g)(x) = f(x) - g(x)$, not $g(x) - f(x)$."),
              ]
            : op === "+"
              ? [
                  D(polyPlain(f.mul(g).high()), "concept-misread", "$(f+g)(x)$ means ADD the outputs $f(x) + g(x)$; it is not a product."),
                  D(polyPlain(compose(f, g).high()), "concept-misread", "$(f + g)(x)$ is a sum, not the composition $f(g(x))$."),
                ]
              : [
                  D(polyPlain(f.add(g).high()), "concept-misread", "$(fg)(x)$ means MULTIPLY $f(x) \\cdot g(x)$; it is not a sum."),
                  D(polyPlain(firstFirst.high()), "distribution", "Multiply every term of $f$ by every term of $g$ (all the 'outer' and 'inner' products too), then combine like terms."),
                  D(polyPlain(compose(f, g).high()), "concept-misread", "$(fg)(x)$ is a product, not the composition $f(g(x))$."),
                ];
        return {
          prompt: `Let $f(x) = ${f.toTex()}$ and $g(x) = ${g.toTex()}$.\n\nFind $${OP_TEX[op]}(x)$ and write it in standard form (expanded, like terms combined).`,
          answer: spec,
          answerDisplay: `${OP_TEX[op]}(x) = ${r.toTex()}`,
          inputHint: "An expression in x, e.g. 3x^2 - x + 5",
          hints: [
            op === "*" ? "$(fg)(x)$ means $f(x)\\cdot g(x)$. Write the product, then multiply out." : `$${OP_TEX[op]}(x)$ means $f(x) ${op === "+" ? "+" : "-"} g(x)$. Write both functions with parentheses.`,
            op === "-" ? "Put $g(x)$ in parentheses and distribute the minus sign to every term." : op === "*" ? "Multiply each term of the first factor by each term of the second." : "Combine like terms.",
            `Result has degree ${r.degree()}.`,
          ],
          solution: [
            { text: "Write the operation using the definition.", math: `${OP_TEX[op]}(x) = ${op === "*" ? `\\left(${f.toTex()}\\right)\\left(${g.toTex()}\\right)` : `\\left(${f.toTex()}\\right) ${op === "+" ? "+" : "-"} \\left(${g.toTex()}\\right)`}` },
            ...(op === "-" ? [{ text: "Distribute the minus sign to every term of $g$.", math: `${f.toTex()} + \\left(${g.scale(-1).toTex()}\\right)` }] : []),
            { text: op === "*" ? "Multiply out and combine like terms." : "Combine like terms.", math: `${OP_TEX[op]}(x) = ${r.toTex()}` },
          ],
          distractors: safe(spec, ds),
          misconceptions: ["sign-error", "distribution", "concept-misread"],
          params: { f: f.c.map((c) => c.toNumber()), g: g.c.map((c) => c.toNumber()), op, mode },
        };
      }

      /* ---------------- evaluate at a value ---------------- */
      if (mode === "eval") {
        const a = rng.nonZero(difficulty === 1 ? 4 : 5);
        const fa = f.evalFrac(a);
        const ga = g.evalFrac(a);
        if (op === "/" && (ga.isZero() || fa.isZero())) continue;
        const res = op === "+" ? fa.add(ga) : op === "-" ? fa.sub(ga) : op === "*" ? fa.mul(ga) : fa.div(ga);
        if (res.isZero() && difficulty > 1) continue;
        if (Math.abs(res.n) > 400 || res.d > 40) continue;
        const spec = numeric(res);
        const compFG = f.evalFrac(ga);
        const ds = [
          ...(op === "-" ? [D(ga.sub(fa).toString(), "order-of-operations", "The order matters: $(f - g)(a) = f(a) - g(a)$, not $g(a) - f(a)$.")] : []),
          ...(op === "/" ? [D(ga.div(fa).toString(), "order-of-operations", "$\\left(\\frac{f}{g}\\right)(a) = \\frac{f(a)}{g(a)}$: $f$ goes on top.")] : []),
          ...(op === "+" ? [] : [D(fa.add(ga).toString(), "concept-misread", `That is $f(${a}) + g(${a})$. The question asks for ${op === "-" ? "the difference" : op === "*" ? "the product" : "the quotient"}.`)]),
          D(compFG.toString(), "concept-misread", "That is the composition $f(g(a))$. Here the operation is applied to the two OUTPUTS $f(a)$ and $g(a)$."),
          D((op === "-" ? fa.add(ga) : op === "*" ? fa.add(ga) : fa.mul(ga)).toString(), "concept-misread", "Check which operation the notation asks for."),
        ];
        return {
          prompt: `Let $f(x) = ${f.toTex()}$ and $g(x) = ${g.toTex()}$.\n\nFind $${OP_TEX[op]}(${a})$.${op === "/" ? " Give an exact fraction in lowest terms if it is not a whole number." : ""}`,
          answer: spec,
          answerDisplay: `${OP_TEX[op]}(${a}) = ${res.toTex()}`,
          inputHint: op === "/" ? "A whole number or fraction, e.g. -3/4" : "A whole number",
          hints: [
            `Evaluate each function at $x = ${a}$ separately: find $f(${a})$ and $g(${a})$.`,
            `Then ${op === "+" ? "add" : op === "-" ? "subtract" : op === "*" ? "multiply" : "divide"} the two results: $f(${a}) ${op === "*" ? "\\cdot" : op === "/" ? "\\div" : op} g(${a})$.`,
            `$f(${a}) = ${num(fa)}$ and $g(${a}) = ${num(ga)}$.`,
          ],
          solution: [
            { text: `Find $f(${a})$.`, math: `f(${a}) = ${num(fa)}` },
            { text: `Find $g(${a})$.`, math: `g(${a}) = ${num(ga)}` },
            { text: `Apply the operation to the two outputs.`, math: `${OP_TEX[op]}(${a}) = ${op === "/" ? `\\frac{${num(fa)}}{${num(ga)}}` : `${num(fa)} ${op === "*" ? "\\cdot" : op} ${ga.sign() < 0 ? `\\left(${num(ga)}\\right)` : num(ga)}`} = ${res.toTex()}` },
          ],
          distractors: safe(spec, ds),
          misconceptions: ["concept-misread", "order-of-operations", "sign-error"],
          params: { f: f.c.map((c) => c.toNumber()), g: g.c.map((c) => c.toNumber()), op, mode, a },
        };
      }

      /* ---------------- quotient: expression + domain ---------------- */
      const zeros: Frac[] = [];
      if (g.degree() === 1) zeros.push(g.coeff(0).neg().div(g.coeff(1)));
      else if (g.degree() === 2) {
        // g = k(x - p1)(x - p2) built above with integer zeros: find them by testing integers.
        for (let t = -12; t <= 12; t++) if (g.evalFrac(t).isZero()) zeros.push(frac(t));
        if (zeros.length !== 2) continue;
      } else continue;
      if (!cancelled && zeros.some((z) => f.evalFrac(z).isZero())) continue; // would cancel unexpectedly
      const domainRoots = zeros;
      const domainIv = allExcept(domainRoots);
      const domAnswer = intervalAnswer(domainIv, { notation: "interval" });
      const domTex = ivTex(domainIv);
      const exprNum = simplified ? simplified.n : f;
      const exprDen = simplified ? simplified.d : g;
      const exprPlain = `(${polyPlain(exprNum.high())})/(${polyPlain(exprDen.high())})`;
      const exprTex = `\\frac{${exprNum.toTex()}}{${exprDen.toTex()}}`;
      const exprSpec: Extract<AnswerSpec, { kind: "expression" }> = {
        kind: "expression",
        expr: exprPlain,
        variables: ["x"],
        labels: ["f/g", "(f/g)(x)", "y"],
        ...(cancelled !== null ? { mustBeDefinedAt: [cancelled] } : {}),
      };
      const answer: AnswerSpec = {
        kind: "composite",
        parts: [
          { id: "expr", label: cancelled !== null ? "$\\left(\\frac{f}{g}\\right)(x)$, simplified" : "$\\left(\\frac{f}{g}\\right)(x)$", answer: exprSpec, inputHint: "A fraction, e.g. (x+3)/(x-2)" },
          { id: "domain", label: "Domain (interval notation)", answer: domAnswer, inputHint: "e.g. (-inf, 2) U (2, inf)" },
        ],
      };
      const restrict = exceptTex(domainRoots);
      return {
        prompt: `Let $f(x) = ${f.toTex()}$ and $g(x) = ${g.toTex()}$.\n\nFind $\\left(\\frac{f}{g}\\right)(x)$${cancelled !== null ? ", simplified as much as possible," : ""} and state its domain in interval notation.`,
        answer,
        answerDisplay: `\\left(\\frac{f}{g}\\right)(x) = ${exprTex},\\quad \\text{domain: } ${domTex}`,
        hints: [
          "$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$. The denominator can never be $0$, and that rule comes from the ORIGINAL $g(x)$.",
          cancelled !== null
            ? "Factor both polynomials. A common factor cancels in the expression, but the value that makes it zero is STILL excluded from the domain."
            : g.degree() === 2
              ? "Factor $g(x)$ and set it equal to zero to find every excluded value."
              : "Set $g(x) = 0$ and solve; that value is excluded.",
          `Excluded values: ${restrict.replace(/\\ne/g, "\\neq").split(",\\ ").map((s) => `$${s}$`).join(", ")}.`,
        ],
        solution: [
          { text: "Write the quotient.", math: `\\left(\\frac{f}{g}\\right)(x) = \\frac{${f.toTex()}}{${g.toTex()}}` },
          ...(cancelled !== null
            ? [
                { text: "Factor numerator and denominator, then cancel the common factor.", math: `\\frac{(x ${cancelled < 0 ? "+" : "-"} ${Math.abs(cancelled)})\\left(${exprNum.toTex()}\\right)}{(x ${cancelled < 0 ? "+" : "-"} ${Math.abs(cancelled)})\\left(${exprDen.toTex()}\\right)} = ${exprTex}` },
              ]
            : []),
          { text: "Find the values that make the ORIGINAL denominator $g(x)$ equal to zero.", math: `g(x) = 0 \\;\\Rightarrow\\; ${restrict}` },
          ...(cancelled !== null ? [{ text: `Even though $(x ${cancelled < 0 ? "+" : "-"} ${Math.abs(cancelled)})$ cancelled, $x = ${cancelled}$ is still NOT in the domain because $g(${cancelled}) = 0$.` }] : []),
          { text: "Write the domain in interval notation: every real number except the excluded value(s).", math: domTex },
        ],
        misconceptions: ["domain-restriction", "sign-error"],
        params: { f: f.c.map((c) => c.toNumber()), g: g.c.map((c) => c.toNumber()), op, mode, zeros: zeros.map((z) => z.toNumber()), cancelled },
      };
    }
    throw new Error("function operations: could not generate");
  },
  verify(q) {
    const p = q.params as { f: number[]; g: number[]; op: OpKey; mode: string; a?: number; zeros?: number[]; cancelled?: number | null };
    const fx = (x: number) => p.f.reduce((acc, c, i) => acc + c * x ** i, 0);
    const gx = (x: number) => p.g.reduce((acc, c, i) => acc + c * x ** i, 0);
    const apply = (x: number) => (p.op === "+" ? fx(x) + gx(x) : p.op === "-" ? fx(x) - gx(x) : p.op === "*" ? fx(x) * gx(x) : fx(x) / gx(x));
    const problems: string[] = [];
    const xs = [-6.3, -3.7, -1.9, -0.45, 0.35, 1.45, 2.6, 4.2, 7.1];
    if (q.answer.kind === "expression") {
      for (const x of xs) if (!close(ev(q.answer.expr, { x }), apply(x), 1e-9)) problems.push(`expression differs at x=${x}`);
    } else if (q.answer.kind === "numeric") {
      if (!close(q.answer.value, apply(p.a!), 1e-9)) problems.push("numeric answer differs from f op g at a");
    } else if (q.answer.kind === "composite") {
      const [e, d] = q.answer.parts;
      if (e?.answer.kind !== "expression" || d?.answer.kind !== "interval") return ["composite shape"];
      const expr = e.answer.expr;
      for (const x of xs) if (!close(ev(expr, { x }), fx(x) / gx(x), 1e-9)) problems.push(`quotient differs at x=${x}`);
      const parts = d.answer.parts;
      for (const x of [...xs, ...(p.zeros ?? [])]) {
        const defined = Math.abs(gx(x)) > 1e-9;
        if (inParts(parts, x) !== defined) problems.push(`domain wrong at x=${x}`);
      }
      if (p.cancelled !== null && p.cancelled !== undefined && inParts(parts, p.cancelled)) problems.push("cancelled value must be excluded from the domain");
    }
    return problems;
  },
};

export const FUNCTION_OPERATIONS = [functionOperations];
