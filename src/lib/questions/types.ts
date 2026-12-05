/**
 * Core contracts of the procedural question engine.
 *
 * A QuestionTemplate deterministically turns (seed, difficulty) into a fully
 * specified Question: prompt, optional diagram, a machine-checkable answer
 * spec, progressive hints, a step-by-step solution and likely misconceptions.
 * The answer is always COMPUTED from the same parameters that build the
 * prompt — never generated independently.
 */
import type { Rng } from "@/lib/math/rng";
import type { UnitId } from "@/lib/curriculum/types";
import type { MisconceptionId } from "./misconceptions";

/* ------------------------------------------------------------------ */
/* Difficulty                                                          */
/* ------------------------------------------------------------------ */

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export const DIFFICULTY_LEVELS: readonly { level: Difficulty; id: string; label: string; description: string }[] = [
  { level: 1, id: "foundational", label: "Foundational", description: "One idea at a time with friendly numbers." },
  { level: 2, id: "standard", label: "Standard", description: "Typical class and homework problems." },
  { level: 3, id: "honors", label: "Honors", description: "Multi-step problems at Honors depth." },
  { level: 4, id: "advanced", label: "Advanced", description: "Less familiar setups, more steps, trickier numbers." },
  { level: 5, id: "exam", label: "Exam challenge", description: "Test-style problems that combine ideas." },
];

export function difficultyLabel(d: Difficulty): string {
  return DIFFICULTY_LEVELS.find((x) => x.level === d)?.label ?? `Level ${d}`;
}

/* ------------------------------------------------------------------ */
/* Rich text                                                           */
/* ------------------------------------------------------------------ */

/**
 * Markdown-lite text rendered by <MathText>:
 *  - inline math `$...$`, display math `$$...$$` (KaTeX)
 *  - **bold**, *italic*, `code`
 *  - blank line = new paragraph; lines starting "- " = bullets; "1. " = numbered
 * Escape a literal dollar sign as `\$`.
 */
export type RichText = string;

/* ------------------------------------------------------------------ */
/* Answers                                                             */
/* ------------------------------------------------------------------ */

export interface ChoiceOption {
  id: string;
  label: RichText;
  /** If a student picks this wrong option, which misconception does it reveal? */
  misconception?: MisconceptionId;
  /** Targeted feedback shown when this option is chosen. */
  feedback?: RichText;
}

export interface IntervalPart {
  /** Use -Infinity / Infinity for unbounded ends. */
  lo: number;
  hi: number;
  loClosed: boolean;
  hiClosed: boolean;
}

export interface ComplexValue {
  re: number;
  im: number;
}

export type ExpressionForm =
  | "any"
  /** No products of sums, no powers of sums (e.g. x^2 + 5x + 6). */
  | "expanded"
  /** Top level is a product/power of factors (constant multiples allowed). */
  | "factored"
  /** Exactly one logarithm call (condensing). */
  | "single-log"
  /** Every log argument is a single symbol or number (expanding). */
  | "expanded-log"
  /** Square-root arguments are square-free integers and no radical in a denominator. */
  | "simplified-radical";

