/**
 * Exact polynomial arithmetic over the rationals. Coefficients are stored
 * LOWEST degree first: [c0, c1, c2] = c0 + c1·x + c2·x².
 */
import { Frac, frac } from "./frac";
import { polyPlain, polyTex } from "./tex";

export class Poly {
  readonly c: readonly Frac[];

  constructor(coeffsLowFirst: readonly (number | Frac)[]) {
    const arr = coeffsLowFirst.map((v) => Frac.of(v));
    while (arr.length > 1 && arr[arr.length - 1]!.isZero()) arr.pop();
    this.c = arr.length === 0 ? [frac(0)] : arr;
  }

  /** Build from coefficients listed HIGHEST degree first. */
  static fromHigh(coeffsHighFirst: readonly (number | Frac)[]): Poly {
    return new Poly([...coeffsHighFirst].reverse());
  }

  /** a·(x - r1)(x - r2)… for rational roots (repeat a root for multiplicity). */
  static fromRoots(roots: readonly (number | Frac)[], leading: number | Frac = 1): Poly {
    let p = new Poly([leading]);
    for (const r of roots) p = p.mul(new Poly([Frac.of(r).neg(), 1]));
    return p;
  }

  static x(): Poly {
    return new Poly([0, 1]);
  }

  degree(): number {
    return this.c.length === 1 && this.c[0]!.isZero() ? -Infinity : this.c.length - 1;
  }

  leading(): Frac {
    return this.c[this.c.length - 1]!;
  }

  coeff(power: number): Frac {
    return this.c[power] ?? frac(0);
  }

  /** Coefficients highest degree first. */
  high(): Frac[] {
    return [...this.c].reverse();
  }

  isZero(): boolean {
    return this.degree() === -Infinity;
  }

  add(o: Poly): Poly {
    const n = Math.max(this.c.length, o.c.length);
    const out: Frac[] = [];
    for (let i = 0; i < n; i++) out.push(this.coeff(i).add(o.coeff(i)));
    return new Poly(out);
  }

  sub(o: Poly): Poly {
    return this.add(o.scale(-1));
  }

  scale(k: number | Frac): Poly {
    return new Poly(this.c.map((v) => v.mul(k)));
  }

  mul(o: Poly): Poly {
    const out: Frac[] = Array.from({ length: this.c.length + o.c.length - 1 }, () => frac(0));
    this.c.forEach((a, i) => {
      o.c.forEach((b, j) => {
        out[i + j] = out[i + j]!.add(a.mul(b));
      });
    });
    return new Poly(out);
  }

  pow(k: number): Poly {
    let p = new Poly([1]);
    for (let i = 0; i < k; i++) p = p.mul(this);
    return p;
  }

  evalFrac(x: number | Frac): Frac {
    const xv = Frac.of(x);
    let acc = frac(0);
    for (let i = this.c.length - 1; i >= 0; i--) acc = acc.mul(xv).add(this.c[i]!);
    return acc;
  }

  eval(x: number): number {
    let acc = 0;
    for (let i = this.c.length - 1; i >= 0; i--) acc = acc * x + this.c[i]!.toNumber();
    return acc;
  }

  /** Polynomial long division: this = q·d + r with deg r < deg d. */
  divmod(d: Poly): { q: Poly; r: Poly } {
    if (d.isZero()) throw new Error("Poly.divmod: division by zero polynomial");
    let r = new Poly(this.c);
    const qc: Frac[] = Array.from({ length: Math.max(1, this.c.length - d.c.length + 1) }, () => frac(0));
    while (!r.isZero() && r.degree() >= d.degree()) {
      const shift = r.degree() - d.degree();
      const factor = r.leading().div(d.leading());
      qc[shift] = factor;
      const sub = new Poly([...Array.from({ length: shift }, () => 0), ...d.c]).scale(factor);
      r = r.sub(sub);
    }
    return { q: new Poly(qc), r };
  }

  /**
   * Synthetic division by (x - k). Returns the bottom row (quotient coefficients
   * followed by the remainder) and the middle row, for step-by-step display.
   */
  synthetic(k: number | Frac): { top: Frac[]; middle: Frac[]; bottom: Frac[]; quotient: Poly; remainder: Frac } {
    const kv = Frac.of(k);
    const top = this.high();
    const bottom: Frac[] = [];
    const middle: Frac[] = [];
    top.forEach((a, i) => {
      if (i === 0) {
        middle.push(frac(0));
        bottom.push(a);
      } else {
        const m = bottom[i - 1]!.mul(kv);
        middle.push(m);
        bottom.push(a.add(m));
      }
    });
    const remainder = bottom[bottom.length - 1]!;
    const quotient = Poly.fromHigh(bottom.slice(0, -1).length ? bottom.slice(0, -1) : [0]);
    return { top, middle, bottom, quotient, remainder };
  }

  equals(o: Poly): boolean {
    if (this.c.length !== o.c.length) return false;
    return this.c.every((v, i) => v.equals(o.c[i]!));
  }

  toTex(v = "x"): string {
    return polyTex(this.high(), v);
  }

  toPlain(v = "x"): string {
    return polyPlain(this.high(), v);
  }
}

/** All rational roots via the Rational Root Theorem (integer coefficients). */
export function rationalRoots(p: Poly): Frac[] {
  // Scale to integer coefficients.
  let scale = 1;
  for (const c of p.c) scale = (scale * c.d) / gcdInt(scale, c.d);
  let q = p.scale(scale);
  const roots: Frac[] = [];
  // Factor out x^k.
  while (!q.isZero() && q.coeff(0).isZero() && q.degree() > 0) {
    roots.push(frac(0));
    q = new Poly(q.c.slice(1));
  }
  const a0 = Math.abs(q.coeff(0).toNumber());
  const an = Math.abs(q.leading().toNumber());
  if (q.degree() < 1) return roots;
  const ps = divisors(a0);
  const qs = divisors(an);
  const candidates: Frac[] = [];
  for (const pp of ps) for (const qq of qs) for (const s of [1, -1]) candidates.push(frac(s * pp, qq));
  const seen = new Set<string>();
  for (const cand of candidates) {
    const key = cand.toString();
    if (seen.has(key)) continue;
    seen.add(key);
    // Repeated roots: divide out while it remains a root.
    while (q.degree() >= 1 && q.evalFrac(cand).isZero()) {
      roots.push(cand);
      q = q.divmod(new Poly([cand.neg(), 1])).q;
    }
  }
  return roots;
}

function gcdInt(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

export function divisors(n: number): number[] {
  n = Math.abs(n);
  if (n === 0) return [1];
  const out: number[] = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
  return out;
}
