import { describe, expect, it } from "vitest";
import {
  DIM_SPECS,
  SOLID_KINDS,
  classifyPolygon,
  combine,
  crossSection,
  defaultDims,
  dimensionMarkers,
  integrateRevolution,
  normalizeDims,
  planeAt,
  planeRange,
  polygonArea,
  possibleSections,
  REV_SHAPES,
  revolutionVolume,
  slantInfo,
  solidMeasures,
  solidMesh,
  sqrtFrac,
  sumTex,
  type Dims,
  type SolidKind,
} from "./solids";
import { Frac } from "@/lib/math/frac";

const m = (kind: SolidKind, d: Dims, key: string) => solidMeasures(kind, d).find((x) => x.key === key)!;
const PI = Math.PI;

describe("measures", () => {
  it("cylinder r=3 h=5", () => {
    const d = { r: 3, h: 5 };
    expect(m("cylinder", d, "volume").value).toBeCloseTo(45 * PI, 9);
    expect(m("cylinder", d, "lateral").value).toBeCloseTo(30 * PI, 9);
    expect(m("cylinder", d, "total").value).toBeCloseTo(48 * PI, 9);
    expect(sumTex(m("cylinder", d, "total").exact)).toBe("48\\pi");
  });
  it("cone 3-4-5 has integer slant height and exact answers", () => {
    const d = { r: 3, h: 4 };
    expect(slantInfo("cone", d)!.value).toBe(5);
    expect(m("cone", d, "lateral").value).toBeCloseTo(15 * PI, 9);
    expect(m("cone", d, "total").value).toBeCloseTo(24 * PI, 9);
    expect(sumTex(m("cone", d, "volume").exact)).toBe("12\\pi");
  });
  it("cone with irrational slant keeps the radical exact", () => {
    const d = { r: 2, h: 5 }; // l = sqrt(29)
    const lat = m("cone", d, "lateral");
    expect(sumTex(lat.exact)).toBe("2\\pi\\sqrt{29}");
    expect(lat.value).toBeCloseTo(2 * PI * Math.sqrt(29), 9);
    const total = m("cone", d, "total");
    expect(total.exact).toHaveLength(2);
    expect(total.value).toBeCloseTo(PI * 2 * Math.sqrt(29) + PI * 4, 9);
  });
  it("half-integer dims stay exact (fractions of pi)", () => {
    const v = m("cone", { r: 1.5, h: 2 }, "volume");
    expect(sumTex(v.exact)).toBe("\\frac{3}{2}\\pi");
    expect(m("sphere", { r: 2.5 }, "volume").value).toBeCloseTo((4 / 3) * PI * 15.625, 9);
    expect(sumTex(m("sphere", { r: 1 }, "volume").exact)).toBe("\\frac{4}{3}\\pi");
  });
  it("sphere and hemisphere", () => {
    expect(solidMeasures("sphere", { r: 3 }).map((x) => x.key)).toEqual(["total", "volume"]);
    expect(m("sphere", { r: 3 }, "total").value).toBeCloseTo(36 * PI, 9);
    expect(m("hemisphere", { r: 3 }, "total").value).toBeCloseTo(27 * PI, 9);
    expect(m("hemisphere", { r: 3 }, "lateral").value).toBeCloseTo(18 * PI, 9);
    expect(m("hemisphere", { r: 3 }, "volume").value).toBeCloseTo(18 * PI, 9);
  });
  it("rectangular prism", () => {
    const d = { l: 6, w: 4, h: 3 };
    expect(m("rect-prism", d, "volume").value).toBe(72);
    expect(m("rect-prism", d, "total").value).toBe(2 * (24 + 18 + 12));
    expect(m("rect-prism", d, "lateral").value).toBe(60);
    expect(m("rect-prism", d, "volume").result).toBe("=72");
  });
  it("triangular prism with a 3-4-5 base", () => {
    const d = { a: 3, b: 4, h: 6 };
    expect(slantInfo("tri-prism", d)!.value).toBe(5);
    expect(m("tri-prism", d, "volume").value).toBe(36);
    expect(m("tri-prism", d, "lateral").value).toBe(72);
    expect(m("tri-prism", d, "total").value).toBe(12 + 72);
  });
  it("square pyramid with slant 5", () => {
    const d = { s: 6, h: 4 };
    expect(slantInfo("square-pyramid", d)!.value).toBe(5);
    expect(m("square-pyramid", d, "lateral").value).toBe(60);
    expect(m("square-pyramid", d, "total").value).toBe(96);
    expect(m("square-pyramid", d, "volume").value).toBe(48);
  });
  it("fractional volumes print as fraction and decimal", () => {
    expect(m("square-pyramid", { s: 5, h: 2 }, "volume").result).toBe("=\\frac{50}{3}=16.67");
  });
  it("every solid has default dims inside its slider ranges", () => {
    for (const k of SOLID_KINDS) {
      const d = defaultDims(k);
      for (const s of DIM_SPECS[k]) {
        expect(d[s.key]).toBeGreaterThanOrEqual(s.min);
        expect(d[s.key]).toBeLessThanOrEqual(s.max);
      }
      expect(solidMeasures(k, d).length).toBeGreaterThan(1);
      expect(dimensionMarkers(k, d).length).toBeGreaterThan(0);
    }
  });
  it("normalizeDims clamps and fills", () => {
    expect(normalizeDims("cone", { r: 99 })).toEqual({ r: 6, h: 4 });
  });
  it("sqrtFrac and combine", () => {
    expect(sqrtFrac(new Frac(18))).toEqual({ c: new Frac(3), rad: 2 });
    const q = sqrtFrac(new Frac(29, 4));
    expect(q.rad).toBe(29);
    expect(q.c.equals(new Frac(1, 2))).toBe(true);
    expect(combine([{ c: new Frac(1), pi: 1, rad: 1 }, { c: new Frac(2), pi: 1, rad: 1 }])).toHaveLength(1);
  });
});

