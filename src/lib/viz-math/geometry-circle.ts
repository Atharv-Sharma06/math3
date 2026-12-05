/**
 * Circle helpers: equation forms (exact, via Frac), completing the square,
 * angle/arc theorems and segment-length relationships.
 */
import { Frac, gcd } from "../math/frac";
import { simplifySqrt } from "../math/tex";
import {
  angleBetween,
  angleOf,
  arcAvoiding,
  dist,
  lineCircle,
  normDeg,
  onCircle,
  sub,
  tangentPoints,
  len,
  type Pt,
} from "./geometry";

/* ------------------------------------------------------------------ */
/* Circle equation                                                     */
/* ------------------------------------------------------------------ */

export interface CircleForm {
  h: Frac;
  k: Frac;
  /** r squared */
  r2: Frac;
}

export interface GeneralCoeffs {
  D: Frac;
  E: Frac;
  F: Frac;
}

/** (x−h)² + (y−k)² = r²  →  x² + y² + Dx + Ey + F = 0. */
export function toGeneral(c: CircleForm): GeneralCoeffs {
  return {
    D: c.h.mul(-2),
    E: c.k.mul(-2),
    F: c.h.mul(c.h).add(c.k.mul(c.k)).sub(c.r2),
  };
}

/** x² + y² + Dx + Ey + F = 0  →  (x−h)² + (y−k)² = r². r2 may be ≤ 0 (point / empty). */
export function fromGeneral({ D, E, F }: GeneralCoeffs): CircleForm {
  const h = D.div(-2);
  const k = E.div(-2);
  return { h, k, r2: h.mul(h).add(k.mul(k)).sub(F) };
}

/** Circle through integer-ish center and a point on it. */
export function circleFromCenterPoint(center: readonly [number, number], through: readonly [number, number]): CircleForm {
  const h = Frac.of(center[0]);
  const k = Frac.of(center[1]);
  const dx = Frac.of(through[0]).sub(h);
  const dy = Frac.of(through[1]).sub(k);
  return { h, k, r2: dx.mul(dx).add(dy.mul(dy)) };
}

const isNeg = (f: Frac) => f.n < 0;

/** "+ 3" / "- 3" suffix for a LaTeX constant. */
function sgn(f: Frac): string {
  return isNeg(f) ? `- ${f.abs().toTex()}` : `+ ${f.toTex()}`;
}

/** "(x - h)^2" or "x^2" when h = 0. */
function sqTerm(v: string, c: Frac): string {
  return c.isZero() ? `${v}^2` : `\\left(${v} ${sgn(c.neg())}\\right)^2`;
}

/** Coefficient of the linear term: "+ 6x", "- x", or "" when zero. */
function linTerm(c: Frac, v: string): string {
  if (c.isZero()) return "";
  const a = c.abs();
  const coef = a.equals(1) ? "" : a.toTex();
  return ` ${isNeg(c) ? "-" : "+"} ${coef}${v}`;
}

export function standardTex(c: CircleForm): string {
  return `${sqTerm("x", c.h)} + ${sqTerm("y", c.k)} = ${c.r2.toTex()}`;
}

export function generalTex({ D, E, F }: GeneralCoeffs): string {
  return `x^2 + y^2${linTerm(D, "x")}${linTerm(E, "y")}${F.isZero() ? "" : ` ${sgn(F)}`} = 0`;
}

/** Exact radius as LaTeX (√n simplified; rational radicands handled). */
export function radiusTex(r2: Frac): string {
  if (r2.sign() <= 0) return r2.isZero() ? "0" : "\\text{none}";
  // sqrt(n/d) = sqrt(n*d) / d, then reduce the coefficient against d.
  const { outside, inside } = simplifySqrt(r2.n * r2.d);
  const g = gcd(outside, r2.d);
  const coef = outside / g;
  const den = r2.d / g;
  if (inside === 1) return new Frac(coef, den).toTex();
  const top = `${coef === 1 ? "" : coef}\\sqrt{${inside}}`;
  return den === 1 ? top : `\\frac{${top}}{${den}}`;
}

