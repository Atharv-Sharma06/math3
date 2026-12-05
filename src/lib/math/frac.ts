/**
 * Exact rational arithmetic for question generation. Values stay small in
 * practice, but every operation checks it stays inside the safe-integer range
 * so a generator can never silently produce a wrong "exact" answer.
 */

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

function assertSafe(n: number, ctx: string): void {
  if (!Number.isSafeInteger(n)) throw new Error(`Frac overflow in ${ctx}: ${n}`);
}

export class Frac {
  readonly n: number;
  readonly d: number;

  constructor(n: number, d = 1) {
    if (!Number.isInteger(n) || !Number.isInteger(d)) {
      throw new Error(`Frac requires integers, got ${n}/${d}`);
    }
    if (d === 0) throw new Error("Frac: zero denominator");
    assertSafe(n, "ctor");
    assertSafe(d, "ctor");
    const g = gcd(n, d) || 1;
    const sign = d < 0 ? -1 : 1;
    this.n = (sign * n) / g;
    this.d = (sign * d) / g;
    if (Object.is(this.n, -0)) (this as { n: number }).n = 0;
  }

  static of(value: number | Frac): Frac {
    if (value instanceof Frac) return value;
    if (Number.isInteger(value)) return new Frac(value, 1);
    return Frac.fromDecimal(value);
  }

  /** Convert a terminating decimal (up to 9 places) to an exact fraction. */
  static fromDecimal(value: number): Frac {
    if (!Number.isFinite(value)) throw new Error("Frac.fromDecimal: non-finite");
    for (let places = 0; places <= 9; places++) {
      const scale = 10 ** places;
      const scaled = Math.round(value * scale);
      if (Math.abs(scaled / scale - value) < 1e-12) return new Frac(scaled, scale);
    }
    throw new Error(`Frac.fromDecimal: ${value} is not a short terminating decimal`);
  }

  add(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.d + b.n * this.d, this.d * b.d);
  }
  sub(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.d - b.n * this.d, this.d * b.d);
  }
  mul(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.n, this.d * b.d);
  }
  div(o: number | Frac): Frac {
    const b = Frac.of(o);
    if (b.n === 0) throw new Error("Frac: division by zero");
    return new Frac(this.n * b.d, this.d * b.n);
  }
  neg(): Frac {
    return new Frac(-this.n, this.d);
  }
  abs(): Frac {
    return new Frac(Math.abs(this.n), this.d);
  }
  pow(k: number): Frac {
    if (!Number.isInteger(k)) throw new Error("Frac.pow: integer exponent required");
    if (k < 0) return new Frac(this.d, this.n).pow(-k);
    return new Frac(this.n ** k, this.d ** k);
  }
  equals(o: number | Frac): boolean {
    const b = Frac.of(o);
    return this.n === b.n && this.d === b.d;
  }
  compare(o: number | Frac): number {
    const b = Frac.of(o);
    return Math.sign(this.n * b.d - b.n * this.d);
  }
  isInteger(): boolean {
    return this.d === 1;
  }
  isZero(): boolean {
    return this.n === 0;
  }
  sign(): number {
    return Math.sign(this.n);
  }
  valueOf(): number {
    return this.n / this.d;
  }
  toNumber(): number {
    return this.n / this.d;
  }
  /** Plain-text form accepted by the answer parser, e.g. "-3/4". */
  toString(): string {
    return this.d === 1 ? `${this.n}` : `${this.n}/${this.d}`;
  }
  /** LaTeX, e.g. "-\\frac{3}{4}". */
  toTex(): string {
    if (this.d === 1) return `${this.n}`;
    const sign = this.n < 0 ? "-" : "";
    return `${sign}\\frac{${Math.abs(this.n)}}{${this.d}}`;
  }
}

export function frac(n: number, d = 1): Frac {
  return new Frac(n, d);
}