describe("meshes", () => {
  it("polyhedra satisfy Euler's formula", () => {
    for (const k of ["rect-prism", "tri-prism", "square-pyramid"] as const) {
      const mesh = solidMesh(k, defaultDims(k))!;
      const edges = new Set<string>();
      for (const f of mesh.faces)
        f.v.forEach((a, i) => {
          const b = f.v[(i + 1) % f.v.length]!;
          edges.add(a < b ? `${a}-${b}` : `${b}-${a}`);
        });
      expect(mesh.vertices.length - edges.size + mesh.faces.length).toBe(2);
    }
  });
  it("sphere and hemisphere have no mesh", () => {
    expect(solidMesh("sphere", { r: 1 })).toBeNull();
    expect(solidMesh("hemisphere", { r: 1 })).toBeNull();
  });
});

const horiz = (k: SolidKind, d: Dims, y: number) => crossSection(k, d, { tiltDeg: 0, azimuthDeg: 0, offset: y });
const vert = (k: SolidKind, d: Dims, x: number, az = 0) => crossSection(k, d, { tiltDeg: 90, azimuthDeg: az, offset: x });

describe("horizontal sections", () => {
  it("cone slice at height y is a circle of radius r(1-y/h)", () => {
    const d = { r: 3, h: 4 };
    const s = horiz("cone", d, 1);
    expect(s.name).toBe("circle");
    expect(s.area).toBeCloseTo(PI * 2.25 ** 2, 9);
    // The meshed boundary agrees with the exact area within the 96-gon error.
    expect(polygonArea(s.points2)).toBeCloseTo(s.area, 1);
  });
  it("cone apex is a single point", () => {
    expect(horiz("cone", { r: 3, h: 4 }, 4).shape).toBe("point");
  });
  it("cylinder slice is a circle with the base area at every height", () => {
    const d = { r: 2, h: 5 };
    for (const y of [0, 1.7, 5]) expect(horiz("cylinder", d, y).area).toBeCloseTo(4 * PI, 9);
  });
  it("sphere slice radius follows the Pythagorean theorem", () => {
    const s = horiz("sphere", { r: 5 }, 8); // d = 3 from the center -> rho = 4
    expect(s.name).toBe("circle");
    expect(s.area).toBeCloseTo(16 * PI, 9);
    expect(horiz("sphere", { r: 5 }, 5).area).toBeCloseTo(25 * PI, 9);
    expect(horiz("sphere", { r: 5 }, 10).shape).toBe("point");
  });
  it("hemisphere slice at height y has radius sqrt(r^2-y^2)", () => {
    const s = horiz("hemisphere", { r: 5 }, 3);
    expect(s.name).toBe("circle");
    expect(s.area).toBeCloseTo(16 * PI, 9);
  });
  it("square pyramid slice is a square scaled by (1-y/h)", () => {
    const s = horiz("square-pyramid", { s: 6, h: 4 }, 1);
    expect(s.name).toBe("square");
    expect(s.area).toBeCloseTo((6 * 0.75) ** 2, 9);
    expect(s.exactArea).toBe(true);
  });
  it("prisms: horizontal slices", () => {
    expect(horiz("rect-prism", { l: 6, w: 4, h: 3 }, 1.5).name).toBe("rectangle");
    expect(horiz("rect-prism", { l: 4, w: 4, h: 3 }, 1.5).name).toBe("square");
    const t = horiz("tri-prism", { a: 3, b: 4, h: 6 }, 2);
    expect(t.name).toBe("rectangle");
    expect(t.area).toBeCloseTo(3 * 0.5 * 6, 9);
  });
  it("slice at the base returns the base itself", () => {
    expect(horiz("square-pyramid", { s: 6, h: 4 }, 0).area).toBeCloseTo(36, 9);
    expect(horiz("cone", { r: 3, h: 4 }, 0).area).toBeCloseTo(9 * PI, 9);
  });
});

