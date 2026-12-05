/**
 * Coordinate-geometry classification of quadrilaterals (the method used in
 * class): slopes for parallel/perpendicular, distance formula for congruence,
 * midpoints and diagonals. Integer vertices keep every comparison exact.
 *
 * Course convention (Mr. Gloade): a trapezoid has EXACTLY ONE pair of parallel
 * sides; a kite has two pairs of adjacent congruent sides and no opposite
 * sides congruent (so a rhombus is not a kite).
 */
import { Frac } from "../math/frac";

export type IPt = readonly [number, number];
export type Quad = readonly [IPt, IPt, IPt, IPt];

export type QuadKind =
  | "square"
  | "rectangle"
  | "rhombus"
  | "parallelogram"
  | "kite"
  | "isosceles trapezoid"
  | "trapezoid"
  | "quadrilateral"
  | "invalid";

export interface SideInfo {
  name: string;
  from: IPt;
  to: IPt;
  dx: number;
  dy: number;
  /** null when vertical */
  slope: Frac | null;
  len2: number;
  length: number;
}

export interface QuadAnalysis {
  kind: QuadKind;
  /** Why it is invalid, when kind === "invalid". */
  invalidReason?: string;
  sides: [SideInfo, SideInfo, SideInfo, SideInfo];
  diagonals: [SideInfo, SideInfo];
  /** midpoints of the diagonals AC and BD */
  midpoints: [[Frac, Frac], [Frac, Frac]];
  facts: {
    abParallelCd: boolean;
    bcParallelDa: boolean;
    oppositeSidesCongruent: boolean;
    adjacentPairsCongruent: boolean;
    allSidesCongruent: boolean;
    rightAngles: boolean;
    diagonalsCongruent: boolean;
    diagonalsPerpendicular: boolean;
    diagonalsBisect: boolean;
    legsCongruent: boolean;
  };
  /** Plain-English evidence for the classification (RichText with $math$). */
  reasons: string[];
  perimeter: number;
  area: number;
}

const NAMES = ["A", "B", "C", "D"] as const;

function side(name: string, from: IPt, to: IPt): SideInfo {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len2 = dx * dx + dy * dy;
  return { name, from, to, dx, dy, slope: dx === 0 ? null : new Frac(dy, dx), len2, length: Math.sqrt(len2) };
}

const cross = (a: SideInfo, b: SideInfo) => a.dx * b.dy - a.dy * b.dx;
const dotp = (a: SideInfo, b: SideInfo) => a.dx * b.dx + a.dy * b.dy;

function segmentsCross(p1: IPt, p2: IPt, p3: IPt, p4: IPt): boolean {
  const o = (a: IPt, b: IPt, c: IPt) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  const d1 = o(p3, p4, p1), d2 = o(p3, p4, p2), d3 = o(p1, p2, p3), d4 = o(p1, p2, p4);
  return d1 * d2 < 0 && d3 * d4 < 0;
}

export function slopeTex(s: Frac | null): string {
  return s === null ? "\\text{undefined}" : s.toTex();
}

/** √n of an integer as simplified LaTeX; perfect squares give integers. */
export function sqrtTex(n: number): string {
  if (n === 0) return "0";
  let outside = 1;
  let inside = n;
  for (let f = 2; f * f <= inside; f++) {
    while (inside % (f * f) === 0) {
      inside /= f * f;
      outside *= f;
    }
  }
  if (inside === 1) return `${outside}`;
  return `${outside === 1 ? "" : outside}\\sqrt{${inside}}`;
}

