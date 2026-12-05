import type { Flashcard } from "@/lib/flashcards/types";
import { CARDS as U1 } from "./u1";
import { CARDS as U2 } from "./u2";
import { CARDS as U3 } from "./u3";
import { CARDS as U4 } from "./u4";
import { CARDS as U5 } from "./u5";
import { CARDS as U6 } from "./u6";
import { CARDS as U7 } from "./u7";
import { CARDS as U8 } from "./u8";

/** Built-in cards. Formula cards are derived from the formula library at runtime (see lib/flashcards). */
export const BUILTIN_CARDS: Flashcard[] = [...U1, ...U2, ...U3, ...U4, ...U5, ...U6, ...U7, ...U8];
