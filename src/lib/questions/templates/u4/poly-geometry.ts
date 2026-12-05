import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num, plain } from "@/lib/math/tex";
import type { ChoiceOption, Diagram, Distractor, GeoElement, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { evaluate, parseExpression } from "../../validate/parse";
import { approxEq, numExact } from "./shared";

/* ------------------------------------------------------------------ */
/* Polynomial text helpers (optionally with a factor of π)             */
/* ------------------------------------------------------------------ */

function termTexPi(c: Frac, p: number, withPi: boolean, leading: boolean, v = "x"): string {
  const neg = c.sign() < 0;
  const mag = c.abs();
  const pi = withPi ? "\\pi" : "";
  const varRaw = p === 0 ? "" : p === 1 ? v : `${v}^{${p}}`;
  const varPart = withPi && varRaw ? ` ${varRaw}` : varRaw;
  const one = mag.equals(1);
  let body: string;
  if (p === 0 && !withPi) body = num(mag);
  else if (one) body = `${pi}${varPart}`;
  else body = `${num(mag)}${pi}${varPart}`;
  if (leading) return neg ? `-${body}` : body;
  return neg ? ` - ${body}` : ` + ${body}`;
}

function polyTexPi(p: Poly, withPi: boolean, v = "x"): string {
  let out = "";
  for (let i = p.c.length - 1; i >= 0; i--) {
    const c = p.coeff(i);
    if (c.isZero()) continue;
    out += termTexPi(c, i, withPi, out === "", v);
  }
  return out === "" ? "0" : out;
}

function termPlainPi(c: Frac, p: number, withPi: boolean, leading: boolean, v = "x"): string {
  const neg = c.sign() < 0;
  const mag = c.abs();
  const parts: string[] = [];
  if (!mag.equals(1) || (p === 0 && !withPi)) parts.push(mag.isInteger() ? plain(mag) : `(${plain(mag)})`);
  if (withPi) parts.push("pi");
  if (p === 1) parts.push(v);
  else if (p > 1) parts.push(`${v}^${p}`);
  const body = parts.join("*");
  if (leading) return neg ? `-${body}` : body;
  return neg ? ` - ${body}` : ` + ${body}`;
}

function polyPlainPi(p: Poly, withPi: boolean, v = "x"): string {
  let out = "";
  for (let i = p.c.length - 1; i >= 0; i--) {
    const c = p.coeff(i);
    if (c.isZero()) continue;
    out += termPlainPi(c, i, withPi, out === "", v);
  }
  return out === "" ? "0" : out;
}

/** Binomial ax + b in LaTeX with parentheses. */
function lin(a: number | Frac, b: number | Frac, v = "x"): string {
  return `(${new Poly([b, a]).toTex(v)})`;
}

/** Binomial ax + b as a plain-text diagram label ("4x + 4", no "*"). */
function linPlain(a: number | Frac, b: number | Frac, v = "x"): string {
  return new Poly([b, a]).toTex(v);
}

/** Binomial ax + b as LaTeX without parentheses (for use inside $...$ in hints). */
function linTex(a: number | Frac, b: number | Frac, v = "x"): string {
  return new Poly([b, a]).toTex(v);
}

function randLin(rng: import("@/lib/math/rng").Rng, aMax: number, bMax: number): [number, number] {
  return [rng.int(1, aMax), rng.nonZero(bMax)];
}

/* ------------------------------------------------------------------ */
/* Diagrams                                                            */
/* ------------------------------------------------------------------ */

function rectDiagram(top: string, side: string): Diagram {
  const els: GeoElement[] = [
    { kind: "polygon", points: [[70, 40], [250, 40], [250, 140], [70, 140]], tone: "accent" },
    { kind: "label", at: [160, 26], text: top, size: "md" },
    { kind: "label", at: [292, 92], text: side, size: "md" },
  ];
  return { type: "geometry", width: 340, height: 170, elements: els };
}

function triDiagram(base: string, height: string): Diagram {
  const els: GeoElement[] = [
    { kind: "polygon", points: [[60, 140], [260, 140], [110, 30]], tone: "accent" },
    { kind: "segment", from: [110, 30], to: [110, 140], dashed: true, tone: "muted" },
    { kind: "angle", vertex: [110, 140], from: [260, 140], to: [110, 30], right: true },
    { kind: "label", at: [160, 158], text: base, size: "md" },
    { kind: "label", at: [150, 96], text: height, size: "md" },
  ];
  return { type: "geometry", width: 320, height: 170, elements: els };
}

function shadedDiagram(outerTop: string, outerSide: string, innerTop: string, innerSide: string): Diagram {
  const els: GeoElement[] = [
    { kind: "polygon", points: [[40, 30], [260, 30], [260, 150], [40, 150]], tone: "accent" },
    { kind: "polygon", points: [[60, 50], [150, 50], [150, 110], [60, 110]], tone: "muted", fill: true },
    { kind: "label", at: [150, 16], text: outerTop, size: "md" },
    { kind: "label", at: [302, 92], text: outerSide, size: "md" },
    { kind: "label", at: [105, 128], text: innerTop, size: "sm" },
    { kind: "label", at: [168, 80], text: innerSide, size: "sm" },
  ];
  return { type: "geometry", width: 360, height: 170, elements: els, caption: "The gray region is cut out; find the area of the white part." };
}

/* ------------------------------------------------------------------ */

function polyEvalAt(expr: string, x: number): number {
  const node = parseExpression(expr, ["x"]);
  const v = evaluate(node, { x });
  return typeof v === "number" ? v : NaN;
}

class PolyDistractors {
  private out: Distractor[] = [];
  constructor(
    private correct: Poly,
    private withPi: boolean,
    private v = "x",
  ) {}
  add(p: Poly, misconception: Distractor["misconception"], feedback: string): this {
    if (p.equals(this.correct)) return this;
    const text = polyPlainPi(p, this.withPi, this.v);
    if (this.out.some((d) => d.value === text)) return this;
    this.out.push({ value: text, misconception, feedback });
    return this;
  }
  list(): Distractor[] {
    return this.out.slice(0, 3);
  }
}

/* ------------------------------------------------------------------ */

type AKind = "perimeter" | "rect-area" | "square-area" | "triangle-area" | "circle-area" | "shaded-rect" | "shaded-tri";

export const polyAreaPerimeter: QuestionTemplate = {
  id: "u4.poly-geometry.area-perimeter",
  skillId: "u4.poly-geometry",
  title: "Perimeter and area with polynomial sides",
  difficulties: [1, 2, 3, 4],
  formats: ["expression", "geometry"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const kinds: Record<number, AKind[]> = {
      1: ["perimeter"],
      2: ["rect-area", "square-area"],
      3: ["triangle-area", "circle-area"],
      4: ["shaded-rect", "shaded-tri"],
    };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let diagram: Diagram | undefined;
    let ans!: Poly;
    let withPi = false;
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis!: PolyDistractors;
    const params: Record<string, number | string> = { kind };

    if (kind === "perimeter") {
      const [a, b] = randLin(rng, 5, 8);
      let [c, d] = randLin(rng, 5, 8);
      while (2 * (b + d) === 0) [c, d] = randLin(rng, 5, 8);
      const L = new Poly([b, a]);
      const W = new Poly([d, c]);
      ans = L.add(W).scale(2);
      dis = new PolyDistractors(ans, false)
        .add(L.add(W), "concept-misread", "That is only $l + w$. The perimeter of a rectangle is $2l + 2w$: all four sides.")
        .add(L.scale(2).add(W), "concept-misread", "You doubled only the length. Both the length and the width appear twice.")
        .add(L.mul(W), "formula-confusion", "That multiplies the sides, which is the AREA. Perimeter adds the four sides.");
      prompt = `A rectangle has length $${lin(a, b)}$ and width $${lin(c, d)}$ (in meters). Write an expression for its perimeter in simplest form.`;
      diagram = rectDiagram(linPlain(a, b), linPlain(c, d));
      hints = ["Perimeter is the distance around: add all four sides.", "$P = 2l + 2w$.", "Distribute the 2, then combine like terms."];
      solution = [
        { text: "Perimeter of a rectangle.", math: "P = 2l + 2w" },
        { text: "Substitute the polynomial sides (use parentheses).", math: `P = 2${lin(a, b)} + 2${lin(c, d)}` },
        { text: "Distribute and combine like terms.", math: `P = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d });
    } else if (kind === "rect-area") {
      const [a, b] = randLin(rng, 4, 7);
      let [c, d] = randLin(rng, 4, 7);
      while (a * d + b * c === 0) [c, d] = randLin(rng, 4, 7);
      const L = new Poly([b, a]);
      const W = new Poly([d, c]);
      ans = L.mul(W);
      dis = new PolyDistractors(ans, false)
        .add(new Poly([b * d, 0, a * c]), "distribution", "That is only first × first and last × last. FOIL also needs the two middle products.")
        .add(new Poly([b * d, -(a * d + b * c), a * c]), "sign-error", "Check the sign of the middle term: it is the SUM of the outer and inner products.")
        .add(L.add(W).scale(2), "formula-confusion", "That is the perimeter. Area is length times width.");
      prompt = `A rectangle has length $${lin(a, b)}$ and width $${lin(c, d)}$ (in feet). Write an expression for its area as a polynomial in standard form.`;
      diagram = rectDiagram(linPlain(a, b), linPlain(c, d));
      hints = ["Area of a rectangle = length × width.", "Multiply the two binomials with FOIL (or an area box).", `First: $${a * c === 1 ? "" : a * c}x^2$. Last: $${b * d}$. Don't forget the two middle products.`];
      solution = [
        { text: "Area of a rectangle.", math: "A = lw" },
        { text: "Substitute with parentheses.", math: `A = ${lin(a, b)}${lin(c, d)}` },
        { text: "FOIL: first, outer, inner, last.", math: `A = ${new Poly([0, 0, a * c]).toTex()}${new Poly([0, a * d]).toTex().replace(/^(?=[^-])/, " + ")}${new Poly([0, b * c]).toTex().replace(/^(?=[^-])/, " + ")}${new Poly([b * d]).toTex().replace(/^(?=[^-])/, " + ")}` },
        { text: "Combine like terms.", math: `A = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d });
    } else if (kind === "square-area") {
      const a = rng.int(1, 4);
      const b = rng.nonZero(8);
      const S = new Poly([b, a]);
      ans = S.mul(S);
      dis = new PolyDistractors(ans, false)
        .add(new Poly([b * b, 0, a * a]), "distribution", "$(ax + b)^2 \\neq a^2x^2 + b^2$: there is a middle term $2abx$.")
        .add(new Poly([-b * b, 0, a * a]), "distribution", "$(ax + b)^2$ is not a difference of squares. Multiply $(ax + b)(ax + b)$ fully.")
        .add(new Poly([b * b, 2 * a * b * -1, a * a]), "sign-error", "Check the sign of the middle term $2abx$.");
      prompt = `A square has side length $${lin(a, b)}$ cm. Write an expression for its area as a polynomial in standard form.`;
      diagram = rectDiagram(linPlain(a, b), linPlain(a, b));
      hints = ["Area of a square = side squared.", `$(${linTex(a, b)})^2 = (${linTex(a, b)})(${linTex(a, b)})$: multiply it out.`, `The middle term is $2 \\cdot ${a} \\cdot ${b < 0 ? `(${b})` : b}\\, x = ${2 * a * b}x$.`];
      solution = [
        { text: "Area of a square.", math: "A = s^2" },
        { text: "Write the square as a product (do NOT square each term).", math: `A = ${lin(a, b)}${lin(a, b)}` },
        { text: "Multiply and combine like terms.", math: `A = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b });
    } else if (kind === "triangle-area") {
      // choose even coefficients on one factor so the half is clean sometimes; fractions allowed at higher levels
      const [a, b] = randLin(rng, 6, 9);
      let [c, d] = randLin(rng, 4, 8);
      while (a * d + b * c === 0) [c, d] = randLin(rng, 4, 8);
      const B = new Poly([b, a]);
      const H = new Poly([d, c]);
      ans = B.mul(H).scale(frac(1, 2));
      dis = new PolyDistractors(ans, false)
        .add(B.mul(H), "formula-confusion", "You forgot the $\\frac{1}{2}$ in the triangle's area formula.")
        .add(new Poly([b * d / 2, 0, (a * c) / 2]), "distribution", "FOIL needs the middle terms too.")
        .add(B.add(H).scale(frac(1, 2)), "formula-confusion", "Area multiplies base and height; it does not add them.");
      prompt = `A triangle has base $${lin(a, b)}$ inches and height $${lin(c, d)}$ inches. Write an expression for its area in standard form. (Use fractions rather than decimals if needed.)`;
      diagram = triDiagram(linPlain(a, b), linPlain(c, d));
      hints = ["Area of a triangle $= \\frac{1}{2}bh$.", "Multiply the binomials first, then multiply by $\\frac{1}{2}$ (every term!).", `$(${linTex(a, b)})(${linTex(c, d)}) = ${B.mul(H).toTex()}$.`];
      solution = [
        { text: "Area of a triangle.", math: "A = \\frac{1}{2}bh" },
        { text: "Substitute and multiply the binomials.", math: `A = \\frac{1}{2}${lin(a, b)}${lin(c, d)} = \\frac{1}{2}\\left(${B.mul(H).toTex()}\\right)` },
        { text: "Multiply EVERY term by $\\frac{1}{2}$.", math: `A = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d });
    } else if (kind === "circle-area") {
      const a = rng.int(1, 3);
      const b = rng.nonZero(7);
      const R = new Poly([b, a]);
      ans = R.mul(R);
      withPi = true;
      dis = new PolyDistractors(ans, true)
        .add(new Poly([b * b, 0, a * a]), "distribution", "$(ax + b)^2 \\neq a^2x^2 + b^2$: include the middle term.")
        .add(new Poly([-b * b, 0, a * a]), "distribution", "Square the whole binomial: $(ax + b)(ax + b)$.")
        .add(new Poly([b, a]).scale(2), "formula-confusion", "That is the circumference-style $2\\pi r$. Area is $\\pi r^2$.");
      prompt = `A circle has radius $${lin(a, b)}$ cm. Write an expression for its area in standard form. Keep $\\pi$ in your answer (type pi).`;
      hints = ["Area of a circle $= \\pi r^2$.", "Square the whole binomial radius before anything else.", `$(${linTex(a, b)})^2 = ${ans.toTex()}$; then multiply by $\\pi$.`];
      solution = [
        { text: "Area of a circle.", math: "A = \\pi r^2" },
        { text: "Substitute the radius in parentheses and square the binomial.", math: `A = \\pi${lin(a, b)}^2 = \\pi\\left(${ans.toTex()}\\right)` },
        { text: "Distribute $\\pi$.", math: `A = ${polyTexPi(ans, true)}` },
      ];
      Object.assign(params, { a, b });
    } else if (kind === "shaded-rect") {
      // big rectangle (ax+b)(cx+d) minus inner rectangle (x+e)(x+f)
      const a = rng.int(2, 4);
      const b = rng.int(3, 8);
      const c = rng.int(2, 4);
      const d = rng.int(3, 8);
      const e = rng.int(1, 3);
      const f = rng.int(1, 3);
      const big = new Poly([b, a]).mul(new Poly([d, c]));
      const small = new Poly([e, 1]).mul(new Poly([f, 1]));
      ans = big.sub(small);
      dis = new PolyDistractors(ans, false)
        .add(big.add(small), "sign-error", "The inner rectangle is REMOVED: subtract it.")
        .add(new Poly([big.coeff(0).sub(small.coeff(0)), big.coeff(1).add(small.coeff(1)), big.coeff(2).sub(small.coeff(2))]), "sign-error", "Distribute the subtraction to EVERY term of the inner area, including the middle term.")
        .add(new Poly([big.coeff(0).add(small.coeff(0)), big.coeff(1).sub(small.coeff(1)), big.coeff(2).sub(small.coeff(2))]), "sign-error", "Distribute the subtraction to EVERY term of the inner area, including the constant.");
      prompt = `A rectangular banner is $${lin(a, b)}$ feet long and $${lin(c, d)}$ feet wide. A rectangular window of length $(x + ${e})$ feet and width $(x + ${f})$ feet is cut out of it. Write an expression for the area of the banner that remains, in standard form.`;
      diagram = shadedDiagram(linPlain(a, b), linPlain(c, d), `x + ${e}`, `x + ${f}`);
      hints = ["Remaining area = whole banner - window.", "Find each area by multiplying, then subtract.", "Put the window's area in parentheses so the minus sign distributes to every term."];
      solution = [
        { text: "Area of the whole banner.", math: `${lin(a, b)}${lin(c, d)} = ${big.toTex()}` },
        { text: "Area of the window.", math: `(x + ${e})(x + ${f}) = ${small.toTex()}` },
        { text: "Subtract, distributing the minus sign to every term of the window.", math: `\\left(${big.toTex()}\\right) - \\left(${small.toTex()}\\right) = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d, e, f });
    } else {
      // difference of two triangle areas: 1/2 (p x)(x + q) - 1/2 (x)(x + r)
      const p = rng.int(2, 4);
      const q = rng.int(4, 12);
      const r = rng.int(1, 3);
      const big = new Poly([0, 0, p]).add(new Poly([0, p * q])).scale(frac(1, 2));
      const small = new Poly([0, 0, 1]).add(new Poly([0, r])).scale(frac(1, 2));
      ans = big.sub(small);
      dis = new PolyDistractors(ans, false)
        .add(big.add(small), "sign-error", "The small triangle is removed: subtract its area.")
        .add(new Poly([0, big.coeff(1).add(small.coeff(1)), big.coeff(2).sub(small.coeff(2))]), "sign-error", "Distribute the subtraction to both terms of the small triangle's area.")
        .add(big, "concept-misread", "You forgot to subtract the small triangle's area.");
      prompt = `A large right triangle has legs $${p}x$ and $(x + ${q})$ (in cm). A small right triangle with legs $x$ and $(x + ${r})$ is cut away from it. Write an expression for the area of the region that is left, in standard form. (Use fractions rather than decimals if needed.)`;
      hints = ["Area of a right triangle $= \\frac{1}{2}\\,\\text{leg}_1\\cdot\\text{leg}_2$.", "Large area minus small area; keep each area in parentheses.", "Distribute the minus sign to every term."];
      solution = [
        { text: "Area of the large triangle.", math: `\\frac{1}{2}(${p}x)(x + ${q}) = ${big.toTex()}` },
        { text: "Area of the small triangle.", math: `\\frac{1}{2}(x)(x + ${r}) = ${small.toTex()}` },
        { text: "Subtract (distribute the minus sign).", math: `\\left(${big.toTex()}\\right) - \\left(${small.toTex()}\\right) = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { p, q, r });
    }
    return {
      prompt,
      diagram,
      answer: { kind: "expression", expr: polyPlainPi(ans, withPi), variables: ["x"], form: "expanded", display: polyTexPi(ans, withPi) },
      answerDisplay: polyTexPi(ans, withPi),
      inputHint: withPi ? "e.g. pi*x^2 - 6*pi*x + 9*pi" : "Expanded, like 6x^2 + 7x - 5",
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["distribution", "sign-error", "formula-confusion"],
      params: { ...params, withPi: withPi ? 1 : 0 },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "expression") return ["expected expression"];
    const k = p.kind as AKind;
    const n = (key: string) => Number(p[key]);
    const out: string[] = [];
    for (const x of [-2.5, -1, 0, 1.5, 3, 4.25]) {
      let want = NaN;
      switch (k) {
        case "perimeter":
          want = 2 * (n("a") * x + n("b")) + 2 * (n("c") * x + n("d"));
          break;
        case "rect-area":
          want = (n("a") * x + n("b")) * (n("c") * x + n("d"));
          break;
        case "square-area":
          want = (n("a") * x + n("b")) ** 2;
          break;
        case "triangle-area":
          want = 0.5 * (n("a") * x + n("b")) * (n("c") * x + n("d"));
          break;
        case "circle-area":
          want = Math.PI * (n("a") * x + n("b")) ** 2;
          break;
        case "shaded-rect":
          want = (n("a") * x + n("b")) * (n("c") * x + n("d")) - (x + n("e")) * (x + n("f"));
          break;
        case "shaded-tri":
          want = 0.5 * n("p") * x * (x + n("q")) - 0.5 * x * (x + n("r"));
          break;
      }
      const got = polyEvalAt(q.answer.expr, x);
      if (!approxEq(want, got, 1e-9)) out.push(`at x=${x}: expected ${want}, got ${got}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

type SKind2 = "cube-volume" | "sphere-sa" | "box-volume" | "cyl-volume" | "hyp-squared" | "cyl-sa" | "box-sa" | "cone-volume";

export const polySolid: QuestionTemplate = {
  id: "u4.poly-geometry.solid",
  skillId: "u4.poly-geometry",
  title: "Surface area and volume with polynomial dimensions",
  difficulties: [3, 4, 5],
  formats: ["expression", "geometry"],
  calculator: "none",
  seconds: 180,
  generate({ rng, difficulty }) {
    const kinds: Record<number, SKind2[]> = {
      3: ["cube-volume", "sphere-sa"],
      4: ["box-volume", "cyl-volume", "hyp-squared"],
      5: ["cyl-sa", "box-sa", "cone-volume"],
    };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let diagram: Diagram | undefined;
    let ans!: Poly;
    let withPi = false;
    let hints: string[] = [];
    let solution: { text: string; math: string | undefined }[] = [];
    let dis!: PolyDistractors;
    const params: Record<string, number | string> = { kind };

    if (kind === "cube-volume") {
      const a = rng.int(1, 3);
      const b = rng.nonZero(7);
      const S = new Poly([b, a]);
      ans = S.mul(S).mul(S);
      dis = new PolyDistractors(ans, false)
        .add(new Poly([b ** 3, 0, 0, a ** 3]), "distribution", "$(ax + b)^3 \\neq a^3x^3 + b^3$: there are middle terms $3a^2b\\,x^2$ and $3ab^2\\,x$.")
        .add(S.mul(S).scale(6), "formula-confusion", "That is a surface-area-style $6s^2$ (and not even simplified). Volume of a cube is $s^3$.")
        .add(new Poly([-(b ** 3), 3 * a * b * b * -1, 3 * a * a * b, a ** 3]), "sign-error", "Check the signs of the middle terms; they follow the sign of $b$.");
      prompt = `A cube has edges of length $${lin(a, b)}$ inches. Write a polynomial in standard form for the volume of the cube.`;
      diagram = { type: "solid", solid: "rect-prism", labels: { l: linPlain(a, b), w: linPlain(a, b), h: linPlain(a, b) } };
      hints = ["Volume of a cube $= s^3$.", `Square first: $(${linTex(a, b)})^2 = ${S.mul(S).toTex()}$.`, "Then multiply that result by the binomial again."];
      solution = [
        { text: "Volume of a cube.", math: "V = s^3" },
        { text: "Square the binomial first.", math: `${lin(a, b)}^2 = ${S.mul(S).toTex()}` },
        { text: "Multiply by the binomial once more (every term times every term).", math: `V = \\left(${S.mul(S).toTex()}\\right)${lin(a, b)} = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b });
    } else if (kind === "sphere-sa") {
      const a = rng.int(1, 4);
      const b = rng.nonZero(6);
      const R = new Poly([b, a]);
      ans = R.mul(R).scale(4);
      withPi = true;
      dis = new PolyDistractors(ans, true)
        .add(new Poly([b * b, 0, a * a]).scale(4), "distribution", "Square the whole binomial: $(ax + b)^2$ has a middle term.")
        .add(R.mul(R).scale(16), "exponent-rules", "Only the radius is squared, not the 4: the formula is $4\\pi r^2$.")
        .add(R.mul(R).scale(frac(4, 3)), "formula-confusion", "$\\frac{4}{3}\\pi r^2$ mixes the volume's $\\frac{4}{3}$ into the surface-area formula.");
      prompt = `A sphere has radius $${lin(a, b)}$ units. Write a polynomial in standard form for its surface area. Keep $\\pi$ in your answer (type pi).`;
      hints = ["Surface area of a sphere $= 4\\pi r^2$.", "Square the binomial radius first; the 4 and $\\pi$ stay outside until the end.", `$(${linTex(a, b)})^2 = ${R.mul(R).toTex()}$.`];
      solution = [
        { text: "Surface area of a sphere.", math: "SA = 4\\pi r^2" },
        { text: "Substitute and square the binomial.", math: `SA = 4\\pi${lin(a, b)}^2 = 4\\pi\\left(${R.mul(R).toTex()}\\right)` },
        { text: "Distribute $4\\pi$.", math: `SA = ${polyTexPi(ans, true)}` },
      ];
      Object.assign(params, { a, b });
    } else if (kind === "box-volume") {
      const a = rng.int(1, 3);
      const b = rng.nonZero(7);
      const c = rng.int(1, 4);
      const d = rng.nonZero(7);
      const e = rng.int(1, 4);
      const f = rng.nonZero(7);
      const prod = new Poly([b, a]).mul(new Poly([d, c])).mul(new Poly([f, e]));
      ans = prod;
      dis = new PolyDistractors(ans, false)
        .add(new Poly([b * d * f, 0, 0, a * c * e]), "distribution", "Multiplying polynomials needs every term times every term: do not just multiply first terms and last terms.")
        .add(new Poly([b, a]).add(new Poly([d, c])).add(new Poly([f, e])), "formula-confusion", "Volume multiplies the three dimensions; it does not add them.")
        .add(new Poly([b, a]).mul(new Poly([d, c])).mul(new Poly([f, e])).scale(2), "formula-confusion", "Volume is $lwh$ with no factor of 2.");
      prompt = `A rectangular box has length $${lin(a, b)}$, width $${lin(c, d)}$ and height $${lin(e, f)}$ (all in centimeters). Write a polynomial in standard form for its volume.`;
      diagram = { type: "solid", solid: "rect-prism", labels: { l: linPlain(a, b), w: linPlain(c, d), h: linPlain(e, f) } };
      const first = new Poly([b, a]).mul(new Poly([d, c]));
      hints = ["$V = lwh$.", "Multiply two of the binomials first and combine like terms.", `$${lin(a, b)}${lin(c, d)} = ${first.toTex()}$; now multiply by the third binomial.`];
      solution = [
        { text: "Volume of a rectangular box.", math: "V = lwh" },
        { text: "Multiply the first two binomials.", math: `${lin(a, b)}${lin(c, d)} = ${first.toTex()}` },
        { text: "Multiply the result by the third binomial and combine like terms.", math: `V = \\left(${first.toTex()}\\right)${lin(e, f)} = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d, e, f });
    } else if (kind === "cyl-volume") {
      const a = rng.nonZero(5, 1);
      const r = new Poly([-Math.abs(a), 1]);
      const hc = rng.int(1, 3);
      const hb = rng.nonZero(5);
      const H = new Poly([hb, hc]);
      ans = r.mul(r).mul(H);
      withPi = true;
      dis = new PolyDistractors(ans, true)
        .add(new Poly([a * a, 0, 1]).mul(H), "distribution", "Square the whole binomial radius: $(x - a)^2 = x^2 - 2ax + a^2$.")
        .add(new Poly([-Math.abs(a), 1]).mul(H), "exponent-rules", "The radius must be SQUARED in $\\pi r^2 h$.")
        .add(r.mul(r).mul(H).scale(frac(1, 3)), "formula-confusion", "A cylinder's volume has no $\\frac{1}{3}$ (that is for a cone).");
      prompt = `A cylinder has radius $(x - ${Math.abs(a)})$ meters and height $${lin(hc, hb)}$ meters. Write a polynomial in standard form for its volume. Keep $\\pi$ in your answer (type pi).`;
      diagram = { type: "solid", solid: "cylinder", labels: { r: `x - ${Math.abs(a)}`, h: linPlain(hc, hb) } };
      hints = ["$V = \\pi r^2 h$.", "Square the radius binomial first, then multiply by the height binomial.", `$(x - ${Math.abs(a)})^2 = ${r.mul(r).toTex()}$.`];
      solution = [
        { text: "Volume of a cylinder.", math: "V = \\pi r^2 h" },
        { text: "Square the radius.", math: `(x - ${Math.abs(a)})^2 = ${r.mul(r).toTex()}` },
        { text: "Multiply by the height and by $\\pi$.", math: `V = \\pi\\left(${r.mul(r).toTex()}\\right)${lin(hc, hb)} = ${polyTexPi(ans, true)}` },
      ];
      Object.assign(params, { a: Math.abs(a), hc, hb });
    } else if (kind === "hyp-squared") {
      const a = rng.int(1, 4);
      const b = rng.nonZero(8);
      const c = rng.int(1, 4);
      const d = rng.nonZero(10);
      const L1 = new Poly([b, a]);
      const L2 = new Poly([d, c]);
      ans = L1.mul(L1).add(L2.mul(L2));
      dis = new PolyDistractors(ans, false)
        .add(new Poly([b * b + d * d, 0, a * a + c * c]), "distribution", "Square each binomial fully: $(ax + b)^2$ has a middle term $2abx$.")
        .add(L1.add(L2).mul(L1.add(L2)), "distribution", "$c^2 = a^2 + b^2$, NOT $(a + b)^2$.")
        .add(L1.mul(L1).sub(L2.mul(L2)), "sign-error", "The Pythagorean theorem ADDS the squares of the legs.");
      prompt = `A right triangle has legs $${lin(a, b)}$ and $${lin(c, d)}$ (in units). Use the Pythagorean theorem to write a polynomial in standard form for $c^2$, the square of the hypotenuse.`;
      hints = ["$c^2 = a^2 + b^2$ (the legs, not the hypotenuse, are given).", "Square each binomial separately: each has a middle term.", `$(${linTex(a, b)})^2 = ${L1.mul(L1).toTex()}$ and $(${linTex(c, d)})^2 = ${L2.mul(L2).toTex()}$.`];
      solution = [
        { text: "Pythagorean theorem.", math: "c^2 = a^2 + b^2" },
        { text: "Square each leg.", math: `${lin(a, b)}^2 = ${L1.mul(L1).toTex()},\\qquad ${lin(c, d)}^2 = ${L2.mul(L2).toTex()}` },
        { text: "Add and combine like terms.", math: `c^2 = ${polyTexPi(ans, false)}` },
      ];
      Object.assign(params, { a, b, c, d });
    } else if (kind === "cyl-sa") {
      const a = rng.int(1, 4);
      const r = new Poly([-a, 1]);
      const hb = rng.nonZero(5);
      const H = new Poly([hb, 1]);
      ans = r.mul(H).scale(2).add(r.mul(r).scale(2));
      withPi = true;
      dis = new PolyDistractors(ans, true)
        .add(r.mul(H).scale(2), "formula-confusion", "That is the lateral area only. Total surface area includes the two circular bases $2\\pi r^2$.")
        .add(r.mul(H).scale(2).add(new Poly([a * a, 0, 1]).scale(2)), "distribution", "Square the binomial radius fully: $(x - a)^2$ has a middle term.")
        .add(r.mul(H).scale(2).add(r.mul(r)), "formula-confusion", "A cylinder has TWO bases: $2\\pi r^2$.");
      prompt = `A cylinder has radius $(x - ${a})$ and height $(x ${hb < 0 ? "-" : "+"} ${Math.abs(hb)})$. Write a polynomial in standard form for its total surface area. Keep $\\pi$ in your answer (type pi).`;
      diagram = { type: "solid", solid: "cylinder", labels: { r: `x - ${a}`, h: `x ${hb < 0 ? "-" : "+"} ${Math.abs(hb)}` } };
      hints = ["$SA = 2\\pi r h + 2\\pi r^2$.", "Compute $rh$ and $r^2$ separately, multiply each by $2\\pi$, then add.", `$rh = ${r.mul(H).toTex()}$ and $r^2 = ${r.mul(r).toTex()}$.`];
      solution = [
        { text: "Total surface area of a cylinder.", math: "SA = 2\\pi r h + 2\\pi r^2" },
        { text: "Compute $rh$ and $r^2$.", math: `rh = ${r.mul(H).toTex()},\\qquad r^2 = ${r.mul(r).toTex()}` },
        { text: "Multiply by $2\\pi$ and add.", math: `SA = 2\\pi\\left(${r.mul(H).toTex()}\\right) + 2\\pi\\left(${r.mul(r).toTex()}\\right)` },
        { text: "Combine like terms.", math: `SA = ${polyTexPi(ans, true)}` },
      ];
      Object.assign(params, { a, hb });
    } else if (kind === "box-sa") {
      const L = new Poly([rng.int(2, 6), 1]);
      const W = new Poly([-rng.int(1, 3), rng.int(2, 3)]);
      const H = new Poly([rng.int(1, 5), rng.int(2, 4)]);
      ans = L.mul(W).add(L.mul(H)).add(W.mul(H)).scale(2);
      dis = new PolyDistractors(ans, false, "s")
        .add(L.mul(W).add(L.mul(H)).add(W.mul(H)), "formula-confusion", "You counted each pair of faces once; there are 6 faces, so double the sum.")
        .add(L.mul(W).mul(H), "formula-confusion", "That is the volume, not the surface area.")
        .add(L.mul(W).add(L.mul(H)).scale(2), "concept-misread", "You left out one pair of faces ($w \\cdot h$).");
      prompt = `A rectangular box has length $(${L.toTex("s")})$, width $(${W.toTex("s")})$ and height $(${H.toTex("s")})$. Write a polynomial in $s$ for its total surface area, in standard form.`.replace(/\*/g, "");
      hints = ["$SA = 2lw + 2lh + 2wh$.", "Multiply each pair of dimensions, add the three products, then double the sum.", "Combine like terms at the end."];
      const lw = L.mul(W);
      const lh = L.mul(H);
      const wh = W.mul(H);
      solution = [
        { text: "Surface area of a rectangular box.", math: "SA = 2(lw + lh + wh)" },
        { text: "The three products.", math: `lw = ${lw.toTex("s")},\\quad lh = ${lh.toTex("s")},\\quad wh = ${wh.toTex("s")}` },
        { text: "Add them and double.", math: `SA = 2\\left(${lw.add(lh).add(wh).toTex("s")}\\right) = ${ans.toTex("s")}` },
      ];
      const stored = ans;
      Object.assign(params, { l0: L.coeff(0).toString(), l1: L.coeff(1).toString(), w0: W.coeff(0).toString(), w1: W.coeff(1).toString(), h0: H.coeff(0).toString(), h1: H.coeff(1).toString() });
      return {
        prompt,
        diagram: { type: "solid", solid: "rect-prism", labels: { l: L.toTex("s"), w: W.toTex("s"), h: H.toTex("s") } },
        answer: { kind: "expression", expr: polyPlainPi(stored, false, "s"), variables: ["s"], form: "expanded", display: stored.toTex("s") },
        answerDisplay: stored.toTex("s"),
        inputHint: "Expanded, in s: like 12s^2 + 5s - 7",
        hints,
        solution,
        distractors: dis.list().map((d) => d),
        misconceptions: ["distribution", "formula-confusion"],
        params: { ...params, withPi: 0 },
      };
    } else {
      const a = rng.int(1, 3);
      const rr = new Poly([a, 1]);
      const hc = rng.int(1, 2) * 3;
      const H = new Poly([rng.nonZero(3), hc]);
      ans = rr.mul(rr).mul(H).scale(frac(1, 3));
      withPi = true;
      dis = new PolyDistractors(ans, true)
        .add(rr.mul(rr).mul(H), "formula-confusion", "You forgot the $\\frac{1}{3}$ in a cone's volume.")
        .add(new Poly([a * a, 0, 1]).mul(H).scale(frac(1, 3)), "distribution", "Square the whole binomial radius: $(x + a)^2 = x^2 + 2ax + a^2$.")
        .add(rr.mul(H).scale(frac(1, 3)), "exponent-rules", "The radius is SQUARED in $\\frac{1}{3}\\pi r^2 h$.");
      prompt = `A cone has radius $(x + ${a})$ and height $${lin(hc, H.coeff(0))}$. Write a polynomial in standard form for its volume. Keep $\\pi$ in your answer (type pi) and use fractions rather than decimals.`;
      hints = ["$V = \\frac{1}{3}\\pi r^2 h$.", "The height's coefficients are multiples of 3, so the $\\frac{1}{3}$ simplifies nicely: divide the height by 3 first.", `$\\frac{1}{3}\\cdot${lin(hc, H.coeff(0))}$ is the same as dividing every term by 3.`];
      solution = [
        { text: "Volume of a cone.", math: "V = \\frac{1}{3}\\pi r^2 h" },
        { text: "Square the radius.", math: `(x + ${a})^2 = ${rr.mul(rr).toTex()}` },
        { text: "Multiply by the height and by $\\frac{1}{3}\\pi$.", math: `V = \\frac{\\pi}{3}\\left(${rr.mul(rr).toTex()}\\right)${lin(hc, H.coeff(0))} = ${polyTexPi(ans, true)}` },
      ];
      Object.assign(params, { a, hc, hb: H.coeff(0).toString() });
    }
    return {
      prompt,
      diagram,
      answer: { kind: "expression", expr: polyPlainPi(ans, withPi), variables: ["x"], form: "expanded", display: polyTexPi(ans, withPi) },
      answerDisplay: polyTexPi(ans, withPi),
      inputHint: withPi ? "e.g. pi*x^3 - 5*pi*x^2" : "Expanded, like x^3 - 18x^2 + 108x - 216",
      hints,
      solution: solution.map((s) => ({ text: s.text, math: s.math })),
      distractors: dis.list(),
      misconceptions: ["distribution", "formula-confusion", "exponent-rules"],
      params: { ...params, withPi: withPi ? 1 : 0 },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "expression") return ["expected expression"];
    const k = p.kind as SKind2;
    const n = (key: string) => Number(p[key]);
    const fr = (key: string) => {
      const [a, b] = String(p[key]).split("/").map(Number);
      return (a ?? 0) / (b ?? 1);
    };
    const v = q.answer.variables[0]!;
    const out: string[] = [];
    for (const x of [-2.5, -1, 0, 1.5, 3, 4.25]) {
      let want = NaN;
      switch (k) {
        case "cube-volume":
          want = (n("a") * x + n("b")) ** 3;
          break;
        case "sphere-sa":
          want = 4 * Math.PI * (n("a") * x + n("b")) ** 2;
          break;
        case "box-volume":
          want = (n("a") * x + n("b")) * (n("c") * x + n("d")) * (n("e") * x + n("f"));
          break;
        case "cyl-volume":
          want = Math.PI * (x - n("a")) ** 2 * (n("hc") * x + n("hb"));
          break;
        case "hyp-squared":
          want = (n("a") * x + n("b")) ** 2 + (n("c") * x + n("d")) ** 2;
          break;
        case "cyl-sa":
          want = 2 * Math.PI * (x - n("a")) * (x + n("hb")) + 2 * Math.PI * (x - n("a")) ** 2;
          break;
        case "box-sa": {
          const l = fr("l0") + fr("l1") * x;
          const w = fr("w0") + fr("w1") * x;
          const h = fr("h0") + fr("h1") * x;
          want = 2 * (l * w + l * h + w * h);
          break;
        }
        case "cone-volume":
          want = (Math.PI / 3) * (x + n("a")) ** 2 * (n("hc") * x + fr("hb"));
          break;
      }
      const node = parseExpression(q.answer.expr, [v]);
      const got = evaluate(node, { [v]: x });
      if (typeof got !== "number" || !approxEq(want, got, 1e-9)) out.push(`at ${v}=${x}: expected ${want}, got ${String(got)}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

type VMode = "perimeter-area" | "quadratic-area" | "box-volume" | "pythag";

export const polySolve: QuestionTemplate = {
  id: "u4.poly-geometry.solve",
  skillId: "u4.poly-geometry",
  title: "Use a polynomial measure to find x",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const mode: VMode = difficulty === 3 ? "perimeter-area" : difficulty === 4 ? rng.pick<VMode>(["box-volume", "pythag"]) : "quadratic-area";
    let prompt = "";
    let value = 0;
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    const dis: { v: number; m: MisconceptionId; f: string }[] = [];
    const params: Record<string, number | string> = { mode };
    let unit = "square units";
    let display = "";
    if (mode === "perimeter-area") {
      const x = rng.int(2, 9);
      const a = rng.int(2, 4);
      const b = rng.int(1, 6);
      const c = rng.int(1, 3);
      const d = rng.int(1, 6);
      const P = 2 * ((a * x + b) + (c * x + d));
      const A = (a * x + b) * (c * x + d);
      value = A;
      prompt = `A rectangle has length $${lin(a, b)}$ cm and width $${lin(c, d)}$ cm. Its perimeter is ${P} cm. Find the area of the rectangle in square centimeters.`;
      hints = ["Write the perimeter as an expression in $x$ and set it equal to the given perimeter.", `$2${lin(a, b)} + 2${lin(c, d)} = ${P}$. Solve for $x$.`, `Then substitute $x = ${x}$ into length × width.`];
      solution = [
        { text: "Set up the perimeter equation.", math: `2${lin(a, b)} + 2${lin(c, d)} = ${P} \\;\\Rightarrow\\; ${2 * (a + c)}x + ${2 * (b + d)} = ${P}` },
        { text: "Solve for $x$.", math: `${2 * (a + c)}x = ${P - 2 * (b + d)} \\;\\Rightarrow\\; x = ${x}` },
        { text: "Find the dimensions.", math: `l = ${a * x} + ${b} = ${a * x + b},\\qquad w = ${c * x} + ${d} = ${c * x + d}` },
        { text: "Area.", math: `A = (${a * x + b})(${c * x + d}) = ${A}\\text{ cm}^2` },
      ];
      dis.push({ v: x, m: "concept-misread", f: "That is $x$, but the question asks for the AREA." });
      dis.push({ v: P, m: "concept-misread", f: "That is the perimeter you were given. Find $x$, then the area." });
      dis.push({ v: (a * x + b) + (c * x + d), m: "formula-confusion", f: "Area multiplies length and width; it does not add them." });
      Object.assign(params, { x, a, b, c, d });
      display = `${A}\\text{ cm}^2`;
    } else if (mode === "box-volume") {
      const x = rng.int(2, 6);
      const k = rng.int(2, 5);
      const V = x * (x + k) * 2;
      value = x;
      unit = "";
      prompt = `A rectangular box has length $x$ meters, width $(x + ${k})$ meters and height 2 meters. Its volume is ${V} cubic meters. Find $x$ (in meters). (Hint: $x$ is a positive whole number.)`;
      hints = ["Set up $V = lwh$ and simplify to a quadratic.", `$2x(x + ${k}) = ${V}$ becomes $x^2 + ${k}x - ${V / 2} = 0$.`, "Factor (or use the quadratic formula) and keep the positive solution."];
      const root2 = -(x + k);
      solution = [
        { text: "Volume equation.", math: `x(x + ${k})(2) = ${V}` },
        { text: "Divide by 2 and move everything to one side.", math: `x^2 + ${k}x - ${V / 2} = 0` },
        { text: "Factor.", math: `(x - ${x})(x + ${x + k}) = 0` },
        { text: `The solutions are $x = ${x}$ and $x = ${root2}$. A length must be positive.`, math: `x = ${x}` },
      ];
      dis.push({ v: -(x + k), m: "sign-error", f: "A length cannot be negative: reject that root." });
      dis.push({ v: V / 2, m: "arithmetic", f: "Check your factoring: the roots multiply to the constant term." });
      dis.push({ v: x + k, m: "concept-misread", f: "That is the width, not $x$." });
      Object.assign(params, { x, k, V });
      display = `${x}\\text{ m}`;
    } else if (mode === "pythag") {
      // right triangle with legs x and (x + a), hypotenuse (x + b), integer solution
      const t = rng.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]] as const);
      const [p1, p2, h] = t;
      // legs x = p1, x + a = p2, hyp = x + b  (a = p2 - p1, b = h - p1)
      const a = p2 - p1;
      const b = h - p1;
      value = p1;
      unit = "";
      prompt = `A right triangle has legs $x$ and $(x + ${a})$ and hypotenuse $(x + ${b})$ (all in inches). Find $x$ (in inches). (Hint: $x$ is a positive whole number.)`;
      hints = ["Use $a^2 + b^2 = c^2$ with the polynomial sides.", `$x^2 + (x + ${a})^2 = (x + ${b})^2$. Expand all three squares.`, "Collect everything on one side to get a quadratic, then factor."];
      const lhs = new Poly([a * a, 2 * a, 2]);
      const rhs = new Poly([b * b, 2 * b, 1]);
      const diff = lhs.sub(rhs);
      solution = [
        { text: "Pythagorean theorem with the polynomial sides.", math: `x^2 + (x + ${a})^2 = (x + ${b})^2` },
        { text: "Expand the squares.", math: `${lhs.toTex()} = ${rhs.toTex()}` },
        { text: "Subtract the right side.", math: `${diff.toTex()} = 0` },
        { text: "Factor and keep the positive solution.", math: `(x - ${p1})(x + ${(p1 * (p1 - 2 * b + 2 * a) !== 0 ? (b * b - a * a) / p1 : 0).toFixed(0)}) = 0 \\;\\Rightarrow\\; x = ${p1}`.replace(/\(x \+ -/g, "(x - ") },
      ];
      dis.push({ v: p2, m: "concept-misread", f: "That is the longer leg's length, not $x$." });
      dis.push({ v: h, m: "concept-misread", f: "That is the hypotenuse's length, not $x$." });
      dis.push({ v: a, m: "distribution", f: "Check the expansion: $(x + a)^2$ has a middle term $2ax$." });
      Object.assign(params, { x: p1, a, b });
      display = `${p1}\\text{ in}`;
    } else {
      const x = rng.int(3, 9);
      const k = rng.int(2, 8);
      const A = x * (x + k);
      const perim = 2 * (x + x + k);
      value = perim;
      prompt = `A rectangle has length $(x + ${k})$ feet and width $x$ feet, and its area is ${A} square feet. Find the perimeter of the rectangle in feet. (Hint: set up and solve a quadratic equation; $x$ is a positive whole number.)`;
      hints = ["Area gives a quadratic equation: $x(x + " + k + ") = " + A + "$.", `Write it as $x^2 + ${k}x - ${A} = 0$ and factor.`, "Use the positive root to find both dimensions, then add all four sides."];
      solution = [
        { text: "Area equation.", math: `x(x + ${k}) = ${A} \\;\\Rightarrow\\; x^2 + ${k}x - ${A} = 0` },
        { text: "Factor.", math: `(x - ${x})(x + ${x + k}) = 0` },
        { text: "Width must be positive.", math: `x = ${x}\\text{ ft},\\qquad \\text{length} = ${x + k}\\text{ ft}` },
        { text: "Perimeter.", math: `P = 2(${x}) + 2(${x + k}) = ${perim}\\text{ ft}` },
      ];
      dis.push({ v: x, m: "concept-misread", f: "That is only the width; the question asks for the perimeter." });
      dis.push({ v: A, m: "concept-misread", f: "That is the area you were given." });
      dis.push({ v: x + (x + k), m: "formula-confusion", f: "You added only one length and one width; the perimeter uses each twice." });
      Object.assign(params, { x, k, A });
      display = `${perim}\\text{ ft}`;
    }
    const D: Distractor[] = [];
    const seen = new Set<number>([value]);
    for (const d of dis) {
      if (seen.has(d.v)) continue;
      seen.add(d.v);
      D.push({ value: String(d.v), misconception: d.m, feedback: d.f });
    }
    void unit;
    return {
      prompt,
      answer: numExact(frac(value)),
      answerDisplay: display,
      inputHint: "A whole number",
      hints,
      solution,
      distractors: D.slice(0, 3),
      misconceptions: ["distribution", "concept-misread"],
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const n = (k: string) => Number(p[k]);
    let want = NaN;
    switch (p.mode as VMode) {
      case "perimeter-area":
        want = (n("a") * n("x") + n("b")) * (n("c") * n("x") + n("d"));
        // consistency with the stated perimeter
        break;
      case "box-volume":
        want = n("x");
        if (n("x") * (n("x") + n("k")) * 2 !== n("V")) return ["volume mismatch"];
        break;
      case "pythag":
        want = n("x");
        if (n("x") ** 2 + (n("x") + n("a")) ** 2 !== (n("x") + n("b")) ** 2) return ["pythagorean mismatch"];
        break;
      case "quadratic-area":
        want = 2 * (n("x") + n("x") + n("k"));
        if (n("x") * (n("x") + n("k")) !== n("A")) return ["area mismatch"];
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const polyClassify: QuestionTemplate = {
  id: "u4.poly-geometry.classify",
  skillId: "u4.poly-geometry",
  title: "Classify a geometric expression",
  difficulties: [2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    // Build a polynomial from a geometric formula, then classify by degree and number of terms.
    type G = { prompt: string; poly: Poly };
    const gens: G[] = [];
    {
      const [a, b] = randLin(rng, 4, 7);
      const [c, d] = randLin(rng, 4, 7);
      gens.push({ prompt: `the area of a rectangle with length $${lin(a, b)}$ and width $${lin(c, d)}$`, poly: new Poly([b, a]).mul(new Poly([d, c])) });
      gens.push({ prompt: `the perimeter of a rectangle with length $${lin(a, b)}$ and width $${lin(c, d)}$`, poly: new Poly([b, a]).add(new Poly([d, c])).scale(2) });
    }
    if (difficulty === 3) {
      const a = rng.int(1, 3);
      const b = rng.nonZero(5);
      gens.push({ prompt: `the volume of a cube with edge $${lin(a, b)}$`, poly: new Poly([b, a]).pow(3) });
      const s = rng.int(2, 6);
      gens.push({ prompt: `the area of a square with side $x^2 + ${s}x$ minus the area of a square with side $${s + 1}x$`, poly: new Poly([0, s, 1]).pow(2).sub(new Poly([0, s + 1]).pow(2)) });
    }
    const g = rng.pick(gens);
    const p = g.poly;
    const deg = p.degree();
    const terms = p.c.filter((c) => !c.isZero()).length;
    const degName = (d: number) => (d === 1 ? "linear" : d === 2 ? "quadratic" : d === 3 ? "cubic" : "quartic");
    const termName = (t: number) => (t === 1 ? "monomial" : t === 2 ? "binomial" : t === 3 ? "trinomial" : `polynomial with ${t} terms`);
    const label = (d: number, t: number) => `${degName(d)} ${termName(t)}`;
    const correct = label(deg, terms);
    const cands: { l: string; m: ChoiceOption["misconception"]; f: string }[] = [
      { l: label(deg + 1 > 4 ? deg - 1 : deg + 1, terms), m: "concept-misread", f: "Check the DEGREE: it is the highest exponent of $x$ in the simplified expression." },
      { l: label(deg, terms === 1 ? 2 : terms === 2 ? 3 : terms - 1), m: "concept-misread", f: "Count the terms after simplifying and combining like terms." },
      { l: label(deg === 1 ? 2 : deg - 1, terms === 3 ? 2 : terms + 1), m: "concept-misread", f: "Both the degree and the number of terms need a second look." },
      { l: label(deg === 1 ? 3 : 1, terms), m: "concept-misread", f: "The degree is the largest exponent after multiplying out." },
    ];
    const seen = new Set<string>([correct]);
    const wrong = cands.filter((c) => (seen.has(c.l) ? false : (seen.add(c.l), true))).slice(0, 3);
    const items = rng.shuffle([{ l: correct, ok: true, m: undefined as ChoiceOption["misconception"], f: "" }, ...wrong.map((w) => ({ l: w.l, ok: false, m: w.m, f: w.f }))]);
    const options: ChoiceOption[] = items.map((it, i) => ({ id: `o${i}`, label: it.l, misconception: it.ok ? undefined : it.m, feedback: it.ok ? undefined : it.f }));
    const cid = options[items.findIndex((it) => it.ok)]!.id;
    return {
      prompt: `Write an expression for ${g.prompt}, simplify it, and decide how best to describe the result.`,
      answer: { kind: "choice", options, correct: cid },
      answerDisplay: `\\text{${correct}: } ${polyTexPi(p, false)}`,
      hints: ["Multiply out and combine like terms first.", "Degree = highest exponent of $x$. Count the terms that remain.", `After simplifying you get ${terms} term${terms === 1 ? "" : "s"}.`],
      solution: [{ text: "Write and simplify the expression.", math: polyTexPi(p, false) }, { text: `The highest exponent is ${deg} and there ${terms === 1 ? "is 1 term" : `are ${terms} terms`}, so it is a ${correct}.` }],
      misconceptions: ["concept-misread", "distribution"],
      params: { deg, terms, coeffs: p.c.map((c) => c.toString()).join(",") },
    };
  },
  verify(q) {
    const p = q.params as { deg: number; terms: number; coeffs: string };
    const cs = p.coeffs.split(",").map((s) => {
      const [a, b] = s.split("/").map(Number);
      return (a ?? 0) / (b ?? 1);
    });
    const nz = cs.filter((c) => Math.abs(c) > 1e-12);
    let hi = 0;
    cs.forEach((c, i) => {
      if (Math.abs(c) > 1e-12) hi = i;
    });
    return hi === p.deg && nz.length === p.terms ? [] : ["classification mismatch"];
  },
};

export const TEMPLATES_POLY = [polyAreaPerimeter, polySolid, polySolve, polyClassify];
