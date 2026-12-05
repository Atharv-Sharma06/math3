import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u6-d1-simplify-multiply-divide";
import { content as d2 } from "./u6-d2-add-subtract";
import { content as d3 } from "./u6-d3-solve-rational";
import { content as d4 } from "./u6-d4-practice";
import { content as d5 } from "./u6-d5-work-problems";
import { content as d6 } from "./u6-d6-graphing-rational";
import { content as d7 } from "./u6-d7-review";

/** Lesson content for u6, in teacher order. */
export const LESSONS: LessonContent[] = [d1, d2, d3, d4, d5, d6, d7];
