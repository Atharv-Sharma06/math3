/**
 * Foundation templates for f.pythagorean (Pythagorean theorem & distance).
 * Owned by the unit 4 builder because unit 4's slant-height and circle work
 * leans on it. Exported through ./from-u4.ts.
 */
import { frac } from "@/lib/math/frac";
import { num, radicalPlain, radicalTex } from "@/lib/math/tex";
import type { ChoiceOption, Diagram, QuestionTemplate } from "../../types";
import { Distractors, approxEq, isPerfectSquare, numExact, numRounded, pickTriple, roundInstruction, rtext } from "../u4/shared";

function sqrtNumeric(n: number) {
  return {
    kind: "numeric" as const,
    value: Math.sqrt(n),
    exact: radicalPlain(1, n),
    display: radicalTex(1, n),
    requireExact: !isPerfectSquare(n),
    form: "simplified-radical" as const,
  };
}

function simpleOutside(n: number): number {
  let out = 1;
  let rest = n;
  for (let f = 2; f * f <= rest; f++) while (rest % (f * f) === 0) {
    rest /= f * f;
    out *= f;
  }
  return out;
}

function triangleDiagram(a: string, b: string, c: string): Diagram {
  return {
    type: "geometry",
    width: 300,
    height: 190,
    elements: [
      { kind: "polygon", points: [[40, 160], [240, 160], [40, 30]], tone: "accent" },
      { kind: "angle", vertex: [40, 160], from: [240, 160], to: [40, 30], right: true },
      { kind: "label", at: [140, 178], text: b, size: "md" },
      { kind: "label", at: [18, 95], text: a, size: "md" },
      { kind: "label", at: [160, 86], text: c, size: "md" },
    ],
  };
}

/* ------------------------------------------------------------------ */

type MS = "hyp" | "leg" | "hyp-rad" | "leg-rad";