export function analyzeQuad(q: Quad): QuadAnalysis {
  const [A, B, C, D] = q;
  const sides: QuadAnalysis["sides"] = [side("AB", A, B), side("BC", B, C), side("CD", C, D), side("DA", D, A)];
  const diagonals: QuadAnalysis["diagonals"] = [side("AC", A, C), side("BD", B, D)];
  const half = (p: IPt, r: IPt): [Frac, Frac] => [new Frac(p[0] + r[0], 2), new Frac(p[1] + r[1], 2)];
  const midpoints: QuadAnalysis["midpoints"] = [half(A, C), half(B, D)];
  const [ab, bc, cd, da] = sides;
  const [ac, bd] = diagonals;

  const area = Math.abs(A[0] * B[1] - B[0] * A[1] + (B[0] * C[1] - C[0] * B[1]) + (C[0] * D[1] - D[0] * C[1]) + (D[0] * A[1] - A[0] * D[1])) / 2;
  const perimeter = sides.reduce((s, x) => s + x.length, 0);

  const base = {
    sides,
    diagonals,
    midpoints,
    perimeter,
    area,
    facts: {
      abParallelCd: false,
      bcParallelDa: false,
      oppositeSidesCongruent: false,
      adjacentPairsCongruent: false,
      allSidesCongruent: false,
      rightAngles: false,
      diagonalsCongruent: false,
      diagonalsPerpendicular: false,
      diagonalsBisect: false,
      legsCongruent: false,
    },
    reasons: [] as string[],
  };

  // Validity
  const distinct = new Set(q.map((p) => `${p[0]},${p[1]}`)).size === 4;
  if (!distinct) return { ...base, kind: "invalid", invalidReason: "Two vertices coincide." };
  const collinear3 = [
    cross(ab, bc) === 0,
    cross(bc, cd) === 0,
    cross(cd, da) === 0,
    cross(da, ab) === 0,
  ].some(Boolean);
  if (collinear3) return { ...base, kind: "invalid", invalidReason: "Three consecutive vertices are collinear, so this is not a quadrilateral." };
  if (segmentsCross(A, B, C, D) || segmentsCross(B, C, D, A)) {
    return { ...base, kind: "invalid", invalidReason: "The sides cross each other. Reorder the vertices so A, B, C, D go around the figure." };
  }

  const abCd = cross(ab, cd) === 0;
  const bcDa = cross(bc, da) === 0;
  const oppCong = ab.len2 === cd.len2 && bc.len2 === da.len2;
  const adjCong = (ab.len2 === bc.len2 && cd.len2 === da.len2) || (ab.len2 === da.len2 && bc.len2 === cd.len2);
  const allCong = ab.len2 === bc.len2 && bc.len2 === cd.len2 && cd.len2 === da.len2;
  const rightAngles = dotp(ab, bc) === 0 && dotp(bc, cd) === 0 && dotp(cd, da) === 0 && dotp(da, ab) === 0;
  const diagCong = ac.len2 === bd.len2;
  const diagPerp = dotp(ac, bd) === 0;
  const diagBisect = midpoints[0][0].equals(midpoints[1][0]) && midpoints[0][1].equals(midpoints[1][1]);
  const parallelPairs = (abCd ? 1 : 0) + (bcDa ? 1 : 0);
  const legsCong = (abCd && !bcDa && bc.len2 === da.len2) || (bcDa && !abCd && ab.len2 === cd.len2);

  const facts = {
    abParallelCd: abCd,
    bcParallelDa: bcDa,
    oppositeSidesCongruent: oppCong,
    adjacentPairsCongruent: adjCong,
    allSidesCongruent: allCong,
    rightAngles,
    diagonalsCongruent: diagCong,
    diagonalsPerpendicular: diagPerp,
    diagonalsBisect: diagBisect,
    legsCongruent: legsCong,
  };

  let kind: QuadKind;
  const reasons: string[] = [];
  const slopes = `$m_{AB}=${slopeTex(ab.slope)}$, $m_{BC}=${slopeTex(bc.slope)}$, $m_{CD}=${slopeTex(cd.slope)}$, $m_{DA}=${slopeTex(da.slope)}$`;
  if (parallelPairs === 2) {
    reasons.push(`Both pairs of opposite sides are parallel (${slopes}), so it is a parallelogram.`);
    if (allCong && rightAngles) {
      kind = "square";
      reasons.push("All four sides are congruent and the consecutive slopes are negative reciprocals (all angles are right angles), so it is a square.");
    } else if (rightAngles) {
      kind = "rectangle";
      reasons.push("Consecutive sides are perpendicular (slopes are negative reciprocals, or one is vertical and one horizontal), so it is a rectangle.");
      reasons.push("The diagonals are congruent." );
    } else if (allCong) {
      kind = "rhombus";
      reasons.push(`All four sides have length $${sqrtTex(ab.len2)}$, so it is a rhombus. Its diagonals are perpendicular.`);
    } else {
      kind = "parallelogram";
      reasons.push("Opposite sides are congruent, but the sides are not all equal and the angles are not right angles.");
    }
  } else if (parallelPairs === 1) {
    if (legsCong) {
      kind = "isosceles trapezoid";
      reasons.push(`Exactly one pair of sides is parallel (${slopes}).`);
      reasons.push("The nonparallel sides (legs) are congruent, so it is an isosceles trapezoid. Its diagonals are congruent.");
    } else {
      kind = "trapezoid";
      reasons.push(`Exactly one pair of sides is parallel (${slopes}), so it is a trapezoid.`);
      reasons.push("The legs are not congruent, so it is not isosceles.");
    }
  } else if (adjCong && !oppCong) {
    kind = "kite";
    reasons.push(`No pair of opposite sides is parallel (${slopes}).`);
    reasons.push("Two pairs of adjacent sides are congruent and opposite sides are not, so it is a kite. Its diagonals are perpendicular.");
  } else {
    kind = "quadrilateral";
    reasons.push(`No pair of opposite sides is parallel (${slopes}).`);
    reasons.push("No two pairs of adjacent sides are congruent, so it is a general quadrilateral.");
  }
  return { ...base, kind, facts, reasons };
}

