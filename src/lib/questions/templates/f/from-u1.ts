import type { QuestionTemplate } from "../../types";
import { INTEGER_SIGNS } from "./integer-signs";
import { DISTRIBUTE_COMBINE } from "./distribute-combine";
import { FRACTIONS } from "./fractions";
import { SOLVE_LINEAR } from "./solve-linear";

/**
 * Foundation (prerequisite) templates owned by Unit 1:
 * f.integer-signs, f.distribute-combine, f.fractions and f.solve-linear.
 */
export const FROM_U1: QuestionTemplate[] = [...INTEGER_SIGNS, ...DISTRIBUTE_COMBINE, ...FRACTIONS, ...SOLVE_LINEAR];
