import type { QuestionTemplate } from "../../types";
import { ANGLE_TEMPLATES } from "./angles";
import { CIRCLE_TEMPLATES } from "./circle";
import { UNIT_CIRCLE_TEMPLATES } from "./unit-circle";
import { POINT_TEMPLATES } from "./point";
import { SINUSOID_TEMPLATES } from "./sinusoid";
import { APPLICATION_TEMPLATES } from "./applications";

export const TEMPLATES: QuestionTemplate[] = [...ANGLE_TEMPLATES, ...CIRCLE_TEMPLATES, ...UNIT_CIRCLE_TEMPLATES, ...POINT_TEMPLATES, ...SINUSOID_TEMPLATES, ...APPLICATION_TEMPLATES];
