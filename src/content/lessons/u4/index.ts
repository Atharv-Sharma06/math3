import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u4-d1-circles";
import { content as d2 } from "./u4-d2-surface-area-spheres";
import { content as d3 } from "./u4-d3-prisms-cylinders";
import { content as d4 } from "./u4-d4-pyramids-cones";
import { content as d5 } from "./u4-d5-geometric-formulas-polynomials";
import { content as d6 } from "./u4-d6-cross-sections";
import { content as d7 } from "./u4-d7-review";

/** Lesson content for u4, in teacher order. */
export const LESSONS: LessonContent[] = [d1, d2, d3, d4, d5, d6, d7];