export const KIND_LABEL: Record<QuadKind, string> = {
  square: "Square",
  rectangle: "Rectangle",
  rhombus: "Rhombus",
  parallelogram: "Parallelogram",
  kite: "Kite",
  "isosceles trapezoid": "Isosceles trapezoid",
  trapezoid: "Trapezoid",
  quadrilateral: "Quadrilateral",
  invalid: "Not a quadrilateral",
};

/** All names that apply (e.g. a square is also a rectangle, rhombus, parallelogram). */
export function allNames(a: QuadAnalysis): string[] {
  switch (a.kind) {
    case "square":
      return ["square", "rectangle", "rhombus", "parallelogram", "quadrilateral"];
    case "rectangle":
    case "rhombus":
      return [a.kind, "parallelogram", "quadrilateral"];
    case "parallelogram":
      return ["parallelogram", "quadrilateral"];
    case "kite":
    case "trapezoid":
    case "isosceles trapezoid":
      return [a.kind, "quadrilateral"];
    case "quadrilateral":
      return ["quadrilateral"];
    default:
      return [];
  }
}

export { NAMES as VERTEX_NAMES };

/** Preset shapes for quick exploration. */
export const QUAD_PRESETS: { id: string; label: string; pts: Quad }[] = [
  { id: "square", label: "Square", pts: [[-2, -2], [2, -2], [2, 2], [-2, 2]] },
  { id: "rectangle", label: "Rectangle", pts: [[-4, -2], [4, -2], [4, 2], [-4, 2]] },
  { id: "rhombus", label: "Rhombus", pts: [[-4, 0], [0, -2], [4, 0], [0, 2]] },
  { id: "parallelogram", label: "Parallelogram", pts: [[-4, -2], [2, -2], [5, 2], [-1, 2]] },
  { id: "kite", label: "Kite", pts: [[-4, 0], [0, -2], [4, 0], [0, 4]] },
  { id: "trapezoid", label: "Trapezoid", pts: [[-4, -2], [4, -2], [2, 2], [-1, 2]] },
  { id: "isosceles", label: "Isosceles trapezoid", pts: [[-4, -2], [4, -2], [2, 2], [-2, 2]] },
  { id: "general", label: "General", pts: [[-4, -2], [3, -3], [4, 2], [-2, 3]] },
];
