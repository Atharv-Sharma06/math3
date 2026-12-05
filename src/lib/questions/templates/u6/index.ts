import type { QuestionTemplate } from "../../types";
import { domainExcluded, domainInterval, domainSelect } from "./domain";
import { simplifyCancel, simplifySpecial, simplifyValid } from "./simplify";
import { divide, multiply } from "./muldiv";
import { addLcd, addUnlike } from "./addsub";
import { extIdentify, extNoSolution, extReject, solveLinear, solveQuadratic } from "./equations";
import { workModel, workTogether, workTravel, workUnknown } from "./work";
import { classifyFactors, fromGraph, holePoint, vaSet } from "./holes";
import { haCompare, haMatch, haValue, slantDecide, slantEquation } from "./asymptotes";
import { graphFeatures, matchGraph, plotCurve, plotFeatures, plotIntercepts, xIntercepts, yIntercept } from "./graphing";
import { complexNested, complexSimplify } from "./complex";

/** Question templates for Unit 6 (rational expressions), in skill order. */
export const TEMPLATES: QuestionTemplate[] = [
  domainExcluded,
  domainInterval,
  domainSelect,
  simplifyCancel,
  simplifySpecial,
  simplifyValid,
  multiply,
  divide,
  addUnlike,
  addLcd,
  complexSimplify,
  complexNested,
  solveLinear,
  solveQuadratic,
  extNoSolution,
  extReject,
  extIdentify,
  workTogether,
  workUnknown,
  workTravel,
  workModel,
  vaSet,
  holePoint,
  classifyFactors,
  fromGraph,
  haCompare,
  haValue,
  haMatch,
  slantEquation,
  slantDecide,
  xIntercepts,
  yIntercept,
  plotIntercepts,
  matchGraph,
  graphFeatures,
  plotFeatures,
  plotCurve,
];
