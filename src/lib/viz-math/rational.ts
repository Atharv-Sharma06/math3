/**
 * Exact analysis of f(x) = a · Π(x - n_i) / Π(x - d_i): holes, vertical
 * asymptotes, horizontal / slant asymptotes, intercepts and domain — all
 * determined AFTER cancelling common factors, with explanations.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { factorTex } from "@/lib/math/tex";

export interface RationalSpec {
  a: Frac;
  numRoots: Frac[];
  denRoots: Frac[];
}

export interface Hole {
  x: Frac;
  y: Frac;
  numMult: number;
  denMult: number;
  why: string;
}

export interface VerticalAsymptote {
  x: Frac;
  /** multiplicity of the factor in the denominator AFTER cancelling */
  mult: number;
  numMult: number;
  denMult: number;
  /** limits as x approaches from the left/right: "+" = +infinity, "-" = -infinity */
  left: "+" | "-";
  right: "+" | "-";
  why: string;
}

export interface XIntercept {
  x: Frac;
  mult: number;
  crosses: boolean;
  why: string;
}

export type HorizontalKind = "zero" | "ratio" | "slant" | "none";

export interface EndAsymptote {
  kind: HorizontalKind;
  /** y = value for horizontal; null otherwise */
  y: Frac | null;
  /** slant asymptote y = m x + b */
  slant: { m: Frac; b: Frac } | null;
  /** polynomial quotient for slant (and higher-degree "none") cases */
  quotient: Poly | null;
  why: string;
}

export interface RationalAnalysis {
  spec: RationalSpec;
  numeratorDegree: number;
  denominatorDegree: number;
  /** After cancelling common factors */
  reducedNumRoots: Frac[];
  reducedDenRoots: Frac[];
  reducedNum: Poly;
  reducedDen: Poly;
  holes: Hole[];
  verticalAsymptotes: VerticalAsymptote[];
  xIntercepts: XIntercept[];
  yIntercept: Frac | null;
  yInterceptWhy: string;
  endAsymptote: EndAsymptote;
  /** Excluded x-values, sorted ascending (holes + vertical asymptotes). */
  excluded: Frac[];
  domainInterval: string;
  domainSet: string;
  /** Short explanatory feature list (RichText with inline $math$). */
  features: string[];
  originalTex: string;
  reducedTex: string;
}

interface Group {
  x: Frac;
  nm: number;
  dm: number;
}

function groupRoots(numRoots: Frac[], denRoots: Frac[]): Group[] {
  const map = new Map<string, Group>();
  const add = (x: Frac, kind: "nm" | "dm") => {
    const key = x.toString();
    const g = map.get(key) ?? { x, nm: 0, dm: 0 };
    g[kind] += 1;
    map.set(key, g);
  };
  numRoots.forEach((x) => add(x, "nm"));
  denRoots.forEach((x) => add(x, "dm"));
  return [...map.values()].sort((p, q) => p.x.compare(q.x));
}

const t = (f: Frac) => f.toTex();
const lin = (r: Frac) => factorTex(r);
const times = (n: number) => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);

function productTex(roots: Frac[], lead?: Frac): string {
  const groups = new Map<string, { x: Frac; m: number }>();
  for (const r of roots) {
    const k = r.toString();
    const g = groups.get(k) ?? { x: r, m: 0 };
    g.m++;
    groups.set(k, g);
  }
  const parts = [...groups.values()].sort((a, b) => a.x.compare(b.x)).map((g) => `${lin(g.x)}${g.m > 1 ? `^{${g.m}}` : ""}`);
  const body = parts.join("");
  if (lead) {
    if (lead.equals(1)) return body || "1";
    if (lead.equals(-1)) return `-${body || "1"}`;
    return `${lead.d === 1 ? lead.n : `\\left(${t(lead)}\\right)`}${body}`;
  }
  return body || "1";
}

function intervalNotation(excl: Frac[]): { interval: string; set: string } {
  if (excl.length === 0) return { interval: "(-\\infty, \\infty)", set: "\\{x \\mid x \\in \\mathbb{R}\\}" };
  const pts = excl.map(t);
  const parts: string[] = [];
  parts.push(`(-\\infty, ${pts[0]})`);
  for (let i = 0; i < pts.length - 1; i++) parts.push(`(${pts[i]}, ${pts[i + 1]})`);
  parts.push(`(${pts[pts.length - 1]}, \\infty)`);
  const set =
    excl.length === 1 ? `\\{x \\mid x \\neq ${pts[0]}\\}` : `\\{x \\mid x \\neq ${pts.join(",\\, ")}\\}`;
  return { interval: parts.join(" \\cup "), set };
}

