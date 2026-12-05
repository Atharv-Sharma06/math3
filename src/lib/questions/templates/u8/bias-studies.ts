/**
 * u8.bias, u8.study-types and u8.experiment-design
 */
import type { QuestionTemplate } from "../../types";
import { buildChoice, buildMulti, CONTEXTS, commas, txt, type Opt } from "./shared";

/* ------------------------------------------------------------------ */
/* u8.bias.identify                                                    */
/* ------------------------------------------------------------------ */

type Bias = "under" | "nonresp" | "voluntary" | "leading" | "social";

const BIAS_LABEL: Record<Bias, string> = {
  under: "Undercoverage",
  nonresp: "Nonresponse bias",
  voluntary: "Voluntary response bias",
  leading: "Leading question (wording bias)",
  social: "Social desirability bias",
};

const BIAS_WHY: Record<Bias, string> = {
  under: "Some members of the population have no chance of being selected, so part of the population is left out.",
  nonresp: "Many people who were chosen did not respond, and they may differ from the people who did.",
  voluntary: "People chose themselves to respond, and people with strong opinions are the most likely to volunteer.",
  leading: "The wording of the question pushes respondents toward a particular answer.",
  social: "Respondents may give the answer they think is acceptable instead of the truthful one.",
};

const BIAS_HINT: Record<Bias, string> = {
  under: "Ask: is there a group that could never have been chosen?",
  nonresp: "Ask: were people chosen but then failed to answer?",
  voluntary: "Ask: did people choose themselves to take part?",
  leading: "Ask: does the wording suggest which answer is expected?",
  social: "Ask: would people be tempted to answer in a way that makes them look good?",
};

function biasScenario(rng: import("@/lib/math/rng").Rng, b: Bias): string {
  const N = rng.pick([300, 400, 500, 600, 800, 1000, 1200]);
  const r = rng.pick([12, 15, 18, 22, 25, 28]);
  const n = rng.pick([85, 120, 140, 175, 210, 250]);
  const variants: Record<Bias, string[]> = {
    under: [
      "A county health department wants to know what percent of all adults in the county have a primary-care doctor. Staff call only the numbers listed in the phone book, which contains landline numbers only.",
      "A principal wants to know how all students feel about a new daily schedule, so she surveys only the students enrolled in honors classes.",
      "A city planner wants to know how all residents feel about public transit. She interviews people at train stations, so residents who never ride transit are never interviewed.",
    ],
    nonresp: [
      `A researcher mails a long paper survey to ${N} randomly chosen households. Only ${r}% of the households mail it back, and the researcher analyzes only those responses.`,
      `A polling firm randomly selects ${N} voters and phones each one. Many never answer or hang up, and the firm reports results from only the people who talked.`,
      "A company emails a workplace-satisfaction survey to a random sample of its employees. Fewer than a third reply, and the report uses only those replies.",
    ],
    voluntary: [
      `A radio station asks listeners to call in and vote on whether the town should build a new stadium. The ${n} listeners who call in make up the sample.`,
      `A news website posts a poll under an article asking, "Should cell phones be banned in schools?" The results are based on the ${n} readers who clicked an answer.`,
      "A restaurant leaves comment cards at the exit and averages the ratings from the customers who choose to fill one out.",
    ],
    leading: [
      "A survey asks students: \"Don't you agree that our wonderful teachers deserve a raise?\"",
      "A poll asks residents: \"Given the terrible traffic downtown, do you support building the new parking garage?\"",
      "A survey asks: \"How much do you enjoy the delicious new cafeteria lunches?\"",
    ],
    social: [
      "A teacher stands at the front of the room and asks students to raise a hand if they have ever copied someone's homework.",
      "A researcher interviews people in person and asks how often they drive faster than the speed limit.",
      "A principal personally asks each randomly chosen student whether they have ever skipped class.",
    ],
  };
  return rng.pick(variants[b]);
}

const BIAS_ALL: Bias[] = ["under", "nonresp", "voluntary", "leading", "social"];

