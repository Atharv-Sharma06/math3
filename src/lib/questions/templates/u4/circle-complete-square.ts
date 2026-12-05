import { Frac, frac } from "@/lib/math/frac";
import { num, plain, radicalPlain, radicalTex, signed, simplifySqrt, term } from "@/lib/math/tex";
import type { AnswerSpec, ChoiceOption, QuestionTemplate } from "../../types";
import { circleTex, isPerfectSquare, numExact, pointTex } from "./shared";

/** x^2 + y^2 + Dx + Ey + F = 0, optionally multiplied through by `a` and rearranged. */
function generalTex(D: Frac, E: Frac, F: Frac, a = 1, arrange = 0): string {
  const lead = a === 1 ? "" : `${a}`;
  const xy = `${lead}x^{2} + ${lead}y^{2}`;
  const sc = (v: Frac) => v.mul(a);
  if (arrange === 1) {
    // constant moved to the right side
    const rhs = sc(F).neg();
    return `${xy}${term(sc(D), "x", 1, false)}${term(sc(E), "y", 1, false)} = ${num(rhs)}`;
  }
  if (arrange === 2 && !E.isZero()) {
    // y-term moved to the right side
    const right = `${term(sc(E).neg(), "y", 1, true)}${sc(F).isZero() ? "" : ` ${signed(sc(F).neg())}`}`;
    return `${xy}${term(sc(D), "x", 1, false)} = ${right}`;
  }
  return `${xy}${term(sc(D), "x", 1, false)}${term(sc(E), "y", 1, false)}${sc(F).isZero() ? "" : ` ${signed(sc(F))}`} = 0`;
}

/** r = sqrt(n)/2 for an integer n, as exact plain text, LaTeX and value. */
function halfRoot(n: number): { plainStr: string; tex: string; value: number } {
  const { outside, inside } = simplifySqrt(n);
  const value = Math.sqrt(n) / 2;
  if (inside === 1) {
    const f = frac(outside, 2);
    return { plainStr: f.toString(), tex: f.toTex(), value };
  }
  const g = outside % 2 === 0 ? outside / 2 : outside;
  const den = outside % 2 === 0 ? 1 : 2;
  const coef = g === 1 ? "" : `${g}`;
  return {
    plainStr: `${g === 1 ? "" : `${g}*`}sqrt(${inside})${den === 2 ? "/2" : ""}`,
    tex: den === 2 ? `\\frac{${coef}\\sqrt{${inside}}}{2}` : `${coef}\\sqrt{${inside}}`,
    value,
  };
}

interface Circ {
  h: Frac;
  k: Frac;
  r2: Frac;
  D: Frac;
  E: Frac;
  F: Frac;
}

function fromCenter(h: Frac, k: Frac, r2: Frac): Circ {
  return { h, k, r2, D: h.mul(-2), E: k.mul(-2), F: h.mul(h).add(k.mul(k)).sub(r2) };
}

function radiusAnswer(c: Circ): { spec: Extract<AnswerSpec, { kind: "numeric" }>; tex: string } {
  const n4 = c.r2.mul(4);
  if (c.r2.isInteger()) {
    const r2 = c.r2.n;
    const perfect = isPerfectSquare(r2);
    return {
      spec: { kind: "numeric", value: Math.sqrt(r2), exact: radicalPlain(1, r2), display: radicalTex(1, r2), requireExact: !perfect, form: "simplified-radical" },
      tex: radicalTex(1, r2),
    };
  }
  const hr = halfRoot(n4.n);
  return {
    spec: { kind: "numeric", value: hr.value, exact: hr.plainStr, display: hr.tex, requireExact: !(frac(Math.round(hr.value * 2), 2).toNumber() === hr.value), form: "simplified-radical" },
    tex: hr.tex,
  };
}

