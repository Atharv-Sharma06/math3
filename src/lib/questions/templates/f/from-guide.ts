/**
 * Foundation templates for topics the student's study guide covers that the
 * app previously lacked: right-triangle trig and linear inequalities.
 */
import type { QuestionTemplate } from "../../types";
import { RIGHT_TRIANGLE_TRIG } from "./right-triangle-trig";
import { solveLinearInequality } from "./linear-inequality";

export const FROM_GUIDE: QuestionTemplate[] = [...RIGHT_TRIANGLE_TRIG, solveLinearInequality];