export function radiusValue(r2: Frac): number {
  return r2.sign() > 0 ? Math.sqrt(r2.toNumber()) : 0;
}

/** (v − c)² expanded: v² − 2c·v + c² (v² alone when c = 0). */
function expandSquare(v: string, c: Frac): string {
  if (c.isZero()) return `${v}^2`;
  return `${v}^2${linTerm(c.mul(-2), v)} ${sgn(c.mul(c))}`;
}

/** Steps that turn the standard form into the general form. */
export function expandSteps(c: CircleForm): CompleteSquareStep[] {
  const g = toGeneral(c);
  const consts = c.h.mul(c.h).add(c.k.mul(c.k));
  return [
    { title: "Start with the standard form", tex: standardTex(c) },
    { title: "Expand each squared binomial", tex: `${expandSquare("x", c.h)} + ${expandSquare("y", c.k)} = ${c.r2.toTex()}` },
    {
      title: "Move r² to the left side and combine the constants",
      tex: `x^2 + y^2${linTerm(g.D, "x")}${linTerm(g.E, "y")} + ${consts.toTex()} - ${c.r2.toTex()} = 0`,
    },
    { title: "General form", tex: generalTex(g) },
  ];
}

export interface CompleteSquareStep {
  title: string;
  tex: string;
}

export interface CompleteSquare {
  steps: CompleteSquareStep[];
  circle: CircleForm;
  kind: "circle" | "point" | "empty";
}

/** Worked "complete the square" steps from the general form. */
export function completeSquareSteps(g: GeneralCoeffs): CompleteSquare {
  const { D, E, F } = g;
  const circle = fromGeneral(g);
  const halfD = D.div(2);
  const halfE = E.div(2);
  const addX = halfD.mul(halfD);
  const addY = halfE.mul(halfE);
  const xGroup = `x^2${linTerm(D, "x")}`;
  const yGroup = `y^2${linTerm(E, "y")}`;
  const negF = F.neg();
  const rhsAdds = `${negF.toTex()} + ${addX.toTex()} + ${addY.toTex()}`;
  const steps: CompleteSquareStep[] = [
    { title: "Start with the general form", tex: generalTex(g) },
    { title: "Group the x terms and the y terms; move the constant right", tex: `\\left(${xGroup}\\right) + \\left(${yGroup}\\right) = ${negF.toTex()}` },
    {
      title: D.isZero() && E.isZero() ? "Nothing to complete: both linear terms are zero" : "Add (half the coefficient)² to both sides",
      tex: `\\left(${xGroup} + ${addX.toTex()}\\right) + \\left(${yGroup} + ${addY.toTex()}\\right) = ${rhsAdds}`,
    },
    {
      title: "Factor each perfect-square trinomial and simplify the right side",
      tex: `${sqTerm("x", circle.h)} + ${sqTerm("y", circle.k)} = ${circle.r2.toTex()}`,
    },
  ];
  const kind = circle.r2.sign() > 0 ? "circle" : circle.r2.isZero() ? "point" : "empty";
  return { steps, circle, kind };
}

/* ------------------------------------------------------------------ */
/* Angle & arc theorems (circle centered at c, radius r)               */
/* ------------------------------------------------------------------ */

export interface InscribedResult {
  /** Arc AB that does not contain C (degrees). */
  arc: number;
  inscribed: number;
  /** Central angle AOB measured through the same arc (may exceed 180). */
  central: number;
}

/** Inscribed angle ACB and the intercepted arc AB (the arc not containing C). */
export function inscribedAngle(c: Pt, r: number, a: number, b: number, vertex: number): InscribedResult {
  const arc = arcAvoiding(a, b, vertex);
  return { arc, inscribed: angleBetween(onCircle(c, r, vertex), onCircle(c, r, a), onCircle(c, r, b)), central: arc };
}

export interface ChordsInside {
  P: Pt;
  arcAB: number;
  arcCD: number;
  angleAPB: number;
}

