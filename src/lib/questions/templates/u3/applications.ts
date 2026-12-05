/**
 * u3.exp-applications: real-world exponential models solved for time or rate
 * with logarithms (depreciation, half-life, growth), logarithmic scales
 * (pH, Richter magnitude) in both directions, choosing the right setup, and
 * multi-step comparisons.
 */
import type { MisconceptionId } from "../../misconceptions";
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, mcq, pct, roundTo, sci2, usd, fixed , aAnCap } from "./util";

/* ---------------------------------------------------------------- time to target */

export const appsTimeToTarget: QuestionTemplate = {
  id: "u3.exp-applications.time-to-target",
  skillId: "u3.exp-applications",
  title: "Solve a growth or decay model for time",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 140,
  generate({ rng, difficulty }) {
    if (difficulty === 2) {
      const dep = rng.chance(0.5);
      const V0 = rng.int(6, 90) * 500;
      const r = rng.int(6, 20) / 100;
      const f = dep ? rng.pick([0.35, 0.45, 0.5, 0.55, 0.65]) : rng.pick([1.4, 1.6, 1.8, 2.2, 2.5]);
      const T = Math.round((V0 * f) / 100) * 100;
      const base = dep ? 1 - r : 1 + r;
      const t = Math.log(T / V0) / Math.log(base);
      const rounded = fixed(t, 1);
      const spec = { kind: "numeric" as const, value: t, places: 1, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(Math.log(T / V0) / Math.log(dep ? 1 + r : 1 - r), 1)), misconception: "sign-error", feedback: dep ? "Depreciation uses $1 - r$, not $1 + r$." : "Appreciation uses $1 + r$, not $1 - r$." },
        { value: String(roundTo(Math.log(T / V0) / r, 1)), misconception: "formula-confusion", feedback: "Divide by $\\ln(1 \\pm r)$, not by $r$." },
        { value: String(roundTo(Math.log10(T / V0) / Math.log(base), 1)), misconception: "concept-misread", feedback: "Use the same type of log on top and bottom ($\\ln$ with $\\ln$)." },
      ];
      return {
        prompt: `${dep ? `A used car is worth ${usd(V0, 0)} and depreciates ${pct(r)}% per year.` : `A collectible is worth ${usd(V0, 0)} and appreciates ${pct(r)}% per year.`} Using $y = \\text{init}(1 ${dep ? "-" : "+"} r)^{t}$, after how many years will it be worth ${usd(T, 0)}?\n\nRound to the nearest tenth of a year.`,
        answer: spec,
        answerDisplay: `t \\approx ${rounded}\\text{ years}`,
        calculator: "required",
        inputHint: "Years, nearest tenth",
        hints: [
          `Set up ${T} = ${V0}(${roundTo(base, 4)})^{t} and divide by ${V0}.`,
          "Rewrite in log form: $t = \\log_{b}\\left(\\frac{T}{\\text{init}}\\right)$, then use change of base.",
          `$t = \\dfrac{\\ln(${roundTo(T / V0, 5)})}{\\ln(${roundTo(base, 4)})}$.`,
        ],
        solution: [
          { text: "Write the model and substitute the target value.", math: `${T} = ${V0}(${roundTo(base, 4)})^{t}` },
          { text: "Divide by the initial value to isolate the exponential.", math: `${roundTo(T / V0, 5)} = (${roundTo(base, 4)})^{t}` },
          { text: "Rewrite in log form and use change of base.", math: `t = \\frac{\\ln(${roundTo(T / V0, 5)})}{\\ln(${roundTo(base, 4)})}` },
          { text: "Evaluate and round to the nearest tenth.", math: `t \\approx ${rounded}\\text{ years}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["sign-error", "formula-confusion"],
        params: { mode: "dep", V0, base, T, t },
      };
    }
    if (difficulty === 3) {
      const M0 = rng.int(20, 95);
      const h = rng.pick([6, 8, 12, 14, 18, 28, 53, 64]);
      const frac = rng.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]);
      const T = Math.max(2, Math.round(M0 * frac));
      const t = (h * Math.log(T / M0)) / Math.log(0.5);
      const rounded = fixed(t, 1);
      const spec = { kind: "numeric" as const, value: t, places: 1, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(Math.log(T / M0) / Math.log(0.5), 1)), misconception: "exponent-rules", feedback: `That is the number of half-lives. Multiply by the half-life, ${h} days, to get days.` },
        { value: String(roundTo((h * Math.log(M0 / T)) / Math.log(0.5), 1)), misconception: "sign-error", feedback: "The ratio is target over initial, $\\frac{T}{M_0}$, which is less than 1." },
        { value: String(roundTo((h * Math.log(T / M0)) / Math.log(2), 1)), misconception: "sign-error", feedback: "Divide by $\\ln\\left(\\frac12\\right)$ (negative) so the answer is positive." },
        { value: String(roundTo(h * (1 - T / M0), 1)), misconception: "formula-confusion", feedback: "Decay by half-lives is exponential; it does not shrink linearly." },
      ];
      return {
        prompt: `${aAnCap(M0)} ${M0}-gram sample of an isotope has a half-life of ${h} days. Using $y = \\text{init}\\left(\\tfrac12\\right)^{x/\\text{half-life}}$, how many days until only ${T} grams remain?\n\nRound to the nearest tenth of a day.`,
        answer: spec,
        answerDisplay: `x \\approx ${rounded}\\text{ days}`,
        calculator: "required",
        inputHint: "Days, nearest tenth",
        hints: [
          `Set $${T} = ${M0}\\left(\\tfrac12\\right)^{x/${h}}$ and divide by ${M0}.`,
          `Rewrite as a log with base $\\frac12$ (use change of base), giving $\\frac{x}{${h}}$.`,
          `Multiply the number of half-lives by ${h} to get days.`,
        ],
        solution: [
          { text: "Substitute into the model.", math: `${T} = ${M0}\\left(\\tfrac12\\right)^{x/${h}}` },
          { text: "Divide by the initial mass.", math: `${roundTo(T / M0, 5)} = \\left(\\tfrac12\\right)^{x/${h}}` },
          { text: "Take the log of both sides (change of base with $\\ln$).", math: `\\frac{x}{${h}} = \\frac{\\ln(${roundTo(T / M0, 5)})}{\\ln(0.5)} \\approx ${roundTo(Math.log(T / M0) / Math.log(0.5), 4)}` },
          { text: `Multiply by ${h}.`, math: `x \\approx ${rounded}\\text{ days}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["exponent-rules", "sign-error"],
        params: { mode: "half-life", M0, h, T, t },
      };
    }
    if (difficulty === 4) {
      const N0 = rng.int(3, 40) * 50;
      const r = rng.int(6, 35) / 100;
      const mult = rng.pick([2.5, 3, 4, 5, 6, 8, 10]);
      const N = Math.round((N0 * mult) / 50) * 50;
      const noun = rng.pick(["bacteria in a culture", "fish in a pond", "views of a video (in hundreds)"] as const);
      const unit = noun.startsWith("views") ? "day" : noun.startsWith("fish") ? "year" : "hour";
      const t = Math.log(N / N0) / Math.log(1 + r);
      const rounded = fixed(t, 2);
      const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(Math.log(N / N0) / r, 2)), misconception: "formula-confusion", feedback: "Divide by $\\ln(1+r)$, not by $r$." },
        { value: String(roundTo(Math.log(N / N0) / Math.log(r), 2)), misconception: "formula-confusion", feedback: `The growth factor is $1 + ${r}$ = ${roundTo(1 + r, 4)}, not ${r}.` },
        { value: String(roundTo(Math.log(N0 / N) / Math.log(1 + r), 2)), misconception: "sign-error", feedback: "Use target over initial: $\\frac{N}{N_0}$." },
      ];
      return {
        prompt: `The number of ${noun} grows by ${pct(r)}% each ${unit}, starting with ${N0.toLocaleString("en-US")}. After how many ${unit}s will there be ${N.toLocaleString("en-US")}?\n\nRound to two decimal places.`,
        answer: spec,
        answerDisplay: `t \\approx ${rounded}\\text{ ${unit}s}`,
        calculator: "required",
        inputHint: `${unit}s, 2 decimal places`,
        hints: [
          "Write the growth model $N(t) = N_0(1+r)^t$ with $r$ as a decimal.",
          "Divide both sides by $N_0$, then take a log (or rewrite in log form).",
          `$t = \\dfrac{\\ln\\left(\\frac{${N}}{${N0}}\\right)}{\\ln(${roundTo(1 + r, 4)})}$.`,
        ],
        solution: [
          { text: "Model and target.", math: `${N} = ${N0}(${roundTo(1 + r, 4)})^{t}` },
          { text: "Isolate the exponential.", math: `${roundTo(N / N0, 5)} = (${roundTo(1 + r, 4)})^{t}` },
          { text: "Take the natural log of both sides and solve.", math: `t = \\frac{\\ln(${roundTo(N / N0, 5)})}{\\ln(${roundTo(1 + r, 4)})} \\approx ${rounded}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["formula-confusion", "sign-error"],
        params: { mode: "growth", N0, r, N, t },
      };
    }
    // difficulty 5: one data point gives k, then solve for time
    const P0 = rng.int(3, 40) * 100;
    const t1 = rng.int(2, 6);
    const gain = rng.pick([1.2, 1.3, 1.35, 1.5, 1.6]);
    const P1 = Math.round(P0 * gain);
    const mult = rng.pick([3, 4, 5, 6]);
    const T = P0 * mult;
    const t = (t1 * Math.log(mult)) / Math.log(P1 / P0);
    const rounded = fixed(t, 2);
    const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
    const dist: Distractor[] = [
      { value: String(roundTo(Math.log(mult) / Math.log(P1 / P0), 2)), misconception: "concept-misread", feedback: `That counts ${t1}-year periods. Multiply by ${t1} to get years.` },
      { value: String(roundTo((t1 * Math.log(mult)) / Math.log(P1), 2)), misconception: "order-of-operations", feedback: "The growth multiple over the first period is $\\frac{P_1}{P_0}$, not $P_1$." },
      { value: String(roundTo((t1 * (mult - 1)) / (P1 / P0 - 1), 2)), misconception: "formula-confusion", feedback: "That assumes linear growth; the model is exponential." },
    ];
    return {
      prompt: `A population of ${P0.toLocaleString("en-US")} grows exponentially and reaches ${P1.toLocaleString("en-US")} after ${t1} years. Assuming the same exponential growth continues, in how many years from the start will the population reach ${T.toLocaleString("en-US")}?\n\nRound to two decimal places.`,
      answer: spec,
      answerDisplay: `t \\approx ${rounded}\\text{ years}`,
      calculator: "required",
      inputHint: "Years, 2 decimal places",
      hints: [
        "A model $P(t) = P_0 b^{t}$ needs the growth factor $b$ per year. Use the first data point to find it.",
        `$b^{${t1}} = \\frac{${P1}}{${P0}}$. Then solve $b^{t} = ${mult}$ for $t$.`,
        `Equivalent shortcut: $t = ${t1}\\cdot\\dfrac{\\ln ${mult}}{\\ln(P_1/P_0)}$, since the target multiple is ${mult}.`,
      ],
      solution: [
        { text: "Use the data point to find the growth over one data period.", math: `\\left(b\\right)^{${t1}} = \\frac{${P1}}{${P0}} = ${roundTo(P1 / P0, 5)}` },
        { text: "The target is a multiple of the start.", math: `b^{t} = \\frac{${T}}{${P0}} = ${mult}` },
        { text: "Take $\\ln$ of both sides and eliminate $b$ using $\\ln b = \\frac{1}{" + t1 + "}\\ln(" + roundTo(P1 / P0, 5) + ")$.", math: `t = \\frac{\\ln ${mult}}{\\ln b} = ${t1}\\cdot\\frac{\\ln ${mult}}{\\ln(${roundTo(P1 / P0, 5)})}` },
        { text: "Evaluate and round.", math: `t \\approx ${rounded}\\text{ years}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["concept-misread", "formula-confusion"],
      params: { mode: "two-point", P0, P1, t1, T, t },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; V0?: number; base?: number; T?: number; M0?: number; h?: number; N0?: number; r?: number; N?: number; P0?: number; P1?: number; t1?: number; t: number };
    let model: number;
    let target: number;
    if (p.mode === "dep") {
      model = p.V0! * p.base! ** p.t;
      target = p.T!;
    } else if (p.mode === "half-life") {
      model = p.M0! * 0.5 ** (p.t / p.h!);
      target = p.T!;
    } else if (p.mode === "growth") {
      model = p.N0! * (1 + p.r!) ** p.t;
      target = p.N!;
    } else {
      model = p.P0! * (p.P1! / p.P0!) ** (p.t / p.t1!);
      target = p.T!;
    }
    return Math.abs(model - target) < 1e-7 * target ? [] : [`model gives ${model}, target ${target}`];
  },
};

