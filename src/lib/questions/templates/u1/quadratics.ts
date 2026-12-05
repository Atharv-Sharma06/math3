/** u1.quadratic-solve and u1.quadratic-features. */
import { Frac, frac, gcd } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { factorTex, num, plain, polyTex, radicalPlain, radicalTex, simplifySqrt } from "@/lib/math/tex";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, P, ev, plusKTex, ptPlain, ptTex, safe, vertexPlain, vertexTex } from "./util";

const QS = "u1.quadratic-solve";
const QF = "u1.quadratic-features";

const isSquare = (n: number) => n >= 0 && Number.isInteger(Math.sqrt(n));

function setAnswer(values: Frac[]): Extract<AnswerSpec, { kind: "set" }> {
  const uniq: Frac[] = [];
  for (const v of values) if (!uniq.some((u) => u.equals(v))) uniq.push(v);
  return { kind: "set", values: uniq.map((v) => v.toNumber()), exact: uniq.map((v) => v.toString()), requireExact: true };
}

const setTexOf = (vals: Frac[]): string => {
  const uniq: Frac[] = [];
  for (const v of vals) if (!uniq.some((u) => u.equals(v))) uniq.push(v);
  return `x = ${uniq.map((v) => num(v)).join(",\\; x = ")}`;
};

/** Factored form tex: a(x - r1)(x - r2), with (x - r)^2 for a double root. */
function factoredTex(lead: Frac, roots: Frac[]): string {
  const f = (r: Frac) => factorTex(r);
  let body: string;
  if (roots.length === 2 && roots[0]!.equals(roots[1]!)) body = `${f(roots[0]!)}^{2}`;
  else body = roots.map(f).join("");
  // A fractional root contributes a factor (d x - n) that already carries its denominator d,
  // so only the part of the leading coefficient not absorbed by those factors is written in front.
  const absorbed = roots.reduce((acc, r) => (r.isInteger() ? acc : acc * r.d), 1);
  const rest = lead.div(frac(absorbed));
  const l = rest.equals(1) ? "" : rest.equals(-1) ? "-" : num(rest);
  return `${l}${body}`;
}

/** Numeric value of the displayed factored form at x (mirrors factoredTex exactly, so verify() can catch a wrong leading factor). */
function factoredValue(lead: Frac, roots: Frac[], x: number): number {
  const absorbed = roots.reduce((acc, r) => (r.isInteger() ? acc : acc * r.d), 1);
  const rest = lead.div(frac(absorbed)).toNumber();
  return roots.reduce((acc, r) => acc * (r.isInteger() ? x - r.toNumber() : r.d * x - r.n), rest);
}

/* ------------------------------------------------------------------ */

