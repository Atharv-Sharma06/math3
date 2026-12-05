/**
 * LaTeX + plain-text builders shared by question templates, lessons and the
 * formula library. Keeping these in one place guarantees that the expression a
 * student SEES in a prompt matches the one used to compute the answer.
 */
import { Frac } from "./frac";

export type Num = number | Frac;

const EPS = 1e-9;

/** Round to `places` decimals and strip trailing zeros. */
export function round(value: number, places = 4): number {
  const f = 10 ** places;
  const r = Math.round((value + Number.EPSILON * Math.sign(value)) * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

/** Number → LaTeX. Fractions use \frac; decimals are rounded to 4 places. */
export function num(value: Num, places = 4): string {
  if (value instanceof Frac) return value.toTex();
  if (Number.isInteger(value)) return `${value}`;
  return `${round(value, places)}`;
}

/** Number → plain text accepted by the answer parser ("-3/4", "2.5"). */
export function plain(value: Num, places = 6): string {
  if (value instanceof Frac) return value.toString();
  if (Number.isInteger(value)) return `${value}`;
  return `${round(value, places)}`;
}

function toNumber(v: Num): number {
  return v instanceof Frac ? v.toNumber() : v;
}

function isZero(v: Num): boolean {
  return Math.abs(toNumber(v)) < EPS;
}

function absNum(v: Num): Num {
  return v instanceof Frac ? v.abs() : Math.abs(v);
}

/** Wrap negatives in parentheses: (-3). */
export function paren(value: Num): string {
  return toNumber(value) < 0 ? `\\left(${num(value)}\\right)` : num(value);
}

/** "+ 3" / "- 3" for appending a constant to an expression. */
export function signed(value: Num): string {
  return toNumber(value) < 0 ? `- ${num(absNum(value))}` : `+ ${num(value)}`;
}

/** Plain-text variant of `signed`. */
export function signedPlain(value: Num): string {
  return toNumber(value) < 0 ? `- ${plain(absNum(value))}` : `+ ${plain(value)}`;
}

/**
 * Format one monomial c·v^p. `leading` controls whether a + sign is shown.
 * Returns "" when the coefficient is zero.
 */
export function term(c: Num, v: string, p: number, leading: boolean): string {
  if (isZero(c)) return "";
  const neg = toNumber(c) < 0;
  const mag = absNum(c);
  const magIsOne = Math.abs(toNumber(mag) - 1) < EPS;
  const varPart = p === 0 ? "" : p === 1 ? v : `${v}^{${p}}`;
  let body: string;
  if (p === 0) body = num(mag);
  else if (magIsOne) body = varPart;
  else body = `${num(mag)}${varPart}`;
  if (leading) return neg ? `-${body}` : body;
  return neg ? ` - ${body}` : ` + ${body}`;
}

/** Plain-text monomial for answer keys: "3*x^2", "-x". */
export function termPlain(c: Num, v: string, p: number, leading: boolean): string {
  if (isZero(c)) return "";
  const neg = toNumber(c) < 0;
  const mag = absNum(c);
  const magIsOne = Math.abs(toNumber(mag) - 1) < EPS;
  const varPart = p === 0 ? "" : p === 1 ? v : `${v}^${p}`;
  let body: string;
  if (p === 0) body = plain(mag);
  else if (magIsOne) body = varPart;
  else body = mag instanceof Frac && !mag.isInteger() ? `(${plain(mag)})*${varPart}` : `${plain(mag)}*${varPart}`;
  if (leading) return neg ? `-${body}` : body;
  return neg ? ` - ${body}` : ` + ${body}`;
}

/**
 * Polynomial from coefficients listed HIGHEST degree first, e.g.
 * polyTex([2, 0, -1, 5]) = "2x^{3} - x + 5".
 */
export function polyTex(coeffsHighFirst: readonly Num[], v = "x"): string {
  const deg = coeffsHighFirst.length - 1;
  let out = "";
  coeffsHighFirst.forEach((c, i) => {
    const t = term(c, v, deg - i, out === "");
    out += t;
  });
  return out === "" ? "0" : out;
}

/** Plain-text polynomial (highest degree first) for answer keys. */
export function polyPlain(coeffsHighFirst: readonly Num[], v = "x"): string {
  const deg = coeffsHighFirst.length - 1;
  let out = "";
  coeffsHighFirst.forEach((c, i) => {
    out += termPlain(c, v, deg - i, out === "");
  });
  return out === "" ? "0" : out;
}

/** Linear expression m·v + b in LaTeX. */
export function linearTex(m: Num, b: Num, v = "x"): string {
  return polyTex([m, b], v);
}

/** Factor (v - r) shown as "(x - 3)" / "(x + 2)" / "x". */
export function factorTex(root: Num, v = "x"): string {
  if (isZero(root)) return v;
  if (root instanceof Frac && !root.isInteger()) {
    // (d·x - n)
    const inner = polyTex([root.d, -root.n], v);
    return `(${inner})`;
  }
  return toNumber(root) < 0 ? `(${v} + ${num(absNum(root))})` : `(${v} - ${num(root)})`;
}

/** Shift inside a function: (x - h) with sign handling, "x" when h = 0. */
export function shiftTex(h: Num, v = "x"): string {
  if (isZero(h)) return v;
  return toNumber(h) < 0 ? `${v} + ${num(absNum(h))}` : `${v} - ${num(h)}`;
}

/** Simplify √n into k√m with m square-free. */
export function simplifySqrt(n: number): { outside: number; inside: number } {
  if (!Number.isInteger(n) || n < 0) throw new Error(`simplifySqrt: ${n}`);
  let outside = 1;
  let inside = n;
  for (let f = 2; f * f <= inside; f++) {
    while (inside % (f * f) === 0) {
      inside /= f * f;
      outside *= f;
    }
  }
  return { outside, inside };
}

/** LaTeX for c·√n simplified, e.g. radicalTex(1, 12) = "2\\sqrt{3}". */
export function radicalTex(coefficient: number, radicand: number): string {
  const { outside, inside } = simplifySqrt(radicand);
  const c = coefficient * outside;
  if (inside === 1) return `${c}`;
  if (c === 1) return `\\sqrt{${inside}}`;
  if (c === -1) return `-\\sqrt{${inside}}`;
  return `${c}\\sqrt{${inside}}`;
}

/** Plain-text for c·√n simplified, e.g. "2*sqrt(3)". */
export function radicalPlain(coefficient: number, radicand: number): string {
  const { outside, inside } = simplifySqrt(radicand);
  const c = coefficient * outside;
  if (inside === 1) return `${c}`;
  if (c === 1) return `sqrt(${inside})`;
  if (c === -1) return `-sqrt(${inside})`;
  return `${c}*sqrt(${inside})`;
}

/** Degrees in LaTeX: 30^\circ. */
export function degTex(value: Num): string {
  return `${num(value)}^\\circ`;
}

/** A rational multiple of π in LaTeX, e.g. 5/6 → \frac{5\pi}{6}. */
export function piTex(multiple: Frac): string {
  if (multiple.isZero()) return "0";
  const sign = multiple.n < 0 ? "-" : "";
  const n = Math.abs(multiple.n);
  const numer = n === 1 ? "\\pi" : `${n}\\pi`;
  if (multiple.d === 1) return `${sign}${numer}`;
  return `${sign}\\frac{${numer}}{${multiple.d}}`;
}

/** Plain-text rational multiple of π, e.g. "5pi/6". */
export function piPlain(multiple: Frac): string {
  if (multiple.isZero()) return "0";
  const n = multiple.n;
  const numer = n === 1 ? "pi" : n === -1 ? "-pi" : `${n}pi`;
  return multiple.d === 1 ? numer : `${numer}/${multiple.d}`;
}

/** Join LaTeX items with commas and "and"/"or". */
export function listTex(items: readonly string[], conj = "and"): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} \\text{ ${conj} } ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, \\text{ ${conj} } ${items[items.length - 1]}`;
}

/** Fixed-decimal display used for money etc. */
export function fixed(value: number, places = 2): string {
  return value.toFixed(places);
}

/** Thousands separators for money: 12,345.67 */
export function money(value: number): string {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
