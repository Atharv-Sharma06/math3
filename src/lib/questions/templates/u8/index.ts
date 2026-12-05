import type { QuestionTemplate } from "../../types";
import { populationIdentify, populationStatistic, samplingIdentify, samplingAllocation } from "./population-sampling";
import { biasIdentify, biasStatements, studyClassify, studyMatch, experimentComponents, experimentFlaws } from "./bias-studies";
import { dataSummary, dataChooseMeasure, dataEmpirical } from "./data-analysis";
import { marginEstimate, marginFormula, marginSampleSize, marginEffect, ciBuild, ciFormula, ciInterpret, ciDecision, ciConditions } from "./margin-ci";
import { simAssign, simDesign, simEstimate, simUnusual } from "./simulations";
import { ccScatter, ccLurking, ccConclusion, articlesHeadline, articlesPollReport } from "./correlation-articles";

/** Question templates for Unit 8 (Statistical Sampling), in skill order. */
export const TEMPLATES: QuestionTemplate[] = [
  populationIdentify,
  populationStatistic,
  samplingIdentify,
  samplingAllocation,
  biasIdentify,
  biasStatements,
  studyClassify,
  studyMatch,
  experimentComponents,
  experimentFlaws,
  dataSummary,
  dataChooseMeasure,
  dataEmpirical,
  marginEstimate,
  marginFormula,
  marginSampleSize,
  marginEffect,
  ciBuild,
  ciFormula,
  ciInterpret,
  ciDecision,
  ciConditions,
  simAssign,
  simDesign,
  simEstimate,
  simUnusual,
  ccScatter,
  ccLurking,
  ccConclusion,
  articlesHeadline,
  articlesPollReport,
];
