import type { QuestionTemplate } from "../../types";
import { EXPONENT_RULES } from "./exponent-rules";
import { FACTORING_BASICS } from "./factoring-basics";
import { RADICALS } from "./radicals";

/** Foundation templates owned by the Polynomials unit (exponents, factoring, radicals). */
export const FROM_U2: QuestionTemplate[] = [...EXPONENT_RULES, ...FACTORING_BASICS, ...RADICALS];
