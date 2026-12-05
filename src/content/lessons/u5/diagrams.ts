/**
 * Static diagram builders shared by the u5 lessons. Figures are built in a
 * "world" space (y DOWN, math angles counter-clockwise on screen) and fitted
 * into the abstract viewBox by fitGeo(). Arc measures are drawn as text labels.
 */
import type { Diagram, GeoElement } from "@/lib/questions/types";
import { ang, circleEl, dot, fitGeo, lineIntersect, mid, seg, text, type P } from "@/lib/questions/templates/u5/geo";

/** Raw template tag so LaTeX backslashes need no doubling. */
export const r = String.raw;

const poly = (points: P[]): GeoElement => ({ kind: "polygon", points });

/* ------------------------------ triangles ------------------------------ */

const TA: P = [0, 3.4];
const TB: P = [5.6, 3.0];
const TC: P = [2.4, 0];

export function circumcenterOf(a: P, b: P, c: P): P {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const a2 = a[0] ** 2 + a[1] ** 2;
  const b2 = b[0] ** 2 + b[1] ** 2;
  const c2 = c[0] ** 2 + c[1] ** 2;
  return [(a2 * (b[1] - c[1]) + b2 * (c[1] - a[1]) + c2 * (a[1] - b[1])) / d, (a2 * (c[0] - b[0]) + b2 * (a[0] - c[0]) + c2 * (b[0] - a[0])) / d];
}

function incenterOf(a: P, b: P, c: P): { I: P; r: number } {
  const la = Math.hypot(b[0] - c[0], b[1] - c[1]);
  const lb = Math.hypot(a[0] - c[0], a[1] - c[1]);
  const lc = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const p = la + lb + lc;
  const I: P = [(la * a[0] + lb * b[0] + lc * c[0]) / p, (la * a[1] + lb * b[1] + lc * c[1]) / p];
  const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
  return { I, r: (2 * area) / p };
}

function footOf(p: P, a: P, b: P): P {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  return [a[0] + t * dx, a[1] + t * dy];
}

export type CenterKind = "circumcenter" | "incenter" | "centroid" | "orthocenter";

export function triangleCenter(kind: CenterKind, caption?: string): Diagram {
  const A = TA, B = TB, C = TC;
  const els: GeoElement[] = [poly([A, B, C])];
  const mAB = mid(A, B), mBC = mid(B, C), mCA = mid(C, A);
  let center: P;
  let label: string;
  if (kind === "circumcenter") {
    center = circumcenterOf(A, B, C);
    label = "O";
    const R = Math.hypot(center[0] - A[0], center[1] - A[1]);
    els.push({ kind: "circle", center, r: R, tone: "muted" });
    for (const m of [mAB, mBC, mCA]) els.push(seg(center, m, { tone: "accent", dashed: true }));
    for (const m of [mAB, mBC, mCA]) els.push({ kind: "point", at: m, tone: "accent", hollow: true });
  } else if (kind === "incenter") {
    const { I, r: rr } = incenterOf(A, B, C);
    center = I;
    label = "I";
    els.push({ kind: "circle", center: I, r: rr, tone: "muted" });
    for (const v of [A, B, C]) els.push(seg(v, I, { tone: "accent", dashed: true }));
    for (const [p, q] of [[A, B], [B, C], [C, A]] as [P, P][]) els.push(seg(I, footOf(I, p, q), { tone: "accent" }));
  } else if (kind === "centroid") {
    center = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    label = "G";
    els.push(seg(A, mBC, { tone: "accent" }), seg(B, mCA, { tone: "accent" }), seg(C, mAB, { tone: "accent" }));
    for (const m of [mAB, mBC, mCA]) els.push({ kind: "point", at: m, tone: "accent", hollow: true });
  } else {
    const O = circumcenterOf(A, B, C);
    center = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]];
    label = "H";
    for (const [v, p, q] of [[A, B, C], [B, A, C], [C, A, B]] as [P, P, P][]) els.push(seg(v, footOf(v, p, q), { tone: "accent" }));
  }
  els.push(dot(label, center, [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 0.0001], "accent"));
  els.push(dot("A", A, center), dot("B", B, center), dot("C", C, center));
  return fitGeo(els, { w: 340, h: 270, caption });
}

