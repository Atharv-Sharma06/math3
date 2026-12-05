import type { AnswerSpec, QuestionTemplate } from "../../types";
import { checkAnswer } from "../../validate/validate";
import { convertChooseForm, convertMatch, convertMissingValue } from "./convert";
import { evaluateBetween, evaluateCalc, evaluateExact } from "./evaluate";
import { inverseCancel, inverseDomainRange, inverseOfExp, inverseOfLog } from "./inverse";
import { changeChain, changeChooseForm, changeEvaluate } from "./change-of-base";
import { solveExpExists, solveExpIsolate, solveExpSquared, solveExpUnlike } from "./solve-exp";
import { likeIdentifyBase, likeLogSame, likeRewriteBase, likeSameBase } from "./like-bases";
import { solveLogExtraneous, solveLogNatural, solveLogQuadratic, solveLogSingle, solveLogVariableBase } from "./solve-log";
import { compoundAmount, compoundIdentify, compoundTime, compoundUnknown } from "./compound";
import { continuousAmount, continuousChooseModel, continuousTime, continuousTwoPoint } from "./continuous";
import { growthEvaluate, growthReadModel, growthWriteModel } from "./growth";
import { appsMultiStep, appsPh, appsRichter, appsSetUp, appsTimeToTarget } from "./applications";
import { expFeatures, expGraphToEquation, expPlot, expTransformations } from "./exp-graphs";
import { asymptoteOfLog, domainOfLog, domainTestValues } from "./log-domain";
import { logGraphToEquation, logInversePoint, logKeyPoints, logTrueStatements } from "./log-graphs";
import { classifyTable } from "./classify-table";
import { propertiesCondense, propertiesExpand, propertiesTrueFalse } from "./properties";

const RAW: QuestionTemplate[] = [
  convertChooseForm,
  convertMatch,
  convertMissingValue,
  evaluateExact,
  evaluateCalc,
  evaluateBetween,
  inverseOfExp,
  inverseOfLog,
  inverseDomainRange,
  inverseCancel,
  propertiesExpand,
  propertiesCondense,
  propertiesTrueFalse,
  changeChooseForm,
  changeEvaluate,
  changeChain,
  solveExpIsolate,
  solveExpSquared,
  solveExpExists,
  solveExpUnlike,
  likeIdentifyBase,
  likeSameBase,
  likeRewriteBase,
  likeLogSame,
  solveLogSingle,
  solveLogExtraneous,
  solveLogVariableBase,
  solveLogQuadratic,
  solveLogNatural,
  compoundIdentify,
  compoundAmount,
  compoundTime,
  compoundUnknown,
  continuousChooseModel,
  continuousAmount,
  continuousTime,
  continuousTwoPoint,
  growthReadModel,
  growthWriteModel,
  growthEvaluate,
  appsSetUp,
  appsTimeToTarget,
  appsPh,
  appsRichter,
  appsMultiStep,
  expGraphToEquation,
  expTransformations,
  expPlot,
  expFeatures,
  domainOfLog,
  asymptoteOfLog,
  domainTestValues,
  logInversePoint,
  logKeyPoints,
  logGraphToEquation,
  logTrueStatements,
  classifyTable,
];

/**
 * A numeric answer rounded to `places` decimals is also accepted when the
 * student types the rounded value as a whole number (e.g. "16" for 16.003 at
 * 2 places), so a correctly rounded integer is never marked wrong.
 */
function withRoundedIntegerTolerance(spec: AnswerSpec): AnswerSpec {
  if (spec.kind === "numeric" && spec.places !== undefined && spec.tolerance === undefined) {
    return { ...spec, tolerance: 0.5 * 10 ** -spec.places };
  }
  if (spec.kind === "composite") {
    return { ...spec, parts: spec.parts.map((p) => ({ ...p, answer: withRoundedIntegerTolerance(p.answer) as typeof p.answer })) };
  }
  return spec;
}

function wrap(t: QuestionTemplate): QuestionTemplate {
  return {
    ...t,
    generate(ctx) {
      const body = t.generate(ctx);
      const answer = withRoundedIntegerTolerance(body.answer);
      // The extra tolerance can make a (whole-number) distractor correct: drop any such distractor.
      const distractors = body.distractors?.filter((d) => !checkAnswer(answer, { kind: "text", value: d.value }).correct);
      return { ...body, answer, distractors };
    },
  };
}

/** Question templates for Unit 3 (exponential & logarithmic functions), in skill order. */
export const TEMPLATES: QuestionTemplate[] = RAW.map(wrap);
