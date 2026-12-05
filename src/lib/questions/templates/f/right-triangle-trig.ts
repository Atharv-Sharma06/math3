/**
 * f.right-triangle-trig — SOH-CAH-TOA with a calculator in DEGREE mode.
 * Three templates: find a missing side, find a missing angle (inverse trig)
 * and applied word problems (elevation / depression, ladders, ramps).
 *
 * Every answer is computed from the generated sides / angles with Math.sin etc.;
 * verify() re-derives it with a different method (law of sines, Pythagorean
 * theorem + atan2, or an inverse-function round trip).
 */
import { Distractors, numRounded, roundInstruction } from "../u4/shared";
import type { Diagram, GeoElement, QuestionTemplate, Tone } from "../../types";
import type { MisconceptionId } from "../../misconceptions";

const S = "f.right-triangle-trig";

type Side = "opp" | "adj" | "hyp";
type Fn = "sin" | "cos" | "tan";

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const FN: Record<Fn, (r: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
const SIDE_WORD: Record<Side, string> = { opp: "opposite", adj: "adjacent", hyp: "hypotenuse" };
/** "the hypotenuse" / "the opposite side" / "the adjacent side". */
const the = (s: Side): string => (s === "hyp" ? "the hypotenuse" : `the ${SIDE_WORD[s]} side`);

/** Trig ratio linking two different sides (sin = opp/hyp, cos = adj/hyp, tan = opp/adj). */
function trigOf(a: Side, b: Side): Fn {
  if (a === "hyp" || b === "hyp") return a === "opp" || b === "opp" ? "sin" : "cos";
  return "tan";
}
/** Numerator and denominator sides of a ratio. */
const RATIO: Record<Fn, { num: Side; den: Side }> = {
  sin: { num: "opp", den: "hyp" },
  cos: { num: "adj", den: "hyp" },
  tan: { num: "opp", den: "adj" },
};
const PRETTY: Record<Fn, string> = { sin: "\\sin", cos: "\\cos", tan: "\\tan" };
const INV: Record<Fn, string> = { sin: "\\sin^{-1}", cos: "\\cos^{-1}", tan: "\\tan^{-1}" };

const clean = (v: number): string => `${Math.round(v * 1000) / 1000}`;
const degTex = (v: number): string => `${clean(v)}^\\circ`;

/* ------------------------------------------------------------------ */
/* Diagram                                                             */
/* ------------------------------------------------------------------ */

/** Segment name in the standard figure: right angle at C, A bottom, B top. */
function segName(side: Side, thetaAt: "A" | "B"): string {
  if (side === "hyp") return "AB";
  const vertical = thetaAt === "A" ? "opp" : "adj";
  return side === vertical ? "BC" : "AC";
}

interface TriOpts {
  thetaAt: "A" | "B";
  /** Used only to draw a plausible shape (clamped; not to scale). */
  thetaDeg: number;
  mirror: boolean;
  /** Text on each side; `unknown` marks which label is the one being asked for. */
  labels: Partial<Record<Side, string>>;
  unknown?: Side;
  angleText: string;
  caption?: string;
}

function triDiagram(o: TriOpts): Diagram {
  const W = 300;
  const H = 200;
  const t = Math.min(75, Math.max(15, o.thetaDeg));
  const r = o.thetaAt === "A" ? Math.tan(rad(t)) : 1 / Math.tan(rad(t)); // tan of the angle at A = vertical / horizontal
  const w = Math.min(200, 130 / r);
  const h = w * r;
  const mx = (x: number) => (o.mirror ? W - x : x);
  const dir = o.mirror ? -1 : 1;
  const C: [number, number] = [mx(250), 165];
  const A: [number, number] = [mx(250 - w), 165];
  const B: [number, number] = [mx(250), 165 - h];
  const V = o.thetaAt === "A" ? A : B;
  const others: [[number, number], [number, number]] = o.thetaAt === "A" ? [C, B] : [C, A];
  const tone = (s: Side): Tone => (o.unknown === s ? "warning" : "default");
  const horizontal: Side = o.thetaAt === "A" ? "adj" : "opp";
  const vertical: Side = o.thetaAt === "A" ? "opp" : "adj";
  const els: GeoElement[] = [
    { kind: "polygon", points: [A, B, C], tone: "accent" },
    { kind: "angle", vertex: C, from: A, to: B, right: true },
    { kind: "angle", vertex: V, from: others[0], to: others[1], label: o.angleText },
    { kind: "label", at: [A[0] - dir * 13, A[1] + 4], text: "A", tone: "muted" },
    { kind: "label", at: [B[0] + dir * 13, B[1] - 6], text: "B", tone: "muted" },
    { kind: "label", at: [C[0] + dir * 13, C[1] + 13], text: "C", tone: "muted" },
  ];
  const hl = o.labels[horizontal];
  const vl = o.labels[vertical];
  const yl = o.labels.hyp;
  if (hl) els.push({ kind: "label", at: [(A[0] + C[0]) / 2, 187], text: hl, tone: tone(horizontal), size: "md" });
  if (vl) els.push({ kind: "label", at: [C[0] + dir * 26, 165 - h / 2], text: vl, tone: tone(vertical), size: "md" });
  if (yl) els.push({ kind: "label", at: [(A[0] + B[0]) / 2 - dir * 20, (A[1] + B[1]) / 2 - 12], text: yl, tone: tone("hyp"), size: "md" });
  return { type: "geometry", width: W, height: H, elements: els, caption: o.caption };
}

/* ------------------------------------------------------------------ */
/* f.right-triangle-trig.find-side                                      */
/* ------------------------------------------------------------------ */

const UNITS = ["cm", "m", "ft", "in", "mm", "yd"] as const;

export const findSide: QuestionTemplate = {
  id: `${S}.find-side`,
  skillId: S,
  title: "Find a missing side with sine, cosine or tangent",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "geometry"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const thetaAt: "A" | "B" = difficulty >= 3 && rng.chance(0.5) ? "B" : "A";
    const mirror = rng.chance(0.5);
    const unit = rng.pick(UNITS);
    const pairsEasy: [Side, Side][] = [["hyp", "opp"], ["hyp", "adj"], ["adj", "opp"]];
    const pairsAll: [Side, Side][] = [...pairsEasy, ["opp", "hyp"], ["adj", "hyp"], ["opp", "adj"]];
    for (let attempt = 0; attempt < 300; attempt++) {
      const [known, unknown] = rng.pick(difficulty === 1 ? pairsEasy : pairsAll);
      const theta = difficulty === 1 ? rng.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70]) : difficulty <= 3 ? rng.int(18, 72) : rng.int(180, 720) / 10;
      const K = difficulty === 1 ? rng.int(5, 30) : difficulty === 2 ? rng.int(6, 60) : difficulty === 3 ? rng.int(8, 90) : rng.int(40, 950) / 10;
      const fn = trigOf(known, unknown);
      const multiply = RATIO[fn].num === unknown;
      const f = FN[fn](rad(theta));
      const value = multiply ? K * f : K / f;
      if (value < 1.5 || value > 400) continue;
      const ans = Math.round(value * 100) / 100;
      if (Math.abs(value * 100 - Math.floor(value * 100) - 0.5) < 0.03) continue; // avoid razor-thin rounding cases

      const kName = segName(known, thetaAt);
      const uName = segName(unknown, thetaAt);
      const angleVertex = thetaAt;
      const kTxt = `${clean(K)} ${unit}`;
      const eq = `${PRETTY[fn]}\\left(${degTex(theta)}\\right) = \\frac{${RATIO[fn].num === unknown ? "x" : clean(K)}}{${RATIO[fn].den === unknown ? "x" : clean(K)}}`;
      const solved = multiply ? `x = ${clean(K)}\\cdot ${PRETTY[fn]}\\left(${degTex(theta)}\\right)` : `x = \\frac{${clean(K)}}{${PRETTY[fn]}\\left(${degTex(theta)}\\right)}`;

      const dis = new Distractors(ans, 0.012);
      const wrongF = FN[fn](rad(90 - theta));
      dis.dec(multiply ? K / f : K * f, 2, "order-of-operations", multiply ? "The unknown side is the TOP of the ratio, so multiply the known side by the trig value instead of dividing." : "The unknown side is on the BOTTOM of the ratio, so divide the known side by the trig value instead of multiplying.");
      dis.dec(multiply ? K * Math[fn](theta) : K / Math[fn](theta), 2, "degree-radian", "Your calculator was in radian mode. Switch it to DEGREE mode (MODE → Degree) before using sin, cos or tan of an angle in degrees.");
      dis.dec(multiply ? K * wrongF : K / wrongF, 2, "formula-confusion", "Check which side is opposite and which is adjacent to the GIVEN angle; the labels swap when you use the other acute angle.");

      return {
        prompt: `In the right triangle shown (right angle at $C$), $\\angle ${angleVertex} = ${degTex(theta)}$ and $${kName} = ${clean(K)}$ ${unit}.\n\nFind $x$, the length of $\\overline{${uName}}$. ${roundInstruction(2)} Use degree mode on your calculator.`,
        diagram: triDiagram({
          thetaAt,
          thetaDeg: theta,
          mirror,
          labels: { [known]: kTxt, [unknown]: "x" },
          unknown,
          angleText: `${clean(theta)}°`,
        }),
        answer: numRounded(value, 2),
        answerDisplay: `x \\approx ${ans.toFixed(2)}\\ \\text{${unit}}`,
        inputHint: "A decimal rounded to the hundredth, e.g. 6.88",
        hints: [
          "Label the sides RELATIVE TO THE GIVEN ANGLE: opposite it, adjacent to it, and the hypotenuse (across from the right angle).",
          `You know ${the(known)} and want ${the(unknown)}. SOH-CAH-TOA says that pair goes with ${fn === "sin" ? "sine (SOH: opp/hyp)" : fn === "cos" ? "cosine (CAH: adj/hyp)" : "tangent (TOA: opp/adj)"}.`,
          `Write $${eq}$ and solve for $x$. Make sure your calculator is in degree mode.`,
        ],
        solution: [
          { text: `Relative to $\\angle ${angleVertex}$, $\\overline{${kName}}$ is ${the(known)} and $\\overline{${uName}}$ is ${the(unknown)}.` },
          { text: `${SIDE_WORD[known][0]!.toUpperCase()}${SIDE_WORD[known].slice(1)} and ${SIDE_WORD[unknown]} go together in ${fn === "sin" ? "SOH" : fn === "cos" ? "CAH" : "TOA"}, so use ${fn}.`, math: eq },
          { text: multiply ? "Multiply both sides by the known side." : "The unknown is in the denominator: swap it with the trig value (multiply both sides by $x$, then divide by the trig value).", math: solved },
          { text: "Evaluate with the calculator in degree mode and round to the hundredth.", math: `x \\approx ${ans.toFixed(2)}\\ \\text{${unit}}` },
        ],
        distractors: dis.list(3),
        misconceptions: ["formula-confusion", "degree-radian", "order-of-operations"],
        params: { theta, known, unknown, K, thetaAt },
      };
    }
    throw new Error("find-side: could not generate");
  },
  verify(q) {
    const p = q.params as { theta: number; known: Side; unknown: Side; K: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // Law of sines: every side is proportional to the sine of the angle opposite it.
    const oppAngle: Record<Side, number> = { opp: p.theta, adj: 90 - p.theta, hyp: 90 };
    const viaSines = (p.K * Math.sin(rad(oppAngle[p.unknown]))) / Math.sin(rad(oppAngle[p.known]));
    const problems: string[] = [];
    if (Math.abs(viaSines - q.answer.value) > 1e-9) problems.push(`law of sines gives ${viaSines}, answer is ${q.answer.value}`);
    // Pythagorean consistency of the three sides.
    const side = (s: Side) => (s === p.known ? p.K : s === p.unknown ? viaSines : Math.sin(rad(oppAngle[s])) * (p.K / Math.sin(rad(oppAngle[p.known]))));
    if (Math.abs(side("opp") ** 2 + side("adj") ** 2 - side("hyp") ** 2) > 1e-6 * side("hyp") ** 2) problems.push("sides violate the Pythagorean theorem");
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* f.right-triangle-trig.find-angle                                     */
/* ------------------------------------------------------------------ */

export const findAngle: QuestionTemplate = {
  id: `${S}.find-angle`,
  skillId: S,
  title: "Find a missing angle with inverse trig",
  difficulties: [2, 3, 4],
  formats: ["numeric", "geometry"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const thetaAt: "A" | "B" = difficulty >= 3 && rng.chance(0.5) ? "B" : "A";
    const mirror = rng.chance(0.5);
    const unit = rng.pick(UNITS);
    const pairs: [Side, Side][] = difficulty === 2 ? [["opp", "hyp"], ["adj", "hyp"], ["opp", "adj"]] : [["opp", "hyp"], ["adj", "hyp"], ["opp", "adj"], ["adj", "opp"]];
    for (let attempt = 0; attempt < 400; attempt++) {
      const [s1, s2] = rng.pick(pairs);
      const fn = trigOf(s1, s2);
      const scale = difficulty === 4 ? 10 : 1;
      const lo = difficulty === 4 ? 20 : 3;
      const hi = difficulty === 4 ? 300 : difficulty === 2 ? 25 : 40;
      // Pick the denominator side value, then a numerator with a ratio that gives an angle in 15..75 degrees.
      const { num: nSide, den: dSide } = RATIO[fn];
      const dv = rng.int(lo, hi) / scale;
      const ratio = fn === "tan" ? rng.int(30, 330) / 100 : rng.int(30, 96) / 100;
      const nv = Math.round(ratio * dv * scale) / scale;
      if (nv < 1 || nv === dv) continue;
      const r = nv / dv;
      if (fn !== "tan" && r >= 0.97) continue;
      const theta = deg(fn === "sin" ? Math.asin(r) : fn === "cos" ? Math.acos(r) : Math.atan(r));
      if (theta < 15 || theta > 75) continue;
      if (Math.abs(theta * 10 - Math.floor(theta * 10) - 0.5) < 0.04) continue; // avoid razor-thin rounding cases
      const ans = Math.round(theta * 10) / 10;

      const nTxt = `${clean(nv)} ${unit}`;
      const dTxt = `${clean(dv)} ${unit}`;
      const nName = segName(nSide, thetaAt);
      const dName = segName(dSide, thetaAt);
      const vertex = thetaAt;
      const ratioTex = `\\frac{${clean(nv)}}{${clean(dv)}}`;
      const eq = `${PRETTY[fn]}(\\theta) = ${ratioTex}`;

      // Wrong answers.
      const dis = new Distractors(ans, 0.12);
      dis.dec(r, 1, "inverse-procedure", "That is the RATIO itself. The ratio is $\\sin\\theta$ (or cos or tan) of the angle; use the inverse function (2nd + trig key) to get the angle.");
      const otherInverse = fn === "tan" ? deg(Math.asin(r)) : deg(Math.atan(r));
      dis.dec(otherInverse, 1, "formula-confusion", "Match the ratio to the right function: sin uses opp/hyp, cos uses adj/hyp, tan uses opp/adj. Check which two sides you were given.");
      dis.dec(90 - theta, 1, "angle-relationships", "That is the OTHER acute angle. Re-check which side is opposite and which is adjacent to the angle marked $\\theta$.");
      dis.dec(Math.round(theta), 0, "rounding", "Round to the nearest TENTH of a degree, not the nearest whole degree.");
      const radianMode = (fn === "sin" ? Math.asin(r) : fn === "cos" ? Math.acos(r) : Math.atan(r));
      dis.dec(radianMode, 1, "degree-radian", "That is the angle in RADIANS. Switch the calculator to degree mode.");

      return {
        prompt: `In the right triangle shown (right angle at $C$), $${nName} = ${clean(nv)}$ ${unit} and $${dName} = ${clean(dv)}$ ${unit}.\n\nFind the measure of $\\angle ${vertex}$ (marked $\\theta$). ${roundInstruction(1)} Give the answer in degrees.`,
        diagram: triDiagram({
          thetaAt,
          thetaDeg: theta,
          mirror,
          labels: { [nSide]: nTxt, [dSide]: dTxt },
          angleText: "θ",
        }),
        answer: numRounded(theta, 1),
        answerDisplay: `\\theta \\approx ${ans.toFixed(1)}^\\circ`,
        inputHint: "Degrees to the nearest tenth, e.g. 36.9",
        hints: [
          `Relative to the angle $\\theta$, the sides you were given are ${the(nSide)} and ${the(dSide)}.`,
          `${SIDE_WORD[nSide][0]!.toUpperCase()}${SIDE_WORD[nSide].slice(1)} and ${SIDE_WORD[dSide]} go with ${fn}: write $${eq}$.`,
          `To undo ${fn}, use ${fn}$^{-1}$ on your calculator in degree mode: $\\theta = ${INV[fn]}\\left(${ratioTex}\\right)$.`,
        ],
        solution: [
          { text: `Label the sides relative to $\\theta$: $\\overline{${nName}}$ is ${the(nSide)} and $\\overline{${dName}}$ is ${the(dSide)}.` },
          { text: `That pair is the ${fn === "sin" ? "SOH" : fn === "cos" ? "CAH" : "TOA"} ratio.`, math: eq },
          { text: `Apply the inverse ${fn} to both sides (calculator in degree mode).`, math: `\\theta = ${INV[fn]}\\left(${ratioTex}\\right)` },
          { text: "Round to the nearest tenth of a degree.", math: `\\theta \\approx ${ans.toFixed(1)}^\\circ` },
        ],
        distractors: dis.list(3),
        misconceptions: ["inverse-procedure", "formula-confusion", "degree-radian"],
        params: { nSide, dSide, nv, dv, thetaAt, fn },
      };
    }
    throw new Error("find-angle: could not generate");
  },
  verify(q) {
    const p = q.params as { nSide: Side; dSide: Side; nv: number; dv: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // Rebuild all three sides with the Pythagorean theorem, then use atan2 on the legs.
    const v: Partial<Record<Side, number>> = { [p.nSide]: p.nv, [p.dSide]: p.dv };
    if (v.hyp === undefined) v.hyp = Math.hypot(v.opp!, v.adj!);
    else if (v.opp === undefined) v.opp = Math.sqrt(v.hyp ** 2 - v.adj! ** 2);
    else v.adj = Math.sqrt(v.hyp ** 2 - v.opp ** 2);
    const viaAtan = deg(Math.atan2(v.opp!, v.adj!));
    const problems: string[] = [];
    if (Math.abs(viaAtan - q.answer.value) > 1e-9) problems.push(`atan2 gives ${viaAtan}, answer is ${q.answer.value}`);
    if (viaAtan < 14 || viaAtan > 76) problems.push("angle outside the friendly range");
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* f.right-triangle-trig.word-problem                                   */
/* ------------------------------------------------------------------ */

type Scenario =
  | "elevation"
  | "elevation-eye"
  | "depression"
  | "ladder-height"
  | "ladder-foot"
  | "ladder-length"
  | "ramp-length"
  | "ramp-angle"
  | "ladder-angle"
  | "two-angles"
  | "two-boats";

const BY_DIFFICULTY: Record<number, Scenario[]> = {
  2: ["elevation", "ladder-height", "ladder-foot"],
  3: ["depression", "ladder-length", "ramp-length", "elevation", "ladder-foot"],
  4: ["elevation-eye", "ramp-angle", "ladder-angle", "depression", "ramp-length"],
  5: ["two-angles", "two-boats", "elevation-eye", "ladder-angle"],
};

const OBJECTS = ["flagpole", "oak tree", "cell tower", "office building", "water tower", "radio antenna"];

export const wordProblem: QuestionTemplate = {
  id: `${S}.word-problem`,
  skillId: S,
  title: "Right-triangle trig word problems",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem", "geometry"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 200; attempt++) {
      const body = (() => {
    const sc = rng.pick(BY_DIFFICULTY[difficulty]!);
    const metric = rng.chance(0.4);
    const u = metric ? "m" : "ft";
    const uName = metric ? "meters" : "feet";
    const dec1 = (v: number) => v.toFixed(1);
    const roundTenth = roundInstruction(1);

    let prompt = "";
    let diagram: Diagram | undefined;
    let value = 0;
    let places = 1;
    let answerDisplay = "";
    let inputHint = "A decimal to the nearest tenth";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    const params: Record<string, unknown> = { sc };
    let dis!: Distractors;
    const mis: MisconceptionId[] = ["formula-confusion", "degree-radian"];

    const unitTex = `\\text{ ${u}}`;
    const degreeNote = "Make sure the calculator is in degree mode.";

    switch (sc) {
      case "elevation":
      case "elevation-eye": {
        const obj = rng.pick(OBJECTS);
        const d = metric ? rng.int(15, 90) : rng.int(30, 220);
        const theta = rng.int(20, 62);
        const eye = sc === "elevation-eye" ? (metric ? rng.pick([1.5, 1.6, 1.7, 1.8]) : rng.pick([5, 5.5, 5.75, 6])) : 0;
        const rise = d * Math.tan(rad(theta));
        value = rise + eye;
        if (value > 400) return null;
        prompt = `You stand ${d} ${u} from the base of ${/^[aeiou]/.test(obj) ? "an" : "a"} ${obj} on level ground. ${eye ? `Your eyes are ${eye} ${u} above the ground, and` : "The"} angle of elevation to the top of the ${obj} ${eye ? "is" : "from your position is"} $${theta}^\\circ$.\n\nHow tall is the ${obj}? ${roundTenth}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: theta, mirror: rng.chance(0.5), labels: { adj: `${d} ${u}`, opp: eye ? `h − ${eye} ${u}` : "h" }, unknown: "opp", angleText: `${theta}°`, caption: eye ? "The vertical side only reaches from eye level to the top, so add your eye height at the end." : undefined });
        answerDisplay = `h \\approx ${dec1(value)}${unitTex}`;
        hints = [
          "Draw a right triangle: the horizontal leg is the distance from the base, the vertical leg is the height, and the angle of elevation is at your eyes.",
          `You know the side ADJACENT to the angle ($${d}$ ${u}) and want the side OPPOSITE it, so use tangent.`,
          eye ? `$\\tan(${theta}^\\circ) = \\frac{h - ${eye}}{${d}}$. Solve, then add the ${eye} ${u} from the ground to your eyes.` : `$\\tan(${theta}^\\circ) = \\frac{h}{${d}}$, so $h = ${d}\\tan(${theta}^\\circ)$. ${degreeNote}`,
        ];
        solution = [
          { text: `Sketch the right triangle. The angle of elevation $${theta}^\\circ$ is at your eyes; the side next to it is the ${d} ${u} distance and the side opposite it is the height above eye level.` },
          { text: "Opposite and adjacent go with tangent.", math: `\\tan(${theta}^\\circ) = \\frac{${eye ? `h - ${eye}` : "h"}}{${d}}` },
          { text: `Multiply by ${d} and evaluate in degree mode.`, math: `${eye ? `h - ${eye}` : "h"} = ${d}\\tan(${theta}^\\circ) \\approx ${dec1(rise)}` },
          ...(eye ? [{ text: `Add your eye height ($${eye}$ ${u}) to get the height above the ground.`, math: `h \\approx ${dec1(rise)} + ${eye} \\approx ${dec1(value)}` }] : []),
          { text: "Answer in a sentence with units.", math: `\\text{The ${obj} is about } ${dec1(value)}\\text{ ${uName}.}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(d / Math.tan(rad(theta)) + eye, 1, "formula-confusion", "You divided by tangent. The height is the OPPOSITE side, so multiply the distance by $\\tan\\theta$.");
        dis.dec(d * Math.tan(theta) + eye, 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(d * Math.sin(rad(theta)) + eye, 1, "formula-confusion", "The distance along the ground is the ADJACENT side, not the hypotenuse, so tangent (not sine) connects it to the height.");
        if (eye) dis.dec(rise, 1, "concept-misread", `You found the height above eye level. Add the ${eye} ${u} from the ground to your eyes.`);
        Object.assign(params, { theta, d, eye });
        break;
      }
      case "depression": {
        const place = rng.pick([
          ["lighthouse", "a boat"],
          ["cliff", "a swimmer"],
          ["control tower", "a plane on the runway"],
          ["fire tower", "a campfire"],
        ] as const);
        const H = metric ? rng.int(20, 90) : rng.int(60, 300);
        const theta = rng.int(15, 55);
        value = H / Math.tan(rad(theta));
        prompt = `From the top of a ${H} ${u} ${place[0]}, the angle of depression to ${place[1]} on level ground is $${theta}^\\circ$.\n\nHow far is ${place[1]} from the base of the ${place[0]}? ${roundTenth}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: theta, mirror: rng.chance(0.5), labels: { opp: `${H} ${u}`, adj: "d" }, unknown: "adj", angleText: `${theta}°`, caption: "The angle of depression from the top equals the angle of elevation from the ground (alternate interior angles)." });
        answerDisplay = `d \\approx ${dec1(value)}${unitTex}`;
        hints = [
          "The angle of depression is measured DOWN from the horizontal. By alternate interior angles it equals the angle of elevation at the bottom.",
          `Relative to that $${theta}^\\circ$ angle, the ${H} ${u} height is OPPOSITE and the distance $d$ is ADJACENT: use tangent.`,
          `$\\tan(${theta}^\\circ) = \\frac{${H}}{d}$. The unknown is on the bottom: $d = \\frac{${H}}{\\tan(${theta}^\\circ)}$.`,
        ];
        solution = [
          { text: `Draw the horizontal line from the top. The angle of depression is below it, so by alternate interior angles the angle at ${place[1]} is also $${theta}^\\circ$.` },
          { text: `The ${H} ${u} height is opposite this angle and $d$ is adjacent, so use tangent.`, math: `\\tan(${theta}^\\circ) = \\frac{${H}}{d}` },
          { text: "Solve for $d$ (swap $d$ and the tangent).", math: `d = \\frac{${H}}{\\tan(${theta}^\\circ)}` },
          { text: "Evaluate in degree mode.", math: `d \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(H * Math.tan(rad(theta)), 1, "order-of-operations", "The distance is on the bottom of $\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}$, so DIVIDE the height by $\\tan\\theta$.");
        dis.dec(H / Math.tan(theta), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(H / Math.tan(rad(90 - theta)), 1, "angle-relationships", "The angle of depression is measured from the horizontal, so it is the angle at the ground, not the angle between the line of sight and the tower.");
        dis.dec(H / Math.sin(rad(theta)), 1, "formula-confusion", "That is the length of the line of sight (hypotenuse). The question asks for the horizontal distance, which is adjacent to the angle.");
        Object.assign(params, { theta, H });
        break;
      }
      case "ladder-height":
      case "ladder-foot": {
        const L = metric ? rng.int(4, 12) : rng.int(12, 40);
        const theta = rng.int(55, 78);
        const height = sc === "ladder-height";
        value = height ? L * Math.sin(rad(theta)) : L * Math.cos(rad(theta));
        prompt = `A ${L} ${u} ladder leans against a vertical wall and makes a $${theta}^\\circ$ angle with the level ground.\n\n${height ? "How high up the wall does the ladder reach?" : "How far is the foot of the ladder from the wall?"} ${roundTenth}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: theta, mirror: rng.chance(0.5), labels: height ? { hyp: `${L} ${u}`, opp: "h" } : { hyp: `${L} ${u}`, adj: "d" }, unknown: height ? "opp" : "adj", angleText: `${theta}°` });
        answerDisplay = `${height ? "h" : "d"} \\approx ${dec1(value)}${unitTex}`;
        const fn: Fn = height ? "sin" : "cos";
        hints = [
          "Draw the ladder as the hypotenuse, the wall as a vertical leg and the ground as the horizontal leg. The given angle is between the ladder and the ground.",
          height ? "The height on the wall is OPPOSITE the angle and the ladder is the HYPOTENUSE: use sine (SOH)." : "The distance along the ground is ADJACENT to the angle and the ladder is the HYPOTENUSE: use cosine (CAH).",
          `$\\${fn}(${theta}^\\circ) = \\frac{${height ? "h" : "d"}}{${L}}$. ${degreeNote}`,
        ];
        solution = [
          { text: "The ladder is the hypotenuse; the angle with the ground is the marked angle." },
          { text: height ? "The wall height is opposite the angle, so use sine." : "The ground distance is adjacent to the angle, so use cosine.", math: `\\${fn}(${theta}^\\circ) = \\frac{${height ? "h" : "d"}}{${L}}` },
          { text: `Multiply by ${L}.`, math: `${height ? "h" : "d"} = ${L}\\${fn}(${theta}^\\circ)` },
          { text: "Evaluate in degree mode and answer with units.", math: `${height ? "h" : "d"} \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        const swapped = height ? L * Math.cos(rad(theta)) : L * Math.sin(rad(theta));
        dis = new Distractors(value, 0.15);
        dis.dec(swapped, 1, "formula-confusion", height ? "The height is OPPOSITE the angle at the ground, so it uses sine, not cosine." : "The ground distance is ADJACENT to the angle at the ground, so it uses cosine, not sine.");
        dis.dec(height ? L * Math.sin(theta) : L * Math.cos(theta), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(height ? L / Math.sin(rad(theta)) : L / Math.cos(rad(theta)), 1, "order-of-operations", "The ladder is the hypotenuse and the unknown is a leg, so MULTIPLY the ladder length by the trig value (a leg is shorter than the ladder).");
        Object.assign(params, { theta, L, height });
        break;
      }
      case "ladder-length": {
        const h = metric ? rng.int(3, 9) : rng.int(10, 30);
        const theta = rng.pick([65, 68, 70, 72, 75, 78]);
        value = h / Math.sin(rad(theta));
        prompt = `To reach a window ${h} ${u} above the ground, a ladder must make a $${theta}^\\circ$ angle with the level ground.\n\nHow long must the ladder be? ${roundTenth}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: theta, mirror: rng.chance(0.5), labels: { opp: `${h} ${u}`, hyp: "L" }, unknown: "hyp", angleText: `${theta}°` });
        answerDisplay = `L \\approx ${dec1(value)}${unitTex}`;
        hints = [
          "The ladder is the hypotenuse and the window height is the leg opposite the angle at the ground.",
          `Opposite and hypotenuse go with sine: $\\sin(${theta}^\\circ) = \\frac{${h}}{L}$.`,
          `The unknown $L$ is on the bottom, so $L = \\frac{${h}}{\\sin(${theta}^\\circ)}$.`,
        ];
        solution = [
          { text: "Draw the ladder as the hypotenuse; the window height is opposite the $" + theta + "^\\circ$ angle." },
          { text: "Opposite and hypotenuse: use sine.", math: `\\sin(${theta}^\\circ) = \\frac{${h}}{L}` },
          { text: "Solve for $L$ by swapping $L$ and the sine.", math: `L = \\frac{${h}}{\\sin(${theta}^\\circ)}` },
          { text: "Evaluate in degree mode.", math: `L \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(h * Math.sin(rad(theta)), 1, "order-of-operations", "The ladder is the LONGEST side (hypotenuse). Dividing by $\\sin\\theta$ makes the result bigger; multiplying makes it smaller.");
        dis.dec(h / Math.cos(rad(theta)), 1, "formula-confusion", "The window height is OPPOSITE the angle at the ground, so use sine, not cosine.");
        dis.dec(h / Math.sin(theta), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(h / Math.tan(rad(theta)), 1, "formula-confusion", "Tangent relates the two legs. The ladder is the hypotenuse, so use sine.");
        Object.assign(params, { theta, h });
        break;
      }
      case "ramp-length": {
        const rise = metric ? rng.pick([0.4, 0.5, 0.6, 0.8, 1.0, 1.2]) : rng.pick([1.5, 2, 2.5, 3, 3.5, 4]);
        const theta = rng.pick([4.8, 5, 5.5, 6, 7, 8, 9, 10]);
        value = rise / Math.sin(rad(theta));
        prompt = `A loading ramp must rise ${rise} ${u} and make an angle of $${theta}^\\circ$ with the level ground.\n\nHow long is the ramp surface? ${roundTenth}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: theta, mirror: rng.chance(0.5), labels: { opp: `${rise} ${u}`, hyp: "L" }, unknown: "hyp", angleText: `${theta}°`, caption: "Not drawn to scale." });
        answerDisplay = `L \\approx ${dec1(value)}${unitTex}`;
        hints = [
          "The ramp surface is the hypotenuse; the rise is the leg opposite the angle at the ground.",
          `Opposite and hypotenuse go with sine: $\\sin(${theta}^\\circ) = \\frac{${rise}}{L}$.`,
          `Solve for $L$: $L = \\frac{${rise}}{\\sin(${theta}^\\circ)}$.`,
        ];
        solution = [
          { text: `The ramp is the hypotenuse; the ${rise} ${u} rise is opposite the $${theta}^\\circ$ angle.` },
          { text: "Use sine.", math: `\\sin(${theta}^\\circ) = \\frac{${rise}}{L}` },
          { text: "Solve for $L$.", math: `L = \\frac{${rise}}{\\sin(${theta}^\\circ)}` },
          { text: "Evaluate in degree mode.", math: `L \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(rise * Math.sin(rad(theta)), 1, "order-of-operations", "The ramp is the hypotenuse, which must be LONGER than the rise. Divide the rise by $\\sin\\theta$.");
        dis.dec(rise / Math.tan(rad(theta)), 1, "formula-confusion", "That is the horizontal run (adjacent leg). The ramp surface is the hypotenuse, so use sine.");
        dis.dec(rise / Math.sin(theta), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(rise / Math.cos(rad(theta)), 1, "formula-confusion", "The rise is OPPOSITE the angle at the ground, so use sine, not cosine.");
        Object.assign(params, { theta, rise });
        break;
      }
      case "ramp-angle": {
        const Lr = metric ? rng.int(3, 10) : rng.int(8, 30);
        const rise = Math.round((Lr * rng.int(8, 40)) / 100 * 10) / 10 || 1;
        if (rise >= Lr || rise < 0.5) return null;
        value = deg(Math.asin(rise / Lr));
        places = 1;
        prompt = `A ramp ${Lr} ${u} long rises ${rise} ${u} above the level ground.\n\nFind the angle the ramp makes with the ground. ${roundInstruction(1)}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: value, mirror: rng.chance(0.5), labels: { hyp: `${Lr} ${u}`, opp: `${rise} ${u}` }, angleText: "θ", caption: "Not drawn to scale." });
        answerDisplay = `\\theta \\approx ${dec1(value)}^\\circ`;
        inputHint = "Degrees to the nearest tenth";
        hints = [
          "The ramp surface is the hypotenuse and the rise is the leg opposite the angle at the ground.",
          `Opposite and hypotenuse go with sine: $\\sin\\theta = \\frac{${rise}}{${Lr}}$.`,
          `To find the ANGLE use the inverse: $\\theta = \\sin^{-1}\\left(\\frac{${rise}}{${Lr}}\\right)$ in degree mode.`,
        ];
        solution = [
          { text: "The rise is opposite $\\theta$ and the ramp is the hypotenuse." },
          { text: "Opposite over hypotenuse is sine.", math: `\\sin\\theta = \\frac{${rise}}{${Lr}}` },
          { text: "Use the inverse sine.", math: `\\theta = \\sin^{-1}\\left(\\frac{${rise}}{${Lr}}\\right)` },
          { text: "Evaluate in degree mode and round to the nearest tenth.", math: `\\theta \\approx ${dec1(value)}^\\circ` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(rise / Lr, 1, "inverse-procedure", "That is the sine ratio, not the angle. Apply $\\sin^{-1}$ to get the angle.");
        dis.dec(deg(Math.atan(rise / Lr)), 1, "formula-confusion", "The two given sides are the opposite leg and the hypotenuse, so the ratio is sine, not tangent.");
        dis.dec(deg(Math.acos(rise / Lr)), 1, "formula-confusion", "That is the other acute angle (at the top of the ramp). The rise is OPPOSITE the angle at the ground, so use sine.");
        dis.dec(Math.asin(rise / Lr), 1, "degree-radian", "That is in radians. Put the calculator in degree mode.");
        Object.assign(params, { Lr, rise });
        break;
      }
      case "ladder-angle": {
        const Lr = metric ? rng.int(4, 10) : rng.int(10, 30);
        const foot = Math.round(Lr * rng.int(18, 55)) / 100;
        const footR = Math.round(foot * 10) / 10;
        if (footR < 0.5 || footR >= Lr) return null;
        value = deg(Math.acos(footR / Lr));
        prompt = `A ${Lr} ${u} ladder leans against a wall with its foot ${footR} ${u} from the base of the wall on level ground.\n\nFind the angle the ladder makes with the ground. ${roundInstruction(1)}`;
        diagram = triDiagram({ thetaAt: "A", thetaDeg: value, mirror: rng.chance(0.5), labels: { hyp: `${Lr} ${u}`, adj: `${footR} ${u}` }, angleText: "θ" });
        answerDisplay = `\\theta \\approx ${dec1(value)}^\\circ`;
        inputHint = "Degrees to the nearest tenth";
        hints = [
          "The ladder is the hypotenuse; the distance from the wall is the leg ADJACENT to the angle at the ground.",
          `Adjacent and hypotenuse go with cosine: $\\cos\\theta = \\frac{${footR}}{${Lr}}$.`,
          `Use the inverse cosine: $\\theta = \\cos^{-1}\\left(\\frac{${footR}}{${Lr}}\\right)$ in degree mode.`,
        ];
        solution = [
          { text: "The foot distance is adjacent to $\\theta$ and the ladder is the hypotenuse." },
          { text: "Adjacent over hypotenuse is cosine.", math: `\\cos\\theta = \\frac{${footR}}{${Lr}}` },
          { text: "Use the inverse cosine.", math: `\\theta = \\cos^{-1}\\left(\\frac{${footR}}{${Lr}}\\right)` },
          { text: "Evaluate in degree mode and round to the nearest tenth.", math: `\\theta \\approx ${dec1(value)}^\\circ` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(footR / Lr, 1, "inverse-procedure", "That is the cosine ratio, not the angle. Apply $\\cos^{-1}$ to get the angle.");
        dis.dec(deg(Math.asin(footR / Lr)), 1, "formula-confusion", "That is the angle at the TOP of the ladder. The foot distance is ADJACENT to the angle at the ground, so use cosine.");
        dis.dec(deg(Math.atan(footR / Lr)), 1, "formula-confusion", "The two given sides are the adjacent leg and the hypotenuse, so the ratio is cosine, not tangent.");
        dis.dec(Math.acos(footR / Lr), 1, "degree-radian", "That is in radians. Put the calculator in degree mode.");
        Object.assign(params, { Lr, foot: footR });
        break;
      }
      case "two-angles": {
        const d = metric ? rng.int(30, 90) : rng.int(80, 250);
        const a1 = rng.int(20, 40);
        const a2 = a1 + rng.int(8, 22);
        value = d * (Math.tan(rad(a2)) - Math.tan(rad(a1)));
        if (value < 3) return null;
        const [base, bld] = rng.pick([["antenna", "building"], ["flagpole", "hall"], ["spire", "church"]] as const);
        prompt = `${/^[aeiou]/.test(base) ? "An" : "A"} ${base} stands on top of a ${bld}. You stand ${d} ${u} from the base of the ${bld}. The angle of elevation to the bottom of the ${base} is $${a1}^\\circ$ and the angle of elevation to its top is $${a2}^\\circ$.\n\nHow long is the ${base}? ${roundTenth}`;
        answerDisplay = `\\text{length} \\approx ${dec1(value)}${unitTex}`;
        hints = [
          `Make TWO right triangles that share the ${d} ${u} horizontal leg: one up to the bottom of the ${base}, one up to its top.`,
          `Each height is $${d}\\tan(\\text{angle})$. The ${base} is the DIFFERENCE of the two heights.`,
          `Length $= ${d}\\tan(${a2}^\\circ) - ${d}\\tan(${a1}^\\circ)$. (Do not subtract the angles.)`,
        ];
        solution = [
          { text: `Height of the bottom of the ${base}, from the first angle.`, math: `h_1 = ${d}\\tan(${a1}^\\circ) \\approx ${dec1(d * Math.tan(rad(a1)))}` },
          { text: "Height of the top, from the second angle.", math: `h_2 = ${d}\\tan(${a2}^\\circ) \\approx ${dec1(d * Math.tan(rad(a2)))}` },
          { text: `The ${base} is the difference of the heights.`, math: `h_2 - h_1 \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(d * Math.tan(rad(a2 - a1)), 1, "formula-confusion", "You cannot subtract the angles. Find each height separately with its own angle, then subtract the heights.");
        dis.dec(d * Math.tan(rad(a2)), 1, "concept-misread", `That is the height of the top above your eye level, not the length of the ${base}. Subtract the height of the bottom.`);
        dis.dec(d * (Math.tan(a2) - Math.tan(a1)), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(d * Math.tan(rad(a1)), 1, "concept-misread", `That is the height of the bottom of the ${base}. You need the part ABOVE it.`);
        Object.assign(params, { d, a1, a2 });
        break;
      }
      case "two-boats": {
        const H = metric ? rng.int(30, 90) : rng.int(100, 300);
        const dNear = rng.int(45, 70);
        const dFar = dNear - rng.int(8, 22);
        value = H / Math.tan(rad(dFar)) - H / Math.tan(rad(dNear));
        if (value < 5) return null;
        prompt = `From the top of a ${H} ${u} cliff, the angles of depression to two boats in line with the base of the cliff are $${dFar}^\\circ$ (the farther boat) and $${dNear}^\\circ$ (the nearer boat).\n\nHow far apart are the boats? ${roundTenth}`;
        answerDisplay = `\\text{distance} \\approx ${dec1(value)}${unitTex}`;
        hints = [
          "Angles of depression equal the angles of elevation from each boat (alternate interior angles). Make two right triangles sharing the cliff.",
          `Each boat's distance from the base is $\\frac{${H}}{\\tan(\\text{angle})}$. The smaller angle is the farther boat.`,
          `Distance apart $= \\frac{${H}}{\\tan(${dFar}^\\circ)} - \\frac{${H}}{\\tan(${dNear}^\\circ)}$.`,
        ];
        solution = [
          { text: "Distance of the farther boat from the base (smaller angle).", math: `d_{far} = \\frac{${H}}{\\tan(${dFar}^\\circ)} \\approx ${dec1(H / Math.tan(rad(dFar)))}` },
          { text: "Distance of the nearer boat from the base (larger angle).", math: `d_{near} = \\frac{${H}}{\\tan(${dNear}^\\circ)} \\approx ${dec1(H / Math.tan(rad(dNear)))}` },
          { text: "The boats are the difference of the two distances.", math: `d_{far} - d_{near} \\approx ${dec1(value)}\\text{ ${uName}}` },
        ];
        dis = new Distractors(value, 0.15);
        dis.dec(H / Math.tan(rad(dFar - dNear > 0 ? dFar - dNear : dNear - dFar)), 1, "formula-confusion", "You cannot subtract the angles. Find each distance with its own angle, then subtract the distances.");
        dis.dec(H / Math.tan(rad(dFar)), 1, "concept-misread", "That is only the distance to the farther boat from the base of the cliff. Subtract the distance to the nearer boat.");
        dis.dec(H / Math.tan(dFar) - H / Math.tan(dNear), 1, "degree-radian", "Your calculator was in radian mode. Switch it to degree mode.");
        dis.dec(H * Math.tan(rad(dFar)) - H * Math.tan(rad(dNear)), 1, "order-of-operations", "The distances are ADJACENT sides, so divide the height by the tangent (do not multiply).");
        Object.assign(params, { H, dFar, dNear });
        break;
      }
    }

    return {
      prompt,
      diagram,
      answer: numRounded(value, places),
      answerDisplay,
      inputHint,
      hints,
      solution,
      distractors: dis.list(3),
      misconceptions: mis,
      params: { ...params, metric },
    };
      })();
      if (body) return body;
    }
    throw new Error("word-problem: could not generate");
  },
  verify(q) {
    const p = q.params as Record<string, number | string | boolean>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    const n = (k: string) => Number(p[k]);
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
    const bad = (m: string) => [m];
    switch (p.sc as Scenario) {
      case "elevation":
      case "elevation-eye":
        // The right triangle with legs (v - eye) and d must have the stated angle.
        return near(deg(Math.atan2(v - n("eye"), n("d"))), n("theta")) ? [] : bad("atan2 of legs does not give the elevation angle");
      case "depression":
        return near(deg(Math.atan2(n("H"), v)), n("theta")) ? [] : bad("atan2 does not give the depression angle");
      case "ladder-height":
        return near(deg(Math.asin(v / n("L"))), n("theta")) ? [] : bad("asin does not give the ladder angle");
      case "ladder-foot":
        return near(deg(Math.acos(v / n("L"))), n("theta")) ? [] : bad("acos does not give the ladder angle");
      case "ladder-length":
        return near(deg(Math.asin(n("h") / v)), n("theta")) ? [] : bad("asin does not give the ladder angle");
      case "ramp-length":
        return near(deg(Math.asin(n("rise") / v)), n("theta")) ? [] : bad("asin does not give the ramp angle");
      case "ramp-angle":
        return near(Math.sin(rad(v)) * n("Lr"), n("rise")) ? [] : bad("L sin(theta) != rise");
      case "ladder-angle":
        return near(Math.cos(rad(v)) * n("Lr"), n("foot")) ? [] : bad("L cos(theta) != foot");
      case "two-angles":
        return near(deg(Math.atan((n("d") * Math.tan(rad(n("a1"))) + v) / n("d"))), n("a2")) ? [] : bad("round trip to the second angle failed");
      case "two-boats": {
        const near1 = n("H") / Math.tan(rad(n("dNear")));
        return near(deg(Math.atan2(n("H"), near1 + v)), n("dFar")) ? [] : bad("round trip to the farther angle failed");
      }
    }
    return bad("unknown scenario");
  },
};

export const RIGHT_TRIANGLE_TRIG: QuestionTemplate[] = [findSide, findAngle, wordProblem];
