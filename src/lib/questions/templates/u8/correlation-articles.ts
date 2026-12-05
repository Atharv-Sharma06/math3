/**
 * u8.correlation-causation and u8.statistical-articles
 */
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, Diagram, QuestionTemplate } from "../../types";
import { buildChoice, rp, txt, type Opt } from "./shared";

/* ------------------------------------------------------------------ */
/* u8.correlation-causation.scatter                                    */
/* ------------------------------------------------------------------ */

function pearson(pts: [number, number][]): number {
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n;
  const my = pts.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (const [x, y] of pts) {
    sxy += (x - mx) * (y - my);
    sxx += (x - mx) ** 2;
    syy += (y - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

interface Pair {
  x: string;
  y: string;
  xlo: number;
  xhi: number;
  yc: number;
  yspan: number;
  /** Natural ceiling for y (a score out of 100, makes out of 20); points above it are rejected. */
  ymax?: number;
}
const POS: Pair[] = [
  { x: "hours studied per week", y: "exam score (points)", xlo: 1, xhi: 12, yc: 70, yspan: 40, ymax: 100 },
  { x: "height (inches)", y: "arm span (inches)", xlo: 58, xhi: 74, yc: 66, yspan: 16 },
  { x: "daily minutes of practice", y: "free throws made out of 20", xlo: 5, xhi: 60, yc: 12, yspan: 12, ymax: 20 },
  { x: "daily high temperature (°F)", y: "cups of lemonade sold", xlo: 55, xhi: 95, yc: 60, yspan: 70 },
];
const NEG: Pair[] = [
  { x: "age of a car (years)", y: "resale value (thousands of dollars)", xlo: 1, xhi: 14, yc: 18, yspan: 20 },
  { x: "weight of a backpack (pounds)", y: "walking speed (feet per second)", xlo: 5, xhi: 30, yc: 4, yspan: 3 },
  { x: "price of a notebook (dollars)", y: "number sold per week", xlo: 2, xhi: 12, yc: 80, yspan: 60 },
  { x: "miles driven since refueling", y: "gallons left in the tank", xlo: 10, xhi: 280, yc: 8, yspan: 12 },
];
const NONE: Pair[] = [
  { x: "shoe size", y: "exam score (points)", xlo: 5, xhi: 12, yc: 75, yspan: 30, ymax: 100 },
  { x: "last digit of a phone number", y: "hours of sleep", xlo: 0, xhi: 9, yc: 7, yspan: 4 },
  { x: "birth month (1 to 12)", y: "number of siblings", xlo: 1, xhi: 12, yc: 2, yspan: 3 },
];

type Klass = "strong+" | "weak+" | "strong-" | "weak-" | "none";
const KLASS_LABEL: Record<Klass, string> = {
  "strong+": "Strong positive association",
  "weak+": "Weak or moderate positive association",
  "strong-": "Strong negative association",
  "weak-": "Weak or moderate negative association",
  none: "No association",
};

function genScatter(rng: Rng, k: Klass): { pair: Pair; pts: [number, number][]; r: number } {
  const pool = k === "none" ? NONE : k.endsWith("+") ? POS : NEG;
  const pair = rng.pick(pool);
  const n = rng.int(14, 18);
  const sign = k.endsWith("-") ? -1 : 1;
  for (let attempt = 0; attempt < 500; attempt++) {
    const amp = k.startsWith("strong") ? rng.int(1, 8) / 100 : k.startsWith("weak") ? rng.int(24, 34) / 100 : 0.45;
    const pts: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const x = rng.int(pair.xlo, pair.xhi);
      const t = (x - (pair.xlo + pair.xhi) / 2) / (pair.xhi - pair.xlo);
      const noise = (rng.next() * 2 - 1) * amp * pair.yspan * (k === "none" ? 1 : 3);
      const slope = k === "none" ? 0 : sign * pair.yspan;
      pts.push([x, Math.max(0, Math.round(pair.yc + slope * t + noise))]);
    }
    if (new Set(pts.map((p) => p[0])).size < 6) continue;
    if (pair.ymax !== undefined && pts.some((p) => p[1] > pair.ymax!)) continue;
    const r = pearson(pts);
    const a = Math.abs(r);
    const okClass =
      k === "none" ? a < 0.2 : k.startsWith("strong") ? a >= 0.88 && Math.sign(r) === sign : a >= 0.5 && a <= 0.78 && Math.sign(r) === sign;
    if (okClass) return { pair, pts, r };
  }
  throw new Error("could not generate scatterplot for class " + k);
}

export const ccScatter: QuestionTemplate = {
  id: "u8.correlation-causation.scatter",
  skillId: "u8.correlation-causation",
  title: "Describe the association in a scatterplot",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const klass = rng.pick(["strong+", "weak+", "strong-", "weak-", "none"] as Klass[]);
    const { pair, pts, r } = genScatter(rng, klass);
    const dia: Diagram = { type: "stat", chart: "scatter", data: pts, xLabel: pair.x, yLabel: pair.y };
    const base = `The scatterplot shows ${pair.y} against ${pair.x} for ${pts.length} observations.`;
    const dir = klass === "none" ? "none" : klass.endsWith("+") ? "positive" : "negative";
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    let steps: { text: string; math?: string }[];
    if (difficulty === 1) {
      prompt = `${base}\n\nWhat is the direction of the association?`;
      correct = { label: dir === "none" ? "There is no clear association" : dir === "positive" ? "Positive: as x increases, y tends to increase" : "Negative: as x increases, y tends to decrease" };
      const all: Opt[] = [
        { label: "Positive: as x increases, y tends to increase", misconception: "concept-misread", feedback: "Look at whether the cloud of points rises or falls from left to right." },
        { label: "Negative: as x increases, y tends to decrease", misconception: "concept-misread", feedback: "Look at whether the cloud of points rises or falls from left to right." },
        { label: "There is no clear association", misconception: "concept-misread", feedback: "The points show a visible trend, so there is an association." },
      ];
      wrong = all.filter((o) => o.label !== correct.label).map((o) => (dir === "none" ? { ...o, feedback: "The points do not follow a rising or falling trend." } : o));
      steps = [{ text: "Look at the overall pattern from left to right." }, { text: dir === "none" ? "The points form a shapeless cloud with no rising or falling pattern." : `The points ${dir === "positive" ? "rise" : "fall"} from left to right.` }, { text: `The association is **${dir}**.` }];
    } else if (difficulty === 2 || difficulty === 3) {
      prompt = `${base}\n\nWhich description best fits the association?`;
      correct = { label: KLASS_LABEL[klass] };
      const keys = (Object.keys(KLASS_LABEL) as Klass[]).filter((x) => x !== klass);
      const near = klass === "none" ? keys.filter((x) => x.startsWith("weak")) : [klass.endsWith("+") ? (klass.startsWith("strong") ? "weak+" : "strong+") : klass.startsWith("strong") ? "weak-" : "strong-", klass.endsWith("+") ? "none" : "none"];
      const pickKeys = [...new Set([...near, ...rng.shuffle(keys)])].slice(0, difficulty === 2 ? 3 : 4) as Klass[];
      wrong = pickKeys.map((x) => ({ label: KLASS_LABEL[x], misconception: "concept-misread" as const, feedback: "Compare how tightly the points cluster around a line (strength) and whether the trend rises or falls (direction)." }));
      steps = [
        { text: "Direction: does the cloud rise or fall from left to right?" },
        { text: "Strength: how tightly do the points hug a line? A tight band is strong; a loose band is weak or moderate." },
        { text: `This plot shows a **${KLASS_LABEL[klass].toLowerCase()}**.` },
      ];
    } else {
      const rVals = [-0.95, -0.6, 0, 0.6, 0.95];
      const target = klass === "strong+" ? 0.95 : klass === "weak+" ? 0.6 : klass === "none" ? 0 : klass === "strong-" ? -0.95 : -0.6;
      prompt = `${base}\n\nWhich value is the best estimate of the correlation coefficient $r$?`;
      const fmtR = (v: number) => (v === 0 ? "$r = 0$" : `$r = ${v}$`);
      correct = { label: fmtR(target) };
      wrong = rVals.filter((v) => v !== target).map((v) => ({
        label: fmtR(v),
        misconception: "concept-misread" as const,
        feedback: Math.sign(v) !== Math.sign(target) && v !== 0 && target !== 0 ? "The sign of $r$ matches the direction of the trend." : "$|r|$ near 1 means a tight linear pattern; near 0 means no linear pattern.",
      }));
      steps = [
        { text: `The sign of $r$ gives the direction: ${dir === "none" ? "no trend means $r$ is near 0" : dir === "positive" ? "rising means $r > 0$" : "falling means $r < 0$"}.` },
        { text: "The size of $|r|$ gives the strength: near 1 is a tight line, near 0 is a shapeless cloud." },
        { text: `The best estimate is ${fmtR(target)}.` },
      ];
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      diagram: dia,
      answer,
      answerDisplay: txt(correct.label),
      hints: ["Follow the points from left to right. Do they rise, fall, or wander?", "A tight band around a line is a strong association; a loose band is weaker."],
      solution: steps,
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { klass, r: rp(r, 3), pts },
    };
  },
  verify(q) {
    const p = q.params as { klass: Klass; pts: [number, number][] };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const r = pearson(p.pts);
    const a = Math.abs(r);
    const strong = a >= 0.88;
    const none = a < 0.2;
    const expected: Klass = none ? "none" : r > 0 ? (strong ? "strong+" : "weak+") : strong ? "strong-" : "weak-";
    return expected === p.klass ? [] : [`computed class ${expected} != ${p.klass}`];
  },
};

/* ------------------------------------------------------------------ */
/* u8.correlation-causation.lurking                                    */
/* ------------------------------------------------------------------ */

interface LurkItem {
  a: string;
  b: string;
  lurk: string;
  fake: string[];
  none: string; // short statement for "neither causes the other" style explanation
}
const LURK: LurkItem[] = [
  { a: "monthly ice cream sales", b: "the number of swimming-pool drownings", lurk: "hot summer weather", fake: ["the color of swimsuits", "the price of pool chemicals", "the number of lifeguard whistles"], none: "Hot weather increases both ice cream sales and swimming" },
  { a: "the number of firefighters sent to a fire", b: "the amount of damage the fire causes", lurk: "the size of the fire", fake: ["the color of the fire trucks", "the time of day the alarm sounded", "the age of the firefighters"], none: "A bigger fire needs more firefighters and also causes more damage" },
  { a: "the shoe size of elementary students", b: "their reading score", lurk: "the students' age", fake: ["the brand of their shoes", "the number of pencils they own", "the color of their classroom walls"], none: "Older students have bigger feet and have also learned more reading skills" },
  { a: "the number of umbrellas sold in a city each day", b: "the number of traffic accidents that day", lurk: "rainy weather", fake: ["the price of umbrellas", "the number of road signs", "the color of the cars"], none: "Rain increases both umbrella sales and accidents" },
  { a: "the size of a child's vocabulary", b: "the child's height", lurk: "the child's age", fake: ["the child's favorite color", "the number of toys owned", "the child's birth month"], none: "Older children are taller and also know more words" },
  { a: "the number of ice-skating lessons given in a town", b: "the number of hot chocolate drinks sold", lurk: "cold winter weather", fake: ["the town's name", "the number of snow shovels in storage", "the speed of the town's internet"], none: "Cold weather increases both skating lessons and hot chocolate sales" },
];

export const ccLurking: QuestionTemplate = {
  id: "u8.correlation-causation.lurking",
  skillId: "u8.correlation-causation",
  title: "Lurking variables",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const it = rng.pick(LURK);
    const r = rp(rng.int(70, 96) / 100, 2);
    const cities = rng.pick([12, 20, 24, 30, 36]);
    const setup = `Data from ${cities} observations show a strong positive correlation ($r = ${r}$) between ${it.a} and ${it.b}.`;
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    if (difficulty <= 3) {
      prompt = `${setup}\n\nWhich of the following is the most plausible **lurking variable** that could explain the association?`;
      correct = { label: cap(it.lurk) };
      wrong = rng.sample(it.fake, difficulty === 2 ? 2 : 3).map((f) => ({
        label: cap(f),
        misconception: "causation-claim" as const,
        feedback: "A lurking variable must plausibly influence BOTH quantities. That one has no reasonable connection to both.",
      }));
    } else {
      prompt = `${setup}\n\nWhich statement is the best explanation of this correlation?`;
      correct = { label: `${it.none}, so neither quantity necessarily causes the other.` };
      wrong = [
        { label: `${cap(it.a)} causes ${it.b}.`, misconception: "causation-claim", feedback: "A strong correlation alone does not show that one causes the other." },
        { label: `${cap(it.b)} causes ${it.a}.`, misconception: "causation-claim", feedback: "Reversing the direction of the causal claim is still a causal claim, and the data do not show it." },
        { label: "The correlation is a coincidence, so it means nothing.", misconception: "causation-claim", feedback: "A correlation of this size is rarely pure coincidence. It is real, but it has a different explanation than direct cause and effect." },
      ];
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      answer,
      answerDisplay: txt(correct.label),
      hints: ["A lurking variable influences both of the quantities that are correlated.", "Ask: what could make BOTH of these go up at the same time?"],
      solution: [
        { text: `The association between ${it.a} and ${it.b} is real, but correlation does not prove causation.` },
        { text: `${cap(it.lurk)} plausibly affects both quantities.` },
        { text: `${it.none}. So the lurking variable, not a direct cause-and-effect link, explains the correlation.` },
      ],
      misconceptions: ["causation-claim"],
      calculator: "none",
      params: { it: it.a, difficulty },
    };
  },
  verify(q) {
    return q.answer.kind === "choice" ? [] : ["expected choice"];
  },
};

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ------------------------------------------------------------------ */
/* u8.correlation-causation.conclusion                                 */
/* ------------------------------------------------------------------ */