export const qsFactoring: QuestionTemplate = {
  id: `${QS}.factoring`,
  skillId: QS,
  title: "Solve a quadratic by factoring",
  difficulties: [1, 2, 3, 4],
  formats: ["set"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    let roots: Frac[];
    let lead = frac(1);
    if (difficulty <= 2) {
      const r1 = rng.nonZero(9);
      let r2 = rng.nonZero(9);
      if (difficulty === 1 || !rng.chance(0.2)) while (r2 === r1 || (difficulty === 2 && r2 === -r1)) r2 = rng.nonZero(9);
      else r2 = r1;
      roots = [frac(r1), frac(r2)];
    } else if (difficulty === 3) {
      const r1 = rng.nonZero(8);
      let r2 = rng.nonZero(8);
      while (r2 === r1) r2 = rng.nonZero(8);
      roots = [frac(r1), frac(r2)];
      lead = frac(rng.pick([2, 3, 4, 5, 6, -2, -3, -5]));
    } else {
      const q1 = rng.pick([2, 3, 4, 5]);
      const q2 = rng.pick([1, 2, 3, 4]);
      let s1 = rng.nonZero(9);
      let s2 = rng.nonZero(9);
      while (gcd(s1, q1) !== 1) s1 = rng.nonZero(9);
      while (gcd(s2, q2) !== 1 || frac(s1, q1).equals(frac(s2, q2))) s2 = rng.nonZero(9);
      roots = [frac(s1, q1), frac(s2, q2)];
      lead = frac(q1 * q2);
      if (rng.chance(0.3)) lead = lead.neg();
    }
    const poly = Poly.fromRoots(roots, lead);
    const high = poly.high();
    const distinct = roots.length === 2 && !roots[0]!.equals(roots[1]!);
    // Level 2 moves the constant to the right side so the zero-product property is not obvious.
    const moveConst = difficulty === 2 && poly.coeff(0).n !== 0;
    const eqTex = moveConst ? `${polyTex([...high.slice(0, -1), 0])} = ${num(poly.coeff(0).neg())}` : `${poly.toTex()} = 0`;
    const factored = factoredTex(lead, roots);
    const zero = roots.map((r) => `${factorTex(r)} = 0`).join(",\\;");
    const answer = setAnswer(roots);
    const negRoots = roots.map((r) => r.neg());
    const ds = [
      D(negRoots.map(String).join(", "), "sign-error", "Each factor $(x - r) = 0$ gives $x = +r$. Watch the sign when you move the number to the other side."),
      D(String(roots[0]), "missed-solution", "A quadratic can have two solutions. Set EACH factor equal to zero."),
    ];
    if (moveConst) {
      const rhs = poly.coeff(0).neg();
      const b = poly.coeff(1);
      ds.push(D([rhs, rhs.sub(b)].map(String).join(", "), "concept-misread", "The zero-product property only works when one side equals ZERO. Move everything to one side first."));
    }
    if (difficulty === 4) ds.push(D(roots.map((r) => frac(r.d, r.n).toString()).join(", "), "fraction-arithmetic", "For a factor $(px - q)$ the root is $q/p$ — not $p/q$."));
    return {
      prompt: `Solve by factoring: $${eqTex}$`,
      answer: { ...answer, display: setTexOf(roots) },
      answerDisplay: setTexOf(roots),
      inputHint: "List the solutions, e.g. 3, -5/2 (or 'no solution')",
      hints: [
        moveConst ? "Get all terms on one side so the other side is $0$." : lead.n !== 1 && difficulty === 3 ? "Look for a greatest common factor first." : "Write the quadratic as a product of two factors equal to zero.",
        "Factor the trinomial, then use the zero-product property: if $AB = 0$ then $A = 0$ or $B = 0$.",
        `Factored: $${factored} = 0$. Now set each factor equal to $0$.`,
      ],
      solution: [
        ...(moveConst ? [{ text: "Move every term to the left side so the right side is $0$.", math: `${poly.toTex()} = 0` }] : []),
        { text: difficulty === 3 ? "Factor out the GCF, then factor the trinomial." : "Factor the quadratic.", math: `${factored} = 0` },
        { text: "Set each factor equal to zero (zero-product property).", math: zero },
        { text: distinct ? "Solve each linear equation." : "Both factors give the same solution (a double root).", math: setTexOf(roots) },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["sign-error", "missed-solution", "factoring-error"],
      params: { coef: poly.c.map((c) => c.toNumber()), factoredAt: [0, 1, 2, 3].map((x) => factoredValue(lead, roots, x)) },
    };
  },
  verify(q) {
    const p = q.params as { coef: number[]; factoredAt: number[] };
    if (q.answer.kind !== "set") return ["not a set"];
    const out: string[] = [];
    // The factored form shown in the hint and solution must expand to the given quadratic.
    p.factoredAt.forEach((fv, x) => {
      const pv = p.coef.reduce((acc, c, i) => acc + c * x ** i, 0);
      if (Math.abs(fv - pv) > 1e-7) out.push(`factored form at x=${x} is ${fv}, expected ${pv}`);
    });
    for (const r of q.answer.values) {
      if (typeof r !== "number") continue;
      const v = p.coef.reduce((acc, c, i) => acc + c * r ** i, 0);
      if (Math.abs(v) > 1e-7) out.push(`root ${r} gives ${v}`);
    }
    const [c, b, a] = [p.coef[0]!, p.coef[1]!, p.coef[2]!];
    const disc = b * b - 4 * a * c;
    const expected = Math.abs(disc) < 1e-9 ? 1 : 2;
    if (q.answer.values.length !== expected) out.push("wrong number of distinct roots");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const qsRoots: QuestionTemplate = {
  id: `${QS}.square-roots`,
  skillId: QS,
  title: "Solve by taking square roots",
  difficulties: [1, 2, 3],
  formats: ["set", "radical"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const nonSq = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 18, 20, 24, 28, 45, 50];
    const perfect = difficulty === 1 || (difficulty === 2 ? rng.chance(0.4) : rng.chance(0.25));
    const k = perfect ? rng.int(2, 12) ** 2 : rng.pick(nonSq);
    const a = difficulty === 1 ? 1 : rng.pick([2, 3, 4, 5, -2, -3, 1]);
    const h = difficulty === 3 ? rng.nonZero(7) : 0;
    const c = difficulty === 1 ? 0 : rng.nonZero(15);
    const d = a * k + c;
    const sq = simplifySqrt(k);
    const rootsExact: string[] = isSquare(k)
      ? [`${h + Math.sqrt(k)}`, `${h - Math.sqrt(k)}`]
      : [`${h}+${radicalPlain(1, k)}`, `${h}-${radicalPlain(1, k)}`];
    const rootsNum = [h + Math.sqrt(k), h - Math.sqrt(k)];
    const lhsTex = difficulty === 3 ? vertexTex(a, h, c) : polyTex([a, 0, c]);
    const rhsTex = `${d}`;
    const pmTex = isSquare(k) ? `${Math.sqrt(k)}` : radicalTex(1, k);
    // A perfect-square root collapses to two plain numbers (x = -5, x = 1), not "-2 \pm 3".
    const disp = h === 0 ? `x = \\pm ${pmTex}` : isSquare(k) ? `x = ${h - Math.sqrt(k)},\\; x = ${h + Math.sqrt(k)}` : `x = ${h} \\pm ${pmTex}`;
    const answer: Extract<AnswerSpec, { kind: "set" }> = { kind: "set", values: rootsNum, exact: rootsExact, requireExact: true, display: disp };
    const isoStep = difficulty === 1 ? [] : [{ text: `Isolate the squared part: ${c < 0 ? `add $${-c}$` : `subtract $${c}$`} on both sides${a === 1 ? "" : ` and divide by $${a}$`}.`, math: `${difficulty === 3 ? `\\left(${h === 0 ? "x" : `x ${h < 0 ? "+" : "-"} ${Math.abs(h)}`}\\right)` : "x"}^{2} = ${k}` }];
    const ds = [
      D(rootsExact[0]!, "missed-solution", "Taking a square root gives TWO answers: $\\pm$."),
      ...(h !== 0 ? [D(`${-h}+${radicalPlain(1, k)}, ${-h}-${radicalPlain(1, k)}`, "sign-error", "$(x - h)^2$ is centered at $+h$. Undo the shift by ADDING $h$ to both sides.")] : []),
      ...(a !== 1 && d - c > 0 ? [D(`${h}+${radicalPlain(1, d - c)}, ${h}-${radicalPlain(1, d - c)}`, "arithmetic", `Divide by $${a}$ BEFORE taking the square root.`)] : []),
    ];
    return {
      prompt: `Solve by taking square roots. Give exact answers (simplify any radicals).\n\n$${lhsTex} = ${rhsTex}$`,
      answer,
      answerDisplay: disp,
      inputHint: "List both answers, e.g. 3+2sqrt(5), 3-2sqrt(5)",
      hints: [
        "Isolate the squared expression first.",
        "Then take the square root of both sides — remember the $\\pm$.",
        isSquare(k)
          ? `The squared part equals $${k}$, a perfect square: $\\sqrt{${k}} = ${Math.sqrt(k)}$.`
          : sq.outside > 1
            ? `The squared part equals $${k}$, and $\\sqrt{${k}} = ${radicalTex(1, k)}$.`
            : `The squared part equals $${k}$, and $\\sqrt{${k}}$ is already simplified.`,
      ],
      solution: [
        ...isoStep,
        { text: "Take the square root of both sides (two cases: $\\pm$).", math: difficulty === 3 ? `x ${h < 0 ? "+" : "-"} ${Math.abs(h)} = \\pm\\sqrt{${k}}` : `x = \\pm\\sqrt{${k}}` },
        { text: `Simplify the radical${sq.outside > 1 && sq.inside > 1 ? ` ($\\sqrt{${k}} = ${radicalTex(1, k)}$)` : ""}${h !== 0 ? " and undo the shift" : ""}.`, math: disp },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["missed-solution", "sign-error"],
      params: { a, h, c, d },
    };
  },
  verify(q) {
    const p = q.params as { a: number; h: number; c: number; d: number };
    if (q.answer.kind !== "set") return ["not set"];
    return q.answer.values.flatMap((r) => (typeof r === "number" && Math.abs(p.a * (r - p.h) ** 2 + p.c - p.d) > 1e-7 ? [`${r} fails`] : []));
  },
};

/* ------------------------------------------------------------------ */

export const qsFormula: QuestionTemplate = {
  id: `${QS}.quadratic-formula`,
  skillId: QS,
  title: "Quadratic formula with radicals",
  difficulties: [3, 4, 5],
  formats: ["set", "radical"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    let a = 1, b = 0, c = 0, disc = 0;
    for (let i = 0; i < 400; i++) {
      a = difficulty === 3 ? 1 : difficulty === 4 ? rng.pick([2, 3, 4, -2, -3]) : rng.pick([1, 1, 2, 3]);
      b = rng.nonZero(10);
      c = rng.nonZero(9);
      disc = b * b - 4 * a * c;
      if (disc > 1 && !isSquare(disc) && disc < 220) break;
    }
    const { outside, inside } = simplifySqrt(disc);
    // x = (-b ± o√m) / (2a), reduced and with a positive denominator.
    let numB = a < 0 ? b : -b;
    let numO = outside;
    let den = Math.abs(2 * a);
    const g = gcd(gcd(Math.abs(numB), numO), den) || 1;
    numB /= g;
    numO /= g;
    den /= g;
    const sqrtTex = numO === 1 ? `\\sqrt{${inside}}` : `${numO}\\sqrt{${inside}}`;
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    const display = den === 1 ? `x = ${numB} \\pm ${sqrtTex}` : numB === 0 ? `x = \\pm\\frac{${sqrtTex}}{${den}}` : `x = \\frac{${numB} \\pm ${sqrtTex}}{${den}}`;
    const exactPlus = `(${-b}+sqrt(${disc}))/${P(2 * a)}`;
    const exactMinus = `(${-b}-sqrt(${disc}))/${P(2 * a)}`;
    const answer: Extract<AnswerSpec, { kind: "set" }> = { kind: "set", values: [x1, x2], exact: [exactPlus, exactMinus], requireExact: true, display };
    // Equation presentation by level.
    let eqTex: string;
    if (difficulty === 3) eqTex = `${polyTex([a, b, c])} = 0`;
    else if (difficulty === 4 || a !== 1) eqTex = `${polyTex([a, b, 0])} = ${-c}`;
    else {
      // Level 5, a = 1: (x + p)(x + q) = r with p + q = b and pq - r = c.
      const p2 = rng.int(-5, 5);
      const q2 = b - p2;
      const r = p2 * q2 - c;
      const f1 = p2 === 0 ? "x" : `(x ${p2 < 0 ? "-" : "+"} ${Math.abs(p2)})`;
      const f2 = q2 === 0 ? "x" : `(x ${q2 < 0 ? "-" : "+"} ${Math.abs(q2)})`;
      eqTex = `${f1}${f2} = ${r}`;
    }
    const ds = [
      D(`${-b}+sqrt(${disc})/${P(2 * a)}, ${-b}-sqrt(${disc})/${P(2 * a)}`, "order-of-operations", "The fraction bar divides the ENTIRE numerator: $\\frac{-b \\pm \\sqrt{D}}{2a}$."),
      D(`(${b}+sqrt(${disc}))/${P(2 * a)}, (${b}-sqrt(${disc}))/${P(2 * a)}`, "sign-error", "The formula starts with $-b$: use the opposite of the middle coefficient."),
      D(exactPlus, "missed-solution", "The $\\pm$ gives TWO solutions."),
      ...(b * b + 4 * a * c > 0 ? [D(`(${-b}+sqrt(${b * b + 4 * a * c}))/${P(2 * a)}, (${-b}-sqrt(${b * b + 4 * a * c}))/${P(2 * a)}`, "sign-error", "The discriminant is $b^2 - 4ac$. Careful with the sign of $-4ac$.")] : []),
    ];
    return {
      prompt: `Solve using the quadratic formula. Give exact answers.\n\n$${eqTex}$`,
      answer,
      answerDisplay: display,
      inputHint: "List both exact answers, e.g. (-4+sqrt(6))/2, (-4-sqrt(6))/2",
      hints: [
        difficulty >= 4 ? "Write the equation in standard form $ax^2 + bx + c = 0$ first and identify $a$, $b$, $c$." : `Identify $a = ${a}$, $b = ${b}$, $c = ${c}$.`,
        `Use $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ with $a = ${a}$, $b = ${b}$, $c = ${c}$.`,
        outside > 1
          ? `The discriminant is $b^2 - 4ac = ${disc}$, and $\\sqrt{${disc}} = ${radicalTex(1, disc)}$.`
          : `The discriminant is $b^2 - 4ac = ${disc}$, and $\\sqrt{${disc}}$ is already simplified.`,
      ],
      solution: [
        { text: "Write in standard form and identify the coefficients.", math: `${polyTex([a, b, c])} = 0 \\quad (a = ${a},\\; b = ${b},\\; c = ${c})` },
        { text: "Compute the discriminant.", math: `b^2 - 4ac = (${b})^2 - 4(${a})(${c}) = ${disc}` },
        {
          text: outside > 1 ? "Substitute into the quadratic formula and simplify the radical." : "Substitute into the quadratic formula.",
          math: outside > 1 ? `x = \\frac{${-b} \\pm \\sqrt{${disc}}}{${2 * a}} = \\frac{${-b} \\pm ${radicalTex(1, disc)}}{${2 * a}}` : `x = \\frac{${-b} \\pm \\sqrt{${disc}}}{${2 * a}}`,
        },
        { text: "Reduce the fraction and write the roots in simplest form.", math: display },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["order-of-operations", "sign-error", "missed-solution"],
      params: { a, b, c },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number };
    if (q.answer.kind !== "set") return ["not set"];
    const out: string[] = [];
    for (const r of q.answer.values) if (typeof r === "number" && Math.abs(p.a * r * r + p.b * r + p.c) > 1e-7) out.push(`${r} is not a root`);
    const [r1, r2] = q.answer.values as number[];
    if (Math.abs(r1! + r2! + p.b / p.a) > 1e-9) out.push("Vieta sum fails");
    if (Math.abs(r1! * r2! - p.c / p.a) > 1e-9) out.push("Vieta product fails");
    return out;
  },
};

/* ------------------------------------------------------------------ */

const PROJECTILES = [
  (h0: number, v0: number) => `A model rocket is launched straight up from a platform ${h0} feet above the ground with an initial velocity of ${v0} feet per second.`,
  (h0: number, v0: number) => `A softball is thrown straight up from a rooftop ${h0} feet high with an initial speed of ${v0} feet per second.`,
  (h0: number, v0: number) => `An arrow is shot straight up from a platform ${h0} feet high at ${v0} feet per second.`,
  (h0: number, v0: number) => `A stunt cannon fires a ball straight up from a ledge ${h0} feet above the ground at ${v0} feet per second.`,
];

export const qsProjectile: QuestionTemplate = {
  id: `${QS}.projectile`,
  skillId: QS,
  title: "Projectile motion",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "optional",
  seconds: 140,
  generate({ rng, difficulty }) {
    const ctx = rng.pick(PROJECTILES);
    if (difficulty === 3) {
      const v0 = rng.pick([32, 48, 64, 80, 96, 112, 128]);
      const ground = rng.chance(0.5);
      const t = ground ? v0 / 16 : v0 / 32;
      const stmt = ctx(0, v0).replace(" from a platform 0 feet above the ground", " from the ground").replace(/ from a rooftop 0 feet high/, " from the ground").replace(/ from a ledge 0 feet above the ground/, " from the ground").replace(/ from a platform 0 feet high/, " from the ground");
      return {
        prompt: `${stmt} Its height in feet after $t$ seconds is $h(t) = -16t^2 + ${v0}t$.\n\n${ground ? "After how many seconds does it land back on the ground?" : "After how many seconds does it reach its maximum height?"}`,
        answer: { kind: "numeric", value: t, exact: plain(frac(Math.round(t * 2), 2)) },
        answerDisplay: `${t}`,
        hints: ground
          ? ["It is on the ground when $h(t) = 0$.", `Factor out the common factor: $-16t(t - ${v0 / 16}) = 0$.`]
          : ["The maximum of a parabola is at its vertex, on the axis of symmetry $t = -\\frac{b}{2a}$.", `Here $a = -16$ and $b = ${v0}$.`],
        solution: ground
          ? [
              { text: "The rocket is on the ground when the height is 0.", math: `-16t^2 + ${v0}t = 0` },
              { text: "Factor out the GCF.", math: `-16t\\left(t - ${v0 / 16}\\right) = 0` },
              { text: "Set each factor to zero: $t = 0$ is the launch; the other is the landing.", math: `t = ${t}` },
            ]
          : [
              { text: "The maximum occurs at the vertex, $t = -\\frac{b}{2a}$.", math: `t = -\\frac{${v0}}{2(-16)}` },
              { text: "Simplify.", math: `t = ${t}` },
            ],
        distractors: safe({ kind: "numeric", value: t }, [
          D(`${ground ? v0 / 32 : v0 / 16}`, "concept-misread", ground ? "That is the time of the maximum height. Landing is when $h = 0$ again." : "That is the landing time. The maximum is halfway (the vertex)."),
          D("0", "extraneous-solution", "$t = 0$ is the moment of launch — look at the other solution."),
        ]),
        misconceptions: ["concept-misread"],
        params: { v0, h0: 0, mode: ground ? "land" : "max", t },
      };
    }
    const v0 = rng.int(3, 10) * 8;
    if (difficulty === 4) {
      const h0 = rng.int(2, 15) * 4;
      const t = (v0 + Math.sqrt(v0 * v0 + 64 * h0)) / 32;
      return {
        prompt: `${ctx(h0, v0)} Its height in feet after $t$ seconds is $h(t) = -16t^2 + ${v0}t + ${h0}$.\n\nTo the nearest hundredth of a second, when does it hit the ground?`,
        answer: { kind: "numeric", value: t, places: 2 },
        answerDisplay: `t \\approx ${t.toFixed(2)}`,
        calculator: "required",
        inputHint: "Round to 2 decimal places",
        hints: [
          "It hits the ground when $h(t) = 0$. This does not factor nicely, so use the quadratic formula.",
          `With $a = -16$, $b = ${v0}$, $c = ${h0}$ the discriminant is $${v0 * v0 + 64 * h0}$.`,
          "One solution is negative (before launch). Keep the positive one.",
        ],
        solution: [
          { text: "Set the height equal to zero.", math: `-16t^2 + ${v0}t + ${h0} = 0` },
          { text: "Apply the quadratic formula.", math: `t = \\frac{-${v0} \\pm \\sqrt{${v0}^2 - 4(-16)(${h0})}}{2(-16)} = \\frac{-${v0} \\pm \\sqrt{${v0 * v0 + 64 * h0}}}{-32}` },
          { text: "Reject the negative time (it is before the launch) and round.", math: `t \\approx ${t.toFixed(2)}\\text{ seconds}` },
        ],
        distractors: safe({ kind: "numeric", value: t, places: 2 }, [
          D(String(Math.round((v0 / 16) * 100) / 100), "concept-misread", "That ignores the starting height. The rocket starts above the ground, so it stays up longer."),
          D(String(Math.round(((v0 - Math.sqrt(v0 * v0 + 64 * h0)) / 32) * 100) / 100), "extraneous-solution", "A negative time does not make sense here — use the positive solution."),
        ]),
        misconceptions: ["extraneous-solution", "rounding"],
        params: { v0, h0, mode: "ground", t },
      };
    }
    // Level 5: first time the object reaches a given height on the way up.
    const h0 = rng.int(1, 10) * 4;
    const maxRise = (v0 * v0) / 64;
    const rise = Math.max(4, Math.floor(maxRise * rng.pick([0.3, 0.5, 0.7])));
    const H = h0 + rise;
    const t = (v0 - Math.sqrt(v0 * v0 - 64 * rise)) / 32;
    const t2 = (v0 + Math.sqrt(v0 * v0 - 64 * rise)) / 32;
    return {
      prompt: `${ctx(h0, v0)} Its height in feet after $t$ seconds is $h(t) = -16t^2 + ${v0}t + ${h0}$.\n\nThe object passes a height of ${H} feet twice, once going up and once coming down. To the nearest hundredth of a second, when does it FIRST reach ${H} feet?`,
      answer: { kind: "numeric", value: t, places: 2 },
      answerDisplay: `t \\approx ${t.toFixed(2)}`,
      calculator: "required",
      inputHint: "Round to 2 decimal places",
      hints: [
        `Set $h(t) = ${H}$ and move everything to one side: $${polyTex([-16, v0, h0 - H], "t")} = 0$.`,
        "Use the quadratic formula. There are two positive solutions: the smaller one is on the way up.",
        `The two solutions are about $${t.toFixed(2)}$ and $${t2.toFixed(2)}$.`,
      ],
      solution: [
        { text: "Set the height equal to the target and write in standard form.", math: `-16t^2 + ${v0}t + ${h0} = ${H} \\;\\Rightarrow\\; ${polyTex([-16, v0, h0 - H], "t")} = 0` },
        { text: "Quadratic formula.", math: `t = \\frac{-${v0} \\pm \\sqrt{${v0}^2 - 4(-16)(${h0 - H})}}{-32}` },
        { text: "Two positive times result. The object is going UP at the earlier one.", math: `t \\approx ${t.toFixed(2)}\\ \\text{(up)},\\quad t \\approx ${t2.toFixed(2)}\\ \\text{(down)}` },
      ],
      distractors: safe({ kind: "numeric", value: t, places: 2 }, [
        D(String(Math.round(t2 * 100) / 100), "concept-misread", "That is when it passes this height on the way DOWN. The question asks for the first time."),
        D(String(Math.round((v0 / 32) * 100) / 100), "concept-misread", "That is the time of the maximum height, not the time it reaches the given height."),
      ]),
      misconceptions: ["concept-misread", "rounding"],
      params: { v0, h0, H, mode: "first", t },
    };
  },
  verify(q) {
    const p = q.params as { v0: number; h0: number; H?: number; mode: string; t: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const h = (t: number) => -16 * t * t + p.v0 * t + p.h0;
    const t = q.answer.value;
    if (p.mode === "land" || p.mode === "ground") return Math.abs(h(t)) < 1e-6 ? [] : [`h(t) = ${h(t)}`];
    if (p.mode === "max") return h(t) >= h(t + 0.01) && h(t) >= h(t - 0.01) ? [] : ["not a maximum"];
    return Math.abs(h(t) - (p.H ?? NaN)) < 1e-6 && h(t + 0.01) > h(t) ? [] : ["wrong height or not on the way up"];
  },
};

/* ------------------------------------------------------------------ */
/* Quadratic features                                                  */
/* ------------------------------------------------------------------ */

export const qfVertex: QuestionTemplate = {
  id: `${QF}.vertex`,
  skillId: QF,
  title: "Vertex of a parabola",
  difficulties: [1, 2, 3, 4],
  formats: ["point"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let a: Frac, b: Frac, c: Frac;
    if (difficulty === 1) {
      a = frac(rng.pick([1, -1]));
      b = frac(2 * rng.nonZero(5));
      c = frac(rng.nonZero(9));
    } else if (difficulty === 2) {
      const h = rng.nonZero(5);
      a = frac(rng.pick([1, 2, 3, -1, -2]));
      b = a.mul(-2 * h);
      c = frac(rng.int(-9, 9)).add(a.mul(h * h));
    } else if (difficulty === 3) {
      a = frac(rng.pick([2, 3, 4, -2, -3]));
      b = frac(rng.nonZero(11));
      c = frac(rng.int(-9, 9));
    } else {
      a = frac(rng.pick([1, -1, 3, -3]), 2);
      b = frac(rng.nonZero(9));
      c = frac(rng.int(-9, 9));
    }
    const h = b.neg().div(a.mul(2));
    const poly = new Poly([c, b, a]);
    const k = poly.evalFrac(h);
    const answer: Extract<AnswerSpec, { kind: "point" }> = { kind: "point", x: h.toNumber(), y: k.toNumber(), display: ptTex(h, k) };
    const wrongX1 = b.div(a.mul(2));
    const wrongX2 = b.neg().div(a);
    return {
      prompt: `Find the vertex of the parabola $y = ${poly.toTex()}$.\n\nWrite it as an ordered pair $(h, k)$.`,
      answer: { ...answer },
      answerDisplay: ptTex(h, k),
      inputHint: "Type a point like (3, -4) or (1/2, 7/4)",
      hints: [
        "The vertex lies on the axis of symmetry, $x = -\\dfrac{b}{2a}$.",
        `Here $a = ${num(a)}$ and $b = ${num(b)}$, so $x = ${num(h)}$.`,
        `Substitute $x = ${num(h)}$ back into the equation to get $y$.`,
      ],
      solution: [
        { text: "Identify $a$ and $b$.", math: `a = ${num(a)},\\quad b = ${num(b)}` },
        { text: "Find the $x$-coordinate of the vertex.", math: `x = -\\frac{b}{2a} = -\\frac{${num(b)}}{2\\left(${num(a)}\\right)} = ${num(h)}` },
        { text: "Substitute to find the $y$-coordinate.", math: `y = ${poly.toTex()}\\Big|_{x = ${num(h)}} = ${num(k)}` },
        { text: "Write the vertex as an ordered pair.", math: ptTex(h, k) },
      ],
      distractors: safe(answer, [
        D(ptPlain(wrongX1, poly.evalFrac(wrongX1)), "sign-error", "The axis of symmetry is $x = -\\frac{b}{2a}$ — keep the negative sign."),
        D(ptPlain(wrongX2, poly.evalFrac(wrongX2)), "arithmetic", "The denominator is $2a$, not just $a$."),
        D(ptPlain(0, c), "concept-misread", "That is the $y$-intercept, not the vertex."),
        D(ptPlain(k, h), "concept-misread", "Your coordinates are swapped — write $(x, y)$."),
      ]),
      misconceptions: ["sign-error", "concept-misread"],
      params: { a: a.toNumber(), b: b.toNumber(), c: c.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number };
    if (q.answer.kind !== "point") return ["not point"];
    const f = (x: number) => p.a * x * x + p.b * x + p.c;
    const { x, y } = q.answer;
    const out: string[] = [];
    if (Math.abs(f(x) - y) > 1e-9) out.push("vertex not on parabola");
    const better = p.a > 0 ? f(x - 0.01) >= y && f(x + 0.01) >= y : f(x - 0.01) <= y && f(x + 0.01) <= y;
    if (!better) out.push("not an extremum");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const qfFeatures: QuestionTemplate = {
  id: `${QF}.features`,
  skillId: QF,
  title: "Features of a quadratic in different forms",
  difficulties: [2, 3, 4],
  formats: ["point", "set", "numeric"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const aPool = difficulty === 2 ? [1, -1, 2, -2, 3] : [1, -1, 2, -2, 3, -3];
    const a = frac(rng.pick(aPool));
    let r1 = rng.int(-6, 6);
    let r2 = rng.int(-6, 6);
    while (r1 === r2 || (r1 + r2) % 2 !== 0) {
      r1 = rng.int(-6, 6);
      r2 = rng.int(-6, 6);
    }
    const h = frac(r1 + r2, 2);
    const poly = Poly.fromRoots([r1, r2], a);
    const k = poly.evalFrac(h);
    const yInt = poly.coeff(0);
    const word = a.sign() > 0 ? "minimum" : "maximum";
    const wordCap = a.sign() > 0 ? "Minimum" : "Maximum";
    let fTex: string;
    let parts: Extract<AnswerSpec, { kind: "composite" }>["parts"];
    const vtx: Extract<AnswerSpec, { kind: "point" }> = { kind: "point", x: h.toNumber(), y: k.toNumber() };
    const yi: Extract<AnswerSpec, { kind: "point" }> = { kind: "point", x: 0, y: yInt.toNumber() };
    const extremum: Extract<AnswerSpec, { kind: "numeric" }> = { kind: "numeric", value: k.toNumber(), exact: k.toString() };
    let steps: { text: string; math?: string }[];
    if (difficulty === 2) {
      fTex = `f(x) = ${vertexTex(a, h, k)}`;
      parts = [
        { id: "vertex", label: "Vertex", answer: vtx, inputHint: "(x, y)" },
        { id: "yint", label: "$y$-intercept", answer: yi, inputHint: "(0, y)" },
        { id: "ext", label: `${wordCap} value of $f$`, answer: extremum },
      ];
      steps = [
        { text: "Vertex form $a(x - h)^2 + k$ shows the vertex $(h, k)$ directly. Watch the sign of $h$.", math: `\\text{vertex} = ${ptTex(h, k)}` },
        { text: `Since $a ${a.sign() > 0 ? ">" : "<"} 0$ the parabola opens ${a.sign() > 0 ? "up" : "down"}, so $k$ is the ${word} value.`, math: `\\text{${word}} = ${num(k)}` },
        { text: "Find the $y$-intercept by substituting $x = 0$.", math: `f(0) = ${num(yInt)}` },
      ];
    } else if (difficulty === 3) {
      fTex = `f(x) = ${leadTex(a)}${factorTex(r1)}${factorTex(r2)}`;
      parts = [
        { id: "axis", label: "Axis of symmetry, $x =$", answer: { kind: "numeric", value: h.toNumber(), exact: h.toString() } },
        { id: "vertex", label: "Vertex", answer: vtx, inputHint: "(x, y)" },
        { id: "yint", label: "$y$-intercept", answer: yi, inputHint: "(0, y)" },
      ];
      steps = [
        { text: "The $x$-intercepts are $" + `${r1}` + "$ and $" + `${r2}` + "$. The axis of symmetry is halfway between them.", math: `x = \\frac{${r1} + ${par2(r2)}}{2} = ${num(h)}` },
        { text: "Substitute the axis value to get the vertex's $y$-coordinate.", math: `f(${num(h)}) = ${num(k)}` },
        { text: "The $y$-intercept is $f(0)$.", math: `f(0) = ${num(yInt)}` },
      ];
    } else {
      fTex = `f(x) = ${poly.toTex()}`;
      parts = [
        { id: "xint", label: "$x$-intercepts", answer: { kind: "set", values: [r1, r2], exact: [`${r1}`, `${r2}`] }, inputHint: "list both values" },
        { id: "vertex", label: "Vertex", answer: vtx, inputHint: "(x, y)" },
        { id: "ext", label: `${wordCap} value of $f$`, answer: extremum },
      ];
      steps = [
        { text: "Factor to find the $x$-intercepts.", math: `f(x) = ${leadTex(a)}${factorTex(r1)}${factorTex(r2)} \\;\\Rightarrow\\; x = ${r1},\\ ${r2}` },
        { text: "The axis of symmetry is the midpoint of the intercepts; substitute to get the vertex.", math: `x = ${num(h)},\\quad f(${num(h)}) = ${num(k)}` },
        { text: `Since $a ${a.sign() > 0 ? ">" : "<"} 0$, the $y$-value of the vertex is the ${word} value.`, math: `\\text{${word}} = ${num(k)}` },
      ];
    }
    return {
      prompt: `Consider $${fTex}$.\n\nFind each feature of its graph.`,
      answer: { kind: "composite", parts },
      answerDisplay: `\\text{vertex } ${ptTex(h, k)},\\ \\text{y-int } ${num(yInt)}`,
      hints: [
        difficulty === 2 ? "In vertex form, $h$ is the number being SUBTRACTED from $x$: $(x - 3)$ means $h = 3$." : "Use the zeros and symmetry: the vertex is halfway between the $x$-intercepts.",
        "The $y$-coordinate of the vertex is the output of the function at the axis of symmetry.",
      ],
      solution: steps,
      misconceptions: ["sign-error", "concept-misread"],
      params: { a: a.toNumber(), r1, r2 },
    };
  },
  verify(q) {
    const p = q.params as { a: number; r1: number; r2: number };
    if (q.answer.kind !== "composite") return ["not composite"];
    const f = (x: number) => p.a * (x - p.r1) * (x - p.r2);
    const out: string[] = [];
    for (const part of q.answer.parts) {
      const ans = part.answer;
      if (part.id === "vertex" && ans.kind === "point") {
        const h = (p.r1 + p.r2) / 2;
        if (Math.abs(ans.x - h) > 1e-9 || Math.abs(ans.y - f(h)) > 1e-9) out.push("vertex");
      }
      if (part.id === "yint" && ans.kind === "point" && Math.abs(ans.y - f(0)) > 1e-9) out.push("y-int");
      if (part.id === "ext" && ans.kind === "numeric" && Math.abs(ans.value - f((p.r1 + p.r2) / 2)) > 1e-9) out.push("extremum");
    }
    return out;
  },
};

const leadTex = (a: Frac): string => (a.equals(1) ? "" : a.equals(-1) ? "-" : num(a));

function par2(v: number): string {
  return v < 0 ? `(${v})` : `${v}`;
}

/* ------------------------------------------------------------------ */

export const qfWriteVertexForm: QuestionTemplate = {
  id: `${QF}.write-vertex-form`,
  skillId: QF,
  title: "Write a parabola in vertex form",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const h = difficulty === 5 ? rng.pick([-6, -4, -2, 2, 4, 6]) : rng.nonZero(5);
    const k = rng.int(-6, 6);
    let a: Frac;
    let x1: number;
    if (difficulty === 3) {
      a = frac(rng.pick([1, -1, 2, -2, 3]));
      x1 = h + rng.nonZero(2);
    } else if (difficulty === 4) {
      a = frac(rng.pick([1, -1, 2, -2]), rng.pick([2, 3]));
      x1 = h + a.d * rng.nonZero(2);
    } else {
      a = frac(rng.pick([1, -1, 2, -2, 3, -3]), rng.pick([1, 2]));
      x1 = 0;
    }
    const y1 = a.mul((x1 - h) ** 2).add(k);
    const answer = { kind: "expression" as const, expr: vertexPlain(a, h, k), variables: ["x"], labels: ["y", "f(x)"] };
    const ptText = difficulty === 5 ? `has $y$-intercept $(0, ${y1.toString()})$` : `passes through $(${x1}, ${y1.toString()})$`;
    const aStep = (y1.sub(k)).div((x1 - h) ** 2);
    return {
      prompt: `A parabola has vertex $(${h}, ${k})$ and ${ptText}.\n\nWrite its equation in vertex form, $y = a(x - h)^2 + k$.`,
      answer,
      answerDisplay: `y = ${vertexTex(a, h, k)}`,
      inputHint: "Type an equation like y = -2(x - 3)^2 + 1",
      hints: [
        `Substitute the vertex into $y = a(x - h)^2 + k$ to get $y = a(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2${plusKTex(k)}$.`,
        `Substitute the other point $(${x1}, ${y1.toString()})$ and solve for $a$.`,
        `$${y1.toString()} = a(${x1} ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2${plusKTex(k)}$, so $a = ${num(aStep)}$.`,
      ],
      solution: [
        { text: "Put the vertex in vertex form.", math: `y = a\\left(${"x" + (h < 0 ? ` + ${-h}` : ` - ${h}`)}\\right)^2${plusKTex(k)}` },
        { text: "Substitute the given point and solve for $a$.", math: `${y1.toString()} = a\\left(${x1}${h < 0 ? ` + ${-h}` : ` - ${h}`}\\right)^2${plusKTex(k)} \\;\\Rightarrow\\; a = ${num(aStep)}` },
        { text: "Write the final equation.", math: `y = ${vertexTex(a, h, k)}` },
      ],
      distractors: safe(answer, [
        D(vertexPlain(a, -h, k), "transformation-direction", "In $a(x - h)^2 + k$ the vertex is at $x = +h$. A vertex at $x = -3$ is written $(x + 3)$."),
        D(vertexPlain(y1.sub(k).div(x1 - h), h, k), "distribution", "Don't forget to SQUARE the $(x - h)$ when solving for $a$."),
        D(vertexPlain(y1.sub(k), h, k), "arithmetic", "After substituting, divide by $(x - h)^2$ to isolate $a$."),
      ]),
      misconceptions: ["transformation-direction", "completing-square"],
      params: { h, k, x1, y1: y1.toNumber(), a: a.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; x1: number; y1: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    const out: string[] = [];
    if (Math.abs(ev(q.answer.expr, { x: p.x1 }) - p.y1) > 1e-9) out.push("misses given point");
    if (Math.abs(ev(q.answer.expr, { x: p.h }) - p.k) > 1e-9) out.push("wrong vertex");
    if (Math.abs(ev(q.answer.expr, { x: 2 * p.h - p.x1 }) - p.y1) > 1e-9) out.push("not symmetric");
    return out;
  },
};

export const QUADRATIC_SOLVE = [qsFactoring, qsRoots, qsFormula, qsProjectile];
export const QUADRATIC_FEATURES = [qfVertex, qfFeatures, qfWriteVertexForm];
