import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u5-d1-points-of-concurrency";
import { content as d2 } from "./u5-d2-angles-in-circles";
import { content as d3 } from "./u5-d3-angles-and-arcs";
import { content as d4 } from "./u5-d4-segments-in-circles";
import { content as d5 } from "./u5-d5-arc-length-sector-area";
import { content as d6 } from "./u5-d6-classifying-quadrilaterals";
import { content as d7 } from "./u5-d7-properties-of-parallelograms";
import { content as d8 } from "./u5-d8-parallelogram-proofs";
import { content as d9 } from "./u5-d9-density";
import { content as d10 } from "./u5-d10-review";

/** Lesson content for u5, one file per lesson, in teacher order. */
export const LESSONS: LessonContent[] = [d1, d2, d3, d4, d5, d6, d7, d8, d9, d10];
