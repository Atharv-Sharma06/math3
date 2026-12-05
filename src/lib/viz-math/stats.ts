/**
 * Statistics helpers: descriptive stats, chart binning, a synthetic school
 * population with sampling methods, margin-of-error / confidence-interval
 * simulation, and random-assignment vs self-selection. All randomness goes
 * through the seeded Rng so results are reproducible.
 */
import { createRng, hashString, type Rng } from "@/lib/math/rng";

/* ------------------------------------------------------------------ */
/* Descriptive                                                         */
/* ------------------------------------------------------------------ */

export const mean = (xs: readonly number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);

/** Sample standard deviation (n − 1). */
export function sd(xs: readonly number[]): number {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1));
}

export function median(sorted: readonly number[]): number {
  const n = sorted.length;
  if (n === 0) return NaN;
  const mid = Math.floor(n / 2);
  return n % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

export interface FiveNumber {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  iqr: number;
  lowFence: number;
  highFence: number;
  /** Whisker ends: most extreme data inside the 1.5·IQR fences. */
  lowWhisker: number;
  highWhisker: number;
  outliers: number[];
}

/** Five-number summary using the median-of-halves method (median excluded from halves when n is odd). */
export function fiveNumber(data: readonly number[]): FiveNumber | null {
  const xs = data.filter(Number.isFinite).slice().sort((a, b) => a - b);
  const n = xs.length;
  if (n === 0) return null;
  const half = Math.floor(n / 2);
  const lower = xs.slice(0, half);
  const upper = xs.slice(n % 2 ? half + 1 : half);
  const q1 = lower.length ? median(lower) : xs[0]!;
  const q3 = upper.length ? median(upper) : xs[n - 1]!;
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const inside = xs.filter((v) => v >= lowFence && v <= highFence);
  return {
    min: xs[0]!,
    q1,
    median: median(xs),
    q3,
    max: xs[n - 1]!,
    iqr,
    lowFence,
    highFence,
    lowWhisker: inside[0] ?? xs[0]!,
    highWhisker: inside[inside.length - 1] ?? xs[n - 1]!,
    outliers: xs.filter((v) => v < lowFence || v > highFence),
  };
}

/** A "nice" step (1, 2, 2.5, 5 × 10^k) at least `raw`. */
export function niceStep(raw: number): number {
  if (!(raw > 0) || !Number.isFinite(raw)) return 1;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const m = raw / pow;
  const nice = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
  return nice * pow;
}

/** Round-number tick values covering [min, max] with about `target` ticks. */
export function niceTicks(min: number, max: number, target = 6): number[] {
  if (!(max > min)) return [min];
  const step = niceStep((max - min) / Math.max(1, target - 1));
  const k0 = Math.ceil(min / step - 1e-9);
  const out: number[] = [];
  for (let k = k0; k * step <= max + step * 1e-9 && out.length < 200; k++) {
    const v = Math.round(k * step * 1e9) / 1e9;
    out.push(v === 0 ? 0 : v);
  }
  return out;
}

export interface Histogram {
  start: number;
  width: number;
  counts: number[];
}

/** Histogram with bins [start + i·width, start + (i+1)·width); chosen with a Sturges-style bin count. */
export function histogram(data: readonly number[]): Histogram {
  const xs = data.filter(Number.isFinite);
  if (xs.length === 0) return { start: 0, width: 1, counts: [] };
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  const bins = Math.ceil(Math.log2(xs.length)) + 1;
  const width = hi > lo ? niceStep((hi - lo) / bins) : 1;
  const start = Math.floor(lo / width + 1e-9) * width;
  const count = Math.floor((hi - start) / width + 1e-9) + 1;
  const counts = new Array<number>(count).fill(0);
  for (const v of xs) {
    const i = Math.min(count - 1, Math.max(0, Math.floor((v - start) / width + 1e-9)));
    counts[i]!++;
  }
  return { start, width, counts };
}

export interface DotStack {
  x: number;
  count: number;
}

/** Group values into dot-plot stacks: exact values when few distinct, else bins of `width`. */
export function dotStacks(data: readonly number[], width?: number): { stacks: DotStack[]; width: number } {
  const xs = data.filter(Number.isFinite);
  if (xs.length === 0) return { stacks: [], width: 1 };
  const distinct = new Set(xs.map((v) => Math.round(v * 1e9) / 1e9));
  let w = width ?? 0;
  if (!w) {
    if (distinct.size <= 30) w = 0;
    else {
      const lo = Math.min(...xs);
      const hi = Math.max(...xs);
      w = niceStep((hi - lo) / 30);
    }
  }
  const map = new Map<number, number>();
  for (const v of xs) {
    const key = w ? Math.round(Math.floor(v / w + 1e-9) * w * 1e9) / 1e9 + w / 2 : Math.round(v * 1e9) / 1e9;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  const stacks = [...map.entries()].map(([x, count]) => ({ x, count })).sort((a, b) => a.x - b.x);
  return { stacks, width: w };
}

/* ------------------------------------------------------------------ */
/* Population and sampling methods                                     */
/* ------------------------------------------------------------------ */

export const GRADES = [9, 10, 11, 12] as const;
export type Grade = (typeof GRADES)[number];
/** Share of each grade that supports a later start time (hidden attribute). */
export const GRADE_RATES: Record<Grade, number> = { 9: 0.35, 10: 0.5, 11: 0.65, 12: 0.8 };
export const GRADE_SIZE = 100;
export const HOMEROOMS = 20;
export const HOMEROOM_SIZE = 20;
const CLUB_BY_GRADE: Record<Grade, number> = { 9: 8, 10: 12, 11: 25, 12: 55 };

export interface Student {
  id: number;
  row: number;
  col: number;
  grade: Grade;
  homeroom: number;
  club: boolean;
  supports: boolean;
}

export interface Population {
  students: Student[];
  N: number;
  /** True population proportion that supports a later start. */
  truth: number;
  truthByGrade: Record<Grade, number>;
}

/**
 * 400 students in a 20 × 20 seating grid ordered by grade (freshmen in the front
 * rows). Homerooms (20 students each) are mixed across grades; a 100-student club
 * is weighted toward seniors. The attribute is placed exactly (count = rate × 100).
 */
export function buildPopulation(seed = 2024): Population {
  const rng = createRng(seed);
  const students: Student[] = [];
  GRADES.forEach((grade, gi) => {
    const yes = Math.round(GRADE_RATES[grade] * GRADE_SIZE);
    const flags = rng.shuffle(Array.from({ length: GRADE_SIZE }, (_, k) => k < yes));
    for (let k = 0; k < GRADE_SIZE; k++) {
      const id = gi * GRADE_SIZE + k;
      students.push({ id, row: Math.floor(id / 20), col: id % 20, grade, homeroom: 0, club: false, supports: flags[k]! });
    }
  });
  rng.shuffle(students.map((s) => s.id)).forEach((id, pos) => {
    students[id]!.homeroom = Math.floor(pos / HOMEROOM_SIZE);
  });
  GRADES.forEach((grade, gi) => {
    const ids = Array.from({ length: GRADE_SIZE }, (_, k) => gi * GRADE_SIZE + k);
    for (const id of rng.sample(ids, CLUB_BY_GRADE[grade])) students[id]!.club = true;
  });
  const truthByGrade = {} as Record<Grade, number>;
  for (const g of GRADES) {
    const mem = students.filter((s) => s.grade === g);
    truthByGrade[g] = mem.filter((s) => s.supports).length / mem.length;
  }
  return { students, N: students.length, truth: students.filter((s) => s.supports).length / students.length, truthByGrade };
}

export type SamplingMethod = "srs" | "stratified" | "cluster" | "systematic" | "convenience";
export type ConvenienceSource = "front" | "club";

/** Largest-remainder apportionment of `total` across `weights`. */
export function largestRemainder(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return weights.map(() => 0);
  const exact = weights.map((w) => (w / sum) * total);
  const out = exact.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = exact.map((e, i) => ({ i, frac: e - Math.floor(e) })).sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (let k = 0; left > 0 && k < order.length; k++, left--) out[order[k]!.i]!++;
  return out;
}

/** Student ids chosen by the method. Cluster samples whole homerooms, so its size is a multiple of 20. */
export function drawSample(pop: Population, method: SamplingMethod, n: number, rng: Rng, convenience: ConvenienceSource = "front"): number[] {
  const size = Math.max(1, Math.min(pop.N, Math.round(n)));
  const ids = pop.students.map((s) => s.id);
  switch (method) {
    case "srs":
      return rng.sample(ids, size);
    case "stratified": {
      const alloc = largestRemainder(size, GRADES.map((g) => pop.students.filter((s) => s.grade === g).length));
      return GRADES.flatMap((g, i) =>
        rng.sample(
          pop.students.filter((s) => s.grade === g).map((s) => s.id),
          alloc[i]!,
        ),
      );
    }
    case "cluster": {
      const k = Math.max(1, Math.min(HOMEROOMS, Math.round(size / HOMEROOM_SIZE)));
      const chosen = new Set(rng.sample(Array.from({ length: HOMEROOMS }, (_, i) => i), k));
      return pop.students.filter((s) => chosen.has(s.homeroom)).map((s) => s.id);
    }
    case "systematic": {
      const step = Math.max(1, Math.floor(pop.N / size));
      const start = rng.int(0, step - 1);
      const out: number[] = [];
      for (let i = start; i < pop.N; i += step) out.push(i);
      return out;
    }
    case "convenience": {
      const pool = convenience === "club" ? pop.students.filter((s) => s.club).map((s) => s.id) : ids.slice(0, 100);
      return rng.sample(pool, Math.min(size, pool.length));
    }
  }
}

export function sampleProportion(pop: Population, ids: readonly number[]): number {
  if (ids.length === 0) return NaN;
  return ids.filter((id) => pop.students[id]!.supports).length / ids.length;
}

export interface RunSummary {
  count: number;
  mean: number;
  sd: number;
  bias: number;
}

export function summarizeRuns(phats: readonly number[], truth: number): RunSummary {
  if (phats.length === 0) return { count: 0, mean: NaN, sd: NaN, bias: NaN };
  const m = mean(phats);
  return { count: phats.length, mean: m, sd: sd(phats), bias: m - truth };
}

/** Deterministic rng for the i-th run of a labelled simulation. */
export const runRng = (label: string, index: number): Rng => createRng(hashString(`${label}|${index}`));

/* ------------------------------------------------------------------ */
/* Proportions, margin of error, confidence intervals                  */
/* ------------------------------------------------------------------ */

export const standardError = (p: number, n: number): number => Math.sqrt((p * (1 - p)) / n);

/** z·√(p(1−p)/n); z = 2 matches the class convention (about 95%). */
export const marginOfError = (p: number, n: number, z = 2): number => z * standardError(p, n);

/** Conservative margin of error 2·√(0.25/n) = 1/√n. */
export const conservativeMoE = (n: number): number => 1 / Math.sqrt(n);

/** Sample size needed for a conservative margin of error m: n = 1/m². */
export const sampleSizeForMoE = (m: number): number => Math.ceil(1 / (m * m));

export const largeCounts = (p: number, n: number): boolean => n * p >= 10 && n * (1 - p) >= 10;

export interface Interval {
  phat: number;
  lo: number;
  hi: number;
}

export function confidenceInterval(phat: number, n: number, z = 2): Interval {
  const me = marginOfError(phat, n, z);
  return { phat, lo: phat - me, hi: phat + me };
}

export const captures = (ci: Interval, p: number): boolean => ci.lo <= p && p <= ci.hi;

/** One random sample proportion from n independent Bernoulli(p) trials. */
export function drawProportion(p: number, n: number, rng: Rng): number {
  let k = 0;
  for (let i = 0; i < n; i++) if (rng.next() < p) k++;
  return k / n;
}

/** The index-th sample proportion for (p, n): deterministic and independent of the others. */
export function sampleProportionAt(p: number, n: number, index: number): number {
  return drawProportion(p, n, runRng(`moe|${p}|${n}`, index));
}

export function simulateIntervals(p: number, n: number, from: number, count: number, z = 2): Interval[] {
  return Array.from({ length: count }, (_, i) => confidenceInterval(sampleProportionAt(p, n, from + i), n, z));
}

/* ------------------------------------------------------------------ */
/* Random assignment vs self-selection                                 */
/* ------------------------------------------------------------------ */

export interface Subject {
  id: number;
  /** Hidden lurking trait (for example, already highly motivated). */
  lurking: boolean;
  /** Individual noise added to the outcome score. */
  noise: number;
}

export function gaussian(rng: Rng): number {
  const u = Math.max(rng.next(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng.next());
}

/** n subjects, exactly half with the lurking trait. */
export function buildSubjects(n = 40, seed = 77): Subject[] {
  const rng = createRng(seed);
  const flags = rng.shuffle(Array.from({ length: n }, (_, i) => i < Math.floor(n / 2)));
  return flags.map((lurking, id) => ({ id, lurking, noise: gaussian(rng) * 5 }));
}

/** Random assignment: a random half goes to treatment. Returns the set of treatment ids. */
export function randomAssignment(subjects: readonly Subject[], rng: Rng): Set<number> {
  return new Set(rng.sample(subjects.map((s) => s.id), Math.floor(subjects.length / 2)));
}

/** Self-selection: subjects with the trait volunteer with probability pTrait, others with pOther. */
export function selfSelection(subjects: readonly Subject[], rng: Rng, pTrait = 0.85, pOther = 0.15): Set<number> {
  return new Set(subjects.filter((s) => rng.chance(s.lurking ? pTrait : pOther)).map((s) => s.id));
}

export interface GroupBalance {
  nT: number;
  nC: number;
  /** Proportion with the lurking trait in each group (NaN for an empty group). */
  propT: number;
  propC: number;
  diff: number;
}

export function groupBalance(subjects: readonly Subject[], treatment: ReadonlySet<number>): GroupBalance {
  const t = subjects.filter((s) => treatment.has(s.id));
  const c = subjects.filter((s) => !treatment.has(s.id));
  const prop = (g: Subject[]) => (g.length ? g.filter((s) => s.lurking).length / g.length : NaN);
  const propT = prop(t);
  const propC = prop(c);
  return { nT: t.length, nC: c.length, propT, propC, diff: propT - propC };
}

/** Outcome score: baseline 70, +12 for the lurking trait, + the treatment's true effect, + noise. */
export function outcome(s: Subject, treated: boolean, effect: number): number {
  return 70 + (s.lurking ? 12 : 0) + (treated ? effect : 0) + s.noise;
}

export function groupMeans(subjects: readonly Subject[], treatment: ReadonlySet<number>, effect: number): { meanT: number; meanC: number; diff: number } {
  const t = subjects.filter((s) => treatment.has(s.id)).map((s) => outcome(s, true, effect));
  const c = subjects.filter((s) => !treatment.has(s.id)).map((s) => outcome(s, false, effect));
  const meanT = mean(t);
  const meanC = mean(c);
  return { meanT, meanC, diff: meanT - meanC };
}
