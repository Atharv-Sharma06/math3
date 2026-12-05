/**
 * "Notes from scratch": one readable notes page per topic, written for a
 * student who is assumed to know no math beyond counting. Modeled on a
 * structured-notes site: headed sections, bullet points with the key words in
 * bold, comparison tables, a summary review table, and a video for every topic.
 *
 * RichText is markdown-lite with $inline$ / $$display$$ KaTeX (see MathText).
 */
import type { RichText } from "@/lib/questions/types";
import type { UnitId } from "@/lib/curriculum";
import type { LessonVisual } from "./types";

/** "f" is the "Math from zero" foundations unit that comes before Unit 1. */
export type NoteUnitId = "f" | UnitId;

/** A YouTube video from The Organic Chemistry Tutor, checked to be public, playable and embeddable. */
export interface NoteVideo {
  /** The 11-character YouTube video id. */
  youtubeId: string;
  /** The video's exact YouTube title. */
  title: string;
  /** Length in seconds. */
  seconds: number;
  /** One or two plain sentences: what the video covers and how it lines up with these notes. */
  why: RichText;
  /** Start here (seconds) when only part of a long video is about this topic. */
  start?: number;
}

export interface EquationSymbol {
  /** The symbol as LaTeX, e.g. "P", "\\dfrac{r}{n}", "e". */
  symbol: string;
  /** What it stands for, in plain words (units if any). */
  meaning: RichText;
}

export type NoteBlock =
  /** A paragraph (RichText; may contain "- " bullet lists). */
  | { type: "text"; text: RichText }
  /** Bullet or numbered list. An item can carry indented sub-points. */
  | { type: "list"; ordered?: boolean; items: (RichText | { text: RichText; sub: RichText[] })[] }
  /** A key word, defined the first time it is used. */
  | { type: "term"; term: string; meaning: RichText; example?: RichText }
  /**
   * An equation or formula with every symbol explained. These are also gathered
   * into the "Every equation on this page" sheet at the end of the notes.
   */
  | {
      type: "equation";
      /** Short name, e.g. "Slope formula". */
      name: string;
      latex: string;
      /** The equation read out loud in plain English. */
      inWords: RichText;
      symbols: EquationSymbol[];
      /** When to use it (and any condition, such as $x>0$). */
      use?: RichText;
      /** A tiny numeric example of plugging in. */
      example?: RichText;
      /** Matching entry in the Formula Library, when there is one. */
      formulaId?: string;
    }
  /** A fully worked example; every step says what is done and why. */
  | { type: "example"; title: string; problem: RichText; steps: { text: RichText; math?: string }[]; answer: RichText }
  | { type: "table"; headers: string[]; rows: RichText[][]; caption?: RichText }
  | { type: "callout"; tone: "remember" | "tip" | "warning" | "why"; text: RichText }
  /** A static diagram or one of the interactive math-lab visuals. */
  | { type: "visual"; visual: LessonVisual }
  /** Quick self-check: the answer stays hidden until the student reveals it. */
  | { type: "try"; prompt: RichText; answer: RichText; hint?: RichText };

export interface NoteSubsection {
  /** kebab-case, unique within the note. */
  id: string;
  title: string;
  blocks: NoteBlock[];
}

export interface NoteSection {
  /** kebab-case, unique within the note. */
  id: string;
  title: string;
  blocks: NoteBlock[];
  subsections?: NoteSubsection[];
}

export interface TopicNotes {
  /** The lesson id for course topics; "f-…" for foundations. */
  id: string;
  unitId: NoteUnitId;
  title: string;
  /** One line under the title, e.g. "How to undo a function." */
  subtitle: RichText;
  /** The whole topic in two or three plain sentences. */
  bigIdea: RichText;
  /** Notes to read first (note ids). */
  before: string[];
  /** 1 to 3 videos; the first is the main one. */
  videos: NoteVideo[];
  sections: NoteSection[];
  /** Summary review table at the end of the notes. */
  summary: { headers: string[]; rows: RichText[][]; caption?: RichText };
  /** Practice question templates for this topic (optional). */
  practice?: string[];
}
