import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { polyTex, term } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { GeoElement, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { polyDistractors, verifyExprAnswer } from "./helpers";

const SKILL = "u2.poly-operations";

/** Random polynomial (coefficients HIGH first) with a non-zero leading term. */
function randPoly(rng: Rng, deg: number, maxAbs: number, zeroChance = 0, fractional = false): Poly {
  const coeffs: Frac[] = [];
  for (let i = 0; i <= deg; i++) {
    const zero = i > 0 && i < deg && rng.chance(zeroChance);
    if (zero) coeffs.push(frac(0));
    else if (fractional) coeffs.push(frac(rng.nonZero(5), rng.pick([2, 3, 4])));
    else coeffs.push(frac(rng.nonZero(maxAbs)));
  }
  return Poly.fromHigh(coeffs);
}

const tex = (p: Poly) => polyTex(p.high());
const leadTerm = (p: Poly) => new Poly([...Array.from({ length: p.degree() }, () => 0), p.leading()]);

/** Append a polynomial to an expression string with its sign shown as + / -. */
function appendTex(acc: string, p: Poly): string {
  const t = tex(p);
  return t.startsWith("-") ? `${acc} - ${t.slice(1)}` : `${acc} + ${t}`;
}

function exprTex(polys: Poly[], signs: number[]): string {
  return polys.map((p, i) => `${i === 0 ? "" : signs[i]! > 0 ? " + " : " - "}\\left(${tex(p)}\\right)`).join("");
}

/* ------------------------------------------------------------------ */

export const addSubtract: QuestionTemplate = {
  id: `${SKILL}.add-subtract`,
  skillId: SKILL,
  title: "Add and subtract polynomials",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let polys: Poly[] = [];
    let signs: number[] = [];
    let result: Poly = new Poly([0]);
    for (let attempt = 0; attempt < 50; attempt++) {
      if (difficulty === 1) {
        polys = [randPoly(rng, 2, 7), randPoly(rng, 2, 7)];
        signs = [1, 1];
      } else if (difficulty === 2) {
        polys = [randPoly(rng, rng.pick([2, 3]), 8, 0.2), randPoly(rng, rng.pick([2, 3]), 8, 0.2)];
        signs = [1, -1];
      } else if (difficulty === 3) {
        polys = [randPoly(rng, 3, 9, 0.3), randPoly(rng, 3, 9, 0.3), randPoly(rng, rng.pick([2, 3]), 9, 0.3)];
        signs = [1, -1, rng.pick([1, -1])];
      } else if (difficulty === 4) {
        // The top-degree terms cancel (p - q - r with q + r = p at the top), so the answer has a lower degree.
        const d = rng.pick([3, 4]);
        const p = randPoly(rng, d, 9, 0.2);
        const r = randPoly(rng, d, 9, 0.2);
        const q = randPoly(rng, d, 9, 0.2);
        const qLead = p.leading().sub(r.leading());
        if (qLead.isZero()) continue;
        polys = [p, new Poly(q.c.map((c, i) => (i === d ? qLead : c))), r];
        signs = [1, -1, -1];
      } else {
        polys = [randPoly(rng, 3, 5, 0.2, true), randPoly(rng, 3, 5, 0.2, true), randPoly(rng, 2, 5, 0, true)];
        signs = [1, -1, rng.pick([1, -1])];
      }
      result = polys.reduce((acc, p, i) => (i === 0 ? p : signs[i]! > 0 ? acc.add(p) : acc.sub(p)), new Poly([0]));
      const minDeg = difficulty === 4 ? 1 : 2;
      if (difficulty === 4 && result.degree() >= polys[0]!.degree()) continue;
      if (result.degree() >= minDeg && result.c.filter((c) => !c.isZero()).length >= 2) break;
    }

    // Distractors
    const distributed = polys.reduce((acc, p, i) => {
      if (i === 0) return p;
      if (signs[i]! > 0) return acc.add(p);
      return acc.add(p.sub(leadTerm(p).scale(2)));
    }, new Poly([0]));
    const allPlus = polys.reduce((acc, p, i) => (i === 0 ? p : acc.add(p)), new Poly([0]));
    const lead = polys[0]!.leading().add(signs[1]! > 0 ? polys[1]!.leading() : polys[1]!.leading().neg());
    const dTop = Math.max(polys[0]!.degree(), polys[1]!.degree());
    const expAdd = result.add(new Poly([...Array.from({ length: 2 * dTop }, () => 0), lead]).sub(new Poly([...Array.from({ length: dTop }, () => 0), lead])));
    const subtracts = signs.some((s) => s < 0);
    const distractors = polyDistractors(result, [
      [subtracts ? distributed : null, "sign-error", "When you subtract a polynomial, change the sign of EVERY term inside the parentheses, not just the first."],
      [subtracts ? allPlus : null, "sign-error", "This adds every polynomial. A minus sign in front of a group changes the sign of each of its terms."],
      [lead.isZero() ? null : expAdd, "exponent-rules", "Like terms are combined by adding coefficients only. The exponent on $x$ stays the same."],
    ]);

    const flipped = polys.map((p, i) => (signs[i]! < 0 ? p.scale(-1) : p));
    const distrTex = flipped.reduce((acc, p, i) => (i === 0 ? tex(p) : appendTex(acc, p)), "");
    const subLine = signs.some((s) => s < 0);
    const solution = [
      ...(subLine
        ? [
            {
              text: "Rewrite each subtraction as adding the opposite: change the sign of every term in the polynomial being subtracted.",
              math: distrTex,
            },
          ]
        : [{ text: "Remove the parentheses; every polynomial is being added, so no signs change.", math: distrTex }]),
      { text: "Group like terms (same power of $x$) together and combine their coefficients." },
      { text: "Write the result in standard form (highest power first).", math: `${tex(result)}` },
    ];

    return {
      prompt: `Simplify, and write the result in standard form.\n\n$$${exprTex(polys.map((p, i) => (signs[i]! < 0 && false ? p : p)), signs)}$$`,
      answer: { kind: "expression", expr: result.toPlain(), variables: ["x"], form: "expanded", display: tex(result) },
      answerDisplay: tex(result),
      inputHint: "Type the polynomial, like 3x^2 - 5x + 1",
      hints: [
        "Only like terms (same power of $x$) can be combined.",
        subLine
          ? "A minus sign in front of parentheses changes the sign of every term inside. Rewrite first, then combine."
          : "Line up the terms with the same exponent and add their coefficients.",
        `The ${result.degree() === 0 ? "constant" : result.degree() === 1 ? "$x$" : `$x^{${result.degree()}}$`} term of your answer has coefficient $${result.leading().toTex()}$.`,
      ],
      solution,
      distractors,
      misconceptions: ["sign-error", "exponent-rules"],
      params: { polys: polys.map((p) => p.high().map((c) => c.toNumber())), signs },
    };
  },
  verify(q) {
    const p = q.params as { polys: number[][]; signs: number[] };
    const f = (x: number) => p.polys.reduce((s, co, i) => s + p.signs[i]! * co.reduce((acc, c) => acc * x + c, 0), 0);
    return verifyExprAnswer(q, f);
  },
};

