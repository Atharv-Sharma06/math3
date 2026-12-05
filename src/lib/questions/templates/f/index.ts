import type { QuestionTemplate } from "../../types";
import { FROM_U1 } from "./from-u1";
import { FROM_U2 } from "./from-u2";
import { FROM_U4 } from "./from-u4";
import { FROM_GUIDE } from "./from-guide";

/** Foundation (prerequisite) templates, owned by the unit that most needs them. */
export const TEMPLATES: QuestionTemplate[] = [...FROM_U1, ...FROM_U2, ...FROM_U4, ...FROM_GUIDE];