export type AnswerSpec =
  | {
      kind: "numeric";
      /** The exact value (as a JS number). */
      value: number;
      /** Plain-text exact form, e.g. "5/6", "2*sqrt(3)", "3pi/4" (shown in feedback). */
      exact?: string;
      /** LaTeX of the answer for display, e.g. "\\frac{5}{6}". */
      display?: string;
      /** Absolute tolerance accepted for decimal input. */
      tolerance?: number;
      /** Rounding instruction: "Round to `places` decimal places". Accepts ±half a unit in that place. */
      places?: number;
      /** Reject decimal approximations of irrational / repeating values (ask for exact form). */
      requireExact?: boolean;
      /** Fractions must be in lowest terms. */
      lowestTerms?: boolean;
      /** "%" → the value is a percent; "$" etc. are stripped. Display-only otherwise. */
      unit?: string;
      form?: ExpressionForm;
    }
  | {
      kind: "expression";
      /** Canonical answer in plain math syntax over `variables`, e.g. "(x-3)/2". */
      expr: string;
      variables: string[];
      display?: string;
      form?: ExpressionForm;
      /** Sampling window for the equivalence test. Default [-5, 5]. */
      sample?: { min: number; max: number };
      /**
       * x-values where the expected answer must be DEFINED. Used to require
       * cancelled (simplified) rational expressions: an unsimplified answer is 0/0 there.
       */
      mustBeDefinedAt?: number[];
      /** Accept "y = ..." / "f^-1(x) = ..." prefixes with these labels. */
      labels?: string[];
    }
  | {
      kind: "equation";
      /**
       * Implicit equation "lhs = rhs" (e.g. a circle or standard-form line).
       * Equivalent iff (student lhs - rhs) is a non-zero constant multiple of (lhs - rhs).
       */
      lhs: string;
      rhs: string;
      variables: string[];
      display?: string;
      /** Require leading coefficient multiple to be exactly 1 (e.g. standard circle form). */
      requireSameScale?: boolean;
      sample?: { min: number; max: number };
    }
  | {
      kind: "set";
      /** Unordered solution set. Empty array = "no solution". */
      values: (number | ComplexValue)[];
      exact?: string[];
      display?: string;
      tolerance?: number;
      places?: number;
      requireExact?: boolean;
    }
  | {
      kind: "interval";
      /** Union of intervals; empty = no solution. A single point x=a is [a, a]. */
      parts: IntervalPart[];
      display?: string;
      /** Which notation the student must use. Default "any". */
      notation?: "interval" | "inequality" | "any";
      variable?: string;
    }
  | { kind: "point"; x: number; y: number; display?: string; tolerance?: number; requireExact?: boolean }
  | { kind: "points"; points: { x: number; y: number }[]; ordered?: boolean; display?: string; tolerance?: number }
  | { kind: "choice"; options: ChoiceOption[]; correct: string; display?: string }
  | { kind: "multi"; options: ChoiceOption[]; correct: string[]; display?: string }
  | {
      kind: "match";
      /** Items to be matched (left) with targets (right). */
      left: ChoiceOption[];
      right: ChoiceOption[];
      /** leftId -> rightId */
      pairs: Record<string, string>;
      display?: string;
    }
  | {
      kind: "plot";
      /** Student clicks points on a grid. */
      grid: { xMin: number; xMax: number; yMin: number; yMax: number; step?: number };
      /** "points": place exactly these points (unordered). "on-curve": place `count` distinct points on f. */
      mode: "points" | "on-curve";
      points?: { x: number; y: number }[];
      /** For on-curve: expression in x. */
      expr?: string;
      count?: number;
      display?: string;
    }
  | { kind: "text"; accept: string[]; display?: string; caseSensitive?: boolean }
  | {
      kind: "composite";
      parts: { id: string; label: RichText; answer: Exclude<AnswerSpec, { kind: "composite" }>; inputHint?: string }[];
      display?: string;
    };

export type AnswerKind = AnswerSpec["kind"];

/** What the student submitted. */
export type Response =
  | { kind: "text"; value: string }
  | { kind: "choice"; value: string }
  | { kind: "multi"; value: string[] }
  | { kind: "match"; value: Record<string, string> }
  | { kind: "plot"; value: { x: number; y: number }[] }
  | { kind: "composite"; value: Record<string, Response> };

export interface ValidationResult {
  correct: boolean;
  /** 0..1, for composite / multi-select partial credit. */
  score: number;
  /** Could not understand the input (does not count as an attempt in practice mode). */
  parseError?: string;
  /** Equivalent value but the required form was not met (e.g. not simplified). */
  formIssue?: string;
  /** How the engine interpreted the input (LaTeX). */
  interpreted?: string;
  /** Misconception revealed by matching a known wrong answer. */
  misconception?: MisconceptionId;
  feedback?: RichText;
  parts?: Record<string, ValidationResult>;
}