export const biasIdentify: QuestionTemplate = {
  id: "u8.bias.identify",
  skillId: "u8.bias",
  title: "Identify the source of bias",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const bias = rng.pick(BIAS_ALL);
    const scenario = biasScenario(rng, bias);
    const others = rng.shuffle(BIAS_ALL.filter((b) => b !== bias));
    // look-alike pairs get priority so wrong options are plausible
    const twin: Record<Bias, Bias> = { under: "nonresp", nonresp: "voluntary", voluntary: "nonresp", leading: "social", social: "leading" };
    const ordered = [twin[bias], ...others.filter((b) => b !== twin[bias])];
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    let steps: { text: string; math?: string }[];
    let display: string;
    const hints = [BIAS_HINT[bias], "Compare how the people were chosen and how they were asked with each type of bias."];

    if (difficulty <= 3) {
      const k = difficulty === 1 ? 2 : difficulty === 2 ? 3 : 4;
      prompt = `${scenario}\n\nWhich source of bias is most likely present?`;
      correct = { label: BIAS_LABEL[bias] };
      wrong = ordered.slice(0, k).map((b) => ({
        label: BIAS_LABEL[b],
        misconception: "bias-type" as const,
        feedback:
          (b === "voluntary" && bias === "nonresp") || (b === "nonresp" && bias === "voluntary")
            ? "Nonresponse: people were CHOSEN but did not answer. Voluntary response: people CHOSE THEMSELVES to take part."
            : `That bias happens when: ${BIAS_WHY[b].charAt(0).toLowerCase()}${BIAS_WHY[b].slice(1)} That is not what is going on here.`,
      }));
      display = txt(BIAS_LABEL[bias]);
      steps = [
        { text: `Look at how people were chosen and how the question was asked: ${scenario}` },
        { text: BIAS_WHY[bias] },
        { text: `This is **${BIAS_LABEL[bias].toLowerCase()}**.` },
      ];
    } else if (difficulty === 4) {
      prompt = `${scenario}\n\nWhich statement best explains how this survey is biased?`;
      correct = { label: BIAS_WHY[bias] };
      wrong = ordered.slice(0, 3).map((b) => ({
        label: BIAS_WHY[b],
        misconception: "bias-type" as const,
        feedback: `That describes ${BIAS_LABEL[b].toLowerCase()}, which is not the problem here.`,
      }));
      display = txt(`${BIAS_LABEL[bias]}: ${BIAS_WHY[bias]}`);
      steps = [
        { text: "Name the bias, then explain why it would make the sample unrepresentative." },
        { text: `The bias is **${BIAS_LABEL[bias].toLowerCase()}**.` },
        { text: BIAS_WHY[bias] },
      ];
    } else {
      const big = rng.pick([10, 20, 50]);
      prompt = `${scenario}\n\nTo improve the study, the researcher decides to use the **same method** but collect ${big} times as many responses. Which statement is correct?`;
      correct = { label: "The bias remains: a larger sample from a flawed method is still biased." };
      wrong = [
        { label: "The bias disappears because a very large sample is representative.", misconception: "bias-type", feedback: "Sample size controls random variation, not bias. A flawed method stays flawed no matter how large the sample is." },
        { label: `The bias shrinks to about 1/${big} of its size.`, misconception: "margin-of-error", feedback: "Margin of error shrinks as n grows, but bias does not. The error from a flawed method is systematic." },
        { label: "The bias is replaced by random error, which is always acceptable.", misconception: "bias-type", feedback: "The systematic error from the flawed method is still there; more data just estimates the wrong value more precisely." },
      ];
      display = txt(correct.label);
      steps = [
        { text: `The problem here is **${BIAS_LABEL[bias].toLowerCase()}**. ${BIAS_WHY[bias]}` },
        { text: `Collecting ${big} times as many responses in the same way repeats the same flaw ${big} times as often.` },
        { text: "A bigger sample reduces random sampling variability (margin of error), but it cannot repair a biased method. Only a better design (random selection, neutral wording, follow-up on nonresponse) can." },
      ];
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return { prompt, answer, answerDisplay: display, hints, solution: steps, misconceptions: ["bias-type"], calculator: "none", params: { bias, difficulty } };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { bias: Bias; difficulty: number };
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const expected = p.difficulty <= 3 ? BIAS_LABEL[p.bias] : p.difficulty === 4 ? BIAS_WHY[p.bias] : "The bias remains: a larger sample from a flawed method is still biased.";
    return opt.label === expected ? [] : ["wrong correct option"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.bias.statements (multi-select)                                   */
/* ------------------------------------------------------------------ */

const TRUE_STATEMENTS: Opt[] = [
  { label: "A larger sample collected with the same biased method is still biased." },
  { label: "Random selection helps avoid selection bias, but it does not fix a badly worded question." },
  { label: "In a voluntary response sample, people with strong opinions are the most likely to respond." },
  { label: "Nonresponse bias can occur even when the people were chosen at random." },
  { label: "Undercoverage happens when some members of the population have no chance of being selected." },
  { label: "A question that suggests the preferred answer produces response (wording) bias." },
];
const FALSE_STATEMENTS: Opt[] = [
  { label: "Taking a very large sample always removes bias.", misconception: "bias-type", feedback: "A large sample reduces random variation, not bias from a flawed method." },
  { label: "A voluntary response sample is random because the people chose themselves.", misconception: "sampling-method", feedback: "Self-selection is the opposite of random selection." },
  { label: "If a survey uses a random sample, it cannot have nonresponse bias.", misconception: "bias-type", feedback: "People chosen at random can still refuse or fail to answer." },
  { label: "Nonresponse bias means that people chose themselves to take part in the survey.", misconception: "bias-type", feedback: "That describes voluntary response bias. Nonresponse is about chosen people who do not answer." },
  { label: "The margin of error measures how much bias a survey has.", misconception: "margin-of-error", feedback: "Margin of error describes random sampling variability only. It says nothing about bias." },
  { label: "A convenience sample of at least 30 people is unbiased.", misconception: "bias-type", feedback: "Convenience samples are biased regardless of size; 30 only matters for some statistical conditions." },
];

export const biasStatements: QuestionTemplate = {
  id: "u8.bias.statements",
  skillId: "u8.bias",
  title: "True statements about bias",
  difficulties: [3, 4, 5],
  formats: ["multiple-select", "word-problem"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const n = rng.pick([85, 120, 150, 200, 320, 500]);
    const nTrue = difficulty === 3 ? 2 : 3;
    const nFalse = difficulty === 5 ? 3 : 2;
    const t = rng.sample(TRUE_STATEMENTS, nTrue);
    const f = rng.sample(FALSE_STATEMENTS, nFalse);
    const answer = buildMulti(rng, t, f);
    const letters = answer.options.filter((o) => answer.correct.includes(o.id));
    return {
      prompt: `A polling group surveys ${n} of ${c.whole}. A student reviewing their report makes several claims about bias in surveys.\n\nSelect **all** of the statements below that are true.`,
      answer,
      answerDisplay: `\\text{${letters.length} true statements}`,
      hints: ["Test each statement separately. Ask whether it describes how people are chosen, who responds, or how the question is worded.", "Remember: sample size affects random variation (margin of error), not bias."],
      solution: [
        { text: "Check each statement against the definitions of the types of bias." },
        { text: `The true statements are:\n${t.map((s) => `- ${s.label}`).join("\n")}` },
        { text: `The false ones are:\n${f.map((s) => `- ${s.label} (${s.feedback})`).join("\n")}` },
      ],
      misconceptions: ["bias-type", "margin-of-error"],
      calculator: "none",
      params: { nTrue, nFalse, correctLabels: t.map((s) => s.label) },
    };
  },
  verify(q) {
    if (q.answer.kind !== "multi") return ["expected multi"];
    const p = q.params as { nTrue: number; nFalse: number; correctLabels: string[] };
    const labels = q.answer.options.filter((o) => (q.answer as { correct: string[] }).correct.includes(o.id)).map((o) => o.label);
    return labels.length === p.nTrue && labels.every((l) => TRUE_STATEMENTS.some((t) => t.label === l)) && q.answer.options.length === p.nTrue + p.nFalse ? [] : ["multi mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.study-types                                                      */
/* ------------------------------------------------------------------ */

type Study = "survey" | "observational" | "experiment";
const STUDY_LABEL: Record<Study, string> = { survey: "Survey", observational: "Observational study", experiment: "Experiment" };

function studyText(rng: import("@/lib/math/rng").Rng, s: Study, avoidIdx?: number): { text: string; idx: number } {
  const n = rng.pick([40, 60, 80, 120, 150, 200, 240, 300]);
  const lists: Record<Study, string[]> = {
    survey: [
      `A polling firm asks ${n} randomly selected voters which candidate they plan to support.`,
      `A cafeteria manager gives ${n} students a questionnaire about which lunch items they prefer.`,
      `A researcher interviews ${n} adults by phone about how many hours they sleep each night.`,
    ],
    observational: [
      `Researchers study the medical records of ${n} adults, comparing heart-disease rates between those who already exercise regularly and those who do not. No one is told what to do.`,
      `A biologist counts the birds that visit ${n} backyards over one month, without changing anything about the yards.`,
      `A researcher compares the grades of ${n} students who chose to join the school band with ${n} who did not join.`,
    ],
    experiment: [
      `Researchers randomly assign ${n} volunteers to take either a new allergy medicine or a placebo pill, then compare symptoms after four weeks.`,
      `A teacher randomly assigns half of her ${n} students to study with flash cards and half to study with practice quizzes, then compares test scores.`,
      `An agronomist randomly assigns ${n} identical plots of land to receive fertilizer A or fertilizer B and compares crop yields.`,
    ],
  };
  const choices = lists[s].map((t, i) => ({ t, i })).filter((x) => x.i !== avoidIdx);
  const pick = rng.pick(choices);
  return { text: pick.t, idx: pick.i };
}

const STUDY_WHY: Record<Study, string> = {
  survey: "Researchers ask a sample of people questions and record their answers.",
  observational: "Researchers only watch and record what already happens. They do not impose any treatment.",
  experiment: "Researchers impose a treatment on the subjects and compare the results.",
};

export const studyClassify: QuestionTemplate = {
  id: "u8.study-types.classify",
  skillId: "u8.study-types",
  title: "Classify the study",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const type = rng.pick(["survey", "observational", "experiment"] as Study[]);
    const { text, idx } = studyText(rng, type);
    const others = (["survey", "observational", "experiment"] as Study[]).filter((s) => s !== type);
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    let display: string;
    const causal = (s: Study) => (s === "experiment" ? "can" : "cannot");
    if (difficulty <= 2) {
      prompt = `${text}\n\nWhat type of study is this?`;
      correct = { label: STUDY_LABEL[type] };
      wrong = others.map((o) => ({
        label: STUDY_LABEL[o],
        misconception: o === "experiment" ? ("causation-claim" as const) : ("concept-misread" as const),
        feedback: `That would be: ${STUDY_WHY[o].charAt(0).toLowerCase()}${STUDY_WHY[o].slice(1)}`,
      }));
      display = txt(STUDY_LABEL[type]);
    } else if (difficulty === 3) {
      prompt = `${text}\n\nWhich statement correctly identifies the type of study and whether it can show that one variable **causes** a change in another?`;
      correct = { label: `${STUDY_LABEL[type]}; it ${causal(type)} show cause and effect.` };
      wrong = [
        { label: `${STUDY_LABEL[type]}; it ${causal(type) === "can" ? "cannot" : "can"} show cause and effect.`, misconception: "causation-claim", feedback: causal(type) === "can" ? "Because a treatment is randomly assigned, an experiment can support cause and effect." : "Without an imposed, randomly assigned treatment, this design cannot show cause and effect." },
        ...others.map((o) => ({ label: `${STUDY_LABEL[o]}; it ${causal(o)} show cause and effect.`, misconception: "concept-misread" as const, feedback: "Check what the researchers actually did: asked, watched, or imposed a treatment." })),
      ].slice(0, 3) as Opt[];
      display = txt(correct.label);
    } else {
      prompt = `${text}\n\nWhich statement best justifies the classification of this study as ${type === "observational" ? "an observational study" : type === "experiment" ? "an experiment" : "a survey"}?`;
      correct = { label: STUDY_WHY[type] };
      wrong = others.map((o) => ({
        label: STUDY_WHY[o],
        misconception: o === "experiment" ? ("causation-claim" as const) : ("concept-misread" as const),
        feedback: "That describes a different kind of study. Reread what the researchers actually did.",
      }));
      wrong.push({ label: "Researchers compared two groups, so it must be an experiment.", misconception: "causation-claim", feedback: "Comparing groups does not make a study an experiment; observational studies compare groups too. An experiment must impose the treatment." });
      display = txt(STUDY_WHY[type]);
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      answer,
      answerDisplay: display,
      hints: ["Ask what the researchers did: ask questions, watch what already happens, or impose a treatment?", "Only an experiment has researchers assigning the treatment."],
      solution: [
        { text: "Decide what the researchers did to collect data." },
        { text: STUDY_WHY[type] },
        { text: `So this is ${type === "survey" ? "a" : type === "experiment" ? "an" : "an"} **${STUDY_LABEL[type].toLowerCase()}**${difficulty === 3 ? `, and it ${causal(type)} show cause and effect.` : "."}` },
      ],
      misconceptions: ["causation-claim"],
      calculator: "none",
      params: { type, idx, difficulty },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { type: Study; difficulty: number };
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const exp = p.difficulty <= 2 ? STUDY_LABEL[p.type] : p.difficulty === 3 ? `${STUDY_LABEL[p.type]}; it ${p.type === "experiment" ? "can" : "cannot"} show cause and effect.` : STUDY_WHY[p.type];
    return opt.label === exp ? [] : ["wrong correct option"];
  },
};

export const studyMatch: QuestionTemplate = {
  id: "u8.study-types.match",
  skillId: "u8.study-types",
  title: "Match studies to their type",
  difficulties: [2, 3, 4],
  formats: ["matching", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const count = difficulty === 2 ? 3 : difficulty === 3 ? 4 : 5;
    const types: Study[] = rng.shuffle(["survey", "observational", "experiment"] as Study[]);
    const seq: Study[] = [...types];
    while (seq.length < count) seq.push(rng.pick(["survey", "observational", "experiment"] as Study[]));
    const used: Record<string, number[]> = { survey: [], observational: [], experiment: [] };
    const items: { type: Study; text: string }[] = [];
    for (const t of rng.shuffle(seq)) {
      // pick a variant not yet used for this type
      let guard = 0;
      let r = studyText(rng, t);
      while (used[t]!.includes(r.idx) && guard++ < 20) r = studyText(rng, t);
      used[t]!.push(r.idx);
      items.push({ type: t, text: r.text });
    }
    const L = "ABCDE";
    const left = items.map((_, i) => ({ id: `s${i}`, label: `Study ${L[i]}` }));
    const right = (["survey", "observational", "experiment"] as Study[]).map((t) => ({ id: t, label: STUDY_LABEL[t] }));
    const pairs: Record<string, string> = {};
    items.forEach((it, i) => (pairs[`s${i}`] = it.type));
    return {
      prompt: `Match each study to its type.\n\n${items.map((it, i) => `- **Study ${L[i]}.** ${it.text}`).join("\n")}`,
      answer: { kind: "match", left, right, pairs, display: items.map((it, i) => `${L[i]}: ${STUDY_LABEL[it.type]}`).join("; ") },
      answerDisplay: `\\text{${items.map((it, i) => `${L[i]} = ${STUDY_LABEL[it.type]}`).join(", ")}}`,
      hints: ["Survey: researchers ask questions. Observational: researchers watch and record, with no treatment. Experiment: researchers impose a treatment.", "Look for the words 'randomly assigns' or 'told to'. They signal an experiment."],
      solution: items.map((it, i) => ({ text: `Study ${L[i]}: ${STUDY_WHY[it.type]} It is ${it.type === "experiment" ? "an" : it.type === "observational" ? "an" : "a"} ${STUDY_LABEL[it.type].toLowerCase()}.` })),
      misconceptions: ["causation-claim", "concept-misread"],
      calculator: "none",
      params: { types: items.map((i) => i.type) },
    };
  },
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const p = q.params as { types: Study[] };
    return p.types.every((t, i) => (q.answer as { pairs: Record<string, string> }).pairs[`s${i}`] === t) ? [] : ["pairs mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.experiment-design                                                */
/* ------------------------------------------------------------------ */

interface Topic {
  treat: string;
  outcome: string;
  subj: string;
  placebo: string;
  /** True when the control group's treatment is a look-alike (sham) that human subjects cannot tell apart, so blinding and the placebo effect make sense. */
  sham: boolean;
}
const TOPICS: Topic[] = [
  { treat: "a bedtime-routine app", outcome: "hours of sleep per night", subj: "teenagers", placebo: "a plain calendar app with no sleep features", sham: true },
  { treat: "a new tutoring program", outcome: "end-of-unit test scores", subj: "students", placebo: "the usual study hall with no tutoring", sham: false },
  { treat: "a new fertilizer", outcome: "plant height after six weeks", subj: "tomato plants", placebo: "plain water in the same amount", sham: false },
  { treat: "a new cold remedy", outcome: "number of days of symptoms", subj: "adults", placebo: "an identical-looking sugar pill", sham: true },
  { treat: "lightweight running shoes", outcome: "time in a one-mile run", subj: "runners", placebo: "standard shoes of the same appearance", sham: true },
];

export const experimentComponents: QuestionTemplate = {
  id: "u8.experiment-design.components",
  skillId: "u8.experiment-design",
  title: "Parts of an experiment",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    type Q = "treatment" | "response" | "control" | "random" | "blind" | "placebo";
    const kinds: Q[] = difficulty === 1 ? ["treatment", "response"] : difficulty === 2 ? ["control", "random"] : ["blind", "placebo", "random"];
    const kind = rng.pick(kinds);
    // Blinding and the placebo effect only make sense when human subjects cannot tell the control from the treatment.
    const t = rng.pick(kind === "blind" || kind === "placebo" ? TOPICS.filter((x) => x.sham) : TOPICS);
    const n = rng.pick([40, 60, 80, 100, 120, 200]);
    const setup = `Researchers want to know whether ${t.treat} affects ${t.outcome}. They randomly divide ${n} ${t.subj} into two equal groups. One group uses ${t.treat}. The other group gets ${t.placebo}. Then the two groups are compared on ${t.outcome}.`;
    let ask: string;
    let correct: Opt;
    let wrong: Opt[];
    let why: string;
    const half = n / 2;
    if (kind === "treatment") {
      ask = "What is the **treatment** (explanatory variable) in this experiment?";
      correct = { label: `Whether the ${t.subj} use ${t.treat}` };
      wrong = [
        { label: `The ${t.outcome}`, misconception: "concept-misread", feedback: "That is the response variable: what is measured after the treatment." },
        { label: `The ${n} ${t.subj}`, misconception: "concept-misread", feedback: "Those are the subjects, not the treatment." },
        { label: `The random division into two groups`, misconception: "concept-misread", feedback: "Random assignment is part of the design. The treatment is what is deliberately imposed on one group." },
      ];
      why = `The treatment is the condition the researchers impose: here, using ${t.treat}.`;
    } else if (kind === "response") {
      ask = "What is the **response variable** in this experiment?";
      correct = { label: `The ${t.outcome}` };
      wrong = [
        { label: `Whether the ${t.subj} use ${t.treat}`, misconception: "concept-misread", feedback: "That is the treatment (explanatory variable). The response is what is measured afterward." },
        { label: `The number of ${t.subj} in each group, ${half}`, misconception: "concept-misread", feedback: "That is the group size, not a measured outcome." },
        { label: `${cap1(t.placebo)}`, misconception: "concept-misread", feedback: "That is what the control group receives, not what is measured." },
      ];
      why = `The response variable is what the researchers measure to see the effect: ${t.outcome}.`;
    } else if (kind === "control") {
      ask = "Which group is the **control group**?";
      correct = { label: `The ${half} ${t.subj} who get ${t.placebo}` };
      wrong = [
        { label: `The ${half} ${t.subj} who use ${t.treat}`, misconception: "concept-misread", feedback: "That group receives the treatment. The control group is the comparison group." },
        { label: `All ${n} ${t.subj} together`, misconception: "concept-misread", feedback: "The control group is only the comparison group, not everyone." },
        { label: `The researchers who record the results`, misconception: "concept-misread", feedback: "The control group is made up of subjects." },
      ];
      why = `The control group receives no real treatment (here, ${t.placebo}), giving a baseline to compare with.`;
    } else if (kind === "random") {
      ask = "Why are the subjects **randomly assigned** to the two groups?";
      correct = { label: "To make the groups similar on average, so that differences can be attributed to the treatment" };
      wrong = [
        { label: `To make sure the ${n} ${t.subj} are representative of the whole population`, misconception: "sampling-method", feedback: "That is the job of random SAMPLING. Random assignment is about making the two groups comparable." },
        { label: "To make sure every subject receives the treatment", misconception: "concept-misread", feedback: "Only one group receives the treatment; the other is the comparison group." },
        { label: "To remove the margin of error from the results", misconception: "margin-of-error", feedback: "Random assignment does not eliminate natural variability." },
      ];
      why = "Randomly assigning subjects spreads other differences (age, ability, motivation) evenly across the groups, so they are not the explanation for any difference in the response.";
    } else if (kind === "blind") {
      ask = `Suppose neither the ${t.subj} nor the staff who measure ${t.outcome} know which group each subject is in. This is called a...`;
      correct = { label: "Double-blind design" };
      wrong = [
        { label: "Single-blind design", misconception: "concept-misread", feedback: "Single-blind means only one side (usually the subjects) is kept unaware. Here both subjects and evaluators are unaware." },
        { label: "Replication", misconception: "concept-misread", feedback: "Replication means using enough subjects (or repeating the study), not hiding group membership." },
        { label: "Voluntary response", misconception: "sampling-method", feedback: "That is a way people end up in a sample. It is unrelated to hiding group membership." },
      ];
      why = "When both subjects and the people measuring the outcome are unaware of who is in which group, the experiment is double-blind. This prevents expectations from influencing results.";
    } else {
      ask = `Some ${t.subj} in the control group improve just because they believe they are getting a real treatment. What is this effect called?`;
      correct = { label: "The placebo effect" };
      wrong = [
        { label: "Nonresponse bias", misconception: "bias-type", feedback: "Nonresponse is about chosen people who do not answer a survey." },
        { label: "Confounding", misconception: "concept-misread", feedback: "Confounding is when another variable is mixed up with the treatment. Here the improvement comes from belief itself." },
        { label: "Undercoverage", misconception: "bias-type", feedback: "Undercoverage is when part of the population cannot be selected." },
      ];
      why = "Improvement caused by believing one is being treated is the placebo effect, which is why experiments need a control group that gets a placebo.";
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt: `${setup}\n\n${ask}`,
      answer,
      answerDisplay: txt(correct.label),
      hints: ["Reread the setup and decide what the researchers changed, what they measured, and who is being compared.", "Treatment = what is imposed. Response = what is measured. Control = comparison group."],
      solution: [
        { text: "Identify the roles in the setup: the treatment is imposed, the response is measured, and the control group is the comparison." },
        { text: why },
        { text: `Answer: ${correct.label}.` },
      ],
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { kind, n, topic: t.treat },
    };
  },
  verify(q) {
    return q.answer.kind === "choice" ? [] : ["expected choice"];
  },
};

function cap1(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

type Flaw = "nocontrol" | "norandom" | "noblind" | "small" | "confound";
const FLAW_LABEL: Record<Flaw, string> = {
  nocontrol: "There is no control group to compare with.",
  norandom: "Subjects were not randomly assigned to the groups.",
  noblind: "The people who measure the results were not blinded.",
  small: "There are too few subjects (not enough replication).",
  confound: "A second difference between the groups is mixed up with the treatment (confounding).",
};
const FLAW_FIX: Record<Flaw, string> = {
  nocontrol: "Add a control group that receives a placebo or no treatment, and compare the two groups.",
  norandom: "Use random assignment to place subjects into the groups.",
  noblind: "Have the results measured by evaluators who do not know which group each subject is in.",
  small: "Use many more subjects in each group.",
  confound: "Treat both groups identically in every way except the treatment (same time, place and conditions).",
};

export const experimentFlaws: QuestionTemplate = {
  id: "u8.experiment-design.flaws",
  skillId: "u8.experiment-design",
  title: "Find the flaw in an experiment",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const t = rng.pick(TOPICS);
    const n = rng.pick([40, 60, 80, 100, 120, 200]);
    const tiny = rng.pick([6, 8, 10]);
    const flaw = rng.pick(["nocontrol", "norandom", "noblind", "small", "confound"] as Flaw[]);
    const text: Record<Flaw, string> = {
      nocontrol: `A researcher gives ${t.treat} to all ${n} ${t.subj} and measures ${t.outcome} afterward. Because the average result looks good, she concludes the treatment works.`,
      norandom: `A researcher lets each of ${n} ${t.subj} choose whether to use ${t.treat}. She then compares ${t.outcome} for those who chose it and those who did not.`,
      noblind: `A researcher randomly assigns ${n} ${t.subj} to use ${t.treat} or ${t.placebo}. The person who scores ${t.outcome} knows which group each subject is in, and strongly believes the treatment works.`,
      small: `A researcher randomly assigns only ${tiny} ${t.subj} (${tiny / 2} per group) to use ${t.treat} or ${t.placebo}, and then compares ${t.outcome} for the two groups.`,
      confound: `A researcher randomly assigns ${n} ${t.subj} to two groups. Everyone using ${t.treat} is measured in a quiet room in the morning, while everyone in the comparison group is measured in a noisy hallway at the end of the day.`,
    };
    const all: Flaw[] = ["nocontrol", "norandom", "noblind", "small", "confound"];
    const k = difficulty === 2 ? 2 : difficulty === 3 ? 3 : 4;
    const ordered = rng.shuffle(all.filter((f) => f !== flaw)).slice(0, k);
    const askFix = difficulty === 5;
    const lab = askFix ? FLAW_FIX : FLAW_LABEL;
    const { answer } = buildChoice(
      rng,
      { label: lab[flaw] },
      ordered.map((o) => ({
        label: lab[o],
        misconception: "causation-claim" as const,
        feedback: askFix ? "That would fix a different problem than the one in this design." : "That is not the main problem in this design. Check what the researcher actually did.",
      })),
    );
    return {
      prompt: `${text[flaw]}\n\n${askFix ? "Which change would best fix the main weakness of this design?" : "What is the main flaw in this experimental design?"}`,
      answer,
      answerDisplay: txt(lab[flaw]),
      hints: [
        "Check each feature: is there a comparison group, were subjects randomly assigned, were evaluators blinded, were there enough subjects, and were the groups treated alike apart from the treatment?",
        "Also look for a second difference between the groups besides the treatment.",
      ],
      solution: [
        { text: "Go through the features of a well-designed experiment: control group, random assignment, blinding, replication, and equal treatment apart from the one imposed." },
        { text: `The design fails here: ${FLAW_LABEL[flaw].toLowerCase()}` },
        { text: askFix ? `The best fix: ${FLAW_FIX[flaw].toLowerCase()}` : `So the main flaw is: ${FLAW_LABEL[flaw].toLowerCase()}` },
      ],
      misconceptions: ["causation-claim"],
      calculator: "none",
      params: { flaw, askFix, n },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { flaw: Flaw; askFix: boolean };
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    return opt.label === (p.askFix ? FLAW_FIX[p.flaw] : FLAW_LABEL[p.flaw]) ? [] : ["wrong correct option"];
  },
};

export { commas };