/** Median figure with labelled pieces x and 2x. */
export function centroidPieces(): Diagram {
  const A = TA, B = TB, C = TC;
  const mBC = mid(B, C);
  const G: P = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const els: GeoElement[] = [poly([A, B, C]), seg(A, G, { tone: "accent", label: "2x" }), seg(G, mBC, { tone: "success", label: "x" }), seg(B, mid(A, C), { tone: "muted", dashed: true }), seg(C, mid(A, B), { tone: "muted", dashed: true })];
  els.push(dot("G", G, A, "accent"), dot("A", A, G), dot("B", B, G), dot("C", C, G), dot("D", mBC, G));
  return fitGeo(els, { w: 340, h: 270, caption: "AD is a median: D is the midpoint of BC. G splits AD into 2x (toward the vertex) and x (toward the midpoint)." });
}

/** Obtuse triangle with orthocenter outside. */
export function obtuseOrtho(): Diagram {
  const A: P = [0, 2.6], B: P = [4.4, 2.6], C: P = [6.6, 0.2];
  const O = circumcenterOf(A, B, C);
  const H: P = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]];
  const els: GeoElement[] = [poly([A, B, C])];
  // altitude from A to line BC (extended), from B to line AC (extended), from C to AB (extended)
  const fa = footOf(A, B, C), fb = footOf(B, A, C), fc = footOf(C, A, B);
  els.push(seg(A, fa, { tone: "accent" }), seg(B, fb, { tone: "accent" }), seg(C, fc, { tone: "accent" }));
  els.push(seg(B, fa, { tone: "muted", dashed: true }), seg(A, fb, { tone: "muted", dashed: true }), seg(B, fc, { tone: "muted", dashed: true }));
  els.push(dot("H", H, [3, 1.5], "accent"), dot("A", A, [3, 1.5]), dot("B", B, [3, 1.5]), dot("C", C, [3, 1.5]));
  return fitGeo(els, { w: 360, h: 270, caption: "Obtuse triangle: the altitudes are drawn to the extended sides and meet outside, at H." });
}

/* ------------------------------ circles ------------------------------ */

/** Chord, tangent and secant labelled. */
export function circleParts(): Diagram {
  const O: P = [0, 0];
  const A = ang(150), B = ang(20), D = ang(235);
  const T = ang(80);
  const tdir: P = [Math.sin((80 * Math.PI) / 180), Math.cos((80 * Math.PI) / 180)];
  const els: GeoElement[] = [circleEl(), { kind: "point", at: O, label: "O", labelOffset: [0, 1] }, seg(A, B, { tone: "accent", label: "chord" }), seg(D, ang(-10, 1.9), { tone: "success" }), seg([T[0] - 1.2 * tdir[0], T[1] - 1.2 * tdir[1]], [T[0] + 1.2 * tdir[0], T[1] + 1.2 * tdir[1]], { tone: "warning" })];
  els.push(text("secant", ang(-30, 1.95), "success"), text("tangent", [T[0] + 0.1, T[1] - 1.45], "warning"), text("minor arc", ang(-95, 1.4), "muted"));
  return fitGeo(els, { w: 380, h: 300, caption: "A chord joins two points of the circle, a secant is a line through two points, and a tangent touches in exactly one point." });
}

/** Central angle 120 and inscribed angle 60 on the same arc. */
export function centralInscribed(): Diagram {
  const A = ang(30), B = ang(150), C = ang(265);
  const els: GeoElement[] = [circleEl(), seg([0, 0], A, { tone: "accent" }), seg([0, 0], B, { tone: "accent" }), seg(C, A, { tone: "success" }), seg(C, B, { tone: "success" })];
  els.push({ kind: "point", at: [0, 0], label: "O", labelOffset: [0, 1] }, dot("A", A, [0, 0]), dot("B", B, [0, 0]), dot("C", C, [0, 0]));
  els.push(text("120°", ang(90, 0.5), "accent"), text("arc 120°", ang(90, 1.3), "accent"), text("60°", ang(265, 0.72), "success"));
  return fitGeo(els, { w: 380, h: 320, caption: "The central angle AOB equals its arc (120 degrees). The inscribed angle ACB on the same arc is half of it (60 degrees)." });
}

