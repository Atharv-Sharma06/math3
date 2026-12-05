/**
 * u7.sinusoid-features, u7.sinusoid-graph, u7.sinusoid-equation
 */
import { frac, Frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { Diagram, GraphPoint, QuestionTemplate } from "../../types";
import {
  PI,
  Surd,
  choiceSpec,
  fracAnswer,
  keepWrong,
  keepWrongExpr,
  maybePiAnswer,
  maybePiTex,
  piAnswer,
  piCoord,
  subP,
  addP,
  addS,
  shiftTex,
  sinuEq,
  sinuFromParams,
  sinuPeriod,
  sinuPlain,
  sinuSame,
  sinuToParams,
  sinuValue,
  surdAnswer,
  trigExact,
  type DSpec,
  type Opt,
  type Sinu,
  type SinuParams,
} from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const F = (n: number, d = 1) => frac(n, d);

/* ------------------------------------------------------------------ */
/* u7.sinusoid-features.read-equation                                   */
/* ------------------------------------------------------------------ */

export const featuresRead: QuestionTemplate = {
  id: "u7.sinusoid-features.read-equation",
  skillId: "u7.sinusoid-features",
  title: "Amplitude, period, midline and shift from an equation",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const fn = rng.pick(["sin", "cos"] as const);
    let A: Frac;
    let B: Frac;
    let bPi = false;
    let h = F(0);
    let D: Frac;
    let expanded = false;
    const withShift = difficulty >= 3;
    if (difficulty === 1) {
      A = F(rng.int(1, 4));
      B = F(rng.pick([2, 3, 4]));
      D = F(rng.int(-3, 3));
    } else if (difficulty === 2) {
      A = F(rng.int(1, 5));
      D = F(rng.int(-4, 4));
      if (rng.chance(0.5)) {
        B = rng.pick([F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 2)]);
      } else {
        bPi = true;
        B = rng.pick([F(1, 2), F(1), F(1, 3), F(1, 4), F(2, 3)]);
      }
    } else if (difficulty === 3) {
      A = F(rng.nonZero(5, 1));
      D = F(rng.int(-4, 4));
      B = F(rng.pick([2, 3, 4]));
      h = F(rng.nonZero(2, 1), rng.pick([1, 2, 3, 4]));
    } else if (difficulty === 4) {
      A = F(rng.nonZero(6, 1));
      D = F(rng.int(-5, 5));
      B = rng.pick([F(2), F(3), F(4), F(2, 3), F(3, 2)]);
      h = F(rng.nonZero(2, 1), rng.pick([2, 3, 4, 6]));
      expanded = B.isInteger() || rng.chance(0.5);
      if (!B.isInteger()) expanded = true;
    } else {
      A = F(rng.nonZero(6, 1));
      D = F(rng.int(-5, 5));
      B = F(-rng.pick([2, 3, 4]));
      h = F(rng.nonZero(2, 1), rng.pick([2, 3, 4]));
    }
    const s: Sinu = { fn, A, B, bPi, h, hPi: true, D };
    const amp = A.abs();
    // period 2π/|B| (|B| in units of π when bPi)
    const periodF = F(2).div(B.abs());
    const periodPi = !bPi;
    const eq = sinuEq(s, "x", expanded);
    const parts = [
      { id: "amp", label: "Amplitude", answer: fracAnswer(amp), inputHint: "e.g. 3" },
      { id: "per", label: "Period", answer: maybePiAnswer(periodF, periodPi), inputHint: periodPi ? "Exact, e.g. 2pi/3" : "A number" },
      { id: "mid", label: "Midline $y =$", answer: fracAnswer(D), inputHint: "e.g. -2" },
      ...(withShift ? [{ id: "shift", label: "Phase shift (positive = right)", answer: piAnswer(h), inputHint: "Exact, e.g. pi/4 or -pi/6" }] : []),
    ];
    const cExpanded = expanded ? B.mul(h) : null;
    const display = [`\\text{amplitude } ${amp.toTex()}`, `\\text{period } ${maybePiTex(periodF, periodPi)}`, `y = ${D.toTex()}`, ...(withShift ? [`\\text{shift } ${piTex(h)}`] : [])].join(",\\; ");
    return {
      prompt: `For the function $${eq}$, find its amplitude, period and midline${withShift ? ", and its phase shift (a positive shift means to the right)" : ""}.${bPi ? " Here the coefficient of $x$ includes $\\pi$." : ""}`,
      answer: { kind: "composite", parts },
      answerDisplay: display,
      hints: [
        "Compare with $y = A\\sin(B(x - C)) + D$ (or cosine): $|A|$ is the amplitude, $D$ is the midline, and $C$ is the horizontal shift.",
        `The period is $\\frac{2\\pi}{|B|}$ — use the absolute value of $B$${B.sign() < 0 ? ", since $B$ is negative here" : ""}. A bigger $|B|$ means a SHORTER period.`,
        expanded
          ? `This form is $B x - C$ with $C = ${piTex(cExpanded!)}$; the phase shift is $\\frac{C}{B}$, so factor out $B$ first.`
          : withShift
            ? "A factor $(x - h)$ inside the parentheses means a shift of $h$ to the right; $(x + h)$ means $h$ to the left."
            : "With no shift inside, the graph starts at the normal starting point of sine or cosine.",
      ],
      solution: [
        { text: "Amplitude is the absolute value of the coefficient in front.", math: `|A| = ${amp.toTex()}` },
        { text: `Period is $\\frac{2\\pi}{|B|}$${bPi ? ", and with $B$ a multiple of $\\pi$ the $\\pi$'s cancel" : ""}.`, math: (() => { const lhs = `\\frac{2\\pi}{${bPi ? piTex(B.abs()) : B.abs().toTex()}}`; const rhs = maybePiTex(periodF, periodPi); return lhs === rhs ? `\\text{period} = ${rhs}` : `${lhs} = ${rhs}`; })() },
        { text: "The midline is the constant added at the end.", math: `y = ${D.toTex()}` },
        ...(withShift
          ? [{ text: expanded ? "Factor $B$ out of $Bx - C$ to see the shift $\\frac{C}{B}$." : "Read the shift from the factor $(x - h)$; a plus sign inside means a negative (left) shift.", math: `\\text{shift} = ${piTex(h)}` }]
          : []),
      ],
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { s: sinuToParams(s), withShift },
    };
  },
  verify(q) {
    const p = q.params as { s: SinuParams; withShift: boolean };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const s = sinuFromParams(p.s);
    const vals = Object.fromEntries(q.answer.parts.map((c) => [c.id, c.answer.kind === "numeric" ? c.answer.value : NaN]));
    const probs: string[] = [];
    const T = sinuPeriod(s);
    // brute-force the extremes and period
    let mx = -Infinity;
    let mn = Infinity;
    for (let i = 0; i <= 4000; i++) {
      const v = sinuValue(s, (i / 4000) * T * 1.0);
      mx = Math.max(mx, v);
      mn = Math.min(mn, v);
    }
    if (Math.abs((mx - mn) / 2 - vals.amp!) > 1e-3) probs.push("amplitude");
    if (Math.abs((mx + mn) / 2 - vals.mid!) > 1e-3) probs.push("midline");
    if (Math.abs(vals.per! - T) > 1e-9) probs.push(`period ${vals.per} vs ${T}`);
    if (Math.abs(sinuValue(s, 0.77) - sinuValue(s, 0.77 + vals.per!)) > 1e-9) probs.push("not periodic with period");
    if (Math.abs(sinuValue(s, 0.77) - sinuValue(s, 0.77 + vals.per! / 2)) < 1e-9 && Math.abs(vals.amp!) > 1e-9 && Math.abs(Math.sin(0.77)) > 1e-3) {
      // half period equal at a generic point would mean a shorter period
      if (Math.abs(sinuValue(s, 1.3) - sinuValue(s, 1.3 + vals.per! / 2)) < 1e-9) probs.push("shorter period exists");
    }
    if (p.withShift) {
      const sh = vals.shift!;
      // at the shifted starting point the function is at its midline (sin) or its extreme (cos)
      const atShift = sinuValue(s, sh);
      const want = s.fn === "sin" ? s.D.toNumber() : s.D.toNumber() + s.A.toNumber();
      if (Math.abs(atShift - want) > 1e-9) probs.push("shift location");
    }
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-features.from-extrema                                    */
/* ------------------------------------------------------------------ */

type ExAsk = "amp" | "mid" | "per" | "b" | "val";

export const featuresExtrema: QuestionTemplate = {
  id: "u7.sinusoid-features.from-extrema",
  skillId: "u7.sinusoid-features",
  title: "Sinusoid features from a maximum and a minimum",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 100; attempt++) {
      const Dm = rng.int(-3, 6);
      const Am = difficulty >= 4 && rng.chance(0.4) ? F(rng.int(1, 9), 2) : F(rng.int(1, 5));
      const M = F(Dm).add(Am);
      const m = F(Dm).sub(Am);
      const Delta = rng.pick(difficulty <= 2 ? [F(1, 2), F(1), F(2)] : [F(1, 2), F(1), F(3, 2), F(2), F(1, 3), F(2, 3), F(3, 4), F(1, 4)]);
      const x1 = difficulty === 2 ? F(0) : rng.pick([F(0), F(1, 2), F(1, 4), F(1), F(1, 3), F(1, 6), F(-1, 2)]);
      const x2 = x1.add(Delta);
      const ask: ExAsk = difficulty === 2 ? rng.pick(["amp", "mid", "per"] as const) : difficulty === 3 ? rng.pick(["amp", "mid", "per", "b"] as const) : difficulty === 4 ? rng.pick(["per", "b", "mid"] as const) : "val";
      const T = Delta.mul(2); // multiples of π
      const Bv = frac(1).div(Delta); // 2π/T = 1/Δ
      const where = (f: Frac) => `x = ${piTex(f)}`;
      const base = `A sinusoidal function has a maximum value of $${M.toTex()}$ at $${where(x1)}$ and its next minimum value of $${m.toTex()}$ at $${where(x2)}$.`;
      let prompt: string;
      let answer;
      let answerDisplay: string;
      let ds: DSpec[] = [];
      let steps: { text: string; math?: string }[];
      let hints: string[];
      let j = 0;
      const modelTex = `y = ${Am.equals(1) ? "" : Am.toTex()}\\cos\\!\\left(${x1.isZero() ? (Bv.equals(1) ? "x" : `${Bv.toTex()}x`) : Bv.equals(1) ? shiftTex("x", piTex(x1)) : `${Bv.toTex()}\\left(${shiftTex("x", piTex(x1))}\\right)`}\\right)${F(Dm).isZero() ? "" : ` ${addS("", F(Dm).toTex()).trim()}`}`;
      if (ask === "amp") {
        prompt = `${base} What is its amplitude?`;
        answer = fracAnswer(Am);
        answerDisplay = Am.toTex();
        ds = [
          { value: M.sub(m).toString(), misconception: "amplitude-midline", feedback: "$M - m$ is the full height from bottom to top. The amplitude is half of that." },
          { value: F(Dm).toString(), misconception: "amplitude-midline", feedback: "That is the midline height, not the amplitude." },
          { value: M.toString(), misconception: "amplitude-midline", feedback: "The maximum value is not the amplitude; the amplitude is the distance from the midline to the maximum." },
        ];
        hints = ["The amplitude is the distance from the midline up to the maximum.", "Amplitude $= \\frac{\\text{max} - \\text{min}}{2}$."];
        steps = [{ text: "The amplitude is the distance from the midline to a peak, which is half the distance from the minimum to the maximum." }, { text: "Compute it.", math: `\\frac{${subP(M.toTex(), m.toTex())}}{2} = ${Am.toTex()}` }];
      } else if (ask === "mid") {
        prompt = `${base} What is the equation of its midline $y = k$? Enter $k$.`;
        answer = fracAnswer(F(Dm));
        answerDisplay = `y = ${Dm}`;
        ds = [
          { value: Am.toString(), misconception: "amplitude-midline", feedback: "That is the amplitude. The midline is the average of the max and min." },
          { value: M.sub(m).toString(), misconception: "amplitude-midline", feedback: "$M - m$ is the total height, not the midline." },
          { value: M.add(m).toString(), misconception: "arithmetic", feedback: "You added max and min but forgot to divide by $2$ (average)." },
        ];
        hints = ["The midline is exactly halfway between the maximum and the minimum.", "Midline $y = \\frac{\\text{max} + \\text{min}}{2}$."];
        steps = [{ text: "The midline is the horizontal line exactly halfway between the maximum and the minimum." }, { text: "Average the two values.", math: `\\frac{${addP(M.toTex(), m.toTex())}}{2} = ${Dm}` }];
      } else if (ask === "per") {
        prompt = `${base} What is its period?`;
        answer = piAnswer(T);
        answerDisplay = piTex(T);
        ds = [
          { value: Delta.isZero() ? "0" : `${Delta.toString()}*pi`, misconception: "period-frequency", feedback: "A maximum to the next minimum is only HALF a cycle. The period is twice that distance." },
          { value: `${Bv.toString()}`, misconception: "period-frequency", feedback: "That is $B = \\frac{2\\pi}{\\text{period}}$, not the period." },
          { value: `${T.mul(2).toString()}*pi`, misconception: "arithmetic", feedback: "Max to next min is half a period, so double it once — not twice." },
        ];
        hints = ["Going from a maximum to the next minimum covers half of one full cycle.", "Period $= 2\\times(x_{\\min} - x_{\\max})$."];
        steps = [
          { text: "The distance from the maximum to the next minimum is half a period.", math: `${subP(piTex(x2), piTex(x1))} = ${piTex(Delta)}` },
          { text: "Double it for the full period.", math: `\\text{period} = 2\\cdot ${piTex(Delta)} = ${piTex(T)}` },
        ];
      } else if (ask === "b") {
        prompt = `${base} Write the function as $y = A\\cos(B(x - h)) + D$ with $A > 0$ and $B > 0$. What is $B$?`;
        answer = fracAnswer(Bv);
        answerDisplay = `B = ${Bv.toTex()}`;
        ds = [
          { value: `${T.toString()}*pi`, misconception: "period-frequency", feedback: "That is the period. $B = \\frac{2\\pi}{\\text{period}}$." },
          { value: `${Delta.toString()}`, misconception: "period-frequency", feedback: "$B$ is not half the period divided by $\\pi$ — use $B = \\frac{2\\pi}{\\text{period}}$." },
          { value: `${frac(1).div(T).toString()}`, misconception: "arithmetic", feedback: `$B = \\frac{2\\pi}{\\text{period}}$, so the $2$ in the numerator matters: here the period is $${piTex(T)}$.` },
        ];
        hints = ["First find the period: maximum to next minimum is half a cycle.", "Then $B = \\frac{2\\pi}{\\text{period}}$."];
        steps = [
          { text: "Period is twice the max-to-min distance.", math: `\\text{period} = 2\\cdot ${piTex(Delta)} = ${piTex(T)}` },
          { text: "Use $B = \\frac{2\\pi}{\\text{period}}$.", math: `B = \\frac{2\\pi}{${piTex(T)}} = ${Bv.toTex()}` },
        ];
      } else {
        // value at x1 + j T/12
        j = rng.pick([1, 2, 4, 5, 7, 8, 10, 11]);
        const xq = x1.add(T.mul(F(j, 12)));
        const c = trigExact("cos", 30 * j)!;
        const val = Surd.int(F(Dm)).add(Surd.int(Am).mul(c));
        prompt = `${base} Find the exact value of the function at $${where(xq)}$.`;
        answer = surdAnswer(val);
        answerDisplay = val.tex();
        const sinv = trigExact("sin", 30 * j)!;
        ds = [
          { value: Surd.int(F(Dm)).sub(Surd.int(Am).mul(c)).plain(), misconception: "sign-error", feedback: "Check the sign of $\\cos\\left(\\frac{2\\pi}{\\text{period}}(x - x_{\\max})\\right)$ at this input." },
          { value: Surd.int(F(Dm)).add(Surd.int(Am).mul(sinv)).plain(), misconception: "trig-values", feedback: "The function reaches its maximum at $x_{\\max}$, so use a cosine starting there — not sine." },
          { value: c.plain(), misconception: "amplitude-midline", feedback: "Don't forget to multiply by the amplitude and add the midline." },
        ];
        hints = [
          "Model the function as a cosine that starts at its maximum: $y = A\\cos(B(x - x_{\\max})) + D$.",
          "Find $A$, $D$ and $B$, then evaluate the cosine at the angle you get with the unit circle.",
          `$B(x - x_{\\max}) = ${Bv.toTex()}\\cdot ${piTex(T.mul(F(j, 12)))} = \\frac{${j}\\pi}{6}$.`,
        ];
        steps = [
          { text: "Find amplitude, midline and period.", math: `A = ${Am.toTex()},\\; D = ${Dm},\\; \\text{period} = ${piTex(T)}` },
          { text: "Write the model as a cosine starting at the maximum.", math: modelTex },
          { text: "The input is a fraction of a period past the maximum, so the angle inside the cosine is a unit-circle angle.", math: `\\cos\\!\\left(\\frac{${j}\\pi}{6}\\right) = ${c.tex()}` },
          { text: "Evaluate.", math: `y = ${Am.toTex()}\\cdot ${c.tex().startsWith("-") ? `\\left(${c.tex()}\\right)` : c.tex()} ${addS("", String(Dm)).trim()} = ${val.tex()}` },
        ];
      }
      const num = ask === "per" ? T.toNumber() * PI : ask === "val" ? (answer as { value: number }).value : (answer as { value: number }).value;
      const dd = ask === "val" ? ds.filter((d) => d.value.length > 0) : ds;
      return {
        prompt,
        answer: answer!,
        answerDisplay: answerDisplay!,
        inputHint: ask === "per" ? "Exact, e.g. 2pi/3" : ask === "val" ? "Exact value, e.g. (3+2*sqrt(3))/2" : "A number",
        hints,
        solution: steps!,
        distractors: keepWrong(dd, num),
        misconceptions: ["amplitude-midline", "period-frequency"],
        params: { M: M.toString(), m: m.toString(), x1: x1.toString(), x2: x2.toString(), ask, j },
      };
    }
    throw new Error("featuresExtrema: unreachable");
  },
  verify(q) {
    const p = q.params as { M: string; m: string; x1: string; x2: string; ask: ExAsk; j: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const f = (s: string) => {
      const [n, d] = s.split("/").map(Number);
      return (n ?? 0) / (d ?? 1);
    };
    const M = f(p.M);
    const m = f(p.m);
    const x1 = f(p.x1) * PI;
    const x2 = f(p.x2) * PI;
    const A = (M - m) / 2;
    const D = (M + m) / 2;
    const T = 2 * (x2 - x1);
    const B = (2 * PI) / T;
    const y = (x: number) => A * Math.cos(B * (x - x1)) + D;
    const probs: string[] = [];
    if (Math.abs(y(x1) - M) > 1e-9 || Math.abs(y(x2) - m) > 1e-9) probs.push("model does not hit max/min");
    const want = p.ask === "amp" ? A : p.ask === "mid" ? D : p.ask === "per" ? T : p.ask === "b" ? B : y(x1 + (T * p.j) / 12);
    if (Math.abs(want - q.answer.value) > 1e-9) probs.push(`${p.ask}: ${want} vs ${q.answer.value}`);
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* shared wave generator (cos / sin forms with an anchor point)         */
/* ------------------------------------------------------------------ */

type WaveType = "max" | "min" | "up" | "down";

interface Wave {
  type: WaveType;
  A: Frac; // amplitude > 0
  D: Frac;
  Bf: Frac; // B (rad per unit), x measured in plain units: B = 2π/T with T a multiple of π
  Tf: Frac; // period in multiples of π
  x1: Frac; // anchor, multiples of π
  sinu: Sinu;
}

function makeWave(rng: import("@/lib/math/rng").Rng, difficulty: number): Wave {
  const type: WaveType = difficulty <= 2 ? rng.pick(["max", "min"] as const) : rng.pick(["max", "min", "up", "down"] as const);
  const A = difficulty >= 5 && rng.chance(0.5) ? F(rng.int(1, 4) * 2 + 1, 2) : F(rng.int(1, 5));
  const D = F(rng.int(-3, 5));
  const Bf = rng.pick(difficulty <= 2 ? [F(1), F(2)] : [F(1), F(2), F(3), F(1, 2), F(2, 3)]);
  const Tf = F(2).div(Bf);
  const x1 = difficulty <= 3 ? (difficulty === 3 && type !== "max" ? F(0) : F(0)) : rng.pick([F(1, 2), F(1), F(1, 4), F(-1, 2), F(1, 3), F(3, 4), F(1, 6)]);
  const fn = type === "max" || type === "min" ? "cos" : "sin";
  const sgn = type === "max" || type === "up" ? 1 : -1;
  const sinu: Sinu = { fn, A: A.mul(sgn), B: Bf, bPi: false, h: x1, hPi: true, D };
  return { type, A, D, Bf, Tf, x1, sinu };
}

const typePhrase: Record<WaveType, string> = {
  max: "reaches a maximum",
  min: "reaches a minimum",
  up: "crosses its midline while increasing",
  down: "crosses its midline while decreasing",
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-equation.from-graph                                      */
/* ------------------------------------------------------------------ */

function wavePoints(w: Wave, count: number): GraphPoint[] {
  // anchor point plus every quarter period after it
  const pts: GraphPoint[] = [];
  for (let k = 0; k < count; k++) {
    const xf = w.x1.add(w.Tf.mul(F(k, 4)));
    const y = sinuValue(w.sinu, xf.toNumber() * PI);
    const yf = Frac.of(Math.round(y * 2) / 2);
    pts.push({ x: xf.toNumber() * PI, y: yf.toNumber(), label: piCoord(xf, yf), tone: "accent" });
  }
  return pts;
}

function waveDiagram(w: Wave, labelCount: number, caption?: string): Diagram {
  const T = w.Tf.toNumber() * PI;
  const xMin = Math.floor((w.x1.toNumber() * PI - T / 4) / (PI / 2)) * (PI / 2);
  const xMax = Math.ceil((w.x1.toNumber() * PI + 1.3 * T) / (PI / 2)) * (PI / 2);
  const amp = w.A.toNumber();
  const d = w.D.toNumber();
  return {
    type: "graph",
    x: [xMin, xMax],
    y: [Math.floor(d - amp - 1), Math.ceil(d + amp + 1)],
    curves: [{ kind: "fn", expr: sinuPlain(w.sinu), tone: "accent" }],
    points: wavePoints(w, labelCount),
    xTicks: "pi",
    caption,
  };
}

function waveDistractors(w: Wave): DSpec[] {
  const T = w.Tf;
  const s = w.sinu;
  const mk = (over: Partial<Sinu>): string => sinuPlain({ ...s, ...over });
  return [
    { value: mk({ B: T, bPi: true }), misconception: "period-frequency", feedback: "$B$ is not the period. Use $B = \\frac{2\\pi}{\\text{period}}$ — a longer period means a SMALLER $B$." },
    { value: mk({ A: s.A.mul(2) }), misconception: "amplitude-midline", feedback: "The amplitude is half the distance from the maximum to the minimum, not the whole distance." },
    ...(s.h.isZero() ? [{ value: mk({ D: s.D.add(w.A) }), misconception: "amplitude-midline" as const, feedback: "The midline is the AVERAGE of the maximum and minimum, not the maximum." }] : [{ value: mk({ h: s.h.neg() }), misconception: "transformation-direction" as const, feedback: "Check the direction of the shift: $(x - h)$ moves the graph RIGHT by $h$." }]),
    { value: mk({ A: s.A.neg() }), misconception: "sign-error", feedback: "Your graph is reflected over the midline. Check whether the curve starts at a maximum or a minimum." },
  ];
}

export const equationFromGraph: QuestionTemplate = {
  id: "u7.sinusoid-equation.from-graph",
  skillId: "u7.sinusoid-equation",
  title: "Write a sinusoid equation from its graph",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-interpretation", "expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const w = makeWave(rng, difficulty);
    // Graph labels the anchor and the next two quarter points so the period, amplitude and midline can be read.
    const diagram = waveDiagram(w, 5, "Labelled points are one full period of the curve");
    const expr = sinuPlain(w.sinu);
    const ansTex = sinuEq(w.sinu);
    const labelled = wavePoints(w, 5);
    return {
      prompt: `The graph of a sinusoidal function is shown, with one full period labelled. Write an equation for the graph in terms of $x$, using sine or cosine. Any equivalent equation is accepted.`,
      diagram,
      answer: { kind: "expression", expr, variables: ["x"], labels: ["y"], sample: { min: -8, max: 8 } },
      answerDisplay: ansTex,
      inputHint: "e.g. 3*cos(2*(x - pi/4)) + 1  (use pi for π)",
      hints: [
        "Read the highest and lowest labelled $y$-values: amplitude $=\\frac{\\max-\\min}{2}$ and midline $=\\frac{\\max+\\min}{2}$.",
        "The first and last labelled points are one full period apart. Use $B = \\frac{2\\pi}{\\text{period}}$.",
        `The curve ${w.type === "max" || w.type === "min" ? `${typePhrase[w.type]} at the first labelled point, so use ${w.type === "max" ? "$+A\\cos$" : "$-A\\cos$"} shifted to that $x$` : `${typePhrase[w.type]} at the first labelled point, so use ${w.type === "up" ? "$+A\\sin$" : "$-A\\sin$"} shifted to that $x$`}.`,
      ],
      solution: [
        { text: "Amplitude and midline from the highest and lowest labelled values.", math: `A = ${w.A.toTex()},\\quad D = ${w.D.toTex()}` },
        { text: "Period from the first and last labelled $x$-values, then $B = \\frac{2\\pi}{\\text{period}}$.", math: `\\text{period} = ${piTex(w.Tf)},\\quad B = ${w.Bf.toTex()}` },
        { text: `At $x = ${piTex(w.x1)}$ the curve ${typePhrase[w.type]}, so it matches ${w.type === "max" ? "a cosine" : w.type === "min" ? "a reflected cosine" : w.type === "up" ? "a sine" : "a reflected sine"} shifted to start there.`, math: ansTex },
      ],
      distractors: keepWrongExpr(waveDistractors(w), expr, "x", -8, 8),
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { sinu: sinuToParams(w.sinu), labelled: labelled.map((p) => [p.x, p.y]), type: w.type },
    };
  },
  verify(q) {
    const p = q.params as { sinu: SinuParams; labelled: [number, number][] };
    const s = sinuFromParams(p.sinu);
    if (q.answer.kind !== "expression") return ["expected expression"];
    const parsed = parseExpression(q.answer.expr, ["x"]);
    const probs: string[] = [];
    for (const [x, y] of p.labelled) {
      const v = evaluate(parsed, { x });
      if (typeof v !== "number" || Math.abs(v - y) > 1e-6) probs.push(`curve misses labelled point (${x}, ${y})`);
      if (Math.abs(sinuValue(s, x) - y) > 1e-6) probs.push("sinu misses labelled point");
    }
    if (q.diagram?.type !== "graph") probs.push("expected graph");
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-equation.from-description / from-table                   */
/* ------------------------------------------------------------------ */

export const equationFromDescription: QuestionTemplate = {
  id: "u7.sinusoid-equation.from-description",
  skillId: "u7.sinusoid-equation",
  title: "Write a sinusoid equation from a description",
  difficulties: [2, 3, 4, 5],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const w = makeWave(rng, difficulty);
    const M = w.D.add(w.A);
    const m = w.D.sub(w.A);
    const T = w.Tf;
    const useHalf = difficulty === 5;
    const periodText = useHalf
      ? `The distance along the $x$-axis from a maximum to the next minimum is $${piTex(T.div(2))}$.`
      : `Its period is $${piTex(T)}$.`;
    const anchor = `It ${typePhrase[w.type]} at $x = ${piTex(w.x1)}$.`;
    const expr = sinuPlain(w.sinu);
    const ansTex = sinuEq(w.sinu);
    return {
      prompt: `A sinusoidal function has a maximum value of $${M.toTex()}$ and a minimum value of $${m.toTex()}$. ${periodText} ${anchor} Write an equation for the function in terms of $x$. Any equivalent equation is accepted.`,
      answer: { kind: "expression", expr, variables: ["x"], labels: ["y"], sample: { min: -8, max: 8 } },
      answerDisplay: ansTex,
      inputHint: "e.g. -2*cos(3*x) + 1  (use pi for π)",
      hints: [
        "Amplitude $=\\frac{\\max-\\min}{2}$; midline $=\\frac{\\max+\\min}{2}$; $B = \\frac{2\\pi}{\\text{period}}$.",
        `Choose the basic shape that matches the anchor: ${w.type === "max" ? "a maximum at the shift means $+A\\cos(B(x-h))$" : w.type === "min" ? "a minimum at the shift means $-A\\cos(B(x-h))$" : w.type === "up" ? "rising through the midline means $+A\\sin(B(x-h))$" : "falling through the midline means $-A\\sin(B(x-h))$"}.`,
        `Here $A = ${w.A.toTex()}$, $D = ${w.D.toTex()}$, $B = ${w.Bf.toTex()}$, and the shift is $h = ${piTex(w.x1)}$.`,
      ],
      solution: [
        { text: "Amplitude and midline.", math: `A = \\frac{${subP(M.toTex(), m.toTex())}}{2} = ${w.A.toTex()},\\quad D = \\frac{${addP(M.toTex(), m.toTex())}}{2} = ${w.D.toTex()}` },
        { text: useHalf ? "Max to next min is half a period, so double it, then find $B$." : "Find $B$ from the period.", math: `\\text{period} = ${piTex(T)},\\quad B = \\frac{2\\pi}{${piTex(T)}} = ${w.Bf.toTex()}` },
        { text: `Pick the shape and shift: the function ${typePhrase[w.type]} at $x = ${piTex(w.x1)}$.`, math: ansTex },
      ],
      distractors: keepWrongExpr(waveDistractors(w), expr, "x", -8, 8),
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { sinu: sinuToParams(w.sinu), M: M.toString(), m: m.toString(), T: T.toString(), type: w.type, x1: w.x1.toString(), useHalf },
    };
  },
  verify(q) {
    const p = q.params as { sinu: SinuParams; M: string; m: string; T: string; type: WaveType; x1: string };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const parsed = parseExpression(q.answer.expr, ["x"]);
    const ev = (x: number) => evaluate(parsed, { x }) as number;
    const x1 = (Number(p.x1.split("/")[0]) / Number(p.x1.split("/")[1] ?? 1)) * PI;
    const M = Number(p.M.split("/")[0]) / Number(p.M.split("/")[1] ?? 1);
    const m = Number(p.m.split("/")[0]) / Number(p.m.split("/")[1] ?? 1);
    const T = (Number(p.T.split("/")[0]) / Number(p.T.split("/")[1] ?? 1)) * PI;
    const probs: string[] = [];
    const D = (M + m) / 2;
    if (p.type === "max" && Math.abs(ev(x1) - M) > 1e-9) probs.push("not max at anchor");
    if (p.type === "min" && Math.abs(ev(x1) - m) > 1e-9) probs.push("not min at anchor");
    if ((p.type === "up" || p.type === "down") && Math.abs(ev(x1) - D) > 1e-9) probs.push("not on midline at anchor");
    if (p.type === "up" && !(ev(x1 + 0.01) > D)) probs.push("not increasing");
    if (p.type === "down" && !(ev(x1 + 0.01) < D)) probs.push("not decreasing");
    if (Math.abs(ev(0.31) - ev(0.31 + T)) > 1e-9) probs.push("period");
    return probs;
  },
};

export const equationFromTable: QuestionTemplate = {
  id: "u7.sinusoid-equation.from-table",
  skillId: "u7.sinusoid-equation",
  title: "Write a sinusoid equation from a table",
  difficulties: [3, 4, 5],
  formats: ["expression", "graph-interpretation"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const w = makeWave(rng, difficulty === 3 ? 3 : 4 + (difficulty - 4));
    const xs: Frac[] = [0, 1, 2, 3, 4].map((k) => w.x1.add(w.Tf.mul(F(k, 4))));
    const ys = xs.map((x) => {
      const y = sinuValue(w.sinu, x.toNumber() * PI);
      return Frac.of(Math.round(y * 2) / 2);
    });
    const expr = sinuPlain(w.sinu);
    const ansTex = sinuEq(w.sinu);
    const table: Diagram = {
      type: "table",
      headers: ["$x$", ...xs.map((x) => `$${piTex(x)}$`)],
      rows: [["$y$", ...ys.map((y) => `$${y.toTex()}$`)]],
      caption: "One full cycle of a sinusoidal function",
    };
    return {
      prompt: `The table gives five equally spaced points covering exactly one full cycle of a sinusoidal function. Write an equation for the function in terms of $x$. Any equivalent equation is accepted.`,
      diagram: table,
      answer: { kind: "expression", expr, variables: ["x"], labels: ["y"], sample: { min: -8, max: 8 } },
      answerDisplay: ansTex,
      inputHint: "e.g. 2*sin(x - pi/3) - 1  (use pi for π)",
      hints: [
        "The largest and smallest $y$-values give the amplitude and midline.",
        "The first and last $x$-values are one period apart. Then $B = \\frac{2\\pi}{\\text{period}}$.",
        "Look at the $y$-values in order: max, midline, min, midline, max means cosine; midline, max, midline, min, midline means sine (flip for a negative).",
      ],
      solution: [
        { text: "Amplitude and midline.", math: `A = ${w.A.toTex()},\\quad D = ${w.D.toTex()}` },
        { text: "The $x$-values span one period.", math: `\\text{period} = ${subP(piTex(xs[4]!), piTex(xs[0]!))} = ${piTex(w.Tf)},\\quad B = ${w.Bf.toTex()}` },
        { text: `The pattern of $y$-values shows the function ${typePhrase[w.type]} at $x = ${piTex(w.x1)}$.`, math: ansTex },
      ],
      distractors: keepWrongExpr(waveDistractors(w), expr, "x", -8, 8),
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { sinu: sinuToParams(w.sinu), xs: xs.map((x) => x.toNumber() * PI), ys: ys.map((y) => y.toNumber()) },
    };
  },
  verify(q) {
    const p = q.params as { xs: number[]; ys: number[] };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const parsed = parseExpression(q.answer.expr, ["x"]);
    const probs: string[] = [];
    p.xs.forEach((x, i) => {
      const v = evaluate(parsed, { x }) as number;
      if (Math.abs(v - p.ys[i]!) > 1e-6) probs.push(`table row ${i}: ${v} vs ${p.ys[i]}`);
    });
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-graph.choose-equation                                    */
/* ------------------------------------------------------------------ */

export const graphChooseEquation: QuestionTemplate = {
  id: "u7.sinusoid-graph.choose-equation",
  skillId: "u7.sinusoid-graph",
  title: "Match a graph to its equation",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const fn = difficulty === 2 ? "sin" : rng.pick(["sin", "cos"] as const);
    const A = F(difficulty === 2 ? rng.int(1, 3) : rng.nonZero(3, 1));
    const D = F(rng.int(-2, 3));
    const B = F(rng.pick(difficulty <= 2 ? [1, 2, 3] : difficulty === 3 ? [1, 2, 3] : [2, 3, 1]), difficulty >= 5 && rng.chance(0.5) ? 2 : 1);
    // The shift must not be a whole number of periods: then "x - h" would draw exactly the same
    // curve as "x" and the option would hide a harmless-looking, redundant shift.
    const Tnum = (2 * PI) / B.toNumber();
    let h = F(0);
    if (difficulty >= 4) {
      for (let i = 0; i < 40; i++) {
        h = F(rng.nonZero(2, 1), rng.pick([2, 4]));
        const r = Math.abs(((h.toNumber() * PI) / Tnum) % 1);
        if (r > 1e-6 && Math.abs(r - 1) > 1e-6) break;
      }
    }
    const s: Sinu = { fn, A, B, bPi: false, h, hPi: true, D };
    const T = sinuPeriod(s);
    const amp = Math.abs(A.toNumber());
    const d = D.toNumber();
    const xMin = -PI / 2;
    const xMax = xMin + Math.ceil((2.3 * T) / (PI / 2)) * (PI / 2);
    // labelled landmarks: highest and lowest points in the first period after xMin plus the y-intercept
    let hiX = 0;
    let loX = 0;
    let hi = -Infinity;
    let lo = Infinity;
    for (let i = 0; i <= 2000; i++) {
      const x = 0 + (i / 2000) * T;
      const v = sinuValue(s, x);
      if (v > hi + 1e-9) {
        hi = v;
        hiX = x;
      }
      if (v < lo - 1e-9) {
        lo = v;
        loX = x;
      }
    }
    const pts: GraphPoint[] = [
      { x: hiX, y: hi, label: piCoord(new Frac(Math.round((hiX / PI) * 24), 24), Math.round(hi)), tone: "accent" },
      { x: loX, y: lo, label: piCoord(new Frac(Math.round((loX / PI) * 24), 24), Math.round(lo)), tone: "accent" },
    ];
    const diagram: Diagram = {
      type: "graph",
      x: [xMin, xMax],
      y: [Math.floor(d - amp - 1), Math.ceil(d + amp + 1)],
      curves: [{ kind: "fn", expr: sinuPlain(s), tone: "accent" }],
      points: pts,
      xTicks: "pi",
    };
    const correctTex = sinuEq(s);
    const wr: { s: Sinu; o: Opt }[] = [
      { s: { ...s, B: new Frac(2).div(s.B), bPi: true }, o: { label: "", misconception: "period-frequency", feedback: "That uses the period as $B$. The coefficient is $B = \\frac{2\\pi}{\\text{period}}$." } },
      { s: { ...s, A: s.A.mul(2) }, o: { label: "", misconception: "amplitude-midline", feedback: "The amplitude is half of (max − min), not the whole distance." } },
      { s: { ...s, fn: fn === "sin" ? "cos" : "sin" }, o: { label: "", misconception: "concept-misread", feedback: "Check where the graph starts: sine begins on the midline heading up, cosine begins at a maximum." } },
      { s: { ...s, D: s.D.add(s.A.abs()) }, o: { label: "", misconception: "amplitude-midline", feedback: "The midline is the average of max and min, not the maximum." } },
      { s: { ...s, A: s.A.neg() }, o: { label: "", misconception: "sign-error", feedback: "That curve is reflected over the midline. Which way does the graph go first?" } },
      ...(h.isZero() ? [] : [{ s: { ...s, h: s.h.neg() }, o: { label: "", misconception: "transformation-direction" as const, feedback: "Check the direction of the shift: $(x - h)$ moves the graph right." } }]),
    ];
    const kept = wr.filter((c) => !sinuSame(c.s, s));
    const wrongs: Opt[] = kept.map((c) => ({ ...c.o, label: `$${sinuEq(c.s)}$` }));
    const answer = choiceSpec(rng, `$${correctTex}$`, wrongs);
    return {
      prompt: "Which equation matches the graph shown?",
      diagram,
      answer,
      answerDisplay: correctTex,
      hints: [
        "Use the labelled highest and lowest points: amplitude $=\\frac{\\max-\\min}{2}$ and midline $=\\frac{\\max+\\min}{2}$.",
        "Find the period from the $x$-axis (distance for one full cycle), then $B = \\frac{2\\pi}{\\text{period}}$.",
        "Check how the graph starts: a maximum at the shift means cosine; the midline heading up means sine.",
      ],
      solution: [
        { text: "Amplitude and midline from the extremes.", math: `|A| = ${A.abs().toTex()}${A.sign() < 0 ? "\\text{ (graph is reflected)}" : ""},\\quad D = ${D.toTex()}` },
        { text: "The period is the length of one full cycle.", math: `\\text{period} = ${B.equals(1) ? "2\\pi" : `\\frac{2\\pi}{${B.toTex()}}`}` },
        { text: "Pick the equation that has this amplitude, midline, period and starting behaviour.", math: correctTex },
      ],
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { sinu: sinuToParams(s), hi, lo, wrongs: kept.map((c) => sinuToParams(c.s)) },
    };
  },
  verify(q) {
    const p = q.params as { sinu: SinuParams; hi: number; lo: number; wrongs?: SinuParams[] };
    const s = sinuFromParams(p.sinu);
    const probs: string[] = [];
    if (q.diagram?.type !== "graph") return ["expected graph"];
    const curve = q.diagram.curves?.[0];
    if (!curve || curve.kind !== "fn") return ["expected fn curve"];
    const parsed = parseExpression(curve.expr, ["x"]);
    for (const x of [0.2, 1.1, 2.7, 4.4]) {
      if (Math.abs((evaluate(parsed, { x }) as number) - sinuValue(s, x)) > 1e-9) probs.push("diagram expr mismatch");
    }
    if (q.answer.kind === "choice") {
      const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
      if (correct.label !== `$${sinuEq(s)}$`) probs.push("correct option label mismatch");
    }
    if (Math.abs(p.hi - p.lo - 2 * Math.abs(s.A.toNumber())) > 1e-6) probs.push("extremes");
    // no wrong option may draw the same curve as the answer, and the option labels must be distinct
    for (const w of p.wrongs ?? []) if (sinuSame(sinuFromParams(w), s)) probs.push("a distractor is equivalent to the answer");
    if (q.answer.kind === "choice") {
      const labels = q.answer.options.map((o) => o.label);
      if (new Set(labels).size !== labels.length) probs.push("duplicate option labels");
      if ((p.wrongs?.length ?? 0) < q.answer.options.length - 1) probs.push("options and recorded wrong curves disagree");
    }
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-graph.plot-key-points                                    */
/* ------------------------------------------------------------------ */

export const graphPlotKeyPoints: QuestionTemplate = {
  id: "u7.sinusoid-graph.plot-key-points",
  skillId: "u7.sinusoid-graph",
  title: "Plot the key points of a sinusoid",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const T = difficulty === 2 ? 4 : rng.pick([4, 8]);
    const fn = difficulty === 2 ? "sin" : rng.pick(["sin", "cos"] as const);
    const A = F(difficulty <= 2 ? rng.int(1, 3) : rng.nonZero(3, 1));
    const D = F(difficulty === 1 ? rng.pick([0, 1, -1]) : rng.int(-2, 2));
    const h = difficulty >= 4 ? F(rng.pick([1, 2, -1])) : F(0);
    const B = F(2, T); // 2π/T times π ... B = π·(2/T): bPi with B=2/T
    const s: Sinu = { fn, A, B, bPi: true, h, hPi: false, D };
    const q = T / 4;
    const pts = [0, 1, 2, 3, 4].map((k) => {
      const x = h.toNumber() + k * q;
      const y = sinuValue(s, x);
      return { x, y: Math.round(y) };
    });
    const amp = Math.abs(A.toNumber());
    const grid = {
      xMin: Math.min(0, h.toNumber()) - 1,
      xMax: h.toNumber() + T + 1,
      yMin: D.toNumber() - amp - 1,
      yMax: D.toNumber() + amp + 1,
      step: 1,
    };
    const eqTex = sinuEq(s);
    const period = T;
    if (difficulty === 1) {
      const expr = sinuPlain(s);
      return {
        prompt: `Consider $${eqTex}$. Plot at least $3$ points that lie on its graph.`,
        answer: { kind: "plot", grid, mode: "on-curve", expr, count: 3 },
        answerDisplay: pts.map((p) => `(${p.x},${p.y})`).join(",\\; "),
        hints: [
          `The period is $\\frac{2\\pi}{${T === 4 ? "\\pi/2" : "\\pi/4"}} = ${period}$, so the pattern repeats every ${period} units. Quarter-period points are at $x = 0, ${q}, ${2 * q}, ${3 * q}, ${period}$.`,
          `Substitute those $x$-values. The angle $\\frac{\\pi}{${T / 2}}x$ then runs through $0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}, 2\\pi$, where sine and cosine are $0, 1, 0, -1, 0$ and $1, 0, -1, 0, 1$.`,
        ],
        solution: [
          { text: `The coefficient $B = \\frac{\\pi}{${T / 2}}$ gives period $\\frac{2\\pi}{B} = ${period}$.` },
          { text: "Evaluate at the quarter-period $x$-values.", math: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\; ") },
          { text: "Any three of these points lie on the curve." },
        ],
        misconceptions: ["period-frequency"],
        params: { sinu: sinuToParams(s), pts, T },
      };
    }
    const startTxt = h.isZero() ? "$x = 0$" : `$x = ${h.toNumber()}$`;
    return {
      prompt: `Graph one full period of $${eqTex}$ by plotting its five key points (start, quarter, half, three-quarter and end of the cycle) beginning at ${startTxt}.`,
      answer: { kind: "plot", grid, mode: "points", points: pts },
      answerDisplay: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\; "),
      hints: [
        `The period is $\\frac{2\\pi}{\\text{coefficient of } x}= ${period}$. Divide it into four equal steps of $${q}$ to find the five $x$-values.`,
        `Start at $x = ${h.toNumber()}$ and add $${q}$ each time: $${[0, 1, 2, 3, 4].map((k) => h.toNumber() + k * q).join(",\\ ")}$.`,
        `The midline is $y = ${D.toNumber()}$ and the amplitude is $${amp}$, so $y$ moves between $${D.toNumber() - amp}$ and $${D.toNumber() + amp}$. ${fn === "sin" ? "Sine starts on the midline going " + (A.sign() > 0 ? "up" : "down") + "." : "Cosine starts at " + (A.sign() > 0 ? "a maximum" : "a minimum") + "."}`,
      ],
      solution: [
        { text: `Find the period and the spacing between key points.`, math: `\\text{period} = ${period},\\quad \\text{step} = ${q}` },
        { text: "Find the $x$-values of the five key points.", math: [0, 1, 2, 3, 4].map((k) => `${h.toNumber() + k * q}`).join(",\\; ") },
        { text: "Evaluate the function at each $x$ (each step adds a quarter of a cycle to the angle inside the function).", math: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\; ") },
        { text: "Plot the five points; connect them with a smooth curve." },
      ],
      misconceptions: ["period-frequency", "amplitude-midline", "transformation-direction"],
      params: { sinu: sinuToParams(s), pts, T },
    };
  },
  verify(q) {
    const p = q.params as { sinu: SinuParams; pts: { x: number; y: number }[]; T: number };
    const s = sinuFromParams(p.sinu);
    const probs: string[] = [];
    for (const pt of p.pts) if (Math.abs(sinuValue(s, pt.x) - pt.y) > 1e-9) probs.push(`(${pt.x}, ${pt.y}) not on curve`);
    if (q.answer.kind !== "plot") return ["expected plot"];
    if (q.answer.mode === "points" && (q.answer.points?.length ?? 0) !== 5) probs.push("needs 5 points");
    if (Math.abs(sinuPeriod(s) - p.T) > 1e-9) probs.push("period");
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.sinusoid-graph.read-features                                      */
/* ------------------------------------------------------------------ */

type ReadAsk = "amp" | "mid" | "per" | "max" | "b";

export const graphReadFeatures: QuestionTemplate = {
  id: "u7.sinusoid-graph.read-features",
  skillId: "u7.sinusoid-graph",
  title: "Read features from a sinusoid graph",
  difficulties: [1, 2, 3, 4],
  formats: ["graph-interpretation", "numeric"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const fn = rng.pick(["sin", "cos"] as const);
    const A = F(difficulty >= 4 ? rng.nonZero(4, 1) : rng.int(1, 4));
    const D = F(rng.int(-3, 3));
    const B = F(...(rng.pick(difficulty <= 2 ? [[1, 1], [2, 1]] : [[1, 1], [2, 1], [3, 1], [1, 2], [2, 3]]) as [number, number]));
    const s: Sinu = { fn, A, B, bPi: false, h: F(0), hPi: true, D };
    const T = F(2).div(B);
    const ask: ReadAsk = difficulty === 1 ? rng.pick(["amp", "mid"] as const) : difficulty === 2 ? rng.pick(["amp", "mid", "per", "max"] as const) : difficulty === 3 ? rng.pick(["per", "max", "mid", "amp"] as const) : rng.pick(["b", "per"] as const);
    const amp = A.abs();
    // label: first max, first min, and the next max/min (one full period) found numerically
    const Tn = T.toNumber() * PI;
    let xs: number[] = [];
    const mx = D.add(amp).toNumber();
    const mn = D.sub(amp).toNumber();
    for (let i = 0; i <= 8000; i++) {
      const x = (i / 8000) * Tn * 1.6;
      const v = sinuValue(s, x);
      if ((Math.abs(v - mx) < 1e-6 || Math.abs(v - mn) < 1e-6) && !xs.some((e) => Math.abs(e - x) < Tn / 20)) xs.push(x);
    }
    xs = xs.slice(0, 3);
    const pts: GraphPoint[] = xs.map((x) => {
      const xf = new Frac(Math.round((x / PI) * 24), 24);
      const y = Math.round(sinuValue(s, x));
      return { x, y, label: piCoord(xf, y), tone: "accent" as const };
    });
    const xMax = Math.ceil((1.8 * Tn) / (PI / 2)) * (PI / 2);
    const diagram: Diagram = {
      type: "graph",
      x: [-PI / 2, xMax],
      y: [Math.floor(mn - 1), Math.ceil(mx + 1)],
      curves: [{ kind: "fn", expr: sinuPlain(s), tone: "accent" }],
      points: pts,
      xTicks: "pi",
    };
    let answer;
    let ansTex: string;
    let prompt: string;
    let ds: DSpec[];
    let hint: string;
    let solutionStep: string;
    let numeric = 0;
    if (ask === "amp") {
      prompt = "What is the amplitude of the sinusoid shown?";
      answer = fracAnswer(amp);
      ansTex = amp.toTex();
      numeric = amp.toNumber();
      ds = [
        { value: amp.mul(2).toString(), misconception: "amplitude-midline", feedback: "That is the full height (max − min). Amplitude is half of it." },
        { value: D.add(amp).toString(), misconception: "amplitude-midline", feedback: "That is the maximum value, not the distance from the midline." },
      ];
      hint = "Amplitude $=\\frac{\\max-\\min}{2}$, the distance from the midline to a peak.";
      solutionStep = `\\frac{${subP(D.add(amp).toTex(), D.sub(amp).toTex())}}{2} = ${amp.toTex()}`;
    } else if (ask === "mid") {
      prompt = "What is the midline $y = k$ of the sinusoid shown? Enter $k$.";
      answer = fracAnswer(D);
      ansTex = `y = ${D.toTex()}`;
      numeric = D.toNumber();
      ds = [
        { value: amp.toString(), misconception: "amplitude-midline", feedback: "That is the amplitude. The midline is the average of the max and min." },
        { value: D.add(amp).toString(), misconception: "amplitude-midline", feedback: "That is the maximum, not the midline." },
      ];
      hint = "The midline is halfway between the highest and lowest values: $\\frac{\\max+\\min}{2}$.";
      solutionStep = `\\frac{${addP(D.add(amp).toTex(), D.sub(amp).toTex())}}{2} = ${D.toTex()}`;
    } else if (ask === "max") {
      prompt = "What is the maximum value of the function shown?";
      answer = fracAnswer(D.add(amp));
      ansTex = D.add(amp).toTex();
      numeric = D.add(amp).toNumber();
      ds = [
        { value: amp.toString(), misconception: "amplitude-midline", feedback: "That is the amplitude. The maximum is midline + amplitude." },
        { value: D.sub(amp).toString(), misconception: "amplitude-midline", feedback: "That is the minimum value." },
      ];
      hint = "The maximum is the highest $y$-value on the graph (midline plus amplitude).";
      solutionStep = `\\max = D + |A| = ${D.add(amp).toTex()}`;
    } else if (ask === "per") {
      prompt = "What is the period of the sinusoid shown? Give an exact value.";
      answer = piAnswer(T);
      ansTex = piTex(T);
      numeric = T.toNumber() * PI;
      ds = [
        { value: B.toString(), misconception: "period-frequency", feedback: "That is $B = \\frac{2\\pi}{\\text{period}}$, not the period." },
        { value: `${T.div(2).toString()}*pi`, misconception: "period-frequency", feedback: "Peak to the next trough is only half a period. Measure peak to peak." },
      ];
      hint = "The period is the horizontal distance for one complete cycle (for example, from one peak to the next peak).";
      solutionStep = `\\text{period} = ${piTex(T)}`;
    } else {
      prompt = "The function can be written as $y = A\\sin(Bx) + D$ or $y = A\\cos(Bx) + D$ with $B > 0$. What is $B$?";
      answer = fracAnswer(B);
      ansTex = `B = ${B.toTex()}`;
      numeric = B.toNumber();
      ds = [
        { value: `${T.toString()}*pi`, misconception: "period-frequency", feedback: "That is the period. $B = \\frac{2\\pi}{\\text{period}}$." },
        { value: T.toString(), misconception: "period-frequency", feedback: "That is the period divided by $\\pi$ — use $B = \\frac{2\\pi}{\\text{period}}$." },
      ];
      hint = "First read the period from the graph, then $B = \\frac{2\\pi}{\\text{period}}$.";
      solutionStep = `B = \\frac{2\\pi}{${piTex(T)}} = ${B.toTex()}`;
    }
    return {
      prompt,
      diagram,
      answer,
      answerDisplay: ansTex,
      inputHint: ask === "per" ? "Exact, e.g. 2pi/3" : "A number",
      hints: [hint, "Use the labelled points: they are exactly at the peaks and troughs.", "Check your answer against the graph before submitting."],
      solution: [
        { text: "Read the labelled peaks and troughs on the graph." },
        { text: hint, math: solutionStep },
      ],
      distractors: keepWrong(ds, numeric),
      misconceptions: ["amplitude-midline", "period-frequency"],
      params: { sinu: sinuToParams(s), ask },
    };
  },
  verify(q) {
    const p = q.params as { sinu: SinuParams; ask: ReadAsk };
    const s = sinuFromParams(p.sinu);
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const T = sinuPeriod(s);
    let mx = -Infinity;
    let mn = Infinity;
    for (let i = 0; i <= 3000; i++) {
      const v = sinuValue(s, (i / 3000) * T);
      mx = Math.max(mx, v);
      mn = Math.min(mn, v);
    }
    const want = p.ask === "amp" ? (mx - mn) / 2 : p.ask === "mid" ? (mx + mn) / 2 : p.ask === "max" ? mx : p.ask === "per" ? T : (2 * PI) / T;
    return Math.abs(want - q.answer.value) < 1e-3 ? [] : [`${p.ask}: ${want} vs ${q.answer.value}`];
  },
};

export const SINUSOID_TEMPLATES: QuestionTemplate[] = [
  featuresRead,
  featuresExtrema,
  graphReadFeatures,
  graphChooseEquation,
  graphPlotKeyPoints,
  equationFromGraph,
  equationFromDescription,
  equationFromTable,
];