describe("vertical sections", () => {
  it("cylinder through the axis is a rectangle 2r by h", () => {
    const s = vert("cylinder", { r: 3, h: 5 }, 0);
    expect(s.name).toBe("rectangle");
    expect(s.area).toBeCloseTo(30, 9);
  });
  it("cylinder off-axis: width 2*sqrt(r^2-d^2)", () => {
    const s = vert("cylinder", { r: 5, h: 2 }, 3);
    expect(s.area).toBeCloseTo(8 * 2, 9);
  });
  it("cylinder tangent plane is a segment", () => {
    expect(vert("cylinder", { r: 3, h: 5 }, 3).shape).toBe("segment");
  });
  it("cone through the axis is an isosceles triangle with area r*h", () => {
    const s = vert("cone", { r: 3, h: 4 }, 0);
    expect(s.name).toBe("isosceles triangle");
    expect(s.area).toBeCloseTo(12, 2);
  });
  it("cone off the axis is a hyperbolic segment", () => {
    expect(vert("cone", { r: 3, h: 4 }, 1).name).toMatch(/hyperbol/);
  });
  it("sphere and hemisphere", () => {
    expect(vert("sphere", { r: 5 }, 0).area).toBeCloseTo(25 * PI, 9);
    const hs = vert("hemisphere", { r: 5 }, 3);
    expect(hs.name).toBe("semicircle");
    expect(hs.area).toBeCloseTo(8 * PI, 9);
    expect(polygonArea(hs.points2)).toBeCloseTo(8 * PI, 1);
  });
  it("rect prism: vertical plane parallel to a face is a rectangle", () => {
    const s = vert("rect-prism", { l: 6, w: 4, h: 3 }, 1);
    expect(s.name).toBe("rectangle");
    expect(s.area).toBeCloseTo(12, 9);
  });
  it("square pyramid through the apex parallel to a face is an isosceles triangle", () => {
    const s = vert("square-pyramid", { s: 6, h: 4 }, 0);
    expect(s.name).toBe("isosceles triangle");
    expect(s.area).toBeCloseTo(12, 9);
  });
});

