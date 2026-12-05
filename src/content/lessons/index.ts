import type { LessonContent } from "@/lib/content/types";
import { LESSONS as U1 } from "./u1";
import { LESSONS as U2 } from "./u2";
import { LESSONS as U3 } from "./u3";
import { LESSONS as U4 } from "./u4";
import { LESSONS as U5 } from "./u5";
import { LESSONS as U6 } from "./u6";
import { LESSONS as U7 } from "./u7";
import { LESSONS as U8 } from "./u8";

export const LESSON_CONTENT: LessonContent[] = [...U1, ...U2, ...U3, ...U4, ...U5, ...U6, ...U7, ...U8];

const byId = new Map(LESSON_CONTENT.map((c) => [c.lessonId, c]));

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return byId.get(lessonId);
}