/** Pick a circle with the structure each level needs. */
function pickCircle(rng: import("@/lib/math/rng").Rng, level: "even-square" | "even-radical" | "half" | "scaled"): Circ {
  let h = frac(rng.nonZero(7));
  let k = frac(rng.nonZero(7));
  if (rng.chance(0.15)) h = frac(0);
  else if (rng.chance(0.15)) k = frac(0);
  if (level === "even-square") return fromCenter(h, k, frac(rng.int(2, 11) ** 2));
  if (level === "even-radical" || level === "scaled") {
    let r2 = rng.int(3, 60);
    while (isPerfectSquare(r2)) r2 = rng.int(3, 60);
    return fromCenter(h, k, frac(rng.chance(0.2) ? rng.int(2, 9) ** 2 : r2));
  }
  // half: x-center a half-integer (D odd), y-center an integer; r = m/2 or sqrt(n)/2 with n = D^2 + E^2 - 4F
  h = frac(rng.nonZero(9, 1) * 2 + (rng.chance(0.5) ? 1 : -1), 2);
  k = frac(rng.nonZero(6));
  if (rng.chance(0.5)) [h, k] = [k, h];
  // n = 4 r^2 an integer, odd (so r is not an integer): choose n odd between 5 and 70
  const n = rng.pick([5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53, 65]);
  return fromCenter(h, k, frac(n, 4));
}

/* ------------------------------------------------------------------ */

export const csCenterRadius: QuestionTemplate = {
  id: "u4.circle-complete-square.center-radius",
  skillId: "u4.circle-complete-square",
  title: "Center and radius by completing the square",
  difficulties: [2, 3, 4, 5],
  formats: ["equation", "radical"],
  calculator: "none",
  seconds: 180,
  generate({ rng, difficulty }) {
    const level = difficulty === 2 ? "even-square" : difficulty === 3 ? "even-radical" : difficulty === 4 ? "half" : "scaled";
    const c = pickCircle(rng, level);
    const a = difficulty === 5 ? rng.pick([2, 3, 4]) : 1;
    const arrange = difficulty === 3 ? rng.int(0, 2) : difficulty === 5 ? rng.int(0, 1) : 0;
    const eq = generalTex(c.D, c.E, c.F, a, arrange);
    const { spec, tex: rTex } = radiusAnswer(c);
    const hHalf = c.D.div(2);
    const kHalf = c.E.div(2);
    const sq = (v: Frac) => (v.isZero() ? "0" : num(v.div(2).pow(2)));
    const xTerm = c.D.isZero() ? "" : `(x^{2} ${term(c.D, "x", 1, false).trim()}\\;+\\;${sq(c.D)})`;
    const yTerm = c.E.isZero() ? "" : `(y^{2} ${term(c.E, "y", 1, false).trim()}\\;+\\;${sq(c.E)})`;
    void xTerm;
    void yTerm;
    const before = a === 1 ? "" : `Divide every term by ${a} first, so the $x^2$ and $y^2$ coefficients are 1. `;
    const rhsNum = c.F.neg().add(c.h.mul(c.h)).add(c.k.mul(c.k));
    return {
      prompt: `A circle has the equation $${eq}$. Complete the square to find its center and radius.${difficulty >= 3 ? " Write the radius as a simplified radical if it is not a whole number or a simple fraction." : ""}`,
      answer: {
        kind: "composite",
        parts: [
          { id: "center", label: "Center $(h, k)$", answer: { kind: "point", x: c.h.toNumber(), y: c.k.toNumber(), display: pointTex(c.h, c.k) }, inputHint: "like (3, -2) or (1.5, 4)" },
          { id: "radius", label: "Radius $r$", answer: spec, inputHint: "like 5 or 2sqrt(3) or sqrt(13)/2" },
        ],
      },
      answerDisplay: `\\text{center } ${pointTex(c.h, c.k)},\\; r = ${rTex}`,
      hints: [
        `Group the $x$ terms and the $y$ terms, and move the constant to the right side. ${before}`,
        `Add $\\left(\\tfrac{b}{2}\\right)^2$ to BOTH sides for each variable: $x$ uses $\\left(${num(hHalf)}\\right)^2 = ${num(hHalf.mul(hHalf))}$ and $y$ uses $\\left(${num(kHalf)}\\right)^2 = ${num(kHalf.mul(kHalf))}$.`,
        `After factoring, the right side is $r^2 = ${num(c.r2)}$. The center coordinates are the OPPOSITES of the signs inside the parentheses.`,
      ],
      solution: [
        ...(a === 1 ? [] : [{ text: `Divide every term by ${a}.`, math: generalTex(c.D, c.E, c.F, 1, 0) }]),
        { text: "Group the $x$ terms and $y$ terms and move the constant to the right.", math: `(x^{2} ${term(c.D, "x", 1, false)}) + (y^{2} ${term(c.E, "y", 1, false)}) = ${num(c.F.neg())}`.replace(/\+ 0[xy]/g, "") },
        { text: `Add $\\left(\\frac{b}{2}\\right)^2$ to both sides for each variable: $${num(hHalf.mul(hHalf))}$ for $x$ and $${num(kHalf.mul(kHalf))}$ for $y$.`, math: `(x^{2} ${term(c.D, "x", 1, false)} + ${num(hHalf.mul(hHalf))}) + (y^{2} ${term(c.E, "y", 1, false)} + ${num(kHalf.mul(kHalf))}) = ${num(c.F.neg())} + ${num(hHalf.mul(hHalf))} + ${num(kHalf.mul(kHalf))}` },
        { text: "Factor both perfect-square trinomials and simplify the right side.", math: circleTex(c.h, c.k, c.r2) },
        { text: `Read off the center and radius: $r = \\sqrt{${num(c.r2)}}$.`, math: `\\text{center } ${pointTex(c.h, c.k)},\\quad r = ${rTex}` },
      ],
      misconceptions: ["completing-square", "sign-error"],
      params: { h: c.h.toString(), k: c.k.toString(), r2: c.r2.toString(), D: c.D.toString(), E: c.E.toString(), F: c.F.toString(), a, rhsNum: rhsNum.toString() },
    };
  },
  verify(q) {
    const p = q.params as { h: string; k: string; r2: string; D: string; E: string; F: string };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const [c, r] = q.answer.parts;
    if (c!.answer.kind !== "point" || r!.answer.kind !== "numeric") return ["bad parts"];
    const D = fr(p.D);
    const E = fr(p.E);
    const F = fr(p.F);
    // The center is (-D/2, -E/2) and r^2 = D^2/4 + E^2/4 - F.
    const out: string[] = [];
    if (Math.abs(c!.answer.x + D / 2) > 1e-9 || Math.abs(c!.answer.y + E / 2) > 1e-9) out.push("center != (-D/2, -E/2)");
    const r2 = (D * D) / 4 + (E * E) / 4 - F;
    if (Math.abs(r!.answer.value ** 2 - r2) > 1e-9) out.push("r^2 mismatch");
    return out;
  },
};

