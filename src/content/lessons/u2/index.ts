import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u2-d1-poly-operations";
import { content as d2 } from "./u2-d2-poly-features";
import { content as d3 } from "./u2-d3-graphing-polynomials";
import { content as d4 } from "./u2-d4-writing-polynomials";
import { content as quizReview } from "./u2-quiz-review";
import { content as d5 } from "./u2-d5-building-polynomials";
import { content as d6 } from "./u2-d6-writing-practice";
import { content as d7 } from "./u2-d7-long-synthetic-division";
import { content as d8 } from "./u2-d8-finding-zeroes";
import { content as d9 } from "./u2-d9-review";

/** Lesson content for u2, in Mr. Gloade's teaching order. */
export const LESSONS: LessonContent[] = [d1, d2, d3, d4, quizReview, d5, d6, d7, d8, d9];
