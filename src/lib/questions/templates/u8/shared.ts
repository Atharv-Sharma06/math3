/**
 * Helpers shared by the Unit 8 (Statistical Sampling) templates.
 */
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption } from "../../types";
import type { MisconceptionId } from "../../misconceptions";

export interface Opt {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

const IDS = ["a", "b", "c", "d", "e", "f", "g"];

/** Build a shuffled single-answer choice spec. Returns the spec and the correct option's label. */
export function buildChoice(
  rng: Rng,
  correct: Opt,
  wrong: Opt[],
): { answer: Extract<AnswerSpec, { kind: "choice" }>; correctLabel: string } {
  const all = rng.shuffle([{ ...correct, ok: true }, ...wrong.map((w) => ({ ...w, ok: false }))]);
  let correctId = "a";
  const options: ChoiceOption[] = all.map((o, i) => {
    const id = IDS[i]!;
    if (o.ok) correctId = id;
    return { id, label: o.label, misconception: o.ok ? undefined : o.misconception, feedback: o.ok ? undefined : o.feedback };
  });
  return { answer: { kind: "choice", options, correct: correctId, display: correct.label }, correctLabel: correct.label };
}

/** Multi-select spec. */
export function buildMulti(rng: Rng, correct: Opt[], wrong: Opt[]): Extract<AnswerSpec, { kind: "multi" }> {
  const all = rng.shuffle([...correct.map((c) => ({ ...c, ok: true })), ...wrong.map((w) => ({ ...w, ok: false }))]);
  const ids: string[] = [];
  const options: ChoiceOption[] = all.map((o, i) => {
    const id = IDS[i]!;
    if (o.ok) ids.push(id);
    return { id, label: o.label, misconception: o.ok ? undefined : o.misconception, feedback: o.ok ? undefined : o.feedback };
  });
  return { kind: "multi", options, correct: ids, display: correct.map((c) => c.label).join("; ") };
}

/** Pick `k` items distinct from `avoid`. */
export function pickOthers<T>(rng: Rng, items: readonly T[], avoid: readonly T[], k: number): T[] {
  return rng.sample(
    items.filter((x) => !avoid.includes(x)),
    k,
  );
}

/** Round to one decimal, avoiding float noise. */
export function r1(x: number): number {
  return Math.round(x * 10 + 1e-9 * Math.sign(x)) / 10;
}

/** Round to `p` decimals. */
export function rp(x: number, p: number): number {
  const f = 10 ** p;
  return Math.round(x * f + 1e-9 * Math.sign(x)) / f;
}

/** Thousands separators for integers, with LaTeX-safe commas in prose. */
export function commas(n: number): string {
  return n.toLocaleString("en-US");
}

export function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Population scenarios used across skills. */
export interface Ctx {
  whole: string; // "all students at Hillcrest High School"
  noun: string; // "students"
  trait: string; // "ride the bus to school"
  traitNoun: string; // "students who ride the bus"
  cluster: string; // "homerooms"
  stratum: string; // "grade levels"
  lo: number;
  hi: number;
}

export const CONTEXTS: Ctx[] = [
  { whole: "all students at Hillcrest High School", noun: "students", trait: "ride the bus to school", traitNoun: "students who ride the bus", cluster: "homerooms", stratum: "grade levels", lo: 900, hi: 2400 },
  { whole: "all employees of Brightwater Manufacturing", noun: "employees", trait: "support a four-day work week", traitNoun: "employees who support a four-day work week", cluster: "departments", stratum: "job levels", lo: 600, hi: 3000 },
  { whole: "all registered voters in Granville County", noun: "voters", trait: "favor a new library bond", traitNoun: "voters who favor the library bond", cluster: "precincts", stratum: "age groups", lo: 20000, hi: 90000 },
  { whole: "all households in the town of Maple Grove", noun: "households", trait: "recycle every week", traitNoun: "households that recycle weekly", cluster: "neighborhoods", stratum: "income brackets", lo: 4000, hi: 15000 },
  { whole: "all members of Summit Fitness gyms", noun: "members", trait: "prefer morning workouts", traitNoun: "members who prefer morning workouts", cluster: "gym locations", stratum: "membership levels", lo: 3000, hi: 12000 },
  { whole: "all nurses in the Piedmont Health system", noun: "nurses", trait: "work at least one night shift per week", traitNoun: "nurses who work night shifts", cluster: "hospitals", stratum: "departments", lo: 1500, hi: 6000 },
  { whole: "all customers of Bean Counter Cafes", noun: "customers", trait: "usually order an iced drink", traitNoun: "customers who usually order iced drinks", cluster: "cafe locations", stratum: "age groups", lo: 8000, hi: 40000 },
  { whole: "all residents of Riverton Heights", noun: "residents", trait: "own a bicycle", traitNoun: "residents who own a bicycle", cluster: "city blocks", stratum: "zip codes", lo: 5000, hi: 30000 },
];

/** A random N within the context range rounded to a nice hundred/thousand. */
export function popSize(rng: Rng, c: Ctx): number {
  const step = c.hi >= 10000 ? 500 : 50;
  return rng.int(Math.ceil(c.lo / step), Math.floor(c.hi / step)) * step;
}

/** Plain label → safe LaTeX \text{...} for answerDisplay (strips inline math, escapes specials). */
export function txt(label: string): string {
  const s = label
    .replace(/\$([^$]*)\$/g, (_m, inner: string) => inner.replace(/\\hat\{p\}/g, "p-hat").replace(/\\[a-zA-Z]+/g, "").replace(/[{}^_]/g, ""))
    .replace(/\*\*/g, "")
    .replace(/\\/g, "");
  return `\\text{${s.replace(/([%&#_{}$])/g, "\\$1")}}`;
}
