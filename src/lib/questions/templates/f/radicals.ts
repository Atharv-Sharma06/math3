import { frac, gcd } from "@/lib/math/frac";
import { radicalPlain, radicalTex, simplifySqrt } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, GeoElement, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, withRetry } from "../u2/helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "f.radicals";

const isSquareFree = (n: number) => simplifySqrt(n).outside === 1;
const isPerfectSquare = (n: number) => Number.isInteger(Math.sqrt(n));

/** Numeric answer for an exact radical expression (plain-text exact form). */
function radicalAnswer(valueFn: string, display: string) {
  const v = evaluate(parseExpression(valueFn, [])) as number;
  return { kind: "numeric" as const, value: v, exact: valueFn, display, requireExact: true, form: "simplified-radical" as const };
}

function distractorsFor(answerValue: number, cands: [string, MisconceptionId, string][]): Distractor[] {
  const out: Distractor[] = [];
  const seen = new Set<string>([answerValue.toFixed(9)]);
  for (const [value, m, fb] of cands) {
    let v: number;
    try {
      v = evaluate(parseExpression(value, [])) as number;
    } catch {
      continue;
    }
    if (!Number.isFinite(v) || seen.has(v.toFixed(9))) continue;
    seen.add(v.toFixed(9));
    out.push({ value, misconception: m, feedback: fb });
  }
  return out.slice(0, 3);
}

/* ------------------------------------------------------------------ */