/** Cyclic A, B, C, D: chords AC and BD meet at P; ∠APB = ½(arc AB + arc CD). */
export function chordsInside(c: Pt, r: number, angles: readonly [number, number, number, number]): ChordsInside | null {
  const [a, b, cc, d] = angles;
  const A = onCircle(c, r, a);
  const B = onCircle(c, r, b);
  const C = onCircle(c, r, cc);
  const D = onCircle(c, r, d);
  const u = sub(C, A);
  const v = sub(D, B);
  const den = u[0] * v[1] - u[1] * v[0];
  if (Math.abs(den) < 1e-12) return null;
  const w = sub(B, A);
  const t = (w[0] * v[1] - w[1] * v[0]) / den;
  const P: Pt = [A[0] + u[0] * t, A[1] + u[1] * t];
  return {
    P,
    arcAB: arcAvoiding(a, b, cc),
    arcCD: arcAvoiding(cc, d, a),
    angleAPB: angleBetween(P, A, B),
  };
}

export interface SecantCut {
  near: Pt;
  far: Pt;
  /** distance from P to the near / far intersection */
  dNear: number;
  dFar: number;
}

/** Line through P and Q: its two intersections with the circle, sorted by distance from P. */
export function secantThrough(P: Pt, c: Pt, r: number, Q: Pt): SecantCut | null {
  const dir = sub(Q, P);
  const l = len(dir);
  if (l < 1e-12) return null;
  const ts = lineCircle(P, dir, c, r);
  if (!ts) return null;
  const pts = ts.map((t) => ({ p: [P[0] + dir[0] * t, P[1] + dir[1] * t] as Pt, d: Math.abs(t) * l }));
  pts.sort((x, y) => x.d - y.d);
  return { near: pts[0]!.p, far: pts[1]!.p, dNear: pts[0]!.d, dFar: pts[1]!.d };
}

export interface OutsideResult {
  angle: number;
  farArc: number;
  nearArc: number;
}

function angOf(c: Pt, p: Pt): number {
  return angleOf(sub(p, c));
}

/** Two secants from external P: ∠ = ½(far arc − near arc). */
export function twoSecants(P: Pt, c: Pt, r: number, Q1: Pt, Q2: Pt): (OutsideResult & { s1: SecantCut; s2: SecantCut }) | null {
  const s1 = secantThrough(P, c, r, Q1);
  const s2 = secantThrough(P, c, r, Q2);
  if (!s1 || !s2) return null;
  const n1 = angOf(c, s1.near), f1 = angOf(c, s1.far), n2 = angOf(c, s2.near), f2 = angOf(c, s2.far);
  const farArc = arcAvoiding(f1, f2, n1);
  const nearArc = arcAvoiding(n1, n2, f1);
  return { s1, s2, farArc, nearArc, angle: angleBetween(P, s1.far, s2.far) };
}

/** Tangent + secant from external P. `flip` chooses the other tangent point. */
export function tangentSecant(
  P: Pt,
  c: Pt,
  r: number,
  Q: Pt,
  flip = false,
): (OutsideResult & { T: Pt; s: SecantCut; tangentLength: number }) | null {
  const s = secantThrough(P, c, r, Q);
  const tp = tangentPoints(P, c, r);
  if (!s || !tp) return null;
  // Default: the tangent point closer to the secant's far point.
  const [t1, t2] = tp;
  let T = dist(t1, s.far) <= dist(t2, s.far) ? t1 : t2;
  if (flip) T = T === t1 ? t2 : t1;
  const tA = angOf(c, T), nA = angOf(c, s.near), fA = angOf(c, s.far);
  const farArc = arcAvoiding(tA, fA, nA);
  const nearArc = arcAvoiding(tA, nA, fA);
  return { T, s, farArc, nearArc, angle: angleBetween(P, T, s.far), tangentLength: Math.sqrt(Math.max(0, dist(P, c) ** 2 - r * r)) };
}