/* ------------------------------------------------------------------ */

export const multiply: QuestionTemplate = {
  id: `${SKILL}.multiply`,
  skillId: SKILL,
  title: "Multiply polynomials",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    let factors: Poly[];
    let kind: string;
    const lin = (a: number, b: number) => new Poly([b, a]);
    if (difficulty === 1) {
      kind = "mono";
      const k = rng.pick([1, 2]);
      const mono = new Poly([...Array.from({ length: k }, () => 0), rng.nonZero(6, 2)]);
      factors = [mono, lin(rng.nonZero(5, 2), rng.nonZero(9))];
    } else if (difficulty === 2) {
      kind = "binomials";
      const a = rng.nonZero(9);
      const b = rng.intExcept(-9, 9, [0, a, -a]);
      factors = [lin(1, a), lin(1, b)];
    } else if (difficulty === 3) {
      if (rng.chance(0.5)) {
        kind = "square";
        const f = lin(rng.int(2, 5), rng.nonZero(8));
        factors = [f, f];
      } else {
        kind = "binomials";
        factors = [lin(rng.int(2, 4), rng.nonZero(7)), lin(rng.nonZero(4, 2), rng.nonZero(7))];
      }
    } else if (difficulty === 4) {
      kind = "bi-tri";
      factors = [lin(rng.nonZero(3), rng.nonZero(6)), Poly.fromHigh([rng.nonZero(4, 2), rng.nonZero(5), rng.nonZero(6)])];
    } else if (rng.chance(0.5)) {
      kind = "tri-tri";
      factors = [
        Poly.fromHigh([rng.nonZero(4, 2), rng.nonZero(5), rng.nonZero(5)]),
        Poly.fromHigh([rng.nonZero(4, 2), rng.nonZero(5), rng.nonZero(5)]),
      ];
    } else {
      kind = "cube";
      const f = lin(rng.int(1, 3), rng.nonZero(4));
      factors = [f, f, f];
    }
    const result = factors.reduce((acc, p) => acc.mul(p), new Poly([1]));
    const f0 = factors[0]!;
    const f1 = factors[1]!;

    const ans = tex(result);
    const prod = factors.map((p) => `\\left(${tex(p)}\\right)`).join("");
    const prodDisplay = kind === "square" ? `\\left(${tex(f0)}\\right)^{2}` : kind === "cube" ? `\\left(${tex(f0)}\\right)^{3}` : prod;

    // Distractors
    let cands: [Poly | null, MisconceptionId, string][] = [];
    if (kind === "mono") {
      const m = f0;
      const k = m.degree();
      const first = new Poly([...Array.from({ length: 2 * k }, () => 0), 0]).add(new Poly([...Array.from({ length: k + f1.degree() }, () => 0), m.leading().mul(f1.leading())]));
      cands = [
        [first.add(new Poly([f1.coeff(0)])), "distribution", "Distribute the monomial to EVERY term of the binomial, including the constant."],
        [
          new Poly([...Array.from({ length: k * f1.degree() }, () => 0), m.leading().mul(f1.leading())]).add(
            new Poly([...Array.from({ length: k }, () => 0), m.leading().mul(f1.coeff(0))]),
          ),
          "exponent-rules",
          "When multiplying powers of $x$, ADD the exponents (do not multiply them).",
        ],
        [m.mul(new Poly([f1.coeff(0).neg(), f1.leading()])), "sign-error", "Check the sign of the constant term when you multiply."],
      ];
    } else if (kind === "square") {
      const a = f0.coeff(1);
      const b = f0.coeff(0);
      cands = [
        [new Poly([b.mul(b), 0, a.mul(a)]), "distribution", "$(a+b)^2$ is NOT $a^2 + b^2$. Write the binomial twice and multiply: there is a middle term $2ab$."],
        [new Poly([b.mul(b), b.mul(a), a.mul(a)]), "distribution", "The middle term is $2ab$, not $ab$: the two cross products $a\\cdot b$ and $b\\cdot a$ both count."],
        [new Poly([b.mul(b).neg(), b.mul(a).mul(2), a.mul(a)]), "sign-error", "The last term of a squared binomial is $b^2$, which is always positive."],
      ];
    } else if (kind === "binomials") {
      const a = f0.coeff(1);
      const b = f0.coeff(0);
      const c = f1.coeff(1);
      const d = f1.coeff(0);
      cands = [
        [new Poly([b.mul(d), 0, a.mul(c)]), "distribution", "Multiplying only the First and Last terms misses the two middle products (Outer and Inner)."],
        [new Poly([b.mul(d), a.mul(d).sub(b.mul(c)), a.mul(c)]), "sign-error", "Check the sign of the middle term: it is $ad + bc$, the SUM of the outer and inner products."],
        [new Poly([b.mul(d).neg(), a.mul(d).add(b.mul(c)), a.mul(c)]), "sign-error", "A negative times a negative is positive, so check the sign of the constant term."],
      ];
    } else {
      const wrongFirst = f0.mul(new Poly([f1.coeff(0)])).add(new Poly([...Array.from({ length: f1.degree() }, () => 0), f0.leading().mul(f1.leading())]));
      cands = [
        [kind === "cube" ? new Poly([f0.coeff(0).pow(3), 0, 0, f0.coeff(1).pow(3)]) : wrongFirst, "distribution", kind === "cube" ? "$(a+b)^3$ is not $a^3 + b^3$. Multiply out one factor at a time." : "Every term of the first factor must multiply every term of the second."],
        [result.sub(new Poly([result.coeff(1).mul(2)]).mul(Poly.x())), "sign-error", "Re-check the signs of the products that contribute to the $x$ term."],
        [result.sub(new Poly([result.coeff(2).mul(2)]).mul(Poly.x().pow(2))), "arithmetic", "Re-check the arithmetic when you combine the $x^2$ terms."],
      ];
    }
    const distractors = polyDistractors(result, cands);

    const steps =
      kind === "mono"
        ? [{ text: "Distribute the monomial to each term of the binomial: multiply the coefficients and ADD the exponents.", math: ans }]
        : kind === "square" || kind === "cube"
          ? [
              { text: `Write the factors out: $${prodDisplay}$ means ${kind === "square" ? "two" : "three"} copies of the binomial.` },
              ...(kind === "cube"
                ? [{ text: "Multiply the first two copies first.", math: tex(f0.mul(f0)) }]
                : []),
              { text: kind === "square" ? "Multiply: $a^2 + 2ab + b^2$. The middle term is twice the product of the two terms." : "Multiply the result by the last copy, distributing every term.", math: ans },
            ]
          : [
              { text: "Distribute: multiply EVERY term of the first factor by EVERY term of the second.", math: kind === "binomials" ? `${term(f0.coeff(1).mul(f1.coeff(1)), "x", 2, true)} ${tex(new Poly([f0.coeff(1).mul(f1.coeff(0)).add(f0.coeff(0).mul(f1.coeff(1))), 0]).add(new Poly([0])))}`.trim() : undefined },
              { text: "Combine like terms and write in standard form.", math: ans },
            ];
    if (kind === "binomials") {
      steps[0] = {
        text: "Use FOIL (or distribute): First, Outer, Inner, Last.",
        math: `${term(f0.coeff(1).mul(f1.coeff(1)), "x", 2, true)}${term(f0.coeff(1).mul(f1.coeff(0)), "x", 1, false)}${term(f0.coeff(0).mul(f1.coeff(1)), "x", 1, false)}${term(f0.coeff(0).mul(f1.coeff(0)), "x", 0, false)}`,
      };
    }
    if (steps.length < 2) steps.push({ text: "Write the final answer in standard form.", math: ans });

    return {
      prompt: `Multiply and write the product in standard form.\n\n$$${prodDisplay}$$`,
      answer: { kind: "expression", expr: result.toPlain(), variables: ["x"], form: "expanded", display: ans },
      answerDisplay: ans,
      inputHint: "Type the expanded polynomial, like 2x^2 - x - 6",
      hints: [
        kind === "square" ? "A squared binomial means the binomial times itself: write it twice." : "Every term in the first factor multiplies every term in the second.",
        "Multiply the coefficients and add the exponents of $x$. Watch the sign of each product.",
        `The leading term of the product is $${term(result.leading(), "x", result.degree(), true)}$ and the constant term is $${result.coeff(0).toTex()}$.`,
      ],
      solution: steps,
      distractors,
      misconceptions: ["distribution", "sign-error", "exponent-rules"],
      params: { factors: factors.map((p) => p.high().map((c) => c.toNumber())) },
    };
  },
  verify(q) {
    const p = q.params as { factors: number[][] };
    const f = (x: number) => p.factors.reduce((s, co) => s * co.reduce((acc, c) => acc * x + c, 0), 1);
    return verifyExprAnswer(q, f);
  },
};