/** Inscribed angle in a semicircle. */
export function semicircle(): Diagram {
  const A = ang(180), B = ang(0), C = ang(65);
  const els: GeoElement[] = [circleEl(), seg(A, B, { tone: "accent" }), seg(A, C, { tone: "success" }), seg(B, C, { tone: "success" })];
  els.push({ kind: "angle", vertex: C, from: A, to: B, right: true, tone: "success" });
  els.push(dot("A", A, [0, 0]), dot("B", B, [0, 0]), dot("C", C, [0, 0]), { kind: "point", at: [0, 0], label: "O", labelOffset: [0, 1] });
  return fitGeo(els, { w: 360, h: 300, caption: "AB is a diameter, so arc AB is a semicircle (180 degrees) and the inscribed angle at C is 90 degrees." });
}

/** Two tangents from P. alpha = half-angle at center; minor arc = 2*alpha... here central angle AOB = 180 - alphaP. */
export function twoTangents(minorArc = 100): Diagram {
  const half = minorArc / 2;
  const A = ang(half), B = ang(-half);
  const Pp: P = [1 / Math.cos((half * Math.PI) / 180), 0];
  const major = 360 - minorArc;
  const els: GeoElement[] = [circleEl(), seg(Pp, A, { tone: "warning" }), seg(Pp, B, { tone: "warning" }), seg([0, 0], A, { tone: "muted", dashed: true }), seg([0, 0], B, { tone: "muted", dashed: true })];
  els.push(dot("A", A, [0, 0]), dot("B", B, [0, 0]), dot("P", Pp, [0, 0]), { kind: "point", at: [0, 0], label: "O", labelOffset: [0, 1] });
  els.push(text(`minor ${minorArc}°`, ang(0, 0.62), "success"), text(`major ${major}°`, ang(180, 0.55), "accent"));
  return fitGeo(els, { w: 400, h: 300, caption: "Tangents PA and PB meet outside the circle. The angle at P uses the major and minor arcs between A and B." });
}

/** Two chords crossing inside: arcs 80 (AB) and 110 (CD). */
export function chordsInside(arc1 = 80, arc2 = 110): Diagram {
  // A at 70, B at 70+arc1, C at 215, D at 215+arc2 -> chords AC and BD cross.
  const a0 = 70;
  const A = ang(a0), B = ang(a0 + arc1), C = ang(215), D = ang(215 + arc2);
  const E = lineIntersect(A, C, B, D);
  const els: GeoElement[] = [circleEl(), seg(A, C, { tone: "accent" }), seg(B, D, { tone: "accent" })];
  els.push(dot("A", A, [0, 0]), dot("B", B, [0, 0]), dot("C", C, [0, 0]), dot("D", D, [0, 0]), { kind: "point", at: E, label: "E", labelOffset: [0.2, -1], tone: "accent" });
  els.push(text(`${arc1}°`, ang(a0 + arc1 / 2, 1.28), "success"), text(`${arc2}°`, ang(215 + arc2 / 2, 1.28), "success"));
  return fitGeo(els, { w: 380, h: 320, caption: "Chords AC and BD cross at E. The angle AEB and its vertical angle CED intercept arcs AB and CD." });
}

