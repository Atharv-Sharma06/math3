import type { QuestionTemplate } from "../../types";
import { TEMPLATES_CIRCLE_MEASURES } from "./circle-measures";
import { TEMPLATES_CIRCLE_EQUATION } from "./circle-equation";
import { TEMPLATES_CIRCLE_CONDITIONS } from "./circle-from-conditions";
import { TEMPLATES_CIRCLE_CS } from "./circle-complete-square";
import { TEMPLATES_SPHERE } from "./sphere";
import { TEMPLATES_PRISM_CYLINDER } from "./prism-cylinder";
import { TEMPLATES_SLANT } from "./slant-height";
import { TEMPLATES_PYRAMID_CONE } from "./pyramid-cone";
import { TEMPLATES_COMPOSITE } from "./composite-solids";
import { TEMPLATES_POLY } from "./poly-geometry";
import { TEMPLATES_CROSS } from "./cross-sections";

/** Question templates for Unit 4, in skill order. Each skill group lives in its own file. */
export const TEMPLATES: QuestionTemplate[] = [
  ...TEMPLATES_CIRCLE_MEASURES,
  ...TEMPLATES_CIRCLE_EQUATION,
  ...TEMPLATES_CIRCLE_CONDITIONS,
  ...TEMPLATES_CIRCLE_CS,
  ...TEMPLATES_SPHERE,
  ...TEMPLATES_PRISM_CYLINDER,
  ...TEMPLATES_SLANT,
  ...TEMPLATES_PYRAMID_CONE,
  ...TEMPLATES_COMPOSITE,
  ...TEMPLATES_POLY,
  ...TEMPLATES_CROSS,
];
