import type { QuestionTemplate } from "../../types";
import { LINEAR_FORMS } from "./linear-forms";
import { QUADRATIC_SOLVE, QUADRATIC_FEATURES } from "./quadratics";
import { FUNCTION_NOTATION, FUNCTION_TEST } from "./functions-a";
import { DOMAIN_RANGE, INTERVAL_NOTATION } from "./domain";
import { TRANSFORMATIONS, INVERSE_GRAPH } from "./transformations";
import { inverseLinear } from "./inverse-algebraic";
import { INVERSE_ALGEBRAIC_EXTRA, COMPOSITION, INVERSE_VERIFY } from "./inverses";
import { ABS_EQUATIONS, ABS_GRAPHS, ABS_INEQUALITIES } from "./absolute-value";
import { PIECEWISE_EVAL, PIECEWISE_GRAPH } from "./piecewise";
import { QUADRATIC_INEQUALITY } from "./quadratic-inequality";
import { FUNCTION_OPERATIONS } from "./function-operations";
import { SYSTEMS_SUBSTITUTION, SYSTEMS_GRAPHING, SYSTEMS_ELIMINATION } from "./systems";

/** Question templates for Unit 1, in skill order. */
export const TEMPLATES: QuestionTemplate[] = [
  ...LINEAR_FORMS,
  ...QUADRATIC_SOLVE,
  ...QUADRATIC_FEATURES,
  ...FUNCTION_NOTATION,
  ...FUNCTION_TEST,
  ...DOMAIN_RANGE,
  ...INTERVAL_NOTATION,
  ...TRANSFORMATIONS,
  ...INVERSE_GRAPH,
  inverseLinear,
  ...INVERSE_ALGEBRAIC_EXTRA,
  ...COMPOSITION,
  ...INVERSE_VERIFY,
  ...ABS_EQUATIONS,
  ...ABS_GRAPHS,
  ...ABS_INEQUALITIES,
  ...PIECEWISE_EVAL,
  ...PIECEWISE_GRAPH,
  ...SYSTEMS_SUBSTITUTION,
  ...SYSTEMS_GRAPHING,
  ...SYSTEMS_ELIMINATION,
  ...QUADRATIC_INEQUALITY,
  ...FUNCTION_OPERATIONS,
];
