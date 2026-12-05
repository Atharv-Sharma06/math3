import { describe, expect, it } from "vitest";
import { analyze, conditionTex, defaultPieces, evalPieceExact, evaluateAt, pieceExprTex, piecesAt, type Piece } from "./functions-piecewise";

const lin = (a: number, b: number, lo: number | null, hi: number | null, loClosed = false, hiClosed = false): Piece => ({ kind: "linear", a, b, c: 0, lo, hi, loClosed, hiClosed });

describe("piecewise", () => {
  it("default pieces form a function with domain R", () => {
    const an = analyze(defaultPieces());
    expect(an.isFunction).toBe(true);
    expect(an.gaps).toEqual([]);
    expect(an.conflicts).toEqual([]);
  });
  it("picks the right piece at boundaries", () => {
    const ps = defaultPieces();
    expect(piecesAt(ps, -1)).toEqual([1]); // open in piece 0, closed in piece 1
    expect(piecesAt(ps, -2)).toEqual([0]);
    expect(piecesAt(ps, 2)).toEqual([1]);
    expect(piecesAt(ps, 3)).toEqual([2]);
    expect(evaluateAt(ps, -1)).toMatchObject({ status: "ok", piece: 1, value: 1 });
    expect(evaluateAt(ps, 3)).toMatchObject({ status: "ok", piece: 2, value: 3 });
  });
  it("detects a gap", () => {
    const an = analyze([lin(1, 0, null, 0, false, false), lin(2, 0, 1, null, true, false)]);
    expect(an.gaps).toEqual([{ lo: 0, hi: 1, loClosed: true, hiClosed: false }]);
    expect(evaluateAt([lin(1, 0, null, 0), lin(2, 0, 1, null, true)], 0.5).status).toBe("undefined");
  });
  it("a single missing point is a gap too (both ends open at the same x)", () => {
    const an = analyze([lin(1, 0, null, 2, false, false), lin(1, 0, 2, null, false, false)]);
    expect(an.gaps).toEqual([{ lo: 2, hi: 2, loClosed: true, hiClosed: true }]);
  });
  it("detects overlapping domains with different outputs (not a function)", () => {
    const an = analyze([lin(1, 0, null, 3, false, true), lin(-1, 5, 2, null, true, false)]);
    expect(an.isFunction).toBe(false);
    expect(an.conflicts).toHaveLength(1);
    expect(an.conflicts[0]).toMatchObject({ atPoint: false, conflicting: true });
    const r = evaluateAt([lin(1, 0, null, 3, false, true), lin(-1, 6, 2, null, true, false)], 2.5);
    expect(r.status).toBe("multiple");
  });
  it("shared closed endpoint: ok if values agree, not a function if they differ", () => {
    const agree = analyze([lin(1, 0, null, 2, false, true), lin(-1, 4, 2, null, true, false)]);
    expect(agree.isFunction).toBe(true);
    expect(agree.conflicts[0]).toMatchObject({ atPoint: true, conflicting: false });
    const differ = analyze([lin(1, 0, null, 2, false, true), lin(-1, 5, 2, null, true, false)]);
    expect(differ.isFunction).toBe(false);
  });
  it("identical overlapping pieces are redundant but still a function", () => {
    const an = analyze([lin(2, 1, null, 3, false, true), lin(2, 1, 0, null, true, false)]);
    expect(an.isFunction).toBe(true);
    expect(an.conflicts[0]!.conflicting).toBe(false);
  });
  it("flags invalid intervals", () => {
    expect(analyze([lin(1, 0, 5, 2)]).invalid).toEqual([0]);
    expect(analyze([lin(1, 0, 2, 2, true, false)]).invalid).toEqual([0]);
    expect(analyze([lin(1, 0, 2, 2, true, true)]).invalid).toEqual([]);
  });
  it("exact evaluation and tex", () => {
    const q: Piece = { kind: "quadratic", a: 0.5, b: -1, c: 2, lo: null, hi: null, loClosed: false, hiClosed: false };
    expect(evalPieceExact(q, 1.5)?.toString()).toBe("13/8");
    expect(pieceExprTex(q)).toBe("0.5x^2 - x + 2");
    expect(pieceExprTex(lin(-1, 6, 0, 1))).toBe("-x + 6");
    expect(pieceExprTex({ kind: "constant", a: 0, b: 0, c: -3, lo: 0, hi: 1, loClosed: true, hiClosed: false })).toBe("-3");
    expect(conditionTex(defaultPieces()[1]!)).toBe("-1 \\le x \\le 2");
    expect(conditionTex(defaultPieces()[0]!)).toBe("x < -1");
    expect(conditionTex(defaultPieces()[2]!)).toBe("x > 2");
  });
});
