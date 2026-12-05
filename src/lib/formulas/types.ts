import type { RichText } from "@/lib/questions/types";
import type { SkillGroup } from "@/lib/curriculum/types";

export interface Formula {
  /** Stable id, e.g. "u4.cone-volume". */
  id: string;
  name: string;
  unitId: SkillGroup;
  skillIds: string[];
  /** Display LaTeX. */
  latex: string;
  /** Every variable/symbol defined. */
  variables: { symbol: string; meaning: string }[];
  whenToUse: RichText;
  /** Required conditions / restrictions (e.g. "b > 0, b ≠ 1"). */
  conditions?: RichText;
  example: { problem: RichText; solution: RichText };
  mistakes: RichText[];
  /** Related formula ids. */
  related: string[];
  tags: string[];
  /** Not in the teacher's materials (NC standard supplement). */
  supplemental?: boolean;
}