/** Sign (+1/-1) of the reduced function just to the left/right of x0, using only the factors OTHER than x0. */
function signNear(a: Frac, nums: Frac[], dens: Frac[], x0: Frac, side: "left" | "right", ownDenMult: number): 1 | -1 {
  let s = a.sign() || 1;
  for (const n of nums) {
    if (n.equals(x0)) continue;
    // factor (x - n) at x0 has the sign of (x0 - n)
    s *= Math.sign(x0.sub(n).toNumber()) || 1;
  }
  for (const d of dens) {
    if (d.equals(x0)) continue;
    s *= Math.sign(x0.sub(d).toNumber()) || 1;
  }
  // the own factor (x - x0)^(-ownDenMult): negative base on the left
  if (side === "left" && ownDenMult % 2 === 1) s *= -1;
  return s < 0 ? -1 : 1;
}

export function analyzeRational(spec: RationalSpec): RationalAnalysis {
  const { a, numRoots, denRoots } = spec;
  if (a.isZero()) throw new Error("Leading coefficient a must be nonzero");
  const groups = groupRoots(numRoots, denRoots);

  const reducedNumRoots: Frac[] = [];
  const reducedDenRoots: Frac[] = [];
  const holes: Hole[] = [];
  const vas: VerticalAsymptote[] = [];
  const xints: XIntercept[] = [];
  const features: string[] = [];

  // Reduced multiplicities per group
  for (const g of groups) {
    const common = Math.min(g.nm, g.dm);
    const rn = g.nm - common;
    const rd = g.dm - common;
    for (let i = 0; i < rn; i++) reducedNumRoots.push(g.x);
    for (let i = 0; i < rd; i++) reducedDenRoots.push(g.x);
  }

  for (const g of groups) {
    const rn = g.nm - Math.min(g.nm, g.dm);
    const rd = g.dm - Math.min(g.nm, g.dm);
    const f = lin(g.x);
    if (g.nm > 0 && g.dm > 0 && rd === 0) {
      // hole: value of reduced function at x
      let y = a;
      for (const n of reducedNumRoots) y = y.mul(g.x.sub(n));
      for (const d of reducedDenRoots) y = y.div(g.x.sub(d));
      // reduced numerator still contains (x - x0)^rn which evaluates to 0 when rn > 0
      const why =
        rn === 0
          ? `$x=${t(g.x)}$ cancels completely: $${f}$ appears ${times(g.nm)} above and ${times(g.dm)} below, so there is a hole at $(${t(g.x)}, ${t(y)})$.`
          : `$${f}$ appears ${times(g.nm)} above and ${times(g.dm)} below, so ${g.dm === 1 ? "one copy" : `${g.dm} copies`} cancel and leave a hole at $(${t(g.x)}, ${t(y)})$. A factor is still left on top, so the height there is $0$: a hole on the x-axis, not an x-intercept.`;
      holes.push({ x: g.x, y, numMult: g.nm, denMult: g.dm, why });
      features.push(why);
    } else if (rd > 0) {
      const left = signNear(a, reducedNumRoots, reducedDenRoots, g.x, "left", rd);
      const right = signNear(a, reducedNumRoots, reducedDenRoots, g.x, "right", rd);
      const sym = (s: 1 | -1) => (s > 0 ? "+" : "-");
      const why =
        g.nm === 0
          ? `$${f}$ appears ${times(g.dm)} below and never above, so $x=${t(g.x)}$ is a vertical asymptote${rd % 2 === 0 ? " (even multiplicity: both sides go the same direction)" : ""}.`
          : `$${f}$ appears ${times(g.dm)} below but only ${times(g.nm)} above, so ${times(g.nm)} cancel${g.nm === 1 ? "s" : ""} and ${times(rd)} remain${rd === 1 ? "s" : ""} below: $x=${t(g.x)}$ is a vertical asymptote${rd % 2 === 0 ? " (even multiplicity: both sides go the same direction)" : ""}.`;
      vas.push({ x: g.x, mult: rd, numMult: g.nm, denMult: g.dm, left: sym(left), right: sym(right), why });
      features.push(why);
    } else if (rn > 0) {
      // x-intercept (no matching denominator factor)
      const why =
        g.dm === 0
          ? `$${f}$ appears ${times(g.nm)} above only, so $x=${t(g.x)}$ is an x-intercept${rn % 2 === 0 ? " where the graph touches and turns back (even multiplicity)" : rn >= 3 ? " where the graph crosses and flattens" : " where the graph crosses"}.`
          : "";
      xints.push({ x: g.x, mult: rn, crosses: rn % 2 === 1, why });
      if (why) features.push(why);
    }
  }

  const reducedNum = Poly.fromRoots(reducedNumRoots, a);
  const reducedDen = Poly.fromRoots(reducedDenRoots, 1);
  const N = reducedNumRoots.length;
  const D = reducedDenRoots.length;

  // Asymptote at the ends, from the reduced degrees.
  let endAsymptote: EndAsymptote;
  if (N < D) {
    endAsymptote = {
      kind: "zero",
      y: frac(0),
      slant: null,
      quotient: null,
      why: `The degree of the numerator (${N}) is less than the degree of the denominator (${D}), so the horizontal asymptote is $y=0$.`,
    };
  } else if (N === D) {
    endAsymptote = {
      kind: "ratio",
      y: a,
      slant: null,
      quotient: null,
      why: `The degrees are equal (${N}), so the horizontal asymptote is the ratio of leading coefficients: $y=${t(a)}$.`,
    };
  } else if (N === D + 1) {
    const { q } = reducedNum.divmod(reducedDen);
    endAsymptote = {
      kind: "slant",
      y: null,
      slant: { m: q.coeff(1), b: q.coeff(0) },
      quotient: q,
      why: `The numerator's degree (${N}) is exactly one more than the denominator's (${D}), so there is no horizontal asymptote. Dividing gives the slant asymptote $y=${q.toTex()}$.`,
    };
  } else {
    const { q } = reducedNum.divmod(reducedDen);
    endAsymptote = {
      kind: "none",
      y: null,
      slant: null,
      quotient: q,
      why: `The numerator's degree (${N}) is at least 2 more than the denominator's (${D}), so there is no horizontal or slant asymptote; the graph follows $y=${q.toTex()}$ at the ends.`,
    };
  }
  features.push(endAsymptote.why);

  // y-intercept
  let yIntercept: Frac | null = null;
  let yInterceptWhy: string;
  const zero = frac(0);
  const holeAtZero = holes.find((h) => h.x.isZero());
  const vaAtZero = vas.find((v) => v.x.isZero());
  if (vaAtZero) yInterceptWhy = "There is a vertical asymptote at $x=0$, so there is no y-intercept.";
  else if (holeAtZero) yInterceptWhy = `$x=0$ is a hole at $(0, ${t(holeAtZero.y)})$, so there is no y-intercept.`;
  else {
    yIntercept = reducedNum.evalFrac(zero).div(reducedDen.evalFrac(zero));
    yInterceptWhy = `$f(0)=${t(yIntercept)}$, so the y-intercept is $(0, ${t(yIntercept)})$.`;
  }
  features.push(yInterceptWhy);
  if (xints.length === 0) {
    features.push("There are no x-intercepts: no factor remains in the numerator after cancelling.");
  }

  const excluded = [...holes.map((h) => h.x), ...vas.map((v) => v.x)].sort((p, q) => p.compare(q));
  const { interval, set } = intervalNotation(excluded);

  return {
    spec,
    numeratorDegree: numRoots.length,
    denominatorDegree: denRoots.length,
    reducedNumRoots,
    reducedDenRoots,
    reducedNum,
    reducedDen,
    holes,
    verticalAsymptotes: vas,
    xIntercepts: xints,
    yIntercept,
    yInterceptWhy,
    endAsymptote,
    excluded,
    domainInterval: interval,
    domainSet: set,
    features,
    originalTex: `\\dfrac{${productTex(numRoots, a)}}{${productTex(denRoots)}}`,
    reducedTex: `\\dfrac{${productTex(reducedNumRoots, a)}}{${productTex(reducedDenRoots)}}`,
  };
}

/** Numeric evaluation of the REDUCED function (NaN at holes and asymptotes). */
export function evalReduced(an: RationalAnalysis, x: number): number {
  for (const e of an.excluded) if (Math.abs(x - e.toNumber()) < 1e-12) return NaN;
  let v = an.spec.a.toNumber();
  for (const r of an.reducedNumRoots) v *= x - r.toNumber();
  for (const r of an.reducedDenRoots) v /= x - r.toNumber();
  return v;
}