/** Two tangents from external P: ∠ = ½(major arc − minor arc) = 180° − minor arc. */
export function twoTangents(P: Pt, c: Pt, r: number): (OutsideResult & { T1: Pt; T2: Pt }) | null {
  const tp = tangentPoints(P, c, r);
  if (!tp) return null;
  const [T1, T2] = tp;
  const a1 = angOf(c, T1), a2 = angOf(c, T2);
  const mid = angOf(c, P);
  const minor = arcAvoiding(a1, a2, normDeg(mid + 180));
  return { T1, T2, nearArc: minor, farArc: 360 - minor, angle: angleBetween(P, T1, T2) };
}

export interface TangentChord {
  T: Pt;
  B: Pt;
  /** ccw arc from T to B */
  arc: number;
  /** angle between chord TB and the ccw-direction tangent ray (equals arc/2) */
  angle: number;
  /** angle on the other side of the tangent (equals (360 − arc)/2) */
  other: number;
  /** Points on the two tangent rays. */
  rayCcw: Pt;
  rayCw: Pt;
}

export function tangentChord(c: Pt, r: number, tDeg: number, bDeg: number, rayLen = r): TangentChord {
  const T = onCircle(c, r, tDeg);
  const B = onCircle(c, r, bDeg);
  const ccwDir: Pt = [-Math.sin((tDeg * Math.PI) / 180), Math.cos((tDeg * Math.PI) / 180)];
  const rayCcw: Pt = [T[0] + ccwDir[0] * rayLen, T[1] + ccwDir[1] * rayLen];
  const rayCw: Pt = [T[0] - ccwDir[0] * rayLen, T[1] - ccwDir[1] * rayLen];
  return {
    T,
    B,
    arc: normDeg(bDeg - tDeg),
    angle: angleBetween(T, rayCcw, B),
    other: angleBetween(T, rayCw, B),
    rayCcw,
    rayCw,
  };
}

/* ------------------------------------------------------------------ */
/* Segment lengths                                                     */
/* ------------------------------------------------------------------ */

export interface ChordProducts {
  chord1: SecantCut;
  chord2: SecantCut;
  a: number;
  b: number;
  c: number;
  d: number;
  product1: number;
  product2: number;
}

/** Two chords through interior P (each defined by P and a point on the circle). */
export function chordChord(P: Pt, c: Pt, r: number, Q1: Pt, Q2: Pt): ChordProducts | null {
  const c1 = secantThrough(P, c, r, Q1);
  const c2 = secantThrough(P, c, r, Q2);
  if (!c1 || !c2) return null;
  return { chord1: c1, chord2: c2, a: c1.dNear, b: c1.dFar, c: c2.dNear, d: c2.dFar, product1: c1.dNear * c1.dFar, product2: c2.dNear * c2.dFar };
}

export interface SecantProducts {
  s1: SecantCut;
  s2: SecantCut;
  /** whole = far distance, outside = near distance */
  whole1: number;
  outside1: number;
  whole2: number;
  outside2: number;
  product1: number;
  product2: number;
}

export function secantSecant(P: Pt, c: Pt, r: number, Q1: Pt, Q2: Pt): SecantProducts | null {
  const s1 = secantThrough(P, c, r, Q1);
  const s2 = secantThrough(P, c, r, Q2);
  if (!s1 || !s2) return null;
  return {
    s1,
    s2,
    whole1: s1.dFar,
    outside1: s1.dNear,
    whole2: s2.dFar,
    outside2: s2.dNear,
    product1: s1.dFar * s1.dNear,
    product2: s2.dFar * s2.dNear,
  };
}

export interface TangentSecantProducts {
  T: Pt;
  s: SecantCut;
  t: number;
  whole: number;
  outside: number;
  tSquared: number;
  product: number;
}

export function tangentSecantProducts(P: Pt, c: Pt, r: number, Q: Pt, flip = false): TangentSecantProducts | null {
  const ts = tangentSecant(P, c, r, Q, flip);
  if (!ts) return null;
  return { T: ts.T, s: ts.s, t: ts.tangentLength, whole: ts.s.dFar, outside: ts.s.dNear, tSquared: ts.tangentLength ** 2, product: ts.s.dFar * ts.s.dNear };
}
