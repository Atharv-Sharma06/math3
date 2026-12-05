import type { QuestionTemplate } from "../../types";
import { OPS } from "./poly-operations";
import { CLASSIFY } from "./poly-classify";
import { END_BEHAVIOR } from "./end-behavior";
import { ZEROS } from "./zeros-multiplicity";
import { POLY_GRAPH } from "./poly-graph";
import { SOLVE_FOR_A, WRITE_FROM_ROOTS, BUILD_FROM_GRAPH } from "./write-polynomials";
import { EXTREMA } from "./extrema-intervals";
import { COMPLEX_SOLUTIONS, COMPLEX_CONJUGATES } from "./complex";
import { SPECIAL_FACTORING, FIND_ALL_ZEROS } from "./factoring-zeros";
import { LONG_DIVISION, SYNTHETIC, REMAINDER_FACTOR, RATIONAL_ROOT } from "./division";

/** Question templates for Unit 2 (Polynomials), in skill order. */
export const TEMPLATES: QuestionTemplate[] = [
  ...OPS,
  ...CLASSIFY,
  ...END_BEHAVIOR,
  ...ZEROS,
  ...POLY_GRAPH,
  ...SOLVE_FOR_A,
  ...EXTREMA,
  ...WRITE_FROM_ROOTS,
  ...COMPLEX_SOLUTIONS,
  ...COMPLEX_CONJUGATES,
  ...BUILD_FROM_GRAPH,
  ...LONG_DIVISION,
  ...SYNTHETIC,
  ...REMAINDER_FACTOR,
  ...RATIONAL_ROOT,
  ...SPECIAL_FACTORING,
  ...FIND_ALL_ZEROS,
];
