import type { LessonContent } from "@/lib/content/types";
import { content as d1 } from "./u7-d1-arc-measure-length-sector-area";
import { content as d2 } from "./u7-d2-unit-circle";
import { content as ferris } from "./u7-ferris-wheel";
import { content as d3 } from "./u7-d3-graphing-sine-cosine";
import { content as apps } from "./u7-trig-applications";

/** Lesson content for u7, in teacher order. */
export const LESSONS: LessonContent[] = [d1, d2, ferris, d3, apps];