function fr(s: string): number {
  const [n, d] = s.split("/").map(Number);
  return (n ?? 0) / (d ?? 1);
}

/* ------------------------------------------------------------------ */

export const csStandardForm: QuestionTemplate = {
  id: "u4.circle-complete-square.standard-form",
  skillId: "u4.circle-complete-square",
  title: "Choose the center-radius form",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const c = pickCircle(rng, difficulty === 4 ? "half" : "even-square");
    const arrange = difficulty === 3 ? rng.int(0, 2) : 0;
    const eq = generalTex(c.D, c.E, c.F, 1, arrange);
    const h = c.h;
    const k = c.k;
    const correct = circleTex(h, k, c.r2);
    const wrongRight = circleTex(h, k, c.F.neg()); // forgot to add squares to the right side
    const halves = circleTex(h, k, c.F.neg().add(h).add(k)); // added b/2 instead of (b/2)^2 -> wrong-ish
    const flip = circleTex(h.neg(), k.neg(), c.r2);
    const raw: { tex: string; mis?: ChoiceOption["misconception"]; fb?: string; ok?: boolean }[] = [
      { tex: correct, ok: true },
      { tex: wrongRight, mis: "completing-square", fb: "You completed the square on the left but did not add the same amounts to the right side. Add $(b/2)^2$ to BOTH sides." },
      { tex: halves, mis: "completing-square", fb: "You added $b/2$ instead of $(b/2)^2$. Square half of each coefficient before adding." },
      { tex: flip, mis: "sign-error", fb: "The signs inside the parentheses are reversed: $x^2 + Dx$ becomes $(x + D/2)^2$." },
    ];
    // Ensure labels are all different (drop duplicates, add a fallback distractor).
    const seen = new Set<string>();
    const kept = raw.filter((o) => (seen.has(o.tex) ? false : (seen.add(o.tex), true)));
    let extra = 1;
    while (kept.length < 4) {
      const t = circleTex(h, k, c.r2.add(extra));
      if (!seen.has(t)) {
        seen.add(t);
        kept.push({ tex: t, mis: "completing-square", fb: "Recompute the right side: $r^2 = F$-term moved over plus both added squares." });
      }
      extra++;
    }
    const order = rng.shuffle(kept);
    const options: ChoiceOption[] = order.map((o, i) => ({ id: `o${i}`, label: `$${o.tex}$`, misconception: o.ok ? undefined : o.mis, feedback: o.ok ? undefined : o.fb }));
    const cid = options[order.findIndex((o) => o.ok)]!.id;
    const hHalf = c.D.div(2);
    const kHalf = c.E.div(2);
    return {
      prompt: `Which equation is the center-radius form of $${eq}$?`,
      answer: { kind: "choice", options, correct: cid, display: correct },
      answerDisplay: correct,
      hints: [
        "Complete the square separately in $x$ and in $y$.",
        `Add $(b/2)^2$ to both sides: $\\left(${num(hHalf)}\\right)^2 = ${num(hHalf.mul(hHalf))}$ for $x$ and $\\left(${num(kHalf)}\\right)^2 = ${num(kHalf.mul(kHalf))}$ for $y$.`,
        `The right side becomes $${num(c.F.neg())} + ${num(hHalf.mul(hHalf))} + ${num(kHalf.mul(kHalf))} = ${num(c.r2)}$.`,
      ],
      solution: [
        { text: "Group $x$ terms and $y$ terms; the constant goes to the right.", math: `(x^{2} ${term(c.D, "x", 1, false)}) + (y^{2} ${term(c.E, "y", 1, false)}) = ${num(c.F.neg())}`.replace(/\+ 0[xy]/g, "") },
        { text: "Add $(b/2)^2$ to both sides.", math: `+ ${num(hHalf.mul(hHalf))} + ${num(kHalf.mul(kHalf))}` },
        { text: "Factor and simplify.", math: correct },
      ],
      misconceptions: ["completing-square", "sign-error"],
      params: { D: c.D.toString(), E: c.E.toString(), F: c.F.toString(), h: h.toString(), k: k.toString(), r2: c.r2.toString() },
    };
  },
  verify(q) {
    const p = q.params as { D: string; E: string; F: string; h: string; k: string; r2: string };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const D = fr(p.D);
    const E = fr(p.E);
    const F = fr(p.F);
    const out: string[] = [];
    // Independent check: expanding (x-h)^2 + (y-k)^2 - r^2 must give x^2 + y^2 + Dx + Ey + F.
    const h = fr(p.h);
    const k = fr(p.k);
    const r2 = fr(p.r2);
    if (Math.abs(-2 * h - D) > 1e-9 || Math.abs(-2 * k - E) > 1e-9 || Math.abs(h * h + k * k - r2 - F) > 1e-9) out.push("params do not expand to the given general form");
    const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct);
    if (!correct || correct.label !== `$${circleTex(frac(Math.round(h * 4), 4), frac(Math.round(k * 4), 4), frac(Math.round(r2 * 4), 4))}$`) out.push("correct option is not the center-radius form of the equation");
    if (q.answer.options.length !== 4) out.push("expected four options");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const csExpand: QuestionTemplate = {
  id: "u4.circle-complete-square.expand",
  skillId: "u4.circle-complete-square",
  title: "Expand to general form",
  difficulties: [2, 3, 4],
  formats: ["equation", "fraction"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    let h: Frac;
    let k: Frac;
    let r2: number;
    if (difficulty === 2) {
      h = frac(rng.nonZero(6));
      k = frac(rng.nonZero(6));
      r2 = rng.int(2, 9) ** 2;
    } else if (difficulty === 3) {
      h = frac(rng.int(-8, 8));
      k = frac(rng.int(-8, 8));
      if (h.isZero() && k.isZero()) k = frac(5);
      r2 = rng.chance(0.5) ? rng.int(2, 12) ** 2 : rng.int(3, 60);
    } else {
      h = frac(rng.nonZero(5, 1) * 2 + 1, rng.pick([2, 4]));
      k = frac(rng.nonZero(5, 1), rng.pick([2, 3, 5]));
      r2 = rng.int(2, 30);
    }
    const c = fromCenter(h, k, frac(r2));
    const eq = circleTex(h, k, c.r2);
    const sqh = h.mul(h);
    const sqk = k.mul(k);
    const parts: { id: string; label: string; answer: Exclude<AnswerSpec, { kind: "composite" }> }[] = [
      { id: "D", label: "$D$ (coefficient of $x$)", answer: numExact(c.D) },
      { id: "E", label: "$E$ (coefficient of $y$)", answer: numExact(c.E) },
      { id: "F", label: "$F$ (constant term)", answer: numExact(c.F) },
    ];
    return {
      prompt: `Expand $${eq}$ and move everything to the left so it has the form $x^2 + y^2 + Dx + Ey + F = 0$. Find $D$, $E$ and $F$.`,
      answer: { kind: "composite", parts },
      answerDisplay: `D = ${num(c.D)},\\; E = ${num(c.E)},\\; F = ${num(c.F)}`,
      inputHint: "Whole numbers or fractions like -3/2",
      hints: [
        "Multiply out each square: $(x - h)^2 = x^2 - 2hx + h^2$.",
        `$D = -2h = ${num(c.D)}$ and $E = -2k = ${num(c.E)}$.`,
        `$F = h^2 + k^2 - r^2 = ${num(sqh)} + ${num(sqk)} - ${r2}$.`,
      ],
      solution: [
        { text: "Expand both squares (watch the middle terms).", math: `x^{2} ${term(c.D, "x", 1, false)} + ${num(sqh)} + y^{2} ${term(c.E, "y", 1, false)} + ${num(sqk)} = ${r2}` },
        { text: "Subtract $r^2$ from both sides so the right side is 0.", math: `x^{2} + y^{2} ${term(c.D, "x", 1, false)} ${term(c.E, "y", 1, false)} + (${num(sqh)} + ${num(sqk)} - ${r2}) = 0` },
        { text: "Combine the constants.", math: `F = ${num(sqh)} + ${num(sqk)} - ${r2} = ${num(c.F)}` },
        { text: "Read off the coefficients.", math: `D = ${num(c.D)},\\; E = ${num(c.E)},\\; F = ${num(c.F)}` },
      ],
      misconceptions: ["distribution", "sign-error"],
      params: { h: h.toString(), k: k.toString(), r2, D: c.D.toString(), E: c.E.toString(), F: c.F.toString() },
    };
  },
  verify(q) {
    const p = q.params as { h: string; k: string; r2: number };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const h = fr(p.h);
    const k = fr(p.k);
    // Independent check: a point on the circle must satisfy x^2+y^2+Dx+Ey+F = 0.
    const get = (id: string) => {
      const a = q.answer.kind === "composite" ? q.answer.parts.find((x) => x.id === id)!.answer : undefined;
      return a && a.kind === "numeric" ? a.value : NaN;
    };
    const D = get("D");
    const E = get("E");
    const F = get("F");
    const r = Math.sqrt(p.r2);
    const out: string[] = [];
    for (const t of [0.3, 1.7, 3, 4.4, 5.9]) {
      const x = h + r * Math.cos(t);
      const y = k + r * Math.sin(t);
      if (Math.abs(x * x + y * y + D * x + E * y + F) > 1e-8) out.push("point on circle fails general form");
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const csClassify: QuestionTemplate = {
  id: "u4.circle-complete-square.classify",
  skillId: "u4.circle-complete-square",
  title: "Is it really a circle?",
  difficulties: [4, 5],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const h = frac(rng.nonZero(6));
    const k = frac(rng.nonZero(6));
    const roll = rng.next();
    const kind: "circle" | "point" | "empty" = roll < 0.4 ? "circle" : roll < 0.7 ? "point" : "empty";
    const r2n = kind === "circle" ? rng.int(2, 40) : kind === "point" ? 0 : -rng.int(1, 12);
    const c = fromCenter(h, k, frac(r2n));
    const a = difficulty === 5 ? rng.pick([2, 3]) : 1;
    const eq = generalTex(c.D, c.E, c.F, a, 0);
    const centerT = pointTex(h, k);
    const flipT = pointTex(h.neg(), k.neg());
    const rText = kind === "circle" ? radicalTex(1, r2n) : "";
    const labelCircle = `A circle with center $${centerT}$ and radius $${rText}$`;
    const labels = {
      circle: labelCircle,
      flipped: `A circle with center $${flipT}$ and radius $${kind === "circle" ? rText : radicalTex(1, Math.abs(r2n) || 1)}$`,
      point: `A single point, $${centerT}$`,
      empty: "No points at all (the graph is empty)",
      wrongRadius: `A circle with center $${centerT}$ and radius $${radicalTex(1, Math.abs(c.F.n) || 1)}$`,
      abs: `A circle with center $${centerT}$ and radius $${radicalTex(1, Math.abs(r2n) || 1)}$`,
    };
    type Key = keyof typeof labels;
    let order: Key[];
    let correct: Key;
    if (kind === "circle") {
      correct = "circle";
      order = ["circle", "flipped", "point", "empty"];
    } else if (kind === "point") {
      correct = "point";
      order = ["point", "wrongRadius", "empty", "flipped"];
    } else {
      correct = "empty";
      order = ["empty", "abs", "point", "flipped"];
    }
    const mis: Record<Key, { m: ChoiceOption["misconception"]; fb: string }> = {
      circle: { m: undefined, fb: "" },
      flipped: { m: "sign-error", fb: "The signs of the center are reversed. $(x + 3)^2$ means $x = -3$." },
      point: { m: "completing-square", fb: kind === "empty" ? "A single point would need $r^2 = 0$, but the right side is negative." : "Check the right side: it should equal $r^2$ after adding both squares." },
      empty: { m: "completing-square", fb: "The right side after completing the square is positive here, so real points exist." },
      wrongRadius: { m: "completing-square", fb: "You forgot to add the completed squares to the right side." },
      abs: { m: "concept-misread", fb: "A square can never equal a negative number, so $r^2 < 0$ has no real graph; you cannot just drop the minus sign." },
    };
    if (kind === "point") mis.empty.fb = "The right side is exactly 0, so one point (the center) satisfies the equation.";
    // dedupe labels
    const seen = new Set<string>();
    const finalOrder = order.filter((k2) => (seen.has(labels[k2]) ? false : (seen.add(labels[k2]), true)));
    const shuffled = rng.shuffle(finalOrder);
    const options: ChoiceOption[] = shuffled.map((kk, i) => ({ id: `o${i}`, label: labels[kk], misconception: kk === correct ? undefined : mis[kk].m, feedback: kk === correct ? undefined : mis[kk].fb }));
    const cid = options[shuffled.indexOf(correct)]!.id;
    const rhs = c.r2;
    return {
      prompt: `Complete the square to decide what the graph of $${eq}$ looks like.`,
      answer: { kind: "choice", options, correct: cid },
      answerDisplay: kind === "circle" ? `\\text{circle, center } ${centerT},\\; r = ${rText}` : kind === "point" ? `\\text{a single point } ${centerT}` : "\\text{no real graph}",
      hints: [
        a > 1 ? `Divide every term by ${a} first.` : "Complete the square in $x$ and in $y$, adding to BOTH sides.",
        "After completing the square the right side is $r^2$. Compare it with 0: positive gives a circle, zero a single point, negative no graph.",
        `The right side works out to $${num(rhs)}$.`,
      ],
      solution: [
        ...(a > 1 ? [{ text: `Divide by ${a}.`, math: generalTex(c.D, c.E, c.F, 1, 0) }] : []),
        { text: "Complete the square in both variables, adding the same amounts to both sides.", math: circleTex(h, k, rhs) },
        {
          text:
            kind === "circle"
              ? "The right side is positive, so this is a circle."
              : kind === "point"
                ? "The right side is 0, so only the center satisfies the equation: a single point."
                : "The right side is negative, but a sum of squares cannot be negative, so there are no real points.",
        },
      ],
      misconceptions: ["completing-square", "concept-misread"],
      params: { D: c.D.toString(), E: c.E.toString(), F: c.F.toString(), kind, r2n },
    };
  },
  verify(q) {
    const p = q.params as { D: string; E: string; F: string; kind: string };
    const r2 = fr(p.D) ** 2 / 4 + fr(p.E) ** 2 / 4 - fr(p.F);
    const want = r2 > 1e-9 ? "circle" : Math.abs(r2) < 1e-9 ? "point" : "empty";
    return want === p.kind ? [] : [`classification ${p.kind} != ${want}`];
  },
};

void plain;
export const TEMPLATES_CIRCLE_CS = [csCenterRadius, csStandardForm, csExpand, csClassify];