/** A known wrong answer that reveals a specific misconception. */
export interface Distractor {
  /** Plain-text wrong answer in the same format the student would type (or an option id). */
  value: string;
  misconception: MisconceptionId;
  feedback: RichText;
}

/* ------------------------------------------------------------------ */
/* Diagrams (serializable, rendered by <Diagram>)                       */
/* ------------------------------------------------------------------ */

export type Tone = "default" | "accent" | "muted" | "success" | "danger" | "warning" | "secondary";

export type GraphCurve =
  | {
      kind: "fn";
      /** Plain math expression in x, e.g. "2*(x-1)^2 - 3". */
      expr: string;
      domain?: [number, number];
      tone?: Tone;
      dashed?: boolean;
      label?: string;
      /** Draw endpoint dots for a restricted domain: true = closed, false = open. */
      endpoints?: { left?: boolean; right?: boolean };
    }
  | {
      kind: "piecewise";
      pieces: { expr: string; domain: [number, number]; leftClosed?: boolean; rightClosed?: boolean }[];
      tone?: Tone;
      label?: string;
    }
  | { kind: "parametric"; x: string; y: string; t: [number, number]; tone?: Tone; dashed?: boolean; label?: string }
  | { kind: "segment"; from: [number, number]; to: [number, number]; tone?: Tone; dashed?: boolean; arrow?: boolean }
  | { kind: "polyline"; points: [number, number][]; tone?: Tone; dashed?: boolean; closed?: boolean };

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
  open?: boolean;
  tone?: Tone;
}

export type Diagram =
  | {
      type: "graph";
      x: [number, number];
      y: [number, number];
      curves?: GraphCurve[];
      points?: GraphPoint[];
      /** Vertical (x = a) and horizontal (y = b) dashed asymptotes / reference lines. */
      vlines?: { x: number; tone?: Tone; label?: string }[];
      hlines?: { y: number; tone?: Tone; label?: string }[];
      /** Grid spacing; default 1. */
      step?: number;
      /** Axis labels. */
      xLabel?: string;
      yLabel?: string;
      /** Label tick marks in multiples of π/2 etc. */
      xTicks?: "pi" | "default";
      caption?: RichText;
    }
  | {
      type: "geometry";
      /** Coordinates in an abstract viewBox [0,w]×[0,h], y DOWN. */
      width: number;
      height: number;
      elements: GeoElement[];
      caption?: RichText;
    }
  | { type: "table"; headers: RichText[]; rows: RichText[][]; caption?: RichText }
  | {
      type: "number-line";
      min: number;
      max: number;
      step?: number;
      /** Shaded pieces of the line. */
      parts: IntervalPart[];
      caption?: RichText;
    }
  | { type: "mapping"; domain: string[]; range: string[]; arrows: [number, number][]; caption?: RichText }
  | {
      type: "solid";
      solid: "rect-prism" | "tri-prism" | "cylinder" | "cone" | "square-pyramid" | "rect-pyramid" | "sphere" | "hemisphere";
      /** Labels drawn on the figure, e.g. { r: "4 cm", h: "10 cm", l: "?" }. */
      labels: Record<string, string>;
      caption?: RichText;
    }
  | {
      type: "unit-circle";
      angleDeg?: number;
      showPoint?: boolean;
      showReference?: boolean;
      /** Print the terminal point's coordinates (off by default — they are often the answer). */
      showCoordinates?: boolean;
      caption?: RichText;
    }
  | {
      type: "stat";
      chart: "dot" | "histogram" | "box" | "scatter" | "bar";
      data: number[] | [number, number][] | { label: string; value: number }[];
      xLabel?: string;
      yLabel?: string;
      caption?: RichText;
    }
  | {
      type: "synthetic";
      divisor: string;
      top: string[];
      middle: string[];
      bottom: string[];
      /** Hide some cells (show "?") when the question asks for them. */
      hidden?: { row: "middle" | "bottom"; index: number }[];
      caption?: RichText;
    };