describe("angled sections", () => {
  it("cylinder cut obliquely between the bases is an ellipse of area pi*r^2/cos(phi)", () => {
    const d = { r: 2, h: 20 };
    const s = crossSection("cylinder", d, { tiltDeg: 30, azimuthDeg: 0, offset: 10 });
    expect(s.name).toBe("ellipse");
    expect(s.area).toBeCloseTo((PI * 4) / Math.cos(PI / 6), 9);
    expect(polygonArea(s.points2)).toBeCloseTo(s.area, 1);
  });
  it("cylinder cut obliquely through a base is only part of an ellipse", () => {
    const s = crossSection("cylinder", { r: 3, h: 2 }, { tiltDeg: 60, azimuthDeg: 0, offset: 1 });
    expect(s.name).toMatch(/part of an ellipse/);
  });
  it("cone sections follow the conic type of the plane angle", () => {
    const d = { r: 3, h: 6 }; // half-angle atan(0.5) = 26.565 deg
    const cut = (tilt: number) => crossSection("cone", d, planeAt("cone", d, tilt, 0, 0.5)).name;
    expect(cut(20)).toMatch(/ellipse/);
    expect(cut(75)).toMatch(/hyperbol/); // plane angle 15 deg < 26.6 deg
    const para = 90 - (Math.atan2(3, 6) * 180) / PI;
    expect(cut(para)).toMatch(/parabol/);
  });
  it("cone cut by a gentle plane away from the base is a full ellipse", () => {
    const d = { r: 3, h: 6 };
    const s = crossSection("cone", d, planeAt("cone", d, 10, 0, 0.5));
    expect(s.name).toBe("ellipse");
  });
  it("rect prism corner cut is a triangle; cube diagonal cut is a regular hexagon", () => {
    const cube = { l: 4, w: 4, h: 4 };
    const n = Math.sqrt(1 / 3);
    const tilt = (Math.acos(n) * 180) / PI;
    const [lo, hi] = planeRange("rect-prism", cube, [n, n, n]);
    const corner = crossSection("rect-prism", cube, { tiltDeg: tilt, azimuthDeg: 45, offset: hi - 0.3 });
    expect(corner.name).toMatch(/triangle/);
    const hex = crossSection("rect-prism", cube, { tiltDeg: tilt, azimuthDeg: 45, offset: (lo + hi) / 2 });
    expect(hex.name).toBe("regular hexagon");
    expect(hex.points2).toHaveLength(6);
    // Area of the central hexagonal section of a cube of side a is (3*sqrt(3)/4) a^2.
    expect(hex.area).toBeCloseTo(((3 * Math.sqrt(3)) / 4) * 16, 6);
  });
  it("square pyramid parallel cuts produce trapezoids when tilted", () => {
    const d = { s: 6, h: 4 };
    const names = new Set<string>();
    for (let i = 1; i < 20; i++) names.add(crossSection("square-pyramid", d, planeAt("square-pyramid", d, 40, 0, i / 20)).name);
    expect([...names].some((x) => /trapezoid|quadrilateral|pentagon|triangle/.test(x))).toBe(true);
  });
  it("section area equals shoelace area of its polygon for polyhedra", () => {
    for (const k of ["rect-prism", "tri-prism", "square-pyramid"] as const) {
      const d = defaultDims(k);
      for (const tilt of [0, 30, 60, 90]) {
        for (const t of [0.2, 0.5, 0.8]) {
          const s = crossSection(k, d, planeAt(k, d, tilt, 25, t));
          expect(s.area).toBeCloseTo(polygonArea(s.points2), 9);
        }
      }
    }
  });
  it("every solid, orientation and position yields a finite, non-negative area", () => {
    for (const k of SOLID_KINDS) {
      const d = defaultDims(k);
      for (const tilt of [0, 17, 45, 90]) {
        for (const az of [0, 33]) {
          for (let i = 0; i <= 10; i++) {
            const s = crossSection(k, d, planeAt(k, d, tilt, az, i / 10));
            expect(Number.isFinite(s.area)).toBe(true);
            expect(s.area).toBeGreaterThanOrEqual(0);
            expect(s.name.length).toBeGreaterThan(0);
          }
        }
      }
    }
  });
  it("a plane outside the solid is reported as missing", () => {
    expect(horiz("cone", { r: 3, h: 4 }, 9).shape).toBe("touch");
  });
  it("possibleSections lists circle and rectangle for a cylinder", () => {
    const names = possibleSections("cylinder", { r: 2, h: 5 });
    expect(names).toContain("circle");
    expect(names).toContain("rectangle");
    expect(names).toContain("ellipse");
  });
});

describe("classifyPolygon", () => {
  it("names triangles and quadrilaterals", () => {
    expect(classifyPolygon([[0, 0], [3, 0], [0, 4]])).toBe("right triangle");
    expect(classifyPolygon([[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]])).toBe("equilateral triangle");
    expect(classifyPolygon([[0, 0], [2, 0], [2, 2], [0, 2]])).toBe("square");
    expect(classifyPolygon([[0, 0], [4, 0], [3, 2], [1, 2]])).toBe("isosceles trapezoid");
    expect(classifyPolygon([[0, 0], [4, 0], [5, 2], [1, 2]])).toBe("parallelogram");
    expect(classifyPolygon([[0, 0], [4, 0], [3, 2], [0, 2]])).toBe("trapezoid");
  });
});

describe("solids of revolution", () => {
  const p = { r: 3, h: 4, gap: 2 };
  it("volumes match the textbook solids", () => {
    expect(revolutionVolume("rectangle", p).value).toBeCloseTo(36 * PI, 9);
    expect(revolutionVolume("triangle", p).value).toBeCloseTo(12 * PI, 9);
    expect(revolutionVolume("semicircle", p).value).toBeCloseTo(36 * PI, 9);
    expect(revolutionVolume("offset-rectangle", p).value).toBeCloseTo(PI * 4 * (25 - 4), 9);
  });
  it("disk/washer integration agrees with the exact volume", () => {
    for (const s of REV_SHAPES) {
      expect(integrateRevolution(s, p)).toBeCloseTo(revolutionVolume(s, p).value, 1);
    }
  });
  it("exact text", () => {
    expect(revolutionVolume("triangle", p).result).toBe("=12\\pi\\approx 37.7");
  });
});
