/**
 * Deterministic, seedable pseudo-random number generator (mulberry32) plus
 * helpers used by every question template. The same seed ALWAYS produces the
 * same question, which makes questions reproducible, shareable and testable.
 */

export interface Rng {
  /** The seed this generator was created with. */
  readonly seed: number;
  /** Uniform float in [0, 1). */
  next(): number;
  /** Uniform integer in [min, max] (inclusive). */
  int(min: number, max: number): number;
  /** Uniform integer in [min, max] excluding every value in `exclude`. */
  intExcept(min: number, max: number, exclude: readonly number[]): number;
  /** Non-zero integer in [-maxAbs, maxAbs]. */
  nonZero(maxAbs: number, minAbs?: number): number;
  /** Random element of a non-empty array. */
  pick<T>(items: readonly T[]): T;
  /** `count` distinct elements (order random). */
  sample<T>(items: readonly T[], count: number): T[];
  /** Shuffled copy (Fisher–Yates). */
  shuffle<T>(items: readonly T[]): T[];
  /** true with probability p. */
  chance(p: number): boolean;
  /** +1 or -1. */
  sign(): 1 | -1;
  /** Derive an independent child generator (stable for a given label). */
  fork(label: string): Rng;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 32-bit FNV-1a hash of a string — used to turn labels/ids into seeds. */
export function hashString(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function createRng(seed: number): Rng {
  const normalized = (Math.floor(Math.abs(seed)) % 4294967296) >>> 0;
  const raw = mulberry32(normalized === 0 ? 0x9e3779b9 : normalized);

  const rng: Rng = {
    seed: normalized,
    next: raw,
    int(min, max) {
      if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) {
        throw new Error(`rng.int: invalid range [${min}, ${max}]`);
      }
      return Math.floor(raw() * (max - min + 1)) + min;
    },
    intExcept(min, max, exclude) {
      const options: number[] = [];
      for (let v = min; v <= max; v++) if (!exclude.includes(v)) options.push(v);
      if (options.length === 0) throw new Error(`rng.intExcept: empty range [${min}, ${max}]`);
      return rng.pick(options);
    },
    nonZero(maxAbs, minAbs = 1) {
      const magnitude = rng.int(Math.max(1, minAbs), maxAbs);
      return magnitude * rng.sign();
    },
    pick(items) {
      if (items.length === 0) throw new Error("rng.pick: empty array");
      return items[Math.floor(raw() * items.length)] as (typeof items)[number];
    },
    sample(items, count) {
      if (count > items.length) throw new Error("rng.sample: count exceeds length");
      return rng.shuffle(items).slice(0, count);
    },
    shuffle(items) {
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(raw() * (i + 1));
        const tmp = copy[i] as (typeof copy)[number];
        copy[i] = copy[j] as (typeof copy)[number];
        copy[j] = tmp;
      }
      return copy;
    },
    chance(p) {
      return raw() < p;
    },
    sign() {
      return raw() < 0.5 ? -1 : 1;
    },
    fork(label) {
      return createRng((normalized ^ hashString(label)) >>> 0);
    },
  };
  return rng;
}

/** A fresh, non-deterministic seed (for starting new practice). */
export function randomSeed(): number {
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return (buf[0] ?? 1) >>> 0 || 1;
  }
  return Math.floor(Math.random() * 4294967295) + 1;
}