/* ---------------------------------------------------------------- pH */

const H_TEX = "\\left[\\mathrm{H}^{+}\\right]";

export const appsPh: QuestionTemplate = {
  id: "u3.exp-applications.ph-scale",
  skillId: "u3.exp-applications",
  title: "The pH scale",
  difficulties: [2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const things = ["a household cleaner", "a soft drink", "a lake sample", "a soil sample", "a sports drink", "a batch of rainwater"];
    const thing = rng.pick(things);
    if (difficulty === 2) {
      const a = rng.pick([1.5, 2.2, 2.5, 3.2, 4.1, 5.6, 6.3, 7.9, 8.5]);
      const b = rng.int(2, 11);
      const H = a * 10 ** -b;
      const pH = -Math.log10(H);
      const rounded = fixed(pH, 1);
      const spec = { kind: "numeric" as const, value: pH, places: 1, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(-pH, 1)), misconception: "sign-error", feedback: "pH $= -\\log\\left[\\mathrm{H}^{+}\\right]$. The negative sign cancels the negative log of a small number, so pH is positive here." },
        { value: String(roundTo(Math.log10(a) + b, 1)), misconception: "sign-error", feedback: `$-\\log(${a}\\times 10^{-${b}}) = ${b} - \\log ${a}$: subtract $\\log ${a}$, do not add it.` },
        { value: String(b), misconception: "rounding", feedback: `Include the factor ${a}: $\\log(${a}\\times 10^{-${b}}) = \\log ${a} - ${b}$.` },
      ];
      return {
        prompt: `The hydrogen-ion concentration of ${thing} is $${H_TEX} = ${a}\\times 10^{-${b}}$ mol/L. Using $\\text{pH} = -\\log${H_TEX}$, find its pH to the nearest tenth.`,
        answer: spec,
        answerDisplay: `\\text{pH} \\approx ${rounded}`,
        calculator: "required",
        inputHint: "A decimal, nearest tenth",
        hints: [
          "Substitute the concentration into the formula, keeping the negative sign in front of the log.",
          `Use the product rule: $\\log(${a}\\times 10^{-${b}}) = \\log ${a} + \\log 10^{-${b}} = \\log ${a} - ${b}$.`,
          `So pH $= -(\\log ${a} - ${b}) = ${b} - \\log ${a}$.`,
        ],
        solution: [
          { text: "Write the formula with the given concentration.", math: `\\text{pH} = -\\log\\left(${a}\\times 10^{-${b}}\\right)` },
          { text: "Evaluate the log with a calculator (or split it with the product rule).", math: `\\log\\left(${a}\\times 10^{-${b}}\\right) \\approx ${roundTo(Math.log10(H), 4)}` },
          { text: "Apply the negative sign and round.", math: `\\text{pH} \\approx ${rounded}` },
          { text: `A pH ${pH < 7 ? "below" : pH > 7 ? "above" : "of"} 7 means the solution is ${pH < 7 ? "acidic" : pH > 7 ? "basic" : "neutral"}.` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["sign-error"],
        params: { mode: "ph", a, b, ans: pH },
      };
    }
    if (difficulty === 3) {
      const pH = rng.int(15, 135) / 10;
      const H = 10 ** -pH;
      const tol = 0.05 * H;
      const { tex: sciTex } = sci2(H);
      const spec = { kind: "numeric" as const, value: H, tolerance: tol, display: sciTex };
      const dist: Distractor[] = [
        { value: `10^${pH}`, misconception: "sign-error", feedback: "$\\left[\\mathrm{H}^{+}\\right] = 10^{-\\text{pH}}$: the exponent is NEGATIVE." },
        { value: String(roundTo(1 / pH, 4)), misconception: "formula-confusion", feedback: "Undo the log with a power of 10, not with a reciprocal." },
        { value: String(roundTo(-pH, 3)), misconception: "formula-confusion", feedback: "A concentration is a positive number: use $10^{-\\text{pH}}$." },
      ];
      return {
        prompt: `${thing[0]!.toUpperCase()}${thing.slice(1)} has a pH of ${pH}. Using $\\text{pH} = -\\log${H_TEX}$, find $${H_TEX}$ in mol/L. Give your answer in scientific notation with two significant figures (type it like 3.2*10^-5 or 3.2e-5).`,
        answer: spec,
        answerDisplay: `${H_TEX} \\approx ${sciTex}\\text{ mol/L}`,
        calculator: "required",
        inputHint: "Like 3.2*10^-5 or 3.2e-5",
        hints: [
          "Isolate the log first: multiply both sides of $\\text{pH} = -\\log H$ by $-1$.",
          "Rewrite $\\log H = -\\text{pH}$ in exponential form with base 10.",
          `$H = 10^{-${pH}}$. Use the 10^x key and write the result in scientific notation.`,
        ],
        solution: [
          { text: "Substitute the pH.", math: `${pH} = -\\log H` },
          { text: "Multiply by $-1$ and rewrite in exponential form (base 10).", math: `\\log H = -${pH}\\ \\Rightarrow\\ H = 10^{-${pH}}` },
          { text: "Evaluate and write in scientific notation with two significant figures.", math: `H \\approx ${sciTex}\\text{ mol/L}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["sign-error", "formula-confusion"],
        params: { mode: "inverse", pH, ans: H },
      };
    }
    const lo = rng.int(20, 70) / 10;
    const gap = rng.pick([1.5, 2, 2.5, 3, 3.5, 4]);
    const hi = roundTo(lo + gap, 1);
    const ratio = 10 ** (hi - lo);
    const spec = { kind: "numeric" as const, value: ratio, places: 0, tolerance: 0.5, display: `${Math.round(ratio).toLocaleString("en-US")}` };
    const dist: Distractor[] = [
      { value: String(roundTo(hi - lo, 1)), misconception: "formula-confusion", feedback: "The pH scale is logarithmic: each unit is a factor of 10, so the ratio is $10^{\\text{difference}}$." },
      { value: String(roundTo(hi / lo, 1)), misconception: "formula-confusion", feedback: "Compare concentrations, not pH values: $\\frac{10^{-\\text{pH}_1}}{10^{-\\text{pH}_2}} = 10^{\\text{pH}_2-\\text{pH}_1}$." },
      { value: String(roundTo(1 / ratio, 6)), misconception: "sign-error", feedback: "Lower pH means MORE acidic, so the lower-pH solution has the larger concentration: put it in the numerator." },
    ];
    return {
      prompt: `Solution A has a pH of ${lo} and solution B has a pH of ${hi}. How many times greater is the hydrogen-ion concentration of solution A than that of solution B?\n\nRound to the nearest whole number.`,
      answer: spec,
      answerDisplay: `\\frac{${H_TEX}_A}{${H_TEX}_B} = 10^{${roundTo(hi - lo, 1)}} \\approx ${Math.round(ratio).toLocaleString("en-US")}`,
      calculator: "required",
      inputHint: "A whole number",
      hints: [
        "Convert each pH to a concentration with $H = 10^{-\\text{pH}}$.",
        "Form the ratio $\\frac{H_A}{H_B}$ and use the quotient rule for exponents.",
        `$\\frac{10^{-${lo}}}{10^{-${hi}}} = 10^{${hi}-${lo}}$.`,
      ],
      solution: [
        { text: "Concentrations from pH.", math: `H_A = 10^{-${lo}},\\quad H_B = 10^{-${hi}}` },
        { text: "Form the ratio and subtract exponents.", math: `\\frac{H_A}{H_B} = 10^{-${lo} + ${hi}} = 10^{${roundTo(hi - lo, 1)}}` },
        { text: "Evaluate and round.", math: `\\approx ${Math.round(ratio).toLocaleString("en-US")}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion", "sign-error"],
      params: { mode: "ratio", lo, hi, ans: ratio },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; a?: number; b?: number; pH?: number; lo?: number; hi?: number; ans: number };
    if (p.mode === "ph") return Math.abs(10 ** -p.ans - p.a! * 10 ** -p.b!) < 1e-12 ? [] : ["pH does not reproduce H"];
    if (p.mode === "inverse") return Math.abs(-Math.log10(p.ans) - p.pH!) < 1e-9 ? [] : ["H does not reproduce pH"];
    return Math.abs(10 ** -p.lo! / 10 ** -p.hi! - p.ans) < 1e-6 * p.ans ? [] : ["ratio mismatch"];
  },
};

/* ---------------------------------------------------------------- Richter */

export const appsRichter: QuestionTemplate = {
  id: "u3.exp-applications.richter",
  skillId: "u3.exp-applications",
  title: "Earthquake magnitude model",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 110,
  generate({ rng, difficulty }) {
    const model = "$R = 2.784 + 0.682\\log(E)$";
    if (difficulty === 3) {
      const a = rng.int(1, 9);
      const k = rng.int(1, 6);
      const E = a * 10 ** k;
      const R = 2.784 + 0.682 * Math.log10(E);
      const rounded = fixed(R, 1);
      const spec = { kind: "numeric" as const, value: R, places: 1, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(2.784 + 0.682 * Math.log(E), 1)), misconception: "concept-misread", feedback: "In this model $\\log$ is the common (base 10) logarithm." },
        { value: String(roundTo((2.784 + 0.682) * Math.log10(E), 1)), misconception: "order-of-operations", feedback: "Multiply $0.682$ by the log first, then add $2.784$." },
        { value: String(roundTo(2.784 + 0.682 * E, 1)), misconception: "formula-confusion", feedback: "Take the log of $E$ before multiplying by $0.682$." },
      ];
      return {
        prompt: `The magnitude $R$ of an earthquake that releases $E$ gigajoules of energy is modeled by ${model}. Find the magnitude of an earthquake that releases $${a === 1 ? "" : `${a}\\times `}10^{${k}}$ gigajoules (that is, ${E.toLocaleString("en-US")} GJ).\n\nRound to the nearest tenth.`,
        answer: spec,
        answerDisplay: `R \\approx ${rounded}`,
        calculator: "required",
        inputHint: "A decimal, nearest tenth",
        hints: ["Substitute $E$ into the model.", `Evaluate $\\log(${E})$ first.`, "Multiply by $0.682$, then add $2.784$ (order of operations)."],
        solution: [
          { text: "Substitute $E$.", math: `R = 2.784 + 0.682\\log(${E})` },
          { text: "Evaluate the log.", math: `\\log(${E}) \\approx ${roundTo(Math.log10(E), 4)}` },
          { text: "Multiply, then add.", math: `R \\approx 2.784 + 0.682(${roundTo(Math.log10(E), 4)}) \\approx ${rounded}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["concept-misread", "order-of-operations"],
        params: { mode: "R", E, ans: R },
      };
    }
    if (difficulty === 4) {
      const R = rng.int(45, 89) / 10;
      const E = 10 ** ((R - 2.784) / 0.682);
      const { tex: sciTex } = sci2(E);
      const spec = { kind: "numeric" as const, value: E, tolerance: 0.05 * E, display: sciTex };
      const dist: Distractor[] = [
        { value: `10^${roundTo((R - 2.784) * 0.682, 4)}`, misconception: "order-of-operations", feedback: "Isolate the log by DIVIDING by $0.682$, not multiplying." },
        { value: `10^${roundTo(R / 0.682 - 2.784, 4)}`, misconception: "order-of-operations", feedback: "Subtract $2.784$ first, then divide the whole difference by $0.682$." },
        { value: `10^${roundTo((R + 2.784) / 0.682, 4)}`, misconception: "sign-error", feedback: "Subtract $2.784$ from both sides to undo the addition." },
      ];
      return {
        prompt: `Using the earthquake model ${model} (with $E$ in gigajoules), how much energy is released by an earthquake of magnitude ${R}?\n\nGive $E$ in scientific notation with two significant figures (type it like 4.5*10^6 or 4.5e6).`,
        answer: spec,
        answerDisplay: `E \\approx ${sciTex}\\text{ GJ}`,
        calculator: "required",
        inputHint: "Like 4.5*10^6 or 4.5e6",
        hints: [
          "Isolate the log: subtract $2.784$, then divide by $0.682$.",
          "Rewrite in exponential form (base 10).",
          `$E = 10^{(${R} - 2.784)/0.682}$. Keep full precision until the end.`,
        ],
        solution: [
          { text: "Substitute the magnitude.", math: `${R} = 2.784 + 0.682\\log(E)` },
          { text: "Subtract 2.784, then divide by 0.682 to isolate the log.", math: `\\log(E) = \\frac{${R} - 2.784}{0.682} \\approx ${roundTo((R - 2.784) / 0.682, 4)}` },
          { text: "Rewrite in exponential form.", math: `E = 10^{${roundTo((R - 2.784) / 0.682, 4)}} \\approx ${sciTex}\\text{ GJ}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { mode: "E", R, ans: E },
      };
    }
    const r1 = rng.int(40, 70) / 10;
    const gap = rng.pick([0.7, 1, 1.4, 2, 2.1, 2.7]);
    const r2 = roundTo(r1 + gap, 1);
    const ratio = 10 ** ((r2 - r1) / 0.682);
    const spec = { kind: "numeric" as const, value: ratio, places: 0, tolerance: 0.5, display: `${Math.round(ratio).toLocaleString("en-US")}` };
    const dist: Distractor[] = [
      { value: String(roundTo(10 ** (r2 - r1), 0)), misconception: "formula-confusion", feedback: "Don't forget to divide the magnitude difference by $0.682$ before using it as an exponent." },
      { value: String(roundTo((r2 - r1) / 0.682, 1)), misconception: "formula-confusion", feedback: "That is the difference in $\\log E$. The ratio of energies is $10$ raised to it." },
      { value: String(roundTo(r2 / r1, 2)), misconception: "formula-confusion", feedback: "Compare energies, not magnitudes: $E_2/E_1 = 10^{\\Delta R/0.682}$." },
    ];
    return {
      prompt: `Using ${model}, how many times more energy does an earthquake of magnitude ${r2} release than one of magnitude ${r1}?\n\nRound to the nearest whole number.`,
      answer: spec,
      answerDisplay: `\\frac{E_2}{E_1} = 10^{(${r2}-${r1})/0.682} \\approx ${Math.round(ratio).toLocaleString("en-US")}`,
      calculator: "required",
      inputHint: "A whole number",
      hints: [
        "Solve the model for $\\log E$ in each case.",
        "Subtract the two equations so the $2.784$ cancels; then use the quotient rule: $\\log E_2 - \\log E_1 = \\log\\frac{E_2}{E_1}$.",
        `$\\log\\dfrac{E_2}{E_1} = \\dfrac{${r2}-${r1}}{0.682}$.`,
      ],
      solution: [
        { text: "Subtract the two model equations.", math: `${r2} - ${r1} = 0.682\\left(\\log E_2 - \\log E_1\\right)` },
        { text: "Use the quotient rule and solve for the log of the ratio.", math: `\\log\\frac{E_2}{E_1} = \\frac{${roundTo(r2 - r1, 1)}}{0.682} \\approx ${roundTo((r2 - r1) / 0.682, 4)}` },
        { text: "Rewrite in exponential form.", math: `\\frac{E_2}{E_1} = 10^{${roundTo((r2 - r1) / 0.682, 4)}} \\approx ${Math.round(ratio).toLocaleString("en-US")}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion", "log-rules"],
      params: { mode: "ratio", r1, r2, ans: ratio },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; E?: number; R?: number; r1?: number; r2?: number; ans: number };
    if (p.mode === "R") return Math.abs(2.784 + 0.682 * Math.log10(p.E!) - p.ans) < 1e-12 ? [] : ["R mismatch"];
    if (p.mode === "E") return Math.abs(2.784 + 0.682 * Math.log10(p.ans) - p.R!) < 1e-9 ? [] : ["E does not reproduce R"];
    const e1 = 10 ** ((p.r1! - 2.784) / 0.682);
    const e2 = 10 ** ((p.r2! - 2.784) / 0.682);
    return Math.abs(e2 / e1 - p.ans) < 1e-6 * p.ans ? [] : ["ratio mismatch"];
  },
};

/* ---------------------------------------------------------------- set-up */

export const appsSetUp: QuestionTemplate = {
  id: "u3.exp-applications.set-up",
  skillId: "u3.exp-applications",
  title: "Choose the equation to solve",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    type Scenario = "double" | "dep" | "half" | "triple";
    const sc: Scenario = difficulty === 2 ? rng.pick(["double", "dep"] as const) : difficulty === 3 ? rng.pick(["dep", "half", "triple"] as const) : rng.pick(["double", "half", "triple"] as const);
    const wantTime = difficulty === 4;
    let prompt = "";
    let correct = "";
    let wrongs: { label: string; misconception: MisconceptionId; feedback: string }[] = [];
    let steps: { text: string; math?: string }[] = [];
    let display = "";
    let params: Record<string, number | string> = {};
    if (sc === "double") {
      const r = rng.int(3, 9) / 100;
      const n = rng.pick([4, 12]);
      prompt = `An account earns ${pct(r)}% annual interest compounded ${n === 12 ? "monthly" : "quarterly"}. ${wantTime ? "Which expression gives" : "Which equation can be solved to find"} the time $t$ in years for ${wantTime ? "an investment to double?" : "an investment to double?"}`;
      if (!wantTime) {
        correct = `$2 = \\left(1+\\frac{${r}}{${n}}\\right)^{${n}t}$`;
        wrongs = [
          { label: `$2 = \\left(1+\\frac{${r}}{${n}}\\right)^{t}$`, misconception: "exponent-rules", feedback: `The exponent must be $nt = ${n}t$.` },
          { label: `$2 = \\left(1+${r}\\right)^{${n}t}$`, misconception: "formula-confusion", feedback: `Divide the rate by $n$: $1+\\frac{r}{n}$.` },
          { label: `$2 = \\left(1+\\frac{${pct(r)}}{${n}}\\right)^{${n}t}$`, misconception: "arithmetic", feedback: `Use the rate as a decimal, ${r}.` },
          { label: `$2 = e^{${r}t}$`, misconception: "formula-confusion", feedback: "$e^{rt}$ is for CONTINUOUS compounding." },
        ];
        display = correct.replace(/\$/g, "");
        steps = [
          { text: "Doubling means $A = 2P$. The principal cancels when you divide by $P$.", math: `2P = P\\left(1+\\frac{${r}}{${n}}\\right)^{${n}t}` },
          { text: "Divide by $P$.", math: display },
        ];
      } else {
        correct = `$t = \\dfrac{\\ln 2}{${n}\\ln\\left(1+\\frac{${r}}{${n}}\\right)}$`;
        wrongs = [
          { label: `$t = \\dfrac{\\ln 2}{\\ln\\left(1+\\frac{${r}}{${n}}\\right)}$`, misconception: "exponent-rules", feedback: `That is $nt$. Divide by $n = ${n}$ as well.` },
          { label: `$t = \\dfrac{\\ln\\left(1+\\frac{${r}}{${n}}\\right)}{${n}\\ln 2}$`, misconception: "formula-confusion", feedback: "The ratio is upside down: $\\ln 2$ goes on top." },
          { label: `$t = \\dfrac{\\ln 2}{${n}\\cdot ${r}}$`, misconception: "formula-confusion", feedback: "$\\ln\\left(1+x\\right)$ is not equal to $x$." },
          { label: `$t = ${n}\\cdot\\dfrac{\\ln 2}{\\ln\\left(1+\\frac{${r}}{${n}}\\right)}$`, misconception: "exponent-rules", feedback: "Divide by $n$, do not multiply." },
        ];
        display = correct.replace(/\$/g, "");
        steps = [
          { text: "Set up and isolate the exponential.", math: `2 = \\left(1+\\frac{${r}}{${n}}\\right)^{${n}t}` },
          { text: "Take $\\ln$ of both sides and use the power rule.", math: `\\ln 2 = ${n}t\\ln\\left(1+\\frac{${r}}{${n}}\\right)` },
          { text: "Divide by $" + n + "\\ln\\left(1+\\frac{" + r + "}{" + n + "}\\right)$.", math: display },
        ];
      }
      params = { sc, r, n };
    } else if (sc === "dep") {
      const V = rng.int(8, 60) * 500;
      const r = rng.int(8, 22) / 100;
      const f = rng.pick([40, 50, 60, 65]);
      const T = (V * f) / 100;
      prompt = `A car bought for ${usd(V, 0)} loses ${pct(r)}% of its value each year. ${wantTime ? "Which equation can be solved to find" : "Which equation can be solved to find"} the number of years $t$ until it is worth ${usd(T, 0)}?`;
      correct = `$${T} = ${V}(1-${r})^{t}$`;
      wrongs = [
        { label: `$${T} = ${V}(1+${r})^{t}$`, misconception: "sign-error", feedback: "Depreciation uses $1 - r$." },
        { label: `$${T} = ${V}(1-${pct(r)})^{t}$`, misconception: "arithmetic", feedback: `Use ${r}, not ${pct(r)}, for ${pct(r)}%.` },
        { label: `$${T} = ${V} - ${roundTo(V * r, 2)}t$`, misconception: "formula-confusion", feedback: "A percent of the CURRENT value each year is exponential, not linear." },
        { label: `$${T} = ${V}(${r})^{t}$`, misconception: "formula-confusion", feedback: `The factor is $1 - ${r}$, not ${r}.` },
      ];
      display = correct.replace(/\$/g, "");
      steps = [
        { text: "Depreciation by $r$ each year multiplies the value by $1 - r$ each year.", math: `y = \\text{init}(1-r)^{t}` },
        { text: "Substitute the values, with $r$ as a decimal.", math: display },
      ];
      params = { sc, V, r, T };
    } else if (sc === "half") {
      const M = rng.int(8, 90) * 5;
      const h = rng.pick([4, 6, 8, 12, 14, 30]);
      const T = rng.pick([0.1, 0.2, 0.25, 0.3]) * M;
      prompt = `${aAnCap(M)} ${M}-gram sample has a half-life of ${h} days. Which equation can be solved to find the number of days $t$ until ${roundTo(T, 2)} grams remain?`;
      correct = `$${roundTo(T, 2)} = ${M}\\left(\\tfrac12\\right)^{t/${h}}$`;
      wrongs = [
        { label: `$${roundTo(T, 2)} = ${M}\\left(\\tfrac12\\right)^{${h}t}$`, misconception: "exponent-rules", feedback: `The exponent is $\\frac{t}{${h}}$: time divided by half-life.` },
        { label: `$${roundTo(T, 2)} = ${M}\\left(\\tfrac12\\right)^{${h}/t}$`, misconception: "exponent-rules", feedback: "The exponent is $\\frac{t}{h}$, not $\\frac{h}{t}$." },
        { label: `$${roundTo(T, 2)} = ${M}(2)^{t/${h}}$`, misconception: "sign-error", feedback: "Decay by half uses the base $\\frac12$." },
        { label: `$${roundTo(T, 2)} = ${M}\\left(\\tfrac12\\right)^{t}$`, misconception: "exponent-rules", feedback: `That halves every day; this sample halves every ${h} days.` },
      ];
      display = correct.replace(/\$/g, "");
      steps = [
        { text: "Half-life model: multiply by $\\frac12$ once per half-life.", math: "y = \\text{init}\\left(\\tfrac12\\right)^{t/\\text{half-life}}" },
        { text: "Substitute the values.", math: display },
      ];
      params = { sc, M, h, T };
    } else {
      const r = rng.int(3, 9) / 100;
      prompt = `An investment earns ${pct(r)}% annual interest compounded continuously. ${wantTime ? "Which expression gives" : "Which equation can be solved to find"} the time $t$ in years for it to triple?`;
      if (!wantTime) {
        correct = `$3 = e^{${r}t}$`;
        wrongs = [
          { label: `$3 = e^{${pct(r)}t}$`, misconception: "arithmetic", feedback: `Use ${r} (decimal) in the exponent.` },
          { label: `$3 = \\left(1+${r}\\right)^{t}$`, misconception: "formula-confusion", feedback: "That is annual compounding. Continuous compounding uses $e^{rt}$." },
          { label: `$3 = e^{${r}/t}$`, misconception: "exponent-rules", feedback: "The exponent is the product $rt$." },
          { label: `$e^{3} = ${r}t$`, misconception: "formula-confusion", feedback: "Triple means the factor $e^{rt}$ equals 3." },
        ];
        display = correct.replace(/\$/g, "");
        steps = [
          { text: "Tripling means $A = 3P$; the principal cancels.", math: `3P = Pe^{${r}t}` },
          { text: "Divide by $P$.", math: display },
        ];
      } else {
        correct = `$t = \\dfrac{\\ln 3}{${r}}$`;
        wrongs = [
          { label: `$t = \\dfrac{\\ln ${r}}{\\ln 3}$`, misconception: "formula-confusion", feedback: "Take the log of the growth multiple (3), then divide by $r$." },
          { label: `$t = ${r}\\ln 3$`, misconception: "order-of-operations", feedback: "Divide by $r$; do not multiply." },
          { label: `$t = \\dfrac{\\log 3}{\\ln ${r}}$`, misconception: "concept-misread", feedback: "Use $\\ln$ (base $e$) and divide by $r$ itself." },
          { label: `$t = \\dfrac{3}{${r}}$`, misconception: "formula-confusion", feedback: "Apply $\\ln$ to the multiple first." },
        ];
        display = correct.replace(/\$/g, "");
        steps = [
          { text: "Set up the equation.", math: `3 = e^{${r}t}` },
          { text: "Take the natural log of both sides.", math: `\\ln 3 = ${r}t` },
          { text: "Divide by $r$.", math: display },
        ];
      }
      params = { sc, r };
    }
    const { options, correct: cid } = mcq(rng, correct, wrongs);
    return {
      prompt,
      answer: { kind: "choice", options, correct: cid, display },
      answerDisplay: display,
      hints: [
        sc === "double" || sc === "triple" ? "Doubling or tripling means the final amount is 2 or 3 times the start, so the starting amount cancels." : "Decide whether the quantity is multiplied by $1+r$, by $1-r$, or by $\\frac12$ each period.",
        "Check three things: the base, the exponent, and whether the rate is in decimal form.",
        "Rule out every option with a wrong base or a wrong exponent.",
      ],
      solution: steps,
      misconceptions: ["formula-confusion", "exponent-rules"],
      params,
    };
  },
  verify(q) {
    const p = q.params as { sc: string; r?: number };
    return p.r === undefined || (p.r > 0 && p.r < 0.3) ? [] : ["unrealistic rate"];
  },
};

/* ---------------------------------------------------------------- multi-step */

export const appsMultiStep: QuestionTemplate = {
  id: "u3.exp-applications.when-equal",
  skillId: "u3.exp-applications",
  title: "When do two exponential models agree?",
  difficulties: [4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 180,
  generate({ rng, difficulty }) {
    if (difficulty === 4) {
      let a = 0;
      let c = 0;
      let g = 0;
      let d = 0;
      let t = 0;
      for (let i = 0; i < 200; i++) {
        a = rng.int(6, 30) * 500;
        c = rng.int(8, 40) * 500;
        g = rng.int(2, 8) / 100;
        d = rng.int(1, 6) / 100;
        if (c <= a) continue;
        t = Math.log(c / a) / (Math.log(1 + g) - Math.log(1 - d));
        if (t > 2 && t < 60) break;
      }
      const rounded = fixed(t, 2);
      const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo((c - a) / (a * g + c * d), 2)), misconception: "formula-confusion", feedback: "Both populations change exponentially (percent per year), so a linear equation will not work." },
        { value: String(roundTo(Math.log(c / a) / (Math.log(1 + g) + Math.log(1 - d)), 2)), misconception: "log-rules", feedback: "Dividing the two growth factors gives a DIFFERENCE of logs: $\\ln(1+g) - \\ln(1-d)$." },
        { value: String(roundTo(Math.log(a / c) / (Math.log(1 + g) - Math.log(1 - d)), 2)), misconception: "sign-error", feedback: "Start the algebra with the target ratio $\\frac{c}{a}$ (larger over smaller here)." },
      ];
      return {
        prompt: `Town A has ${a.toLocaleString("en-US")} residents and grows ${pct(g)}% per year. Town B has ${c.toLocaleString("en-US")} residents and shrinks ${pct(d)}% per year. After how many years will the two towns have the same population?\n\nRound to two decimal places.`,
        answer: spec,
        answerDisplay: `t \\approx ${rounded}\\text{ years}`,
        calculator: "required",
        inputHint: "Years, 2 decimal places",
        hints: [
          `Write a model for each town: $${a}(${1 + g})^{t}$ and $${c}(${roundTo(1 - d, 4)})^{t}$. Set them equal.`,
          "Collect the exponentials on one side: divide to get $\\left(\\frac{1+g}{1-d}\\right)^{t} = \\frac{c}{a}$.",
          "Take a log of both sides and solve for $t$.",
        ],
        solution: [
          { text: "Models and equation.", math: `${a}(${1 + g})^{t} = ${c}(${roundTo(1 - d, 4)})^{t}` },
          { text: "Group the powers on one side and the constants on the other.", math: `\\left(\\frac{${1 + g}}{${roundTo(1 - d, 4)}}\\right)^{t} = \\frac{${c}}{${a}}` },
          { text: "Take the natural log of both sides and use the power rule.", math: `t\\ln\\left(\\frac{${1 + g}}{${roundTo(1 - d, 4)}}\\right) = \\ln\\left(\\frac{${c}}{${a}}\\right)` },
          { text: "Solve for $t$.", math: `t = \\frac{\\ln(${roundTo(c / a, 5)})}{\\ln(${1 + g}) - \\ln(${roundTo(1 - d, 4)})} \\approx ${rounded}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["log-rules", "formula-confusion"],
        params: { mode: "towns", a, c, g, d, t },
      };
    }
    let P1 = 0;
    let P2 = 0;
    let r1 = 0;
    let r2 = 0;
    let n = 4;
    let t = 0;
    for (let i = 0; i < 400; i++) {
      n = rng.pick([4, 12]);
      P1 = rng.int(8, 40) * 250;
      P2 = rng.int(4, 40) * 250;
      r1 = rng.int(8, 14) / 200;
      r2 = rng.int(8, 16) / 400;
      const den = n * Math.log(1 + r1 / n) - r2;
      if (P2 <= P1 || den <= 0) continue;
      t = Math.log(P2 / P1) / den;
      if (t > 1.5 && t < 60) break;
    }
    const rounded = fixed(t, 2);
    const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
    const den = n * Math.log(1 + r1 / n) - r2;
    const dist: Distractor[] = [
      { value: String(roundTo(Math.log(P2 / P1) / (Math.log(1 + r1 / n) - r2), 2)), misconception: "exponent-rules", feedback: `The account's exponent is $${n}t$, so its log term is $${n}\\ln\\left(1+\\frac{r}{${n}}\\right)$.` },
      { value: String(roundTo(Math.log(P2 / P1) / (n * Math.log(1 + r1 / n) + r2), 2)), misconception: "sign-error", feedback: "Moving $rt$ to the other side subtracts it: the denominator is $n\\ln(1+r/n) - r_2$." },
      { value: String(roundTo(Math.log(P1 / P2) / den, 2)), misconception: "sign-error", feedback: "Start the algebra with the target ratio $\\frac{P_2}{P_1}$ (larger over smaller here)." },
    ];
    return {
      prompt: `Account A starts with ${usd(P1, 0)} and earns ${pct(r1)}% annual interest compounded ${n === 12 ? "monthly" : "quarterly"}. Account B starts with ${usd(P2, 0)} and earns ${pct(r2)}% annual interest compounded continuously. After how many years will Account A have the same balance as Account B?\n\nRound to two decimal places.`,
      answer: spec,
      answerDisplay: `t \\approx ${rounded}\\text{ years}`,
      calculator: "required",
      inputHint: "Years, 2 decimal places",
      hints: [
        `Account A: $${P1}\\left(1+\\frac{${r1}}{${n}}\\right)^{${n}t}$. Account B: $${P2}e^{${r2}t}$. Set them equal.`,
        "Divide to put the constants on one side: $\\frac{P_2}{P_1}$ on one side, exponentials on the other.",
        "Take $\\ln$ of both sides, using $\\ln\\left(e^{rt}\\right) = rt$ and the power rule.",
      ],
      solution: [
        { text: "Set the two balances equal.", math: `${P1}\\left(1+\\frac{${r1}}{${n}}\\right)^{${n}t} = ${P2}e^{${r2}t}` },
        { text: "Divide to separate the constants from the exponentials.", math: `\\frac{${P2}}{${P1}} = \\frac{\\left(1+\\frac{${r1}}{${n}}\\right)^{${n}t}}{e^{${r2}t}}` },
        { text: "Take $\\ln$ of both sides and use log rules.", math: `\\ln\\left(\\frac{${P2}}{${P1}}\\right) = ${n}t\\ln\\left(1+\\frac{${r1}}{${n}}\\right) - ${r2}t` },
        { text: "Factor out $t$ and solve.", math: `t = \\frac{\\ln(${roundTo(P2 / P1, 5)})}{${n}\\ln(${roundTo(1 + r1 / n, 6)}) - ${r2}} \\approx ${rounded}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["log-rules", "exponent-rules", "sign-error"],
      params: { mode: "accounts", P1, P2, r1, r2, n, t },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; a?: number; c?: number; g?: number; d?: number; P1?: number; P2?: number; r1?: number; r2?: number; n?: number; t: number };
    if (p.mode === "towns") {
      const A = p.a! * (1 + p.g!) ** p.t;
      const B = p.c! * (1 - p.d!) ** p.t;
      return Math.abs(A - B) < 1e-6 * A ? [] : [`towns differ: ${A} vs ${B}`];
    }
    const A = p.P1! * (1 + p.r1! / p.n!) ** (p.n! * p.t);
    const B = p.P2! * Math.exp(p.r2! * p.t);
    return Math.abs(A - B) < 1e-6 * A ? [] : [`accounts differ: ${A} vs ${B}`];
  },
};
