import type { Diagram, RichText } from "@/lib/questions/types";
import type { SkillGroup } from "@/lib/curriculum/types";

export type CardType =
  | "formula"
  | "definition"
  | "concept"
  | "unit-circle"
  | "graph"
  | "mistake"
  | "strategy"
  | "geometry";

export interface Flashcard {
  id: string;
  type: CardType;
  unitId: SkillGroup;
  skillIds: string[];
  /** Prompt side: ask for RETRIEVAL of meaning, not a recognizable string. */
  front: RichText;
  frontDiagram?: Diagram;
  back: RichText;
  backDiagram?: Diagram;
  /** Optional "why it works" line shown after grading. */
  why?: RichText;
  source: "builtin" | "formula" | "mistake" | "custom";
  tags?: string[];
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  cardIds: string[];
}

export const CARD_TYPES: readonly CardType[] = ["formula", "definition", "concept", "unit-circle", "graph", "mistake", "strategy", "geometry"];

export const CARD_TYPE_LABELS: Record<CardType, string> = {
  formula: "Formula",
  definition: "Definition",
  concept: "Concept",
  "unit-circle": "Unit circle",
  graph: "Graph",
  mistake: "Mistake",
  strategy: "Strategy",
  geometry: "Geometry",
};

/** Default cap on brand-new cards introduced per local day. */
export const DEFAULT_NEW_PER_DAY = 20;
