import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u8-d1-data-collection-sampling";
import { content as dataAnalysis } from "./u8-data-analysis";
import { content as d2 } from "./u8-d2-margin-of-error";
import { content as d3 } from "./u8-d3-simulations";
import { content as d4 } from "./u8-d4-reading-articles";
import { content as d5 } from "./u8-d5-review";

/** Lesson content for u8, in Mr. Gloade's order. */
export const LESSONS: LessonContent[] = [d1, dataAnalysis, d2, d3, d4, d5];
