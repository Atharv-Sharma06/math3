/**
 * Exam presets. Every preset and every config title carries the unofficial
 * practice disclaimer.
 */
import { UNITS } from "@/lib/curriculum";
import { UNIT_IDS, type UnitId } from "@/lib/curriculum/types";
import type { ExamConfig, ExamKind } from "./types";

export const UNOFFICIAL_DISCLAIMER = "Unofficial practice — original questions, not affiliated with NCDPI";

/** Units the teacher's final review packet actually covers (no Unit 8 items). */
export const TEACHER_FINAL_UNITS: readonly UnitId[] = ["u1", "u2", "u3", "u4", "u5", "u6", "u7"];
export const MIDTERM_UNITS: readonly UnitId[] = ["u1", "u2", "u3"];

export const FINAL_SCOPE_NOTE =
  "Your study guide lists all eight units, so this practice final includes them by default. Mr. Gloade's final review packet emphasizes Units 1–7 and has no Unit 8 items; remove Unit 8 to match the packet.";

export const EOC_NOTE =
  "Modeled on the public NC Math 3 EOC test specification: 50 items, all calculator-active, mixed item types, about 3 hours (4 hours maximum). Domain weights follow the published ranges.";

export const EOC_DOMAIN_MAPPING_NOTE =
  "Domain mapping (ours): Algebra and Number & Quantity = foundations, Unit 1 equations/absolute value/systems, Unit 2 solving and division, Unit 3 solving, Unit 6 operations and equations. Functions = Unit 1 functions/inverses/transformations, Unit 2 and 6 graphs, Unit 3 models and graphs, Unit 7. Geometry = Units 4–5. Statistics = Unit 8.";

export function examTitle(base: string): string {
  return `${base} · ${UNOFFICIAL_DISCLAIMER}`;
}

export interface ExamPreset {
  id: string;
  kind: ExamKind;
  label: string;
  description: string;
  notes: string[];
  disclaimer: string;
  /** Config with a default seed; call `withSeed` for a fresh one. */
  config: ExamConfig;
}

export function withSeed(config: ExamConfig, seed: number): ExamConfig {
  return { ...config, seed };
}

export function unitPreset(unitId: UnitId, seed = 1): ExamPreset {
  const unit = UNITS.find((u) => u.id === unitId);
  if (!unit) throw new Error(`Unknown unit ${unitId}`);
  const label = `Unit ${unit.number} test: ${unit.shortTitle}`;
  return {
    id: `unit-${unitId}`,
    kind: "unit",
    label,
    description: `Every skill in Unit ${unit.number}, mixed difficulty.`,
    notes: [],
    disclaimer: UNOFFICIAL_DISCLAIMER,
    config: {
      kind: "unit",
      title: examTitle(label),
      unitIds: [unitId],
      questionCount: 20,
      difficulty: "mixed",
      timeLimitMin: 50,
      calculator: "allowed",
      seed,
    },
  };
}

export function midtermPreset(seed = 1, unitIds: readonly UnitId[] = MIDTERM_UNITS): ExamPreset {
  return {
    id: "midterm",
    kind: "midterm",
    label: "Midterm practice",
    description: "Units 1–3 (functions and inverses, polynomials, exponentials and logarithms).",
    notes: ["Mr. Gloade's midterm covers Units 1–3. You can change which units are included."],
    disclaimer: UNOFFICIAL_DISCLAIMER,
    config: {
      kind: "midterm",
      title: examTitle("Midterm practice"),
      unitIds: [...unitIds],
      questionCount: 40,
      difficulty: "mixed",
      timeLimitMin: 90,
      calculator: "allowed",
      seed,
    },
  };
}

export function finalPreset(seed = 1, unitIds: readonly UnitId[] = UNIT_IDS): ExamPreset {
  return {
    id: "final",
    kind: "final",
    label: "Final exam practice",
    description: "All eight units by default. Remove Unit 8 to match the teacher's review packet.",
    notes: [FINAL_SCOPE_NOTE],
    disclaimer: UNOFFICIAL_DISCLAIMER,
    config: {
      kind: "final",
      title: examTitle("Final exam practice"),
      unitIds: [...unitIds],
      questionCount: 60,
      difficulty: "mixed",
      timeLimitMin: 120,
      calculator: "allowed",
      seed,
    },
  };
}

export function eocPreset(seed = 1): ExamPreset {
  return {
    id: "eoc",
    kind: "eoc",
    label: "NC Math 3 EOC-style practice",
    description: "50 items weighted by the published domain ranges, calculator allowed, 180 minutes.",
    notes: [EOC_NOTE, EOC_DOMAIN_MAPPING_NOTE, "NCDPI allows up to 240 minutes; 180 is the estimate for most students."],
    disclaimer: UNOFFICIAL_DISCLAIMER,
    config: {
      kind: "eoc",
      title: examTitle("NC Math 3 EOC-style practice"),
      unitIds: [...UNIT_IDS],
      questionCount: 50,
      difficulty: "mixed",
      timeLimitMin: 180,
      calculator: "allowed",
      seed,
    },
  };
}

export function customPreset(seed = 1, overrides: Partial<ExamConfig> = {}): ExamPreset {
  const config: ExamConfig = {
    kind: "custom",
    title: examTitle("Custom practice exam"),
    unitIds: [...UNIT_IDS],
    questionCount: 25,
    difficulty: "mixed",
    timeLimitMin: 60,
    calculator: "allowed",
    seed,
    ...overrides,
  };
  return {
    id: "custom",
    kind: "custom",
    label: "Custom exam",
    description: "Pick units, length, difficulty, time and calculator policy.",
    notes: [],
    disclaimer: UNOFFICIAL_DISCLAIMER,
    config: { ...config, kind: "custom", title: overrides.title ?? config.title },
  };
}

/** All presets with default seeds, in display order. */
export function listPresets(seed = 1): ExamPreset[] {
  return [
    ...UNIT_IDS.map((u) => unitPreset(u, seed)),
    midtermPreset(seed),
    finalPreset(seed),
    eocPreset(seed),
    customPreset(seed),
  ];
}

export const PRESETS: ExamPreset[] = listPresets();

export function getPreset(id: string, seed = 1): ExamPreset | undefined {
  return listPresets(seed).find((p) => p.id === id);
}