/** Two secants from outside: far arc and near arc by symmetry. near=2*tn, far=360-2*tf. */
export function secantsOutside(thetaNear = 20, thetaFar = 110): Diagram {
  const N1 = ang(thetaNear), F1 = ang(thetaFar), N2 = ang(-thetaNear), F2 = ang(-thetaFar);
  const Pp = lineIntersect(N1, F1, N2, F2);
  const els: GeoElement[] = [circleEl(), seg(Pp, F1, { tone: "accent" }), seg(Pp, F2, { tone: "accent" })];
  els.push(dot("P", Pp, [0, 0]), dot("A", N1, [0, 0]), dot("B", F1, [0, 0]), dot("C", N2, [0, 0]), dot("D", F2, [0, 0]));
  els.push(text(`near ${2 * thetaNear}°`, ang(0, 0.6), "success"), text(`far ${360 - 2 * thetaFar}°`, ang(180, 0.55), "accent"));
  return fitGeo(els, { w: 420, h: 300, caption: "Two secants from P. The angle at P is half of (far arc - near arc)." });
}

/** Tangent-chord at the point of tangency. Tangent at A (math angle 90); chord AB. Arc AB intercepted = arc. */
export function tangentChord(arc = 118): Diagram {
  const A = ang(90), B = ang(90 - arc);
  const els: GeoElement[] = [circleEl(), seg([-1.9, A[1]], [1.9, A[1]], { tone: "warning" }), seg(A, B, { tone: "accent" })];
  els.push(dot("A", A, [0, 0]), dot("B", B, [0, 0]), text(`arc ${arc}°`, ang(90 - arc / 2, 1.38), "success"));
  return fitGeo(els, { w: 380, h: 300, caption: "The tangent-chord angle at A uses the arc it cuts off, and is half of it." });
}

/** Chord-chord segment lengths. */
export function chordSegments(labels: { ae: string; ec: string; be: string; ed: string }): Diagram {
  const A = ang(105), C = ang(250), B = ang(25), D = ang(190);
  void D;
  const D2 = ang(200);
  const E = lineIntersect(A, C, B, D2);
  const els: GeoElement[] = [circleEl(), seg(A, E, { tone: "accent", label: labels.ae }), seg(E, C, { tone: "accent", label: labels.ec }), seg(B, E, { tone: "success", label: labels.be }), seg(E, D2, { tone: "success", label: labels.ed })];
  els.push(dot("A", A, [0, 0]), dot("B", B, [0, 0]), dot("C", C, [0, 0]), dot("D", D2, [0, 0]), dot("E", E, mid(A, C)));
  return fitGeo(els, { w: 400, h: 320, caption: "Not drawn to scale. Multiply the two pieces of one chord, then the two pieces of the other." });
}

/** Secant-secant lengths. */
export function secantSegments(labels: { out1: string; in1: string; out2: string; in2: string }): Diagram {
  const thetaNear = 22, thetaFar = 118;
  const N1 = ang(thetaNear), F1 = ang(thetaFar), N2 = ang(-thetaNear), F2 = ang(-thetaFar);
  const Pp = lineIntersect(N1, F1, N2, F2);
  const els: GeoElement[] = [circleEl(), seg(Pp, N1, { tone: "accent", label: labels.out1 }), seg(N1, F1, { tone: "success", label: labels.in1 }), seg(Pp, N2, { tone: "accent", label: labels.out2 }), seg(N2, F2, { tone: "success", label: labels.in2 })];
  els.push(dot("P", Pp, [0, 0]), dot("A", N1, [0, 0]), dot("B", F1, [0, 0]), dot("C", N2, [0, 0]), dot("D", F2, [0, 0]));
  return fitGeo(els, { w: 420, h: 300, caption: "Not drawn to scale. Outside part times whole secant is the same for both secants." });
}