export const simplifyRadicals: QuestionTemplate = {
  id: `${SKILL}.simplify`,
  skillId: SKILL,
  title: "Simplify radicals",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["radical"],
  calculator: "none",
  seconds: 75,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let promptTex: string;
      let plain: string;
      let display: string;
      let steps: { text: string; math?: string }[];
      let cands: [string, MisconceptionId, string][] = [];
      if (difficulty === 1) {
        const k = rng.int(2, 6);
        const m = rng.pick([2, 3, 5, 6, 7]);
        const n = k * k * m;
        promptTex = `\\sqrt{${n}}`;
        plain = radicalPlain(1, n);
        display = radicalTex(1, n);
        steps = [
          { text: `Find the largest perfect square that divides $${n}$: $${k * k}$.`, math: `${n} = ${k * k}\\cdot ${m}` },
          { text: "Take the square root of the perfect square and leave the rest under the radical.", math: `\\sqrt{${k * k}}\\sqrt{${m}} = ${display}` },
        ];
        cands = [
          [`${k * k}*sqrt(${m})`, "concept-misread", "Take the SQUARE ROOT of the perfect-square factor: $\\sqrt{" + k * k + "} = " + k + "$."],
          [`${k}+sqrt(${m})`, "arithmetic", "$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ is a PRODUCT, not a sum."],
          [`${m}*sqrt(${k})`, "arithmetic", "The root of the perfect square comes OUTSIDE; the remaining factor stays inside."],
        ];
      } else if (difficulty === 2) {
        const f = rng.pick([4, 9, 16, 25, 36, 49]);
        const m = rng.pick([2, 3, 5, 6, 7, 10, 11]);
        const k = Math.sqrt(f);
        const n = f * m * rng.pick([1, 1, 2]);
        const s = simplifySqrt(n);
        if (s.inside === 1) throw new Retry();
        promptTex = `\\sqrt{${n}}`;
        plain = radicalPlain(1, n);
        display = radicalTex(1, n);
        steps = [
          { text: `Factor out the largest perfect square: $${n} = ${s.outside * s.outside}\\cdot ${s.inside}$.` },
          { text: "Split the root and simplify.", math: `\\sqrt{${s.outside * s.outside}}\\sqrt{${s.inside}} = ${display}` },
        ];
        cands = [
          [`${s.outside * s.outside}*sqrt(${s.inside})`, "concept-misread", "Take the square root of the perfect square factor."],
          [`${s.outside}*${s.inside}`, "arithmetic", "The radical factor stays under the radical sign."],
        ];
        void k;
      } else if (difficulty === 3) {
        const c = rng.int(2, 6);
        const k = rng.int(2, 5);
        const m = rng.pick([2, 3, 5, 6, 7]);
        const n = k * k * m;
        promptTex = `${c}\\sqrt{${n}}`;
        plain = radicalPlain(c, n);
        display = radicalTex(c, n);
        steps = [
          { text: `Simplify the radical: $\\sqrt{${n}} = ${k}\\sqrt{${m}}$.` },
          { text: "Multiply the outside numbers together.", math: `${c}\\cdot ${k}\\sqrt{${m}} = ${display}` },
        ];
        cands = [
          [`${c}*sqrt(${m})`, "arithmetic", "Don't drop the number that comes out of the radical: multiply it by the coefficient."],
          [`${c + k}*sqrt(${m})`, "arithmetic", "Multiply the outside numbers; do not add them."],
        ];
      } else if (difficulty === 4) {
        const kind = rng.pick(["prod", "sum"]);
        if (kind === "prod") {
          const a = rng.pick([2, 3, 5, 6, 7, 10, 12, 14, 15]);
          const b = rng.pick([3, 5, 6, 8, 10, 12, 14, 18]);
          if (a === b) throw new Retry();
          const n = a * b;
          const s = simplifySqrt(n);
          if (s.outside === 1 || s.inside === 1) throw new Retry();
          promptTex = `\\sqrt{${a}}\\cdot\\sqrt{${b}}`;
          plain = radicalPlain(1, n);
          display = radicalTex(1, n);
          steps = [
            { text: "Multiply under one radical.", math: `\\sqrt{${a}\\cdot ${b}} = \\sqrt{${n}}` },
            { text: "Simplify the result.", math: display },
          ];
          cands = [
            [`sqrt(${n})`, "concept-misread", "Simplify: $" + n + "$ has a perfect-square factor."],
            [`sqrt(${a + b})`, "arithmetic", "When MULTIPLYING radicals, multiply the radicands; do not add them."],
          ];
        } else {
          const m = rng.pick([2, 3, 5]);
          const k1 = rng.int(2, 4);
          const k2 = rng.int(2, 3);
          const c1 = rng.int(1, 4);
          const c2 = rng.int(1, 4);
          promptTex = `${c1}\\sqrt{${k1 * k1 * m}} + ${c2}\\sqrt{${k2 * k2 * m}}`;
          const total = c1 * k1 + c2 * k2;
          plain = radicalPlain(total, m);
          display = radicalTex(total, m);
          steps = [
            { text: "Simplify each radical first so the radicands match.", math: `${c1 * k1}\\sqrt{${m}} + ${c2 * k2}\\sqrt{${m}}` },
            { text: "Add like radicals by adding their coefficients.", math: display },
          ];
          cands = [
            [`${c1 + c2}*sqrt(${k1 * k1 * m + k2 * k2 * m})`, "arithmetic", "You can only combine radicals that have the same radicand AFTER simplifying."],
            [`${c1 * k1 + c2 * k2}*sqrt(${2 * m})`, "arithmetic", "When adding like radicals, the radicand stays the same."],
          ];
        }
      } else {
        // (a + b sqrt m)^2 or (a + sqrt m)(a - sqrt m)-type products
        const a = rng.nonZero(5);
        const b = rng.int(1, 4);
        const m = rng.pick([2, 3, 5, 6, 7]);
        const kind = rng.pick(["sq", "prod"]);
        if (kind === "sq") {
          const re = a * a + b * b * m;
          const im = 2 * a * b;
          promptTex = `\\left(${a} ${b === 1 ? "+ " : `+ ${b}`}\\sqrt{${m}}\\right)^{2}`;
          plain = `${re}${im < 0 ? "-" : "+"}${Math.abs(im)}*sqrt(${m})`;
          display = `${re} ${im < 0 ? "-" : "+"} ${Math.abs(im) === 1 ? "" : Math.abs(im)}\\sqrt{${m}}`;
          steps = [
            { text: "Square the binomial: $(a + b)^2 = a^2 + 2ab + b^2$.", math: `${a * a} ${a < 0 ? "-" : "+"} ${2 * Math.abs(a * b)}\\sqrt{${m}} + ${b * b}\\cdot ${m}` },
            { text: "Use $(\\sqrt{m})^2 = m$ and combine the whole numbers.", math: display },
          ];
          cands = [
            [`${a * a + b * b * m}`, "distribution", "$(a + b)^2$ has a middle term $2ab$; don't drop it."],
            [`${a * a + b * b}+${Math.abs(im)}*sqrt(${m})`, "arithmetic", "$(b\\sqrt{m})^2 = b^2\\cdot m$: the $m$ comes out of the radical."],
          ];
          if (re === 0) throw new Retry();
        } else {
          const c = rng.int(2, 3);
          const re = a * a - b * b * m;
          if (re === 0) throw new Retry();
          promptTex = `\\left(${a} + ${b === 1 ? "" : b}\\sqrt{${m}}\\right)\\left(${a} - ${b === 1 ? "" : b}\\sqrt{${m}}\\right)`;
          plain = `${re}`;
          display = `${re}`;
          steps = [
            { text: "This is a product of conjugates: $(a + b)(a - b) = a^2 - b^2$.", math: `${a * a} - ${b * b}\\cdot ${m}` },
            { text: "The radical terms cancel.", math: display },
          ];
          cands = [
            [`${a * a + b * b * m}`, "sign-error", "Conjugates multiply to a DIFFERENCE of squares: the middle terms cancel and the last term is subtracted."],
            [`${re}+${2 * a * b}*sqrt(${m})`, "distribution", "The two middle products cancel each other out."],
          ];
          void c;
        }
      }
      const answer = radicalAnswer(plain, display);
      return {
        prompt: `Simplify completely. Write your answer as an exact value (no decimals).\n\n$$${promptTex}$$`,
        answer,
        answerDisplay: display,
        inputHint: "Type like 6sqrt(2) or 7 + 4sqrt(3)",
        hints: [
          difficulty === 5 ? "Expand first, then use $(\\sqrt{m})^2 = m$." : "Look for the largest perfect-square factor of the radicand.",
          "$\\sqrt{ab} = \\sqrt{a}\\cdot\\sqrt{b}$. The root of the perfect square comes out front.",
          `The simplified form is $${display}$.`.replace(/The simplified form is .*/, "Keep the answer exact: do not use a decimal approximation."),
        ],
        solution: steps,
        distractors: distractorsFor(answer.value, cands),
        misconceptions: ["arithmetic", "distribution"],
        params: { plain },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // Re-evaluate the prompt's expression independently.
    const m = /\$\$(.*)\$\$/s.exec(q.prompt)![1]!;
    const js = m
      .replace(/\\left|\\right/g, "")
      .replace(/\\sqrt\{(\d+)\}/g, "sqrt($1)")
      .replace(/\\cdot/g, "*")
      .replace(/\)\(/g, ")*(")
      .replace(/(\d)\s*sqrt/g, "$1*sqrt")
      .replace(/\)\^\{2\}/g, ")^2")
      .replace(/\(([^()]*)\)\^2/g, "($1)^2");
    const v = evaluate(parseExpression(js, [])) as number;
    const ok = Math.abs(v - q.answer.value) < 1e-9 * Math.max(1, Math.abs(v)) && p.plain.length > 0;
    return ok ? [] : [`re-evaluating "${js}" gives ${v}, answer ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const rationalize: QuestionTemplate = {
  id: `${SKILL}.rationalize`,
  skillId: SKILL,
  title: "Rationalize the denominator",
  difficulties: [2, 3, 4, 5],
  formats: ["radical"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let promptTex: string;
      let plain: string;
      let display: string;
      let steps: { text: string; math?: string }[];
      let cands: [string, MisconceptionId, string][] = [];
      let origPlain: string;
      if (difficulty === 2) {
        const a = rng.int(1, 9);
        const b = rng.pick([2, 3, 5, 6, 7, 10]);
        promptTex = `\\dfrac{${a}}{\\sqrt{${b}}}`;
        origPlain = `${a}/sqrt(${b})`;
        const g = gcd(a, b);
        if (g !== 1) throw new Retry(); // keep a/b already in lowest terms so the printed answer is fully simplified
        plain = `(${a}*sqrt(${b}))/${b}`;
        display = `\\dfrac{${a}\\sqrt{${b}}}{${b}}`;
        void g;
        steps = [
          { text: "Multiply the top and bottom by $\\sqrt{" + b + "}$ so the denominator becomes a whole number.", math: `\\dfrac{${a}}{\\sqrt{${b}}}\\cdot\\dfrac{\\sqrt{${b}}}{\\sqrt{${b}}} = \\dfrac{${a}\\sqrt{${b}}}{${b}}` },
          { text: "The denominator is now rational: $\\sqrt{" + b + "}\\cdot\\sqrt{" + b + "} = " + b + "$." },
        ];
        cands = [
          [`${a}*sqrt(${b})`, "fraction-arithmetic", "You must divide by the new denominator as well: multiplying by $\\sqrt{b}/\\sqrt{b}$ makes the denominator $b$."],
          [`(${a}*sqrt(${b}))/sqrt(${b})`, "concept-misread", "That still has a radical in the denominator."],
        ];
      } else if (difficulty === 3) {
        const a = rng.int(2, 9);
        const c = rng.int(2, 5);
        const b = rng.pick([2, 3, 5, 7]);
        if (gcd(a, c * b) !== 1) throw new Retry(); // the answer a*sqrt(b)/(c*b) must already be in lowest terms
        promptTex = `\\dfrac{${a}}{${c}\\sqrt{${b}}}`;
        origPlain = `${a}/(${c}*sqrt(${b}))`;
        plain = `(${a}*sqrt(${b}))/${c * b}`;
        display = `\\dfrac{${a}\\sqrt{${b}}}{${c * b}}`;
        steps = [
          { text: "Multiply top and bottom by $\\sqrt{" + b + "}$ (only the radical needs to go).", math: `\\dfrac{${a}\\sqrt{${b}}}{${c}\\cdot ${b}}` },
          { text: "Simplify.", math: display },
        ];
        cands = [
          [`(${a}*sqrt(${b}))/${b}`, "arithmetic", "Don't forget the coefficient $" + c + "$ in the denominator."],
          [`(${a}*sqrt(${b}))/${c}`, "arithmetic", "$\\sqrt{" + b + "}\\cdot\\sqrt{" + b + "} = " + b + "$ also multiplies into the denominator."],
        ];
      } else if (difficulty === 4) {
        const a = rng.int(2, 9);
        const b = rng.int(1, 5);
        const c = rng.pick([2, 3, 5, 6, 7]);
        const sgn = rng.pick([1, -1]);
        const den = b * b - c;
        if (den <= 1 || gcd(a, den) !== 1) throw new Retry(); // positive denominator, nothing left to cancel
        promptTex = `\\dfrac{${a}}{${b} ${sgn > 0 ? "+" : "-"} \\sqrt{${c}}}`;
        origPlain = `${a}/(${b}${sgn > 0 ? "+" : "-"}sqrt(${c}))`;
        plain = `(${a}*(${b}${sgn > 0 ? "-" : "+"}sqrt(${c})))/${den}`;
        display = `\\dfrac{${a}\\left(${b} ${sgn > 0 ? "-" : "+"} \\sqrt{${c}}\\right)}{${den}}`;
        steps = [
          { text: `Multiply top and bottom by the CONJUGATE of the denominator, $${b} ${sgn > 0 ? "-" : "+"} \\sqrt{${c}}$.`, math: `\\dfrac{${a}\\left(${b} ${sgn > 0 ? "-" : "+"} \\sqrt{${c}}\\right)}{(${b} ${sgn > 0 ? "+" : "-"} \\sqrt{${c}})(${b} ${sgn > 0 ? "-" : "+"} \\sqrt{${c}})}` },
          { text: "The denominator is a difference of squares: $(a + b)(a - b) = a^2 - b^2$.", math: `${b * b} - ${c} = ${den}` },
          { text: "Write the result (you may distribute the numerator).", math: display },
        ];
        cands = [
          [`(${a}*(${b}${sgn > 0 ? "+" : "-"}sqrt(${c})))/${den}`, "sign-error", "Use the conjugate: CHANGE the sign between the terms of the denominator."],
          [`(${a}*(${b}${sgn > 0 ? "-" : "+"}sqrt(${c})))/${b * b + c}`, "sign-error", "The denominator is $a^2 - b^2$ (a difference), not a sum."],
        ];
      } else {
        const a = rng.pick([2, 3, 5, 6, 7, 10, 11]);
        const b = rng.pick([2, 3, 5, 6, 7, 10, 11].filter((v) => v !== a));
        if (!isSquareFree(a * b)) throw new Retry();
        const den = a - b;
        const D = Math.abs(den);
        const s = den < 0 ? -1 : 1; // keep the denominator positive
        if (gcd(gcd(a + b, 2), D) !== 1) throw new Retry(); // (a+b) + 2*sqrt(ab) over D would still reduce
        const topTex = `${s * (a + b)} ${s < 0 ? "-" : "+"} 2\\sqrt{${a * b}}`;
        const topPlain = `${s * (a + b)}${s < 0 ? "-" : "+"}2*sqrt(${a * b})`;
        promptTex = `\\dfrac{\\sqrt{${a}} + \\sqrt{${b}}}{\\sqrt{${a}} - \\sqrt{${b}}}`;
        origPlain = `(sqrt(${a})+sqrt(${b}))/(sqrt(${a})-sqrt(${b}))`;
        plain = D === 1 ? topPlain : `(${topPlain})/${D}`;
        display = D === 1 ? topTex : `\\dfrac{${topTex}}{${D}}`;
        steps = [
          { text: `Multiply top and bottom by the conjugate $\\sqrt{${a}} + \\sqrt{${b}}$.`, math: `\\dfrac{(\\sqrt{${a}} + \\sqrt{${b}})^{2}}{(\\sqrt{${a}})^{2} - (\\sqrt{${b}})^{2}}` },
          { text: "Expand the top (square of a binomial) and simplify the bottom.", math: `\\dfrac{${a} + 2\\sqrt{${a * b}} + ${b}}{${den}}` },
          ...(s < 0 ? [{ text: "Move the negative sign from the denominator into the numerator." }] : []),
          { text: "Combine the whole numbers on top.", math: display },
        ];
        cands = [
          [`(${s * (a + b)})/${D}`, "distribution", "Squaring the binomial in the numerator has a middle term $2\\sqrt{ab}$."],
          [`(${s * (a + b)}${s < 0 ? "-" : "+"}2*sqrt(${a * b}))/${a + b}`, "sign-error", "The denominator is $a - b$ (difference of squares), not $a + b$."],
        ];
      }
      const answer = radicalAnswer(plain, display);
      const orig = evaluate(parseExpression(origPlain, [])) as number;
      if (Math.abs(orig - answer.value) > 1e-9) throw new Error("rationalize value mismatch");
      return {
        prompt: `Rationalize the denominator and simplify. Give an exact answer.\n\n$$${promptTex}$$`,
        answer,
        answerDisplay: display,
        inputHint: "Type like (3sqrt(2))/2 — no radical may remain in the denominator",
        hints: [
          difficulty >= 4 ? "A denominator with two terms is cleared by multiplying by its conjugate." : "Multiply the numerator and denominator by the radical in the denominator.",
          "Multiply top and bottom by the same thing so the value doesn't change.",
          difficulty >= 4 ? "The conjugate of $a + b$ is $a - b$; the product is $a^2 - b^2$." : "$\\sqrt{b}\\cdot\\sqrt{b} = b$, so the denominator becomes a whole number.",
        ],
        solution: steps,
        distractors: distractorsFor(answer.value, cands),
        misconceptions: ["fraction-arithmetic", "sign-error"],
        params: { orig: origPlain },
      };
    }),
  verify(q) {
    const p = q.params as { orig: string };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = evaluate(parseExpression(p.orig, [])) as number;
    return Math.abs(v - q.answer.value) < 1e-9 ? [] : [`original evaluates to ${v}`];
  },
};

/* ------------------------------------------------------------------ */

export const pythagoreanRadical: QuestionTemplate = {
  id: `${SKILL}.right-triangle`,
  skillId: SKILL,
  title: "Missing side of a right triangle in simplest radical form",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["radical", "geometry"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      if (difficulty === 5) {
        // Space diagonal of a box
        const l = rng.int(1, 6);
        const w = rng.int(1, 6);
        const h = rng.int(1, 6);
        const n = l * l + w * w + h * h;
        if (isPerfectSquare(n) || simplifySqrt(n).outside === 1) throw new Retry();
        const plain = radicalPlain(1, n);
        const display = radicalTex(1, n);
        return {
          prompt: `A rectangular box measures ${l} cm by ${w} cm by ${h} cm. Find the length of its space diagonal (the longest segment from one corner to the opposite corner). Give an exact answer in simplest radical form.`,
          diagram: { type: "solid", solid: "rect-prism", labels: { l: `${l} cm`, w: `${w} cm`, h: `${h} cm` } },
          answer: { ...radicalAnswer(plain, display), unit: "cm" },
          answerDisplay: `${display}\\text{ cm}`,
          inputHint: "Type like 3sqrt(2)",
          hints: [
            "The space diagonal satisfies $d^2 = l^2 + w^2 + h^2$ (Pythagorean theorem used twice).",
            `$d^2 = ${l}^2 + ${w}^2 + ${h}^2 = ${n}$.`,
            "Simplify $\\sqrt{" + n + "}$ by pulling out perfect-square factors.",
          ],
          solution: [
            { text: "Use the three-dimensional Pythagorean theorem.", math: `d^{2} = ${l}^{2} + ${w}^{2} + ${h}^{2} = ${n}` },
            { text: "Take the square root and simplify.", math: `d = \\sqrt{${n}} = ${display}` },
          ],
          distractors: distractorsFor(Math.sqrt(n), [
            [`sqrt(${n})`, "concept-misread", "Simplify the radical: pull out the perfect-square factor."],
            [`${l + w + h}`, "formula-confusion", "The diagonal is not the sum of the edges: use $d^2 = l^2 + w^2 + h^2$."],
          ]),
          misconceptions: ["formula-confusion", "arithmetic"],
          params: { n },
        };
      }
      let a: number;
      let b: number;
      let c2: number;
      let findLeg = false;
      if (difficulty === 1) {
        a = rng.int(1, 12);
        b = a;
        c2 = a * a + b * b;
      } else if (difficulty === 2 || difficulty === 3) {
        a = rng.int(1, 8);
        b = rng.int(2, 9);
        c2 = a * a + b * b;
        if (isPerfectSquare(c2)) throw new Retry();
        if (difficulty === 2 && simplifySqrt(c2).outside === 1) throw new Retry();
        if (difficulty === 3 && simplifySqrt(c2).outside !== 1) throw new Retry();
      } else {
        // Given hypotenuse and a leg, find the other leg.
        findLeg = true;
        const leg = rng.int(1, 7);
        const hyp = rng.int(leg + 1, 12);
        a = leg;
        b = hyp;
        c2 = hyp * hyp - leg * leg;
        if (isPerfectSquare(c2) || simplifySqrt(c2).outside === 1) throw new Retry();
      }
      if (c2 <= 0) throw new Retry();
      const plain = radicalPlain(1, c2);
      const display = radicalTex(1, c2);
      // Triangle drawing: right angle at bottom-left.
      const legA = findLeg ? a : a;
      const legB = findLeg ? Math.sqrt(c2) : b;
      const scale = 170 / Math.max(legA, legB);
      const wPx = Math.max(30, legA * scale);
      const hPx = Math.max(30, legB * scale);
      const O: [number, number] = [50, 20 + hPx];
      const X: [number, number] = [50 + wPx, 20 + hPx];
      const Y: [number, number] = [50, 20];
      const els: GeoElement[] = [
        { kind: "polygon", points: [O, X, Y], fill: true, tone: "accent" },
        { kind: "angle", vertex: O, from: X, to: Y, right: true },
        { kind: "label", at: [50 + wPx / 2, O[1] + 18], text: `${legA}` },
        { kind: "label", at: [26, 20 + hPx / 2], text: findLeg ? "?" : `${legB}` },
        { kind: "label", at: [50 + wPx / 2 + 14, 20 + hPx / 2 - 12], text: findLeg ? `${b}` : "?" },
      ];
      return {
        prompt: findLeg
          ? "Find the length of the missing leg of the right triangle. Give an exact answer in simplest radical form."
          : "Find the length of the hypotenuse of the right triangle. Give an exact answer in simplest radical form.",
        diagram: { type: "geometry", width: 300, height: Math.round(hPx + 60), elements: els },
        answer: radicalAnswer(plain, display),
        answerDisplay: display,
        inputHint: "Type like 2sqrt(5)",
        hints: [
          findLeg ? "Use $a^2 + b^2 = c^2$ with $c$ the hypotenuse (the longest side, opposite the right angle)." : "Use $a^2 + b^2 = c^2$.",
          findLeg ? `$${a}^2 + x^2 = ${b}^2$, so $x^2 = ${b * b} - ${a * a} = ${c2}$.` : `$c^2 = ${legA}^2 + ${legB}^2 = ${c2}$.`,
          `Simplify $\\sqrt{${c2}}$ by pulling out any perfect-square factor.`,
        ],
        solution: [
          { text: findLeg ? "Substitute into $a^2 + b^2 = c^2$ and solve for the missing leg squared." : "Substitute the legs into $a^2 + b^2 = c^2$.", math: findLeg ? `${a}^{2} + x^{2} = ${b}^{2} \\;\\Rightarrow\\; x^{2} = ${c2}` : `c^{2} = ${legA}^{2} + ${legB}^{2} = ${c2}` },
          { text: simplifySqrt(c2).outside === 1 ? "Take the positive square root. It is already in simplest radical form." : "Take the positive square root and simplify.", math: simplifySqrt(c2).outside === 1 ? `${findLeg ? "x" : "c"} = \\sqrt{${c2}}` : `${findLeg ? "x" : "c"} = \\sqrt{${c2}} = ${display}` },
        ],
        distractors: distractorsFor(Math.sqrt(c2), [
          [`sqrt(${c2})`, "concept-misread", "Simplify the radical completely."],
          findLeg ? [`sqrt(${b * b + a * a})`, "formula-confusion", "The hypotenuse is the longest side: subtract to find a leg."] : [`${legA + legB}`, "formula-confusion", "The hypotenuse is not the sum of the legs: use $c^2 = a^2 + b^2$."],
        ]),
        misconceptions: ["formula-confusion", "arithmetic"],
        params: { c2 },
      };
    }),
  verify(q) {
    const p = q.params as { c2?: number; n?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = Math.sqrt((p.c2 ?? p.n)!);
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : [`sqrt gives ${want}`];
  },
};

export const RADICALS: QuestionTemplate[] = [simplifyRadicals, rationalize, pythagoreanRadical];
export type { Rng };
void frac;