/* ------------------------------------------------------------------ */

const rectLabelFont = (s: string) => s.replace(/\*/g, "");

export const areaWord: QuestionTemplate = {
  id: `${SKILL}.area-volume-word`,
  skillId: SKILL,
  title: "Area and volume as polynomials",
  difficulties: [2, 3, 4],
  formats: ["word-problem", "geometry", "expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    if (difficulty === 2) {
      const a = rng.int(2, 4);
      const b = rng.int(1, 9);
      const c = rng.int(1, 3);
      const d = rng.int(1, 9);
      const Lp = new Poly([b, a]);
      const Wp = new Poly([d, c]);
      const area = Lp.mul(Wp);
      const thing = rng.pick(["garden", "patio", "swimming pool deck", "dance floor"]);
      const elements: GeoElement[] = [
        { kind: "polygon", points: [[50, 40], [270, 40], [270, 150], [50, 150]], fill: true, tone: "accent" },
        { kind: "label", at: [160, 28], text: rectLabelFont(`${Lp.toPlain()} m`) },
        { kind: "label", at: [14, 96], text: rectLabelFont(`${Wp.toPlain()} m`), size: "sm" },
      ];
      return {
        prompt: `A rectangular ${thing} has length $(${tex(Lp)})$ meters and width $(${tex(Wp)})$ meters, where $x$ is a positive number.\n\nWrite an expression for its area in standard form.`,
        diagram: { type: "geometry", width: 320, height: 180, elements },
        answer: { kind: "expression", expr: area.toPlain(), variables: ["x"], form: "expanded", labels: ["A(x)", "A", "area"] },
        answerDisplay: `A(x) = ${tex(area)}`,
        inputHint: "Type the area as a polynomial in x",
        hints: ["Area of a rectangle = length × width.", `Multiply the two binomials: $(${tex(Lp)})(${tex(Wp)})$.`, "Use FOIL, then combine the two middle terms."],
        solution: [
          { text: "Area of a rectangle is length times width.", math: `A = (${tex(Lp)})(${tex(Wp)})` },
          { text: "Multiply every term of one binomial by every term of the other, then combine like terms.", math: `A(x) = ${tex(area)}` },
        ],
        distractors: polyDistractors(area, [
          [new Poly([Lp.coeff(0).mul(Wp.coeff(0)), 0, Lp.coeff(1).mul(Wp.coeff(1))]), "distribution", "Multiplying only the first terms and the last terms misses the two middle products."],
          [Lp.add(Wp).scale(2), "concept-misread", "That is the perimeter, not the area. Area = length × width."],
        ]),
        misconceptions: ["distribution", "concept-misread"],
        params: { L: Lp.high().map((c) => c.toNumber()), W: Wp.high().map((c) => c.toNumber()) },
      };
    }
    if (difficulty === 3) {
      const a = rng.int(1, 3);
      const b = rng.int(2, 8);
      const c = rng.int(1, 3);
      const d = rng.int(2, 8);
      const w = rng.int(1, 3);
      const Lp = new Poly([b, a]);
      const Wp = new Poly([d, c]);
      const outerL = Lp.add(new Poly([2 * w]));
      const outerW = Wp.add(new Poly([2 * w]));
      const frame = outerL.mul(outerW).sub(Lp.mul(Wp));
      const item = rng.pick(["painting", "mirror", "chalkboard"]);
      const elements: GeoElement[] = [
        { kind: "polygon", points: [[40, 30], [280, 30], [280, 170], [40, 170]], fill: true, tone: "muted" },
        { kind: "polygon", points: [[80, 62], [240, 62], [240, 138], [80, 138]], fill: false, tone: "accent" },
        { kind: "label", at: [160, 100], text: item },
        { kind: "label", at: [160, 52], text: rectLabelFont(`${Lp.toPlain()}`), size: "sm" },
        { kind: "label", at: [60, 100], text: `${w}`, size: "sm" },
        { kind: "label", at: [260, 100], text: rectLabelFont(`${Wp.toPlain()}`), size: "sm" },
      ];
      return {
        prompt: `A rectangular ${item} is $(${tex(Lp)})$ inches long and $(${tex(Wp)})$ inches wide. It is surrounded by a frame of uniform width $${w}$ inch${w > 1 ? "es" : ""}.\n\nWrite a polynomial for the area of the frame itself (the framed region minus the ${item}) in standard form.`,
        diagram: { type: "geometry", width: 320, height: 200, elements },
        answer: { kind: "expression", expr: frame.toPlain(), variables: ["x"], form: "expanded", labels: ["A(x)", "A", "area"] },
        answerDisplay: `A(x) = ${tex(frame)}`,
        inputHint: "Type the area as a polynomial in x",
        hints: [
          "Frame area = (outer rectangle) − (inner rectangle).",
          `The frame adds $${w}$ ${w === 1 ? "inch" : "inches"} on each side, so each outer dimension is $2\\cdot ${w} = ${2 * w}$ ${2 * w === 1 ? "inch" : "inches"} larger.`,
          `Outer: $(${tex(outerL)})(${tex(outerW)})$. Inner: $(${tex(Lp)})(${tex(Wp)})$. Expand both and subtract.`,
        ],
        solution: [
          { text: `The outer rectangle is $${2 * w}$ inches longer and wider than the ${item}.`, math: `(${tex(outerL)})(${tex(outerW)})` },
          { text: "Expand the outer area and the inner area.", math: `${tex(outerL.mul(outerW))} \\quad\\text{and}\\quad ${tex(Lp.mul(Wp))}` },
          { text: "Subtract (change every sign of the inner area) and combine like terms.", math: `A(x) = ${tex(frame)}` },
        ],
        distractors: polyDistractors(frame, [
          [outerL.mul(outerW), "concept-misread", "That is the area of the whole framed region. Subtract the area of the " + item + "."],
          [outerL.mul(outerW).sub(Lp.mul(Wp)).add(Lp.mul(Wp).scale(2)), "sign-error", "When subtracting the inner area, change the sign of EVERY term of it."],
          [Lp.mul(Wp).add(new Poly([4 * w * w])), "concept-misread", "Find (outer area) − (inner area) rather than adding to the inner area."],
        ]),
        misconceptions: ["sign-error", "concept-misread"],
        params: { L: Lp.high().map((c) => c.toNumber()), W: Wp.high().map((c) => c.toNumber()), w },
      };
    }
    // Open-top box from a sheet with corner squares of side x removed.
    const L = rng.int(14, 30);
    const W = rng.intExcept(10, L - 1, [L]);
    const V = new Poly([0, 1]).mul(new Poly([L, -2])).mul(new Poly([W, -2]));
    const sheet = rng.pick(["cardboard", "sheet metal", "poster board"]);
    const s = 7;
    const sx = 40;
    const sy = 30;
    const wpx = 240;
    const hpx = Math.round((wpx * W) / L);
    const sq = 26;
    const corners: GeoElement[] = [
      [sx, sy],
      [sx + wpx - sq, sy],
      [sx, sy + hpx - sq],
      [sx + wpx - sq, sy + hpx - sq],
    ].map(([cx, cy]) => ({ kind: "polygon", points: [[cx!, cy!], [cx! + sq, cy!], [cx! + sq, cy! + sq], [cx!, cy! + sq]] as [number, number][], dashed: true, tone: "danger" }));
    const elements: GeoElement[] = [
      { kind: "polygon", points: [[sx, sy], [sx + wpx, sy], [sx + wpx, sy + hpx], [sx, sy + hpx]], fill: true, tone: "muted" },
      ...corners,
      { kind: "label", at: [sx + wpx / 2, sy - 12], text: `${L} in` },
      { kind: "label", at: [sx - 22, sy + hpx / 2], text: `${W} in`, size: "sm" },
      { kind: "label", at: [sx + sq / 2, sy + sq / 2], text: "x", size: "sm" },
    ];
    void s;
    return {
      prompt: `A ${L} in by ${W} in piece of ${sheet} has a square of side $x$ inches cut from each corner. The sides are folded up to make an open-top box.\n\nWrite the volume $V(x)$ of the box in standard form.`,
      diagram: { type: "geometry", width: 320, height: hpx + 60, elements },
      answer: { kind: "expression", expr: V.toPlain(), variables: ["x"], form: "expanded", labels: ["V(x)", "V", "volume"] },
      answerDisplay: `V(x) = ${tex(V)}`,
      inputHint: "Type V as a polynomial in x",
      hints: [
        "Folding up a corner square of side $x$ makes the box $x$ inches tall.",
        `Cutting $x$ from both ends of each side leaves length $${L} - 2x$ and width $${W} - 2x$.`,
        `$V = x(${L} - 2x)(${W} - 2x)$ — multiply the two binomials first, then multiply by $x$.`,
      ],
      solution: [
        { text: `Height $= x$, length $= ${L} - 2x$, width $= ${W} - 2x$ (a square of side $x$ is removed at both ends of each side).`, math: `V = x(${L} - 2x)(${W} - 2x)` },
        { text: "Multiply the two binomials.", math: `(${L} - 2x)(${W} - 2x) = ${tex(new Poly([L, -2]).mul(new Poly([W, -2])))}` },
        { text: "Multiply by $x$ and write in standard form.", math: `V(x) = ${tex(V)}` },
      ],
      distractors: polyDistractors(V, [
        [new Poly([0, 1]).mul(new Poly([L, -1])).mul(new Poly([W, -1])), "concept-misread", "Removing a square of side $x$ from BOTH ends of a side takes away $2x$, not $x$."],
        [new Poly([L, -2]).mul(new Poly([W, -2])), "concept-misread", "That is the area of the base. Volume also multiplies by the height $x$."],
        [new Poly([0, 1]).mul(new Poly([L, -2]).mul(new Poly([W, 2]))), "sign-error", "Both dimensions shrink: use $-2x$ in each factor."],
      ]),
      misconceptions: ["concept-misread", "distribution"],
      params: { L, W },
    };
  },
  verify(q) {
    const p = q.params as { L: number | number[]; W: number | number[]; w?: number };
    if (q.difficulty === 4) return verifyExprAnswer(q, (x) => x * ((p.L as number) - 2 * x) * ((p.W as number) - 2 * x));
    const ev = (co: number[], x: number) => co.reduce((a, c) => a * x + c, 0);
    if (q.difficulty === 3) {
      const w = p.w!;
      return verifyExprAnswer(q, (x) => (ev(p.L as number[], x) + 2 * w) * (ev(p.W as number[], x) + 2 * w) - ev(p.L as number[], x) * ev(p.W as number[], x));
    }
    return verifyExprAnswer(q, (x) => ev(p.L as number[], x) * ev(p.W as number[], x));
  },
};

export const OPS: QuestionTemplate[] = [addSubtract, multiply, areaWord];
export type { Frac };
