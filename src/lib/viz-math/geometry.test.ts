import { describe, expect, it } from "vitest";
import {
  angleBetween,
  arcAvoiding,
  centroid,
  circumcenter,
  clampCyclic,
  dist,
  footOnLine,
  incircle,
  lineCircle,
  lineIntersect,
  locateInTriangle,
  normDeg,
  orthocenter,
  tangentPoints,
  triangleKind,
  type Pt,
} from "./geometry";

const near = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol);
const nearPt = (a: Pt, b: Pt, tol = 1e-9) => {
  near(a[0], b[0], tol);
  near(a[1], b[1], tol);
};

describe("angles", () => {
  it("normalizes degrees", () => {
    expect(normDeg(-90)).toBe(270);
    expect(normDeg(720)).toBe(0);
    expect(normDeg(360)).toBe(0);
  });
  it("angleBetween", () => {
    near(angleBetween([0, 0], [1, 0], [0, 1]), 90);
    near(angleBetween([0, 0], [1, 0], [-1, 0]), 180);
    expect(angleBetween([0, 0], [0, 0], [1, 1])).toBe(0);
  });
  it("arcAvoiding picks the arc that excludes the third point", () => {
    expect(arcAvoiding(0, 90, 200)).toBe(90);
    expect(arcAvoiding(0, 90, 45)).toBe(270);
    expect(arcAvoiding(350, 10, 180)).toBeCloseTo(20);
  });
  it("clampCyclic keeps order and gap", () => {
    const out = clampCyclic([0, 90, 180, 270], 1, 200, 10);
    expect(out[1]).toBeCloseTo(170);
    const out2 = clampCyclic([0, 90, 180, 270], 1, 5, 10);
    expect(out2[1]).toBeCloseTo(10);
    const out3 = clampCyclic([0, 90, 180, 270], 1, 120, 10);
    expect(out3[1]).toBeCloseTo(120);
    // behind the previous point snaps to the lower bound
    const out4 = clampCyclic([0, 90, 180, 270], 1, 340, 10);
    expect(out4[1]).toBeCloseTo(10);
  });
});

describe("lines and circles", () => {
  it("lineIntersect", () => {
    const r = lineIntersect([0, 0], [1, 1], [0, 2], [1, -1])!;
    nearPt(r.pt, [1, 1]);
    expect(lineIntersect([0, 0], [1, 0], [0, 1], [2, 0])).toBeNull();
  });
  it("footOnLine", () => nearPt(footOnLine([3, 4], [0, 0], [10, 0]), [3, 0]));
  it("lineCircle", () => {
    const t = lineCircle([-5, 0], [1, 0], [0, 0], 2)!;
    near(t[0], 3);
    near(t[1], 7);
    expect(lineCircle([0, 5], [1, 0], [0, 0], 2)).toBeNull();
  });
  it("tangentPoints are perpendicular to the radius", () => {
    const [t1, t2] = tangentPoints([5, 0], [0, 0], 3)!;
    near(t1[0] * (t1[0] - 5) + t1[1] * t1[1], 0);
    near(t2[0] * (t2[0] - 5) + t2[1] * t2[1], 0);
    expect(tangentPoints([1, 0], [0, 0], 3)).toBeNull();
  });
});

describe("triangle centers", () => {
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 5];
  it("circumcenter is equidistant", () => {
    const o = circumcenter(A, B, C)!;
    near(dist(o, A), dist(o, B));
    near(dist(o, B), dist(o, C));
  });
  it("circumcenter of 3-4-5 right triangle is hypotenuse midpoint", () => {
    nearPt(circumcenter([0, 0], [4, 0], [0, 3])!, [2, 1.5]);
  });
  it("centroid is the average and splits medians 2:1", () => {
    const g = centroid(A, B, C);
    nearPt(g, [8 / 3, 5 / 3]);
    const m: Pt = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    near(dist(A, g) / dist(g, m), 2);
  });
  it("orthocenter satisfies perpendicularity; Euler 2:1", () => {
    const h = orthocenter(A, B, C)!;
    near((h[0] - A[0]) * (B[0] - C[0]) + (h[1] - A[1]) * (B[1] - C[1]), 0);
    near((h[0] - B[0]) * (A[0] - C[0]) + (h[1] - B[1]) * (A[1] - C[1]), 0);
    const o = circumcenter(A, B, C)!;
    const g = centroid(A, B, C);
    near(dist(o, g) * 2, dist(g, h));
  });
  it("orthocenter of an obtuse triangle lies outside", () => {
    const p: Pt = [0, 0], q: Pt = [10, 0], r: Pt = [3, 1];
    expect(triangleKind(p, q, r)).toBe("obtuse");
    expect(locateInTriangle(orthocenter(p, q, r)!, p, q, r)).toBe("outside");
  });
  it("right triangle: orthocenter at the right-angle vertex, circumcenter on hypotenuse", () => {
    const p: Pt = [0, 0], q: Pt = [4, 0], r: Pt = [0, 3];
    expect(triangleKind(p, q, r)).toBe("right");
    nearPt(orthocenter(p, q, r)!, [0, 0]);
    expect(locateInTriangle(circumcenter(p, q, r)!, p, q, r)).toBe("on");
    expect(locateInTriangle(orthocenter(p, q, r)!, p, q, r)).toBe("on");
  });
  it("incircle is tangent to all three sides", () => {
    const ic = incircle(A, B, C)!;
    near(dist(ic.center, ic.touch[0]), ic.r);
    near(dist(ic.center, ic.touch[1]), ic.r);
    near(dist(ic.center, ic.touch[2]), ic.r);
    // 3-4-5: r = (a + b - c)/2 = 1
    near(incircle([0, 0], [4, 0], [0, 3])!.r, 1);
  });
  it("bisector feet divide the opposite side in the ratio of adjacent sides", () => {
    const ic = incircle(A, B, C)!;
    const d = ic.bisectorFeet[0];
    // A, incenter and the foot are collinear
    near((ic.center[0] - A[0]) * (d[1] - A[1]) - (ic.center[1] - A[1]) * (d[0] - A[0]), 0);
    near(dist(B, d) / dist(d, C), dist(A, B) / dist(A, C));
  });
  it("degenerate triangles return null", () => {
    expect(circumcenter([0, 0], [1, 1], [2, 2])).toBeNull();
    expect(incircle([0, 0], [1, 1], [2, 2])).toBeNull();
    expect(triangleKind([0, 0], [1, 1], [2, 2])).toBe("degenerate");
  });
  it("classifies acute", () => expect(triangleKind(A, B, C)).toBe("acute"));
});
