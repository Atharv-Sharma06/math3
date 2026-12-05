/**
 * Exact work-rate arithmetic: rates are reciprocals of times (jobs per hour).
 */
import { Frac, frac } from "@/lib/math/frac";

export type WorkMode = "together" | "against" | "solve-b";

/** 1/a + 1/b = 1/t  =>  t = ab/(a+b). */
export function combinedTime(a: number | Frac, b: number | Frac): Frac {
  const A = Frac.of(a);
  const B = Frac.of(b);
  return A.mul(B).div(A.add(B));
}

/** Filling in a hours while a drain empties in b hours: 1/a - 1/b = 1/t. Null when it never fills (b <= a). */
export function netTimeAgainst(a: number | Frac, b: number | Frac): Frac | null {
  const A = Frac.of(a);
  const B = Frac.of(b);
  if (B.compare(A) <= 0) return null;
  return A.mul(B).div(B.sub(A));
}

/** Given worker A alone takes a and the pair takes t together, B alone takes at/(a-t). Null unless 0 < t < a. */
export function soloTimeFromTogether(a: number | Frac, t: number | Frac): Frac | null {
  const A = Frac.of(a);
  const T = Frac.of(t);
  if (T.sign() <= 0 || T.compare(A) >= 0) return null;
  return A.mul(T).div(A.sub(T));
}

/** Fraction of the job done after `time` hours, for rates 1/a and ±1/b. */
export function jobDone(time: number, a: number, b: number, mode: WorkMode): { a: number; b: number; total: number } {
  const ja = time / a;
  const jb = (mode === "against" ? -time : time) / b;
  return { a: ja, b: jb, total: ja + jb };
}

/** "2 h 24 min" for a time in hours (rounded to the nearest minute). */
export function hoursMinutes(h: number): string {
  if (!Number.isFinite(h)) return "—";
  const total = Math.round(h * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  if (hh === 0) return `${mm} min`;
  if (mm === 0) return `${hh} h`;
  return `${hh} h ${mm} min`;
}

export { frac };
