import type { QuestionTemplate } from "../../types";
import { CENTRAL_INSCRIBED, ARCS_CHORDS, TANGENT } from "./circles-basic";
import { ANGLES } from "./angles";
import { QUADS_CLASSIFY, PAR_PROPS, PAR_PROOFS } from "./quadrilaterals";
import { TRIANGLE_PROOFS } from "./triangles";
import { DENSITY } from "./density";
import { SEGMENTS, ARC_LENGTH, SECTOR_AREA } from "./segments";
import { CONCURRENCY_IDENTIFY, CONCURRENCY_PROPERTIES } from "./concurrency";

/** Question templates for u5 (Circles and Triangles), in skill order. */
export const TEMPLATES: QuestionTemplate[] = [...CONCURRENCY_IDENTIFY, ...CONCURRENCY_PROPERTIES, ...CENTRAL_INSCRIBED, ...ARCS_CHORDS, ...TANGENT, ...ANGLES, ...SEGMENTS, ...ARC_LENGTH, ...SECTOR_AREA, ...QUADS_CLASSIFY, ...PAR_PROPS, ...PAR_PROOFS, ...TRIANGLE_PROOFS, ...DENSITY];