/** Tangent-secant lengths. */
export function tangentSecantSegments(labels: { tan: string; out: string; inside: string }): Diagram {
  const alpha = 52;
  const T = ang(alpha);
  const Pp: P = [1 / Math.cos((alpha * Math.PI) / 180), 0];
  // secant from P toward direction slightly downward-left through circle
  const dir = -168; // math degrees from P
  const dx = Math.cos((dir * Math.PI) / 180), dy = -Math.sin((dir * Math.PI) / 180);
  const fx = Pp[0], fy = Pp[1];
  const b = 2 * (fx * dx + fy * dy), c = fx * fx + fy * fy - 1;
  const disc = Math.sqrt(b * b - 4 * c);
  const t1 = (-b - disc) / 2, t2 = (-b + disc) / 2;
  const N: P = [fx + t1 * dx, fy + t1 * dy], F: P = [fx + t2 * dx, fy + t2 * dy];
  const els: GeoElement[] = [circleEl(), seg(Pp, T, { tone: "warning", label: labels.tan }), seg(Pp, N, { tone: "accent", label: labels.out }), seg(N, F, { tone: "success", label: labels.inside })];
  els.push(dot("P", Pp, [0, 0]), dot("T", T, [0, 0]), dot("A", N, [0, 0]), dot("B", F, [0, 0]));
  return fitGeo(els, { w: 420, h: 300, caption: "Not drawn to scale. Tangent squared equals outside part times whole secant." });
}

/** A filled sector (polygon sampled along the arc). */
export function sectorFigure(theta: number, radiusLabel: string, caption?: string): Diagram {
  const pts: P[] = [[0, 0]];
  const n = Math.max(8, Math.round(theta / 5));
  for (let i = 0; i <= n; i++) pts.push(ang((theta * i) / n - theta / 2));
  const A = ang(-theta / 2), B = ang(theta / 2);
  const els: GeoElement[] = [{ kind: "circle", center: [0, 0], r: 1, tone: "muted", dashed: true }, { kind: "polygon", points: pts, tone: "accent", fill: true }];
  els.push(seg([0, 0], ang(0, 1), { tone: "default", label: radiusLabel }));
  els.push({ kind: "point", at: [0, 0], label: "O", labelOffset: [-1, 0] }, dot("A", A, [0, 0]), dot("B", B, [0, 0]), text(`${theta}°`, ang(180, 0.28) , "accent"));
  return fitGeo(els, { w: 360, h: 300, caption });
}

/* ------------------------------ quadrilaterals ------------------------------ */

/** Parallelogram ABCD with diagonals meeting at E. */
export function parallelogram(opts: { caption?: string; labels?: boolean } = {}): Diagram {
  const A: P = [0, 3], B: P = [1.4, 0], C: P = [5.4, 0], D: P = [4, 3];
  const E = mid(A, C);
  const els: GeoElement[] = [poly([A, B, C, D]), seg(A, C, { tone: "accent", dashed: true }), seg(B, D, { tone: "accent", dashed: true })];
  els.push(dot("A", A, E), dot("B", B, E), dot("C", C, E), dot("D", D, E), { kind: "point", at: E, label: "E", labelOffset: [0, -1], tone: "accent" });
  return fitGeo(els, { w: 380, h: 250, caption: opts.caption });
}

/** Parallelogram with only diagonal BD drawn (for the opposite-sides proof). */
export function parallelogramProof(): Diagram {
  const A: P = [0, 3], B: P = [1.4, 0], C: P = [5.4, 0], D: P = [4, 3];
  const els: GeoElement[] = [poly([A, B, C, D]), seg(B, D, { tone: "accent", dashed: true })];
  els.push(dot("A", A, mid(B, D)), dot("B", B, mid(B, D)), dot("C", C, mid(B, D)), dot("D", D, mid(B, D)));
  return fitGeo(els, { w: 380, h: 250, caption: "ABCD is a parallelogram. Drawing diagonal BD creates two triangles that share BD." });
}

/** Graph diagram of a polygon with labelled vertices. */
export function coordPolygon(pts: { l: string; p: [number, number] }[], x: [number, number], y: [number, number], caption?: string): Diagram {
  return {
    type: "graph",
    x,
    y,
    step: 1,
    curves: [{ kind: "polyline", points: pts.map((q) => q.p), closed: true, tone: "accent" }],
    points: pts.map((q) => ({ x: q.p[0], y: q.p[1], label: q.l })),
    caption,
  };
}

/** Table diagram helper. */
export function table(headers: string[], rows: string[][], caption?: string): Diagram {
  return { type: "table", headers, rows, caption };
}