interface StudyTopic {
  habit: string;
  treat: string;
  outcome: string;
  subj: string;
}
const STUDY_TOPICS: StudyTopic[] = [
  { habit: "eat breakfast every day", treat: "eat breakfast every day", outcome: "average exam score", subj: "students" },
  { habit: "drink green tea daily", treat: "drink green tea daily", outcome: "cholesterol level", subj: "adults" },
  { habit: "exercise at least three times a week", treat: "exercise three times a week", outcome: "resting heart rate", subj: "adults" },
  { habit: "use a paper planner", treat: "use a paper planner", outcome: "homework completion rate", subj: "middle school students" },
  { habit: "read for 20 minutes before bed", treat: "read for 20 minutes before bed", outcome: "hours of sleep", subj: "teenagers" },
];

const CONC = {
  both: "The treatment causes the difference, and the result applies to the whole population.",
  causeOnly: "The treatment causes the difference for these participants, but the result may not apply to the whole population.",
  assocOnly: "There is an association in the population, but the study cannot show cause and effect.",
  neither: "There is an association among these volunteers only; neither cause and effect nor generalization is justified.",
};

export const ccConclusion: QuestionTemplate = {
  id: "u8.correlation-causation.conclusion",
  skillId: "u8.correlation-causation",
  title: "What conclusion does the design allow?",
  difficulties: [3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const t = rng.pick(STUDY_TOPICS);
    const n = rng.pick([120, 200, 250, 400, 600, 1000]);
    const region = rng.pick([`a complete list of all ${t.subj} in a large county`, `a statewide list of all ${t.subj}`, `a national list of all ${t.subj}`]);
    const cases: ("A" | "B" | "C" | "D")[] = difficulty === 3 ? ["A", "C"] : difficulty === 4 ? ["B", "D"] : ["A", "B", "C", "D"];
    const kase = rng.pick(cases);
    // A: observational, random sample. B: experiment, volunteers. C: experiment, random sample. D: observational, volunteers.
    const randomSample = kase === "A" || kase === "C";
    const experiment = kase === "B" || kase === "C";
    const sampling = randomSample ? `${n} ${t.subj} were selected at random from ${region}` : `${n} ${t.subj} who responded to an advertisement volunteered`;
    const design = experiment
      ? `Researchers then **randomly assigned** half of them to ${t.treat} and half to continue their normal routine, and compared the ${t.outcome} afterward.`
      : `Researchers recorded which of them already ${t.habit} and which did not, and compared the ${t.outcome} for the two groups. Nobody was told what to do.`;
    const result = experiment
      ? `The group assigned to ${t.treat} had a noticeably better ${t.outcome}, and the difference was much larger than expected from chance alone.`
      : `The ${t.subj} who ${t.habit} had a noticeably better ${t.outcome}, and the difference was much larger than expected from chance alone.`;
    const correctLabel = { A: CONC.assocOnly, B: CONC.causeOnly, C: CONC.both, D: CONC.neither }[kase];
    const labels = [CONC.both, CONC.causeOnly, CONC.assocOnly, CONC.neither];
    const why = {
      A: "The sample was random (so results generalize), but nothing was imposed on the participants, so this is observational and cannot show causation.",
      B: "Random assignment of a treatment supports cause and effect, but volunteers are not a random sample, so generalizing to everyone is not justified.",
      C: "Random sampling allows generalizing to the population, and random assignment of a treatment supports cause and effect.",
      D: "Volunteers are not a random sample (no generalizing), and with no assigned treatment the study is observational (no causation).",
    }[kase];
    const { answer } = buildChoice(
      rng,
      { label: correctLabel },
      labels
        .filter((l) => l !== correctLabel)
        .map((l) => ({
          label: l,
          misconception: (l === CONC.both || l === CONC.causeOnly ? "causation-claim" : "bias-type") as "causation-claim" | "bias-type",
          feedback: "Check two things separately: (1) was the sample random, which allows generalizing, and (2) was the treatment randomly assigned, which allows a cause-and-effect conclusion?",
        })),
    );
    return {
      prompt: `In a study of ${t.subj}, ${sampling}. ${design} ${result}\n\nWhich conclusion is justified by the design of this study?`,
      answer,
      answerDisplay: txt(correctLabel),
      hints: ["Two separate questions: Was the sample chosen at random? Was the treatment randomly assigned by the researchers?", "Random sample allows generalizing to a population. Random assignment in an experiment allows cause-and-effect."],
      solution: [
        { text: `Sampling: ${randomSample ? "random, so results can be generalized to the population." : "volunteers, so the sample may not represent the population."}` },
        { text: `Design: ${experiment ? "an experiment with random assignment, so a cause-and-effect conclusion is possible." : "observational (no treatment imposed), so only an association can be claimed."}` },
        { text: why },
      ],
      misconceptions: ["causation-claim", "bias-type"],
      calculator: "none",
      params: { kase, randomSample, experiment },
    };
  },
  verify(q) {
    const p = q.params as { randomSample: boolean; experiment: boolean };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const exp = p.experiment ? (p.randomSample ? CONC.both : CONC.causeOnly) : p.randomSample ? CONC.assocOnly : CONC.neither;
    return opt.label === exp ? [] : ["wrong correct option"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.statistical-articles.headline                                    */
/* ------------------------------------------------------------------ */

type Flaw = "causal" | "sample" | "size" | "funding";
const FLAW_LABEL: Record<Flaw, string> = {
  causal: "The study was observational, so it cannot show that the habit causes the result.",
  sample: "The participants volunteered, so they may not represent the population.",
  size: "The sample is too small to support a general claim.",
  funding: "The study was paid for by a company that sells the product, a possible source of bias.",
};
const NO_FLAW = "None of these: the design supports the claim for people like those studied.";

interface ArticleTopic {
  habit: string;
  treat: string;
  result: string;
  headline: string;
  headlineSafe: string;
  product: string;
}
const ARTICLES: ArticleTopic[] = [
  { habit: "use the SleepWell wristband", treat: "use the SleepWell wristband", result: "slept 35 minutes longer per night on average", headline: "SleepWell wristband makes everyone sleep better", headlineSafe: "SleepWell wristband linked to longer sleep in adults like those studied", product: "wristband" },
  { habit: "take a daily vitamin D supplement", treat: "take a daily vitamin D supplement", result: "caught fewer colds over the winter", headline: "Vitamin D supplements prevent colds", headlineSafe: "Vitamin D supplements reduced colds among adults like those studied", product: "supplement" },
  { habit: "study with the FlashPro app", treat: "study with the FlashPro app", result: "scored 8 points higher on the vocabulary test", headline: "FlashPro app is the key to high test scores for all students", headlineSafe: "FlashPro app improved vocabulary scores among students like those studied", product: "app" },
  { habit: "chew gum while studying", treat: "chew gum while studying", result: "recalled more facts on a memory quiz", headline: "Chewing gum boosts memory for everyone", headlineSafe: "Gum chewing improved recall among teens like those studied", product: "gum" },
];

function clauses(flaws: Flaw[], t: ArticleTopic, rng: Rng): string {
  const nBig = rng.pick([800, 1200, 1500, 2400]);
  const nSmall = rng.pick([8, 10, 12, 14]);
  const has = (f: Flaw) => flaws.includes(f);
  const design = has("causal")
    ? `Researchers surveyed people about whether they ${t.habit} and compared the two groups; nobody was assigned to change their habits.`
    : `Researchers randomly assigned participants either to ${t.treat} or to a comparison group, then compared the two groups.`;
  const sample = has("sample") ? "The participants were volunteers who responded to an online ad." : "The participants were chosen at random from a list of all people in the region.";
  const size = has("size") ? `Only ${nSmall} people took part.` : `A total of ${nBig} people took part.`;
  const fund = has("funding") ? `The study was paid for by the company that sells the ${t.product}.` : "The study was funded by an independent university.";
  return `${sample} ${size} ${design} ${fund}`;
}

export const articlesHeadline: QuestionTemplate = {
  id: "u8.statistical-articles.headline",
  skillId: "u8.statistical-articles",
  title: "Critique a headline",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const t = rng.pick(ARTICLES);
    const all: Flaw[] = ["causal", "sample", "size", "funding"];
    let flaws: Flaw[];
    let noFlaw = false;
    if (difficulty === 5) flaws = rng.sample(all, 2);
    else if (difficulty === 4 && rng.chance(0.25)) {
      flaws = [];
      noFlaw = true;
    } else flaws = [rng.pick(all)];
    const body = clauses(flaws, t, rng);
    const headline = noFlaw ? t.headlineSafe : t.headline;
    const intro = `A news article is titled "${headline}." It describes the study behind the claim: participants who ${t.habit} ${t.result}. ${body}`;
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    let display: string;
    if (difficulty === 5) {
      const label = (a: Flaw, b: Flaw) => `${FLAW_SHORT[a]}, and ${FLAW_SHORT[b].replace(/^./, (c) => c.toLowerCase())}`;
      const [a, b] = flaws as [Flaw, Flaw];
      prompt = `${intro}\n\nWhich pair of problems best describes the weaknesses of the claim in the headline?`;
      correct = { label: label(a, b) };
      const others: [Flaw, Flaw][] = [];
      for (const x of all) for (const y of all) if (x < y && !(x === a && y === b) && !(x === b && y === a)) others.push([x, y]);
      const sharing = others.filter(([x, y]) => [x, y].includes(a) || [x, y].includes(b));
      const picked = rng.sample(sharing.length >= 3 ? sharing : others, 3);
      wrong = picked.map(([x, y]) => ({ label: label(x, y), misconception: "causation-claim" as const, feedback: "Check each part of the study description: how participants were chosen, how many there were, whether anything was randomly assigned, and who paid for it." }));
      display = txt(correct.label);
    } else {
      prompt = `${intro}\n\nWhat is the main weakness in how this study supports the headline?`;
      const k = difficulty === 2 ? 2 : 3;
      if (noFlaw) {
        correct = { label: NO_FLAW };
        wrong = all.map((f) => ({ label: FLAW_LABEL[f], misconception: "causation-claim" as const, feedback: "The study description contradicts that: check the participants, number, assignment and funding again." }));
      } else {
        const f = flaws[0]!;
        correct = { label: FLAW_LABEL[f] };
        wrong = rng.sample(all.filter((x) => x !== f), k).map((x) => ({ label: FLAW_LABEL[x], misconception: "causation-claim" as const, feedback: "That is not a problem in this study: reread the description. The participants, number, assignment and funding are all described." }));
        if (difficulty === 4) wrong.push({ label: NO_FLAW, misconception: "causation-claim", feedback: "The headline claims more than the study supports." });
      }
      display = txt(correct.label);
    }
    const { answer } = buildChoice(rng, correct, wrong.slice(0, 4));
    const steps = [
      { text: "Check the four parts of the study description: how participants were chosen, how many took part, whether the researchers assigned the treatment at random, and who paid for it." },
      { text: noFlaw ? "Every part is sound: a random sample, a large number of people, random assignment, and independent funding." : `The weakness${flaws.length > 1 ? "es" : ""}: ${flaws.map((f) => FLAW_LABEL[f].replace(/\.$/, "").toLowerCase()).join("; and ")}.` },
      { text: noFlaw ? "So the headline, which only claims the effect for people like those studied, is supported." : "A claim in a headline should not go beyond what the design of the study can support." },
    ];
    return {
      prompt,
      answer,
      answerDisplay: display,
      hints: ["Read the study description, not just the headline: who was studied, how many, was anything assigned, who paid?", "Match each statement to a part of the description that is a problem. Ignore options that the description contradicts."],
      solution: steps,
      misconceptions: ["causation-claim", "bias-type"],
      calculator: "none",
      params: { flaws, noFlaw, difficulty },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { flaws: Flaw[]; noFlaw: boolean; difficulty: number };
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    if (p.noFlaw) return opt.label === NO_FLAW ? [] : ["expected no-flaw option"];
    if (p.difficulty === 5) return p.flaws.every((f) => opt.label.toLowerCase().includes(FLAW_SHORT[f].toLowerCase().slice(0, 14))) ? [] : ["pair label mismatch"];
    return opt.label === FLAW_LABEL[p.flaws[0]!] ? [] : ["wrong correct option"];
  },
};

const FLAW_SHORT: Record<Flaw, string> = {
  causal: "Observational design cannot show cause and effect",
  sample: "Volunteer participants may not represent the population",
  size: "The sample is too small",
  funding: "The funder may have a stake in the result",
};

/* ------------------------------------------------------------------ */
/* u8.statistical-articles.poll-report                                 */
/* ------------------------------------------------------------------ */

export const articlesPollReport: QuestionTemplate = {
  id: "u8.statistical-articles.poll-report",
  skillId: "u8.statistical-articles",
  title: "Check a reported poll",
  difficulties: [4, 5],
  formats: ["numeric", "multiple-choice", "word-problem"],
  calculator: "optional",
  seconds: 150,
  generate({ rng, difficulty }) {
    const n = rng.pick([400, 625, 1600, 2500]);
    const me = 100 / Math.sqrt(n);
    const thr = 50;
    const kind = rng.pick(["above", "contains"] as const);
    const k = rng.int(1, 3);
    const p = kind === "above" ? thr + Math.ceil(me) + k : thr + rng.pick([-1, 1]) * rng.int(1, Math.max(1, Math.floor(me - 1)));
    const lo = p - me;
    const hi = p + me;
    const topic = rng.pick([
      { who: "voters", what: "support the new transit plan", claim: "a majority of voters support the new transit plan" },
      { who: "residents", what: "want the park to stay open late", claim: "a majority of residents want the park to stay open late" },
      { who: "students", what: "favor a later school start time", claim: "a majority of students favor a later school start time" },
    ]);
    const method = difficulty === 5 ? "online" : "random";
    const methodText =
      method === "online"
        ? `The poll was posted on the newspaper's website, and ${n} ${topic.who} chose to answer it.`
        : `Reporters selected ${n} ${topic.who} at random and interviewed them.`;
    const parts: Extract<AnswerSpec, { kind: "composite" }>["parts"] = [
      { id: "me", label: "Margin of error (%), using $1/\\sqrt{n}$", answer: { kind: "numeric", value: me, unit: "%", exact: String(me) }, inputHint: "a percent" },
      { id: "lo", label: "Lower end of the interval (%)", answer: { kind: "numeric", value: lo, unit: "%", exact: String(lo) } },
      { id: "hi", label: "Upper end of the interval (%)", answer: { kind: "numeric", value: hi, unit: "%", exact: String(hi) } },
    ];
    const claimOk = lo > thr;
    let claimLabel = claimOk ? "Yes: the entire interval is above 50%." : "No: the interval includes values at or below 50%.";
    if (difficulty === 5) {
      const goodLabels = [
        "No: the margin of error only covers random sampling variation, and a voluntary-response poll is biased.",
        claimOk ? "Yes: the entire interval is above 50%, so the claim is justified." : "Yes: the sample percent is above 50%, so the claim is justified.",
        "Yes: a sample of this size always represents the population.",
      ];
      claimLabel = goodLabels[0]!;
      const { answer } = buildChoice(
        rng,
        { label: goodLabels[0]! },
        [
          { label: goodLabels[1]!, misconception: "bias-type", feedback: "A voluntary-response sample is biased no matter how large; the margin of error does not account for that." },
          { label: goodLabels[2]!, misconception: "bias-type", feedback: "Size does not remove bias from self-selection." },
        ],
      );
      parts.length = 0;
      parts.push(
        { id: "me", label: "Margin of error (%), using $1/\\sqrt{n}$", answer: { kind: "numeric", value: me, unit: "%", exact: String(me) } },
        { id: "lo", label: "Lower end of the interval (%)", answer: { kind: "numeric", value: lo, unit: "%", exact: String(lo) } },
        { id: "hi", label: "Upper end of the interval (%)", answer: { kind: "numeric", value: hi, unit: "%", exact: String(hi) } },
        { id: "claim", label: `Is the reporter justified in saying that ${topic.claim}?`, answer },
      );
    } else {
      const { answer } = buildChoice(
        rng,
        { label: claimLabel },
        [
          claimOk
            ? { label: "No: the interval includes values at or below 50%.", misconception: "margin-of-error", feedback: "The whole interval is above 50%, so a majority is supported." }
            : { label: "Yes: the entire interval is above 50%.", misconception: "margin-of-error", feedback: "The interval includes 50% or lower, so a majority is not established. A sample percent above 50% is not enough by itself." },
        ],
      );
      parts.push({ id: "claim", label: `Is the reporter justified in saying that ${topic.claim}?`, answer });
    }
    return {
      prompt: `A news site reports that ${p}% of ${topic.who} ${topic.what}. ${methodText} The article does not give a margin of error.\n\nEstimate the margin of error with $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$, build the interval $\\hat{p} \\pm \\text{ME}$ in percent, and decide whether the reporter's claim that ${topic.claim} is justified.`,
      answer: { kind: "composite", parts, display: `\\text{ME} = ${rp(me, 3)}\\%,\\; (${rp(lo, 3)}\\%,\\; ${rp(hi, 3)}\\%)` },
      answerDisplay: `\\text{ME} = ${rp(me, 3)}\\%;\\; (${rp(lo, 3)}\\%,\\; ${rp(hi, 3)}\\%)`,
      hints: [`Margin of error: $1/\\sqrt{${n}}$, as a percent.`, `Interval: ${p}% minus and plus the margin of error.`, difficulty === 5 ? "Also ask whether the way the sample was gathered allows the margin of error to be trusted." : "A majority is justified only if the whole interval is above 50%."],
      solution: [
        { text: "Estimate the margin of error.", math: `\\text{ME} \\approx \\frac{1}{\\sqrt{${n}}} = ${rp(me, 3)}\\%` },
        { text: "Build the interval.", math: `${p} \\pm ${rp(me, 3)} \\Rightarrow (${rp(lo, 3)}\\%,\\; ${rp(hi, 3)}\\%)` },
        { text: difficulty === 5 ? "The poll is voluntary-response, so it is biased. The margin of error only describes random sampling variation, so the claim is not justified." : claimLabel },
      ],
      misconceptions: ["margin-of-error", "bias-type"],
      calculator: "optional",
      params: { n, p, me, lo, hi, difficulty, claimOk },
    };
  },
  verify(q) {
    const pr = q.params as { n: number; p: number; lo: number; hi: number; me: number };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const me = q.answer.parts.find((x) => x.id === "me")!.answer;
    const lo = q.answer.parts.find((x) => x.id === "lo")!.answer;
    const hi = q.answer.parts.find((x) => x.id === "hi")!.answer;
    if (me.kind !== "numeric" || lo.kind !== "numeric" || hi.kind !== "numeric") return ["parts must be numeric"];
    const issues: string[] = [];
    const m = 100 / Math.sqrt(pr.n);
    if (Math.abs(me.value - m) > 1e-9) issues.push("me mismatch");
    if (Math.abs(lo.value - (pr.p - m)) > 1e-9 || Math.abs(hi.value - (pr.p + m)) > 1e-9) issues.push("interval mismatch");
    return issues;
  },
};

export type { AnswerSpec };