export type GeoElement =
  | { kind: "point"; at: [number, number]; label?: string; labelOffset?: [number, number]; tone?: Tone; hollow?: boolean }
  | { kind: "segment"; from: [number, number]; to: [number, number]; tone?: Tone; dashed?: boolean; label?: string; ticks?: number }
  | { kind: "ray"; from: [number, number]; through: [number, number]; tone?: Tone; label?: string }
  | { kind: "line"; through: [[number, number], [number, number]]; tone?: Tone; dashed?: boolean }
  | { kind: "circle"; center: [number, number]; r: number; tone?: Tone; dashed?: boolean; fill?: boolean }
  | { kind: "arc"; center: [number, number]; r: number; startDeg: number; endDeg: number; tone?: Tone; label?: string; width?: number }
  | { kind: "sector"; center: [number, number]; r: number; startDeg: number; endDeg: number; tone?: Tone }
  | { kind: "polygon"; points: [number, number][]; tone?: Tone; fill?: boolean; dashed?: boolean }
  | { kind: "angle"; vertex: [number, number]; from: [number, number]; to: [number, number]; label?: string; right?: boolean; tone?: Tone }
  | { kind: "label"; at: [number, number]; text: string; tone?: Tone; size?: "sm" | "md" | "lg" };

/* ------------------------------------------------------------------ */
/* Questions & templates                                               */
/* ------------------------------------------------------------------ */

export interface SolutionStep {
  /** What we do in this step (plain language first). */
  text: RichText;
  /** Optional display math for the step. */
  math?: string;
}

export type CalculatorPolicy = "none" | "optional" | "required";

/** Everything a template's generate() returns. */
export interface QuestionBody {
  prompt: RichText;
  diagram?: Diagram;
  answer: AnswerSpec;
  /** LaTeX of the correct answer (shown after answering). */
  answerDisplay: string;
  /** Progressive hints: nudge → method → nearly there. At least 2. */
  hints: RichText[];
  /** Step-by-step worked solution using the generated values. At least 2 steps. */
  solution: SolutionStep[];
  /** Known wrong answers → misconceptions. */
  distractors?: Distractor[];
  /** Misconceptions this item is designed to surface (for diagnosis even without a distractor match). */
  misconceptions?: MisconceptionId[];
  /** Short helper under the input box, e.g. "Enter an interval like (-2, 5]". */
  inputHint?: string;
  calculator?: CalculatorPolicy;
  /** Generated parameters (used by verification tests and "similar question"). */
  params?: Record<string, unknown>;
}

export interface Question extends QuestionBody {
  /** `${templateId}#${difficulty}#${seed}` — fully reproducible. */
  id: string;
  templateId: string;
  skillId: string;
  unitId: UnitId | "f";
  difficulty: Difficulty;
  seed: number;
  title: string;
  calculator: CalculatorPolicy;
}

export type QuestionFormat =
  | "multiple-choice"
  | "multiple-select"
  | "numeric"
  | "fraction"
  | "expression"
  | "radical"
  | "interval"
  | "equation"
  | "graph-interpretation"
  | "graph-plot"
  | "matching"
  | "geometry"
  | "word-problem"
  | "set"
  | "point"
  | "complex";

export interface GenContext {
  rng: Rng;
  difficulty: Difficulty;
}

export interface QuestionTemplate {
  /** Globally unique, e.g. "u1.inverse-algebraic.linear". Prefix = skill id. */
  id: string;
  skillId: string;
  title: string;
  /** Supported difficulty levels (generate() must handle every one listed). */
  difficulties: readonly Difficulty[];
  formats: readonly QuestionFormat[];
  calculator?: CalculatorPolicy;
  /** Average seconds a prepared student needs (used for exam timing). */
  seconds?: number;
  generate(ctx: GenContext): QuestionBody;
  /**
   * Independent re-derivation used by the test-suite: return a list of
   * problems (empty = consistent). Should recompute the answer from `params`
   * using a different method than generate() where possible.
   */
  verify?(q: Question): string[];
}
