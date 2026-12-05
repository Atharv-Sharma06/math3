import { frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Distractors, LENGTH_UNITS, PI, approxEq, numExact, numPi, numRounded, roundInstruction, u2, ut } from "./shared";

type Mode = "C-from-r" | "A-from-r" | "C-from-d" | "A-from-d" | "r-from-C" | "A-from-C" | "C-from-A" | "d-from-A" | "d-from-C";

const MODES: Record<number, Mode[]> = {
  1: ["C-from-r", "A-from-r"],
  2: ["C-from-d", "A-from-d", "r-from-C"],
  3: ["A-from-C", "C-from-A", "d-from-A", "d-from-C"],
};

/** Exact numeric value of the answer for a mode, computed with plain floating point. */
function expected(mode: Mode, r: number, d: number): number {
  switch (mode) {
    case "C-from-r":
      return 2 * PI * r;
    case "A-from-r":
      return PI * r * r;
    case "C-from-d":
      return PI * d;
    case "A-from-d":
      return PI * (d / 2) ** 2;
    case "r-from-C":
      return r;
    case "A-from-C":
      return PI * r * r;
    case "C-from-A":
      return 2 * PI * r;
    case "d-from-A":
    case "d-from-C":
      return 2 * r;
  }
}

export const circleFormulas: QuestionTemplate = {
  id: "u4.circle-measures.formulas",
  skillId: "u4.circle-measures",
  title: "Circumference and area of a circle",
  difficulties: [1, 2, 3],
  formats: ["numeric"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const mode = rng.pick(MODES[difficulty]!);
    // Radius ≥ 3 keeps 2πr, πr² and the other formulas pairwise different.
    const r = rng.int(3, difficulty === 1 ? 9 : 14);
    const odd = mode === "A-from-d" && difficulty >= 2 && rng.chance(0.5);
    const d = odd ? 2 * r + 1 : 2 * r;
    const L = unit;
    const A = u2(unit);
    const exactNote = "Leave your answer in terms of $\\pi$.";

    let prompt = "";
    let answer;
    let answerDisplay = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis: Distractors;

    switch (mode) {
      case "C-from-r": {
        const k = frac(2 * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(r, "radius-diameter", "That is $\\pi r$, which treats the radius as if it were the diameter. Use $C = 2\\pi r$.");
        dis.pi(r * r, "formula-confusion", "$\\pi r^2$ is the AREA formula. Circumference is $C = 2\\pi r$.");
        prompt = `A circle has radius ${r} ${L}. Find its circumference. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L)}`;
        hints = ["Circumference is the distance around the circle.", "Use $C = 2\\pi r$ with the radius.", `Multiply: $2 \\cdot ${r} = ${2 * r}$.`];
        solution = [
          { text: "Circumference of a circle from its radius.", math: "C = 2\\pi r" },
          { text: `Substitute $r = ${r}$.`, math: `C = 2\\pi(${r})` },
          { text: "Multiply and keep $\\pi$ exact.", math: `C = ${piTex(k)}${ut(L)}` },
        ];
        break;
      }
      case "A-from-r": {
        const k = frac(r * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(2 * r, "formula-confusion", "$2\\pi r$ is the CIRCUMFERENCE formula. Area is $A = \\pi r^2$.");
        dis.pi(r, "arithmetic", "You need to square the radius: $r^2$, not $r$.");
        dis.pi(4 * r * r, "radius-diameter", "It looks like you squared the diameter. The formula uses the radius.");
        prompt = `A circle has radius ${r} ${L}. Find its area. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L, 2)}`;
        hints = ["Area is measured in square units.", "Use $A = \\pi r^2$ with the radius.", `Square first: $${r}^2 = ${r * r}$.`];
        solution = [
          { text: "Area of a circle from its radius.", math: "A = \\pi r^2" },
          { text: `Substitute $r = ${r}$ and square it first.`, math: `A = \\pi(${r})^2 = \\pi \\cdot ${r * r}` },
          { text: "Write the answer in terms of $\\pi$.", math: `A = ${piTex(k)}${ut(L, 2)}` },
        ];
        break;
      }
      case "C-from-d": {
        const k = frac(d);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(2 * d, "radius-diameter", "It looks like you used the diameter as the radius in $2\\pi r$. With the diameter, $C = \\pi d$.");
        dis.pi(d * d, "formula-confusion", "That squares the diameter. Circumference is $C = \\pi d$ (or $2\\pi r$).");
        prompt = `A circle has diameter ${d} ${L}. Find its circumference. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L)}`;
        hints = ["You can use the diameter directly.", "$C = \\pi d$ (this is the same as $2\\pi r$).", `$C = \\pi \\cdot ${d}$.`];
        solution = [
          { text: "With the diameter given, use $C = \\pi d$.", math: "C = \\pi d" },
          { text: `Substitute $d = ${d}$.`, math: `C = ${piTex(k)}${ut(L)}` },
          { text: `Check with the radius: $r = ${d}/2 = ${d / 2}$, so $2\\pi r = ${piTex(k)}$.` },
        ];
        break;
      }
      case "A-from-d": {
        const k = frac(d * d, 4);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(d * d, "radius-diameter", "You used the diameter in $\\pi r^2$. Halve it first: $r = d \\div 2$.");
        dis.pi(frac(d, 2), "formula-confusion", "That is not the area formula; you need $\\pi r^2$ with $r = d/2$.");
        dis.pi(frac(d, 1), "formula-confusion", "$\\pi d$ is the circumference. Area is $\\pi r^2$.");
        prompt = `A circle has diameter ${d} ${L}. Find its area. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L, 2)}`;
        hints = ["The area formula needs the radius.", `Halve the diameter: $r = ${d} \\div 2 = ${num2(d / 2)}$.`, "Then $A = \\pi r^2$."];
        solution = [
          { text: "Find the radius from the diameter.", math: `r = \\frac{${d}}{2} = ${num2(d / 2)}` },
          { text: "Substitute into $A = \\pi r^2$.", math: `A = \\pi\\left(${num2(d / 2)}\\right)^2` },
          { text: "Simplify.", math: `A = ${piTex(k)}${ut(L, 2)}` },
        ];
        break;
      }
      case "r-from-C": {
        const c = 2 * r;
        answer = numExact(frac(r));
        dis = new Distractors(answer.value, 1e-6);
        dis.exact(c, "radius-diameter", `Dividing $${c}\\pi$ by $\\pi$ gives the DIAMETER ($C = \\pi d$). The radius is half of that.`);
        dis.exact(c / 4 === Math.floor(c / 4) ? c / 4 : r + 1, "arithmetic", "Check the division: $C = 2\\pi r$, so $r = C \\div (2\\pi)$.");
        prompt = `A circle has circumference $${c}\\pi$ ${L}. What is its radius (in ${L})?`;
        answerDisplay = `${r}${ut(L)}`;
        hints = ["Work backward from $C = 2\\pi r$.", `Divide both sides by $2\\pi$: $r = C \\div 2\\pi$.`, `$r = ${c}\\pi \\div 2\\pi$.`];
        solution = [
          { text: "Start with the circumference formula.", math: "C = 2\\pi r" },
          { text: `Substitute $C = ${c}\\pi$.`, math: `${c}\\pi = 2\\pi r` },
          { text: "Divide both sides by $2\\pi$.", math: `r = \\frac{${c}\\pi}{2\\pi} = ${r}` },
        ];
        break;
      }
      case "A-from-C": {
        const c = 2 * r;
        const k = frac(r * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(c * c, "radius-diameter", `You squared $${c}$, which is the diameter. First find $r = ${r}$.`);
        dis.pi(r, "arithmetic", "After finding the radius you must square it: $A = \\pi r^2$.");
        dis.pi(c, "formula-confusion", "That repeats the circumference. Find $r$ first, then use $A = \\pi r^2$.");
        prompt = `A circle has circumference $${c}\\pi$ ${L}. Find its area. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L, 2)}`;
        hints = ["You need the radius before you can find the area.", `Use $C = 2\\pi r$ to find $r$.`, `$r = ${r}$, so $A = \\pi(${r})^2$.`];
        solution = [
          { text: "Solve $C = 2\\pi r$ for the radius.", math: `${c}\\pi = 2\\pi r \\;\\Rightarrow\\; r = ${r}` },
          { text: "Use the radius in the area formula.", math: `A = \\pi r^2 = \\pi(${r})^2` },
          { text: "Simplify.", math: `A = ${piTex(k)}${ut(L, 2)}` },
        ];
        break;
      }
      case "C-from-A": {
        const k = frac(2 * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6);
        dis.pi(r, "arithmetic", "You found the radius but dropped the 2: $C = 2\\pi r$.");
        dis.pi(2 * r * r, "formula-confusion", "That applies $2\\pi r$ to the area. Find the radius first.");
        dis.pi(4 * r, "radius-diameter", "Check the radius: $r^2 = " + r * r + "$ means $r = " + r + "$, not " + 2 * r + ".");
        prompt = `A circle has area $${r * r}\\pi$ ${A}. Find its circumference. ${exactNote}`;
        answerDisplay = `${piTex(k)}${ut(L)}`;
        hints = ["Use the area to find the radius first.", `$\\pi r^2 = ${r * r}\\pi$, so $r^2 = ${r * r}$.`, `$r = ${r}$; now use $C = 2\\pi r$.`];
        solution = [
          { text: "Solve $A = \\pi r^2$ for $r$.", math: `\\pi r^2 = ${r * r}\\pi \\;\\Rightarrow\\; r^2 = ${r * r} \\;\\Rightarrow\\; r = ${r}` },
          { text: "Use the radius in the circumference formula.", math: `C = 2\\pi(${r})` },
          { text: "Simplify.", math: `C = ${piTex(k)}${ut(L)}` },
        ];
        break;
      }
      case "d-from-A": {
        answer = numExact(frac(2 * r));
        dis = new Distractors(answer.value, 1e-6);
        dis.exact(r, "radius-diameter", "That is the RADIUS. The question asks for the diameter, which is twice the radius.");
        dis.exact(r * r, "concept-misread", `$${r * r}$ is $r^2$. Take the square root to get $r$, then double it.`);
        prompt = `A circle has area $${r * r}\\pi$ ${A}. What is its diameter (in ${L})?`;
        answerDisplay = `${2 * r}${ut(L)}`;
        hints = ["Find the radius first, then double it.", "$\\pi r^2 = " + r * r + "\\pi$ means $r^2 = " + r * r + "$.", `$r = ${r}$, so $d = 2r$.`];
        solution = [
          { text: "Set up $A = \\pi r^2$.", math: `\\pi r^2 = ${r * r}\\pi` },
          { text: "Divide by $\\pi$ and take the square root.", math: `r^2 = ${r * r} \\;\\Rightarrow\\; r = ${r}` },
          { text: "The diameter is twice the radius.", math: `d = 2(${r}) = ${2 * r}${ut(L)}` },
        ];
        break;
      }
      case "d-from-C": {
        const c = 2 * r;
        answer = numExact(frac(2 * r));
        dis = new Distractors(answer.value, 1e-6);
        dis.exact(r, "radius-diameter", "That is the RADIUS. Since $C = \\pi d$, dividing by $\\pi$ gives the diameter directly.");
        dis.exact(4 * r, "arithmetic", "You divided by $\\pi$ and then doubled again. $C = \\pi d$ already gives $d$.");
        prompt = `A circle has circumference $${c}\\pi$ ${L}. What is its diameter (in ${L})?`;
        answerDisplay = `${2 * r}${ut(L)}`;
        hints = ["There is a formula for circumference that uses the diameter.", "$C = \\pi d$.", `Divide $${c}\\pi$ by $\\pi$.`];
        solution = [
          { text: "Use $C = \\pi d$.", math: `${c}\\pi = \\pi d` },
          { text: "Divide both sides by $\\pi$.", math: `d = ${c}${ut(L)}` },
        ];
        break;
      }
    }
    return {
      prompt,
      answer,
      answerDisplay,
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["radius-diameter", "formula-confusion"],
      inputHint: "Use pi, e.g. 36pi",
      params: { mode, r, d },
    };
  },
  verify(q) {
    const p = q.params as { mode: Mode; r: number; d: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = expected(p.mode, p.r, p.d);
    return approxEq(want, q.answer.value) ? [] : [`expected ${want}, spec has ${q.answer.value}`];
  },
};

function num2(n: number): string {
  return Number.isInteger(n) ? `${n}` : `\\frac{${n * 2}}{2}`;
}

/* ------------------------------------------------------------------ */

type WordKind = "pizza" | "fence" | "wheel" | "rug" | "path" | "ring" | "lawn" | "revs";

export const circleWord: QuestionTemplate = {
  id: "u4.circle-measures.word",
  skillId: "u4.circle-measures",
  title: "Circles in context",
  difficulties: [2, 3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    const kinds: Record<number, WordKind[]> = { 2: ["pizza", "fence"], 3: ["wheel", "rug"], 4: ["path", "ring"], 5: ["lawn", "revs"] };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let value = 0;
    let places = 1;
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let answerUnit = "";
    let params: Record<string, number | string> = { kind };
    const dis: { v: number; text: string; mis: MisconceptionId; fb: string }[] = [];
    const fmt = (v: number) => v.toFixed(places);

    switch (kind) {
      case "pizza": {
        const dia = rng.pick([10, 12, 14, 16, 18]);
        const r = dia / 2;
        value = PI * r * r;
        answerUnit = "\\text{ in}^{2}";
        prompt = `A large pizza has a diameter of ${dia} inches. What is the area of the top of the pizza, in square inches? ${roundInstruction(1)}`;
        hints = ["Area needs the radius, not the diameter.", `$r = ${dia} \\div 2 = ${r}$.`, `$A = \\pi r^2 = \\pi(${r})^2$; use the $\\pi$ key on your calculator.`];
        solution = [
          { text: "Find the radius from the diameter.", math: `r = \\frac{${dia}}{2} = ${r}` },
          { text: "Substitute into the area formula.", math: `A = \\pi r^2 = \\pi(${r})^2` },
          { text: "Evaluate and round.", math: `A \\approx ${fmt(value)}\\text{ in}^2` },
        ];
        dis.push({ v: PI * dia * dia, text: fmt(PI * dia * dia), mis: "radius-diameter", fb: "You squared the diameter. Halve it to get the radius first." });
        dis.push({ v: PI * dia, text: fmt(PI * dia), mis: "formula-confusion", fb: "That is the circumference ($\\pi d$). The question asks for area." });
        params = { kind, dia };
        break;
      }
      case "fence": {
        const r = rng.int(6, 25);
        value = 2 * PI * r;
        answerUnit = "\\text{ ft}";
        prompt = `A circular garden has a radius of ${r} feet. How many feet of fencing are needed to go all the way around it? ${roundInstruction(1)}`;
        hints = ["Fencing around the garden is the circumference.", "$C = 2\\pi r$.", `$C = 2\\pi(${r})$.`];
        solution = [
          { text: "The distance around a circle is its circumference.", math: "C = 2\\pi r" },
          { text: "Substitute the radius.", math: `C = 2\\pi(${r})` },
          { text: "Evaluate and round.", math: `C \\approx ${fmt(value)}\\text{ ft}` },
        ];
        dis.push({ v: PI * r * r, text: fmt(PI * r * r), mis: "formula-confusion", fb: "That is the area. Fencing goes around the edge: use circumference." });
        dis.push({ v: PI * r, text: fmt(PI * r), mis: "radius-diameter", fb: "$\\pi r$ is half of the circumference; use $C = 2\\pi r$." });
        params = { kind, r };
        break;
      }
      case "wheel": {
        const dia = rng.pick([20, 24, 26, 27, 28, 29]);
        const n = rng.int(40, 150);
        value = (n * PI * dia) / 12;
        answerUnit = "\\text{ ft}";
        prompt = `A bicycle wheel has a diameter of ${dia} inches. How many feet does the bicycle travel while the wheel makes ${n} complete revolutions? ${roundInstruction(1)}`;
        hints = ["One revolution moves the bike one circumference.", `$C = \\pi d = \\pi(${dia})$ inches. Multiply by ${n} revolutions.`, "Divide the inches by 12 to convert to feet."];
        solution = [
          { text: "One revolution covers one circumference.", math: `C = \\pi d = \\pi(${dia}) \\approx ${fmt(PI * dia)}\\text{ in}` },
          { text: `Multiply by ${n} revolutions.`, math: `${n}(${fmt(PI * dia)}) \\approx ${fmt(n * PI * dia)}\\text{ in}` },
          { text: "Convert inches to feet (divide by 12) and round.", math: `\\frac{${fmt(n * PI * dia)}}{12} \\approx ${fmt(value)}\\text{ ft}` },
        ];
        dis.push({ v: n * PI * dia, text: fmt(n * PI * dia), mis: "arithmetic", fb: "That is in inches. Convert to feet by dividing by 12." });
        dis.push({ v: (n * 2 * PI * dia) / 12, text: fmt((n * 2 * PI * dia) / 12), mis: "radius-diameter", fb: "$2\\pi d$ double counts: with the diameter use $C = \\pi d$." });
        params = { kind, dia, n };
        break;
      }
      case "rug": {
        const dia = rng.pick([6, 8, 9, 10, 12]);
        const price = rng.pick([3, 4, 5, 6, 7]);
        const r = dia / 2;
        value = PI * r * r * price;
        places = 2;
        answerUnit = "";
        prompt = `A circular rug has a diameter of ${dia} feet. The rug costs \\$${price} per square foot. What is the total cost of the rug, in dollars? ${roundInstruction(2)}`;
        hints = ["Cost depends on the area of the rug.", `Radius: $${dia} \\div 2 = ${r}$. Area: $\\pi r^2$.`, `Multiply the area by \\$${price}.`];
        solution = [
          { text: "Radius from diameter.", math: `r = ${r}\\text{ ft}` },
          { text: "Area of the rug.", math: `A = \\pi(${r})^2 \\approx ${(PI * r * r).toFixed(4)}\\text{ ft}^2` },
          { text: `Multiply by the price per square foot.`, math: `\\text{cost} \\approx ${(PI * r * r).toFixed(4)} \\cdot ${price} \\approx \\$${fmt(value)}` },
        ];
        dis.push({ v: PI * dia * dia * price, text: fmt(PI * dia * dia * price), mis: "radius-diameter", fb: "You used the diameter as the radius in $\\pi r^2$." });
        dis.push({ v: PI * dia * price, text: fmt(PI * dia * price), mis: "formula-confusion", fb: "That uses the circumference. Cost per square foot needs the area." });
        params = { kind, dia, price };
        break;
      }
      case "path": {
        const r = rng.int(5, 14);
        const w = rng.int(2, 4);
        value = PI * ((r + w) ** 2 - r * r);
        answerUnit = "\\text{ m}^{2}";
        prompt = `A circular pool has a radius of ${r} meters. A walkway ${w} meters wide surrounds the pool. What is the area of the walkway only, in square meters? ${roundInstruction(1)}`;
        hints = ["The walkway is a ring: big circle minus the pool.", `The outer circle has radius $${r} + ${w} = ${r + w}$.`, `Subtract areas: $\\pi(${r + w})^2 - \\pi(${r})^2$.`];
        solution = [
          { text: "Outer radius = pool radius + walkway width.", math: `R = ${r} + ${w} = ${r + w}` },
          { text: "Area of the walkway = outer circle minus pool.", math: `A = \\pi(${r + w})^2 - \\pi(${r})^2 = \\pi(${(r + w) ** 2} - ${r * r})` },
          { text: "Evaluate and round.", math: `A = ${(r + w) ** 2 - r * r}\\pi \\approx ${fmt(value)}\\text{ m}^2` },
        ];
        dis.push({ v: PI * (r + w) ** 2, text: fmt(PI * (r + w) ** 2), mis: "concept-misread", fb: "That is the area of the whole circle including the pool. Subtract the pool's area." });
        dis.push({ v: PI * w * w, text: fmt(PI * w * w), mis: "arithmetic", fb: "$(R-r)^2 \\ne R^2 - r^2$: subtract the squares, not the radii." });
        params = { kind, r, w };
        break;
      }
      case "ring": {
        const inner = rng.int(3, 8) * 2;
        const outer = inner + rng.int(2, 4) * 2;
        value = PI * ((outer / 2) ** 2 - (inner / 2) ** 2);
        answerUnit = "\\text{ cm}^{2}";
        prompt = `A metal washer is a flat ring. Its outer diameter is ${outer} cm and the hole in the middle has diameter ${inner} cm. Find the area of the metal in the washer, in square centimeters. ${roundInstruction(1)}`;
        hints = ["Area of the washer = outer circle - hole.", `Radii: outer ${outer / 2} cm, hole ${inner / 2} cm.`, `$\\pi(${outer / 2})^2 - \\pi(${inner / 2})^2$.`];
        solution = [
          { text: "Convert both diameters to radii.", math: `R = ${outer / 2},\\quad r = ${inner / 2}` },
          { text: "Subtract the hole from the full disk.", math: `A = \\pi(${outer / 2})^2 - \\pi(${inner / 2})^2 = \\pi(${(outer / 2) ** 2} - ${(inner / 2) ** 2})` },
          { text: "Evaluate and round.", math: `A \\approx ${fmt(value)}\\text{ cm}^2` },
        ];
        dis.push({ v: PI * (outer ** 2 - inner ** 2), text: fmt(PI * (outer ** 2 - inner ** 2)), mis: "radius-diameter", fb: "You used the diameters as radii. Halve each first." });
        dis.push({ v: PI * ((outer - inner) / 2) ** 2, text: fmt(PI * ((outer - inner) / 2) ** 2), mis: "arithmetic", fb: "Subtract the AREAS of the circles, not the radii." });
        params = { kind, inner, outer };
        break;
      }
      case "lawn": {
        const area = rng.int(300, 1200);
        const r = Math.sqrt(area / PI);
        value = 2 * PI * r;
        answerUnit = "\\text{ ft}";
        prompt = `A circular lawn has an area of ${area} square feet. How many feet of edging are needed to go around the outside of the lawn? ${roundInstruction(1)}`;
        hints = ["Find the radius from the area before anything else.", "$r = \\sqrt{A/\\pi}$.", `Keep the full calculator value of $r$, then compute $C = 2\\pi r$.`];
        solution = [
          { text: "Solve $A = \\pi r^2$ for $r$.", math: `r = \\sqrt{\\frac{${area}}{\\pi}} \\approx ${r.toFixed(3)}` },
          { text: "Use the circumference formula with the unrounded radius.", math: `C = 2\\pi r \\approx ${fmt(value)}\\text{ ft}` },
        ];
        dis.push({ v: 2 * PI * area, text: fmt(2 * PI * area), mis: "concept-misread", fb: "The area is $\\pi r^2$, not $r$. Solve for $r$ first." });
        dis.push({ v: 2 * PI * (area / PI), text: fmt(2 * area), mis: "arithmetic", fb: "$A/\\pi$ is $r^2$, not $r$. Take the square root before doubling." });
        params = { kind, area };
        break;
      }
      case "revs": {
        const dia = rng.pick([24, 26, 28, 29]);
        const miles = rng.int(2, 9);
        const inches = miles * 5280 * 12;
        value = inches / (PI * dia);
        places = 0;
        answerUnit = "";
        prompt = `A bicycle wheel has a diameter of ${dia} inches. About how many revolutions does it make in ${miles} mile${miles === 1 ? "" : "s"}? (1 mile = 5280 feet.) ${roundInstruction(0)}`;
        hints = ["Number of revolutions = total distance ÷ distance per revolution.", "Convert miles to inches: multiply by 5280 and then by 12.", `One revolution is $\\pi d = \\pi(${dia})$ inches.`];
        solution = [
          { text: "Convert the distance to inches.", math: `${miles}(5280)(12) = ${inches}\\text{ in}` },
          { text: "Distance per revolution is the circumference.", math: `C = \\pi(${dia}) \\approx ${(PI * dia).toFixed(3)}\\text{ in}` },
          { text: "Divide to get the number of revolutions.", math: `\\frac{${inches}}{${(PI * dia).toFixed(3)}} \\approx ${fmt(value)}` },
        ];
        dis.push({ v: inches / (2 * PI * dia), text: fmt(inches / (2 * PI * dia)), mis: "radius-diameter", fb: "$C = \\pi d$ when you know the diameter; $2\\pi d$ is too big." });
        dis.push({ v: (miles * 5280) / (PI * dia), text: fmt((miles * 5280) / (PI * dia)), mis: "arithmetic", fb: "The wheel's diameter is in inches, so convert the distance to inches too." });
        params = { kind, dia, miles };
        break;
      }
    }
    const answer = numRounded(value, places);
    const D = new Distractors(value, 10 ** -places);
    for (const d of dis) D.add(d.v, d.text, d.mis, d.fb);
    const unitSuffix = kind === "rug" ? "" : answerUnit;
    return {
      prompt,
      answer,
      answerDisplay: kind === "rug" ? `\\approx \\$${fmt(value)}` : `\\approx ${fmt(value)}${unitSuffix}`,
      hints,
      solution,
      distractors: D.list(),
      misconceptions: ["radius-diameter", "formula-confusion", "rounding"],
      calculator: "required",
      inputHint: places === 0 ? "A whole number" : "A decimal number",
      params: { ...params, places, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    let want = NaN;
    switch (p.kind) {
      case "pizza":
        want = (PI * Number(p.dia) ** 2) / 4;
        break;
      case "fence":
        want = PI * 2 * Number(p.r);
        break;
      case "wheel":
        want = (Number(p.n) * Number(p.dia) * PI) / 12;
        break;
      case "rug":
        want = (PI * Number(p.dia) ** 2 * Number(p.price)) / 4;
        break;
      case "path":
        want = PI * (Number(p.w) * (2 * Number(p.r) + Number(p.w)));
        break;
      case "ring":
        want = (PI * (Number(p.outer) ** 2 - Number(p.inner) ** 2)) / 4;
        break;
      case "lawn":
        want = Math.sqrt(4 * PI * Number(p.area));
        break;
      case "revs":
        want = (Number(p.miles) * 63360) / (PI * Number(p.dia));
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

export const TEMPLATES_CIRCLE_MEASURES = [circleFormulas, circleWord];