export const missingSide: QuestionTemplate = {
  id: "f.pythagorean.missing-side",
  skillId: "f.pythagorean",
  title: "Find a missing side of a right triangle",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "radical", "geometry"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const modes: Record<number, MS[]> = { 1: ["hyp"], 2: ["leg", "hyp"], 3: ["hyp-rad", "leg-rad"], 4: ["hyp-rad", "leg-rad"] };
    const mode = rng.pick(modes[difficulty]!);
    const unit = rng.pick(["cm", "m", "in", "ft"]);
    let a = 0;
    let b = 0;
    let c2 = 0;
    let target: "a" | "b" | "c" = "c";
    let given: [string, number, string, number] = ["a", 0, "b", 0];
    let value = 0;
    let n = 0;
    let answer;
    let exactTex = "";
    const dis = new Distractors(0, 0);
    void dis;
    let D!: Distractors;
    if (mode === "hyp" || mode === "leg") {
      const [x, y, z] = pickTriple(rng, difficulty === 1 ? 5 : 10, difficulty === 1 ? 17 : 41);
      if (mode === "hyp") {
        a = x;
        b = y;
        c2 = z * z;
        target = "c";
        given = ["a", x, "b", y];
        value = z;
        D = new Distractors(value, 1e-6).exact(x + y, "arithmetic", "You added the legs. Add the SQUARES of the legs, then take a square root.").exact(z * z, "arithmetic", "That is $c^2$. Take the square root.").exact(Math.abs(y * y - x * x) > 0 && isPerfectSquare(Math.abs(y * y - x * x)) ? Math.sqrt(Math.abs(y * y - x * x)) : y - x, "concept-misread", "The hypotenuse is the longest side, so ADD the squares of the legs.");
      } else {
        a = x;
        b = y;
        c2 = z * z;
        target = rng.chance(0.5) ? "a" : "b";
        const known = target === "a" ? y : x;
        given = target === "a" ? ["b", y, "c", z] : ["a", x, "c", z];
        value = target === "a" ? x : y;
        D = new Distractors(value, 1e-6).exact(Math.round(Math.sqrt(known * known + z * z)), "concept-misread", "The hypotenuse is the longest side: SUBTRACT the leg's square from $c^2$.").exact(z - known, "arithmetic", "Subtract the squares, not the lengths.").exact(z * z - known * known, "arithmetic", "That is the missing side squared. Take the square root.");
      }
      answer = numExact(frac(value));
      exactTex = `${value}`;
    } else {
      // radical answers: choose legs / hypotenuse so the result is not a perfect square
      let guard = 0;
      do {
        a = rng.int(2, difficulty === 3 ? 9 : 14);
        b = rng.int(2, difficulty === 3 ? 9 : 14);
        guard++;
      } while ((isPerfectSquare(a * a + b * b) || a === b || (guard < 30 && simpleOutside(a * a + b * b) === 1 && rng.chance(0.5))) && guard < 200);
      if (mode === "hyp-rad") {
        n = a * a + b * b;
        target = "c";
        given = ["a", a, "b", b];
        c2 = n;
      } else {
        // leg: given a leg and a hypotenuse of sqrt(c2); the other leg is sqrt(c2 - a^2), not a whole number
        let nn = rng.int(3, difficulty === 3 ? 40 : 90);
        while (isPerfectSquare(nn) || simpleOutside(nn) === 1) nn = rng.int(3, difficulty === 3 ? 40 : 90);
        a = rng.int(2, 9);
        b = 0;
        n = nn;
        c2 = a * a + nn;
        target = "b";
        given = ["a", a, "c", 0];
      }
      value = Math.sqrt(n);
      answer = sqrtNumeric(n);
      exactTex = radicalTex(1, n);
      D =
        mode === "hyp-rad"
          ? new Distractors(value, 1e-6)
              .exact(a + b, "arithmetic", "Do not add the lengths: use $a^2 + b^2 = c^2$.")
              .exact(n, "arithmetic", "That is $c^2$. Take the square root and simplify.")
              .sqrt(Math.abs(b * b - a * a), "concept-misread", "The hypotenuse is the longest side: ADD the squares of the legs.")
          : new Distractors(value, 1e-6)
              .exact(n, "arithmetic", "That is the missing leg SQUARED. Take the square root and simplify.")
              .sqrt(c2 + a * a, "concept-misread", "The given side is the hypotenuse, so SUBTRACT the leg's square from it.")
              .exact(c2 - a, "arithmetic", "Subtract the squares ($c^2 - a^2$), not the plain numbers.");
    }
    const names: Record<string, string> = { a: "a", b: "b", c: "c" };
    let prompt: string;
    let label: { a: string; b: string; c: string };
    let steps: { text: string; math?: string }[];
    if (mode === "hyp" || mode === "hyp-rad") {
      prompt = `A right triangle has legs of ${a} ${unit} and ${b} ${unit}. Find the length of the hypotenuse${mode === "hyp-rad" ? " as an exact value in simplest radical form" : ""}.`;
      label = { a: `${a} ${unit}`, b: `${b} ${unit}`, c: "?" };
      steps = [
        { text: "The hypotenuse is opposite the right angle. Use the Pythagorean theorem.", math: "a^2 + b^2 = c^2" },
        { text: "Substitute the legs.", math: `${a}^2 + ${b}^2 = c^2 \\;\\Rightarrow\\; ${a * a} + ${b * b} = ${a * a + b * b}` },
        { text: "Take the square root" + (mode === "hyp-rad" ? " and simplify the radical." : "."), math: `c = \\sqrt{${a * a + b * b}} = ${exactTex}\\text{ ${unit}}` },
      ];
    } else if (mode === "leg") {
      const [, kv, , _x] = given;
      void _x;
      const knownLeg = target === "a" ? b : a;
      const hyp = Math.sqrt(c2);
      prompt = `A right triangle has a hypotenuse of ${hyp} ${unit} and one leg of ${knownLeg} ${unit}. Find the length of the other leg.`;
      label = target === "a" ? { a: "?", b: `${knownLeg} ${unit}`, c: `${hyp} ${unit}` } : { a: `${knownLeg} ${unit}`, b: "?", c: `${hyp} ${unit}` };
      steps = [
        { text: "The hypotenuse $c$ is the longest side. Use the Pythagorean theorem and solve for the missing leg.", math: "a^2 + b^2 = c^2" },
        { text: "Substitute the known values.", math: `${knownLeg}^2 + x^2 = ${hyp}^2 \\;\\Rightarrow\\; x^2 = ${hyp * hyp} - ${knownLeg * knownLeg} = ${hyp * hyp - knownLeg * knownLeg}` },
        { text: "Take the square root.", math: `x = ${value}\\text{ ${unit}}` },
      ];
      void kv;
    } else {
      const hyp2 = c2;
      prompt = `A right triangle has a hypotenuse of $\\sqrt{${hyp2}}$ ${unit} and one leg of ${a} ${unit}. Find the length of the other leg as an exact value in simplest radical form.`;
      label = { a: `${a} ${unit}`, b: "?", c: `√${hyp2} ${unit}` };
      steps = [
        { text: "Use the Pythagorean theorem and solve for the missing leg.", math: "a^2 + b^2 = c^2" },
        { text: "Substitute: the hypotenuse squared is just the number under the root.", math: `${a}^2 + x^2 = ${hyp2} \\;\\Rightarrow\\; x^2 = ${hyp2} - ${a * a} = ${n}` },
        { text: "Take the square root.", math: `x = ${exactTex}\\text{ ${unit}}` },
      ];
      void names;
    }
    return {
      prompt,
      diagram: triangleDiagram(label.a, label.b, label.c),
      answer: answer!,
      answerDisplay: `${exactTex}\\text{ ${unit}}`,
      inputHint: mode === "hyp-rad" || mode === "leg-rad" ? "Exact form, like 3sqrt(5)" : "A number",
      hints: [
        "Decide which side is the hypotenuse: the side opposite the right angle (the longest).",
        "$a^2 + b^2 = c^2$: only the hypotenuse is alone on one side.",
        mode === "hyp" || mode === "hyp-rad" ? "Add the squares of the two legs, then take the square root." : "Subtract the known leg's square from the hypotenuse's square, then take the square root.",
      ],
      solution: steps,
      distractors: D.list(),
      misconceptions: ["arithmetic", "concept-misread"],
      params: { mode, a, b, c2, n: n || undefined },
    };
  },
  verify(q) {
    const p = q.params as { mode: MS; a: number; b: number; c2: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    let want: number;
    if (p.mode === "hyp" || p.mode === "hyp-rad") want = Math.hypot(p.a, p.b);
    else if (p.mode === "leg") want = Math.sqrt(p.c2 - (Math.abs(q.answer.value - p.a) < 1e-9 ? p.b : p.a) ** 2);
    else want = Math.sqrt(p.c2 - p.a * p.a);
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

type WK = "ladder" | "tv" | "ramp" | "diagonal" | "guy-wire" | "walk";

export const pythagoreanWord: QuestionTemplate = {
  id: "f.pythagorean.word",
  skillId: "f.pythagorean",
  title: "Pythagorean theorem in context",
  difficulties: [2, 3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const kinds: Record<number, WK[]> = { 2: ["ladder", "walk"], 3: ["tv", "ramp"], 4: ["diagonal", "guy-wire"], 5: ["diagonal", "ladder"] };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let value = 0;
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    const list: { v: number; m: "arithmetic" | "concept-misread"; f: string }[] = [];
    let params: Record<string, number | string> = { kind };
    if (kind === "ladder") {
      const L = rng.int(12, 26);
      const d = rng.int(3, 8);
      const reach = Math.sqrt(L * L - d * d);
      value = reach;
      prompt = `A ${L}-foot ladder leans against a vertical wall. The foot of the ladder is ${d} feet from the base of the wall. How high up the wall does the ladder reach? ${roundInstruction(1)}`;
      hints = ["Draw the right triangle: the ladder is the hypotenuse.", "The wall height is a leg: $h^2 + d^2 = L^2$.", `$h = \\sqrt{${L}^2 - ${d}^2}$.`];
      solution = [{ text: "The ladder is the hypotenuse; the ground distance and the wall height are the legs.", math: `h^2 + ${d}^2 = ${L}^2` }, { text: "Solve for $h$.", math: `h = \\sqrt{${L * L} - ${d * d}} = \\sqrt{${L * L - d * d}} \\approx ${rtext(value, 1)}\\text{ ft}` }];
      list.push({ v: Math.sqrt(L * L + d * d), m: "concept-misread", f: "The ladder is the HYPOTENUSE (longest side), so subtract." });
      list.push({ v: L - d, m: "arithmetic", f: "Subtract the squares, not the lengths." });
      params = { kind, L, d };
    } else if (kind === "walk") {
      const east = rng.int(5, 20);
      const north = rng.int(5, 20);
      value = Math.hypot(east, north);
      prompt = `Maya walks ${east} blocks east and then ${north} blocks north. How many blocks is she from her starting point, in a straight line? ${roundInstruction(1)}`;
      hints = ["East and north make a right angle.", "The straight-line distance is the hypotenuse.", `$d = \\sqrt{${east}^2 + ${north}^2}$.`];
      solution = [{ text: "Her path forms the legs of a right triangle; the straight line back is the hypotenuse.", math: `d^2 = ${east}^2 + ${north}^2 = ${east * east + north * north}` }, { text: "Take the square root.", math: `d \\approx ${rtext(value, 1)}\\text{ blocks}` }];
      list.push({ v: east + north, m: "arithmetic", f: "That is the distance she WALKED. The straight-line distance is shorter." });
      list.push({ v: east * east + north * north, m: "arithmetic", f: "That is $d^2$; take the square root." });
      params = { kind, east, north };
    } else if (kind === "tv") {
      const w = rng.pick([32, 40, 44, 48, 55, 60]);
      const h = Math.round(w * 0.5625);
      value = Math.hypot(w, h);
      prompt = `The screen of a TV is ${w} inches wide and ${h} inches tall. Screen sizes are given by the diagonal. What is the diagonal of this TV, in inches? ${roundInstruction(1)}`;
      hints = ["The diagonal splits the rectangle into two right triangles.", "Width and height are the legs.", `$d = \\sqrt{${w}^2 + ${h}^2}$.`];
      solution = [{ text: "The diagonal is the hypotenuse of a right triangle with legs equal to the width and height.", math: `d^2 = ${w}^2 + ${h}^2 = ${w * w + h * h}` }, { text: "Take the square root and round.", math: `d \\approx ${rtext(value, 1)}\\text{ in}` }];
      list.push({ v: w + h, m: "arithmetic", f: "Adding width and height gives the distance around two sides, not the diagonal." });
      list.push({ v: w * w + h * h, m: "arithmetic", f: "That is the diagonal squared; take the square root." });
      params = { kind, w, h };
    } else if (kind === "ramp") {
      const rise = rng.int(2, 5);
      const run = rng.int(12, 30);
      value = Math.hypot(rise, run);
      prompt = `A ramp rises ${rise} feet over a horizontal distance of ${run} feet. How long is the sloped surface of the ramp? ${roundInstruction(1)}`;
      hints = ["The ramp, the rise and the run form a right triangle.", "The sloped surface is the hypotenuse.", `$\\sqrt{${rise}^2 + ${run}^2}$.`];
      solution = [{ text: "The rise and the run are the legs; the ramp surface is the hypotenuse.", math: `\\ell^2 = ${rise}^2 + ${run}^2 = ${rise * rise + run * run}` }, { text: "Take the square root and round.", math: `\\ell \\approx ${rtext(value, 1)}\\text{ ft}` }];
      list.push({ v: rise + run, m: "arithmetic", f: "Do not add the legs; the ramp is the hypotenuse." });
      list.push({ v: Math.sqrt(run * run - rise * rise), m: "concept-misread", f: "The ramp is the longest side, so ADD the squares of the rise and run." });
      params = { kind, rise, run };
    } else if (kind === "guy-wire") {
      const pole = rng.int(15, 40);
      const away = rng.int(6, 20);
      const wireTop = pole - rng.int(2, 5);
      value = Math.hypot(wireTop, away);
      prompt = `A guy wire is attached to a vertical pole ${wireTop} feet above the ground and anchored to the ground ${away} feet from the base of the pole. (The pole is ${pole} feet tall.) How long is the wire? ${roundInstruction(1)}`;
      hints = ["Only the attachment height matters, not the full pole height.", "The wire is the hypotenuse.", `$\\sqrt{${wireTop}^2 + ${away}^2}$.`];
      solution = [{ text: "The pole height at the attachment point and the ground distance are the legs. (The pole's full height is extra information.)", math: `\\ell^2 = ${wireTop}^2 + ${away}^2 = ${wireTop * wireTop + away * away}` }, { text: "Take the square root and round.", math: `\\ell \\approx ${rtext(value, 1)}\\text{ ft}` }];
      list.push({ v: Math.hypot(pole, away), m: "concept-misread", f: `The wire is attached ${wireTop} feet up, not at the top of the pole.` });
      list.push({ v: wireTop + away, m: "arithmetic", f: "Do not add the legs: use the Pythagorean theorem." });
      params = { kind, pole, away, wireTop };
    } else {
      const a = rng.int(6, 20);
      const b = rng.int(6, 20);
      const c = rng.int(3, 10);
      value = Math.sqrt(a * a + b * b + c * c);
      prompt = `A rectangular room is ${a} feet long, ${b} feet wide and ${c} feet tall. What is the length of the longest straight rod that fits inside, from one bottom corner to the opposite top corner? ${roundInstruction(1)}`;
      hints = ["First find the diagonal of the floor, then use it as a leg of a second right triangle.", `Floor diagonal: $\\sqrt{${a}^2 + ${b}^2}$.`, `Space diagonal: $\\sqrt{(\\text{floor diagonal})^2 + ${c}^2}$, which is $\\sqrt{${a}^2 + ${b}^2 + ${c}^2}$.`];
      solution = [
        { text: "Diagonal of the floor.", math: `d_1^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}` },
        { text: "The rod, the floor diagonal and the height make another right triangle.", math: `d^2 = d_1^2 + ${c}^2 = ${a * a + b * b} + ${c * c} = ${a * a + b * b + c * c}` },
        { text: "Take the square root and round.", math: `d \\approx ${rtext(value, 1)}\\text{ ft}` },
      ];
      list.push({ v: Math.hypot(a, b), m: "concept-misread", f: "That is only the diagonal of the floor. Include the height." });
      list.push({ v: a + b + c, m: "arithmetic", f: "Adding the dimensions does not give the diagonal." });
      params = { kind, a, b, c };
    }
    const D = new Distractors(value, 0.1);
    for (const d of list) D.dec(d.v, 1, d.m, d.f);
    return {
      prompt,
      answer: numRounded(value, 1),
      answerDisplay: `\\approx ${rtext(value, 1)}`,
      hints,
      solution,
      distractors: D.list(),
      misconceptions: ["arithmetic", "concept-misread"],
      calculator: "required",
      inputHint: "A decimal number",
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const n = (k: string) => Number(p[k]);
    let want = NaN;
    switch (p.kind as WK) {
      case "ladder":
        want = Math.sqrt(n("L") ** 2 - n("d") ** 2);
        break;
      case "walk":
        want = Math.hypot(n("east"), n("north"));
        break;
      case "tv":
        want = Math.hypot(n("w"), n("h"));
        break;
      case "ramp":
        want = Math.hypot(n("rise"), n("run"));
        break;
      case "guy-wire":
        want = Math.hypot(n("wireTop"), n("away"));
        break;
      case "diagonal":
        want = Math.sqrt(n("a") ** 2 + n("b") ** 2 + n("c") ** 2);
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const distanceFormula: QuestionTemplate = {
  id: "f.pythagorean.distance",
  skillId: "f.pythagorean",
  title: "Distance between two points",
  difficulties: [2, 3, 4],
  formats: ["numeric", "radical", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let x1: number, y1: number, x2: number, y2: number;
    let n = 0;
    for (let guard = 0; ; guard++) {
      if (difficulty === 2) {
        // Keep both points inside the [-12, 12] graph window (legs of at most 22).
        let dx: number, dy: number;
        do [dx, dy] = pickTriple(rng, 5, 25);
        while (dx > 22 || dy > 22);
        const sx = rng.sign();
        const sy = rng.sign();
        x1 = sx > 0 ? rng.int(-11, 11 - dx) : rng.int(dx - 11, 11);
        y1 = sy > 0 ? rng.int(-11, 11 - dy) : rng.int(dy - 11, 11);
        x2 = x1 + dx * sx;
        y2 = y1 + dy * sy;
      } else {
        const R = difficulty === 3 ? 8 : 10;
        x1 = rng.int(-R, R);
        y1 = rng.int(-R, R);
        x2 = rng.int(-R, R);
        y2 = rng.int(-R, R);
      }
      const dx = x2 - x1;
      const dy = y2 - y1;
      n = dx * dx + dy * dy;
      if (dx === 0 || dy === 0) continue;
      if (difficulty >= 3 && (isPerfectSquare(n) || (simpleOutside(n) === 1 && guard < 40))) continue;
      break;
    }
    const dx = x2 - x1;
    const dy = y2 - y1;
    const value = Math.sqrt(n);
    const exactTex = radicalTex(1, n);
    const D = new Distractors(value, 1e-6)
      .exact(Math.abs(dx) + Math.abs(dy), "arithmetic", "That adds the horizontal and vertical changes (the 'taxicab' distance). Straight-line distance uses $\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.")
      .exact(n, "arithmetic", "That is the distance squared; take the square root.")
      .sqrt((x2 + x1) ** 2 + (y2 + y1) ** 2, "sign-error", "Subtract the coordinates ($x_2 - x_1$), do not add them.");
    const sd = (a: number, b: number) => `${a} - ${b < 0 ? `(${b})` : b}`;
    return {
      prompt: `Find the distance between $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$.${difficulty >= 3 ? " Give an exact answer in simplest radical form." : ""}`,
      diagram: {
        type: "graph",
        x: [-12, 12],
        y: [-12, 12],
        points: [
          { x: x1, y: y1, label: `A(${x1}, ${y1})`, tone: "accent" },
          { x: x2, y: y2, label: `B(${x2}, ${y2})`, tone: "accent" },
        ],
        curves: [{ kind: "segment", from: [x1, y1], to: [x2, y2], tone: "accent" }, { kind: "segment", from: [x1, y1], to: [x2, y1], tone: "muted", dashed: true }, { kind: "segment", from: [x2, y1], to: [x2, y2], tone: "muted", dashed: true }],
        step: 2,
      },
      answer: difficulty === 2 ? numExact(frac(Math.round(value))) : sqrtNumeric(n),
      answerDisplay: exactTex,
      inputHint: difficulty >= 3 ? "Exact form, like 2sqrt(13)" : "A number",
      hints: [
        "The distance formula is the Pythagorean theorem in the coordinate plane.",
        "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.",
        `The horizontal change is ${num(dx)} and the vertical change is ${num(dy)}.`,
      ],
      solution: [
        { text: "Distance formula.", math: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" },
        { text: "Substitute the coordinates.", math: `d = \\sqrt{(${sd(x2, x1)})^2 + (${sd(y2, y1)})^2} = \\sqrt{(${dx})^2 + (${dy})^2}` },
        { text: "Square and add.", math: `d = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${n}}` },
        { text: difficulty >= 3 ? "Simplify the radical." : "Take the square root.", math: `d = ${exactTex}` },
      ],
      distractors: D.list(),
      misconceptions: ["arithmetic", "sign-error"],
      params: { x1, y1, x2, y2 },
    };
  },
  verify(q) {
    const p = q.params as { x1: number; y1: number; x2: number; y2: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = Math.hypot(p.x2 - p.x1, p.y2 - p.y1);
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const rightTriangleCheck: QuestionTemplate = {
  id: "f.pythagorean.converse",
  skillId: "f.pythagorean",
  title: "Is it a right triangle?",
  difficulties: [2, 3, 5],
  formats: ["multiple-choice", "multiple-select"],
  calculator: "none",
  seconds: 75,
  generate({ rng, difficulty }) {
    const unit = rng.pick(["cm", "in", "m", "ft"]);
    if (difficulty === 5) {
      // Select ALL of the side-length sets that make right triangles.
      const [a, b, c] = pickTriple(rng, 5, 30);
      const k = rng.pick([1, 2]);
      const rights: [number, number, number][] = [[a, b, c], [a * k, b * k, c * k]].filter((t, i, arr) => arr.findIndex((u) => u[0] === t[0]) === i) as [number, number, number][];
      const nonRight: [number, number, number][] = [
        [a, b, c + 1],
        [a + 1, b + 1, c + 1].map((v, i) => (i === 2 ? c + 1 : v)) as [number, number, number],
        [a, b, a + b - 1],
        [b, c, c + b],
      ];
      const trueSets = rights.slice(0, 2);
      const falseSets = rng.sample(nonRight, 4 - trueSets.length === 2 ? 2 : 3);
      const items = rng.shuffle([...trueSets.map((t) => ({ t, ok: true })), ...falseSets.map((t) => ({ t, ok: false }))]);
      const seen = new Set<string>();
      const uniq = items.filter((it) => {
        const key = [...it.t].sort((x, y) => x - y).join();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      const options: ChoiceOption[] = uniq.map((it, i) => {
        const s = [...it.t].sort((x, y) => x - y);
        const isRight = s[0]! ** 2 + s[1]! ** 2 === s[2]! ** 2;
        return {
          id: `o${i}`,
          label: `Set ${String.fromCharCode(65 + i)}`,
          misconception: isRight ? undefined : "concept-misread",
          feedback: isRight ? undefined : `Check: $${s[0]}^2 + ${s[1]}^2 = ${s[0]! ** 2 + s[1]! ** 2}$ but $${s[2]}^2 = ${s[2]! ** 2}$. They are not equal, so it is not a right triangle.`,
        };
      });
      const correct = uniq.map((it, i) => {
        const s = [...it.t].sort((x, y) => x - y);
        return s[0]! ** 2 + s[1]! ** 2 === s[2]! ** 2 ? `o${i}` : "";
      }).filter(Boolean);
      if (correct.length === 0 || correct.length === uniq.length) {
        // degenerate: fall back to a single known right set
        return rightTriangleCheck.generate({ rng: rng.fork("retry"), difficulty: 3 });
      }
      const table: Diagram = {
        type: "table",
        headers: ["Set", `Side lengths (${unit})`],
        rows: uniq.map((it, i) => [String.fromCharCode(65 + i), [...it.t].sort((x, y) => x - y).join(", ")]),
      };
      return {
        prompt: "Each row of the table gives three side lengths. Select ALL of the sets that form a RIGHT triangle.",
        diagram: table,
        answer: { kind: "multi", options, correct, display: correct.map((c) => options.find((o) => o.id === c)!.label.replace(/\$/g, "")).join(";\\; ") },
        answerDisplay: correct.map((c) => options.find((o) => o.id === c)!.label.replace(/\$/g, "")).join(";\\; "),
        hints: ["Test each set with $a^2 + b^2 = c^2$, where $c$ is the longest side.", "Square the two shorter sides and add; compare with the square of the longest side.", "A set is a right triangle only if the two sides are exactly equal."],
        solution: [{ text: "For each set, compare the sum of the squares of the two shorter sides with the square of the longest side." }, ...uniq.map((it) => {
          const s = [...it.t].sort((x, y) => x - y);
          return { text: `$${s[0]}^2 + ${s[1]}^2 = ${s[0]! ** 2 + s[1]! ** 2}$ and $${s[2]}^2 = ${s[2]! ** 2}$: ${s[0]! ** 2 + s[1]! ** 2 === s[2]! ** 2 ? "right triangle." : "not a right triangle."}` };
        })],
        misconceptions: ["concept-misread", "arithmetic"],
        params: { sets: uniq.map((it) => it.t) },
      };
    }
    // Classify: right, acute or obtuse
    const kind = rng.pick(["right", "acute", "obtuse"] as const);
    let a: number, b: number, c: number;
    if (kind === "right") [a, b, c] = pickTriple(rng, 5, difficulty === 2 ? 17 : 41);
    else {
      for (;;) {
        a = rng.int(4, 16);
        b = rng.int(a, 18);
        c = rng.int(b, a + b - 1);
        const s = a * a + b * b;
        if (s === c * c) continue;
        if (kind === "acute" ? c * c < s : c * c > s) break;
      }
    }
    const sorted = [a, b, c].sort((x, y) => x - y);
    const [s1, s2, s3] = sorted as [number, number, number];
    const sum = s1 * s1 + s2 * s2;
    const truth = sum === s3 * s3 ? "right" : sum > s3 * s3 ? "acute" : "obtuse";
    const labels: Record<string, string> = { right: "Right triangle", acute: "Acute triangle (all angles less than 90 degrees)", obtuse: "Obtuse triangle (one angle greater than 90 degrees)", none: "Not a triangle (these lengths cannot form one)" };
    const opts = ["right", "acute", "obtuse"];
    const order = rng.shuffle(opts);
    const options: ChoiceOption[] = order.map((k, i) => ({
      id: `o${i}`,
      label: labels[k]!,
      misconception: k === truth ? undefined : "concept-misread",
      feedback: k === truth ? undefined : `Compare $${s1}^2 + ${s2}^2 = ${sum}$ with $${s3}^2 = ${s3 * s3}$: if they are equal the triangle is right; if the sum is larger it is acute; if smaller it is obtuse.`,
    }));
    const cid = options[order.indexOf(truth)]!.id;
    const tcmp = sum === s3 * s3 ? "=" : sum > s3 * s3 ? ">" : "<";
    return {
      prompt: `A triangle has sides of ${s1} ${unit}, ${s2} ${unit} and ${s3} ${unit}. Is it a right, acute or obtuse triangle?`,
      answer: { kind: "choice", options, correct: cid, display: `\\text{${labels[truth]}}` },
      answerDisplay: `\\text{${labels[truth]}}`,
      hints: ["Compare the square of the longest side with the sum of the squares of the other two.", "If $a^2 + b^2 = c^2$ the triangle is right; if $a^2 + b^2 > c^2$ it is acute; if $a^2 + b^2 < c^2$ it is obtuse.", `Longest side: ${s3}.`],
      solution: [
        { text: "Square the two shorter sides and add.", math: `${s1}^2 + ${s2}^2 = ${s1 * s1} + ${s2 * s2} = ${sum}` },
        { text: "Square the longest side.", math: `${s3}^2 = ${s3 * s3}` },
        { text: `Compare: $${sum} ${tcmp} ${s3 * s3}$, so the triangle is ${truth}.` },
      ],
      misconceptions: ["concept-misread"],
      params: { s1, s2, s3, truth },
    };
  },
  verify(q) {
    const p = q.params as { s1?: number; s2?: number; s3?: number; truth?: string; sets?: [number, number, number][] };
    if (p.sets) {
      if (q.answer.kind !== "multi") return ["expected multi"];
      const want = p.sets.map((t, i) => {
        const s = [...t].sort((x, y) => x - y);
        return s[0]! ** 2 + s[1]! ** 2 === s[2]! ** 2 ? `o${i}` : "";
      }).filter(Boolean);
      return want.join() === [...q.answer.correct].sort().join() ? [] : ["correct set mismatch"];
    }
    if (q.answer.kind !== "choice") return ["expected choice"];
    const s = p.s1! ** 2 + p.s2! ** 2;
    const t = p.s3! ** 2;
    const want = s === t ? "right" : s > t ? "acute" : "obtuse";
    return want === p.truth ? [] : ["classification mismatch"];
  },
};

export const PYTHAGOREAN_TEMPLATES: QuestionTemplate[] = [missingSide, pythagoreanWord, distanceFormula, rightTriangleCheck];
