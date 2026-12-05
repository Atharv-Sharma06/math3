/** Builds factored rational functions with a chosen mix of zeros, vertical asymptotes and holes. */
import type { Rng } from "@/lib/math/rng";
import { type Fact, type Features, type Lin, fact, factPoly, factTex, features, fracTex, linRoot, pickLins } from "./_kit";
import { Frac } from "@/lib/math/frac";

export interface FuncSpec {
  zeros?: number;
  vas?: number;
  holes?: number;
  zeroSq?: boolean;
  vaSq?: boolean;
  /** A factor once in the numerator and twice in the denominator: a VA, NOT a hole. */
  trap?: boolean;
  nonMonic?: number;
  hi?: number;
  kN?: number;
  kD?: number;
}

export interface Func {
  nf: Fact;
  df: Fact;
  zeroL: Lin[];
  vaL: Lin[];
  holeL: Lin[];
  trapL: Lin | null;
}

export function buildFunc(rng: Rng, s: FuncSpec): Func {
  const nz = s.zeros ?? 0;
  const nv = s.vas ?? 0;
  const nh = s.holes ?? 0;
  const total = nz + nv + nh + (s.trap ? 1 : 0);
  const all = pickLins(rng, total, { hi: s.hi ?? 7, nonMonic: s.nonMonic ?? 0 });
  let i = 0;
  const take = (n: number) => all.slice(i, (i += n));
  const zeroL = take(nz);
  const vaL = take(nv);
  const holeL = take(nh);
  const trapL = s.trap ? take(1)[0]! : null;
  const nfs = [...zeroL, ...(s.zeroSq && zeroL[0] ? [zeroL[0]] : []), ...holeL, ...(trapL ? [trapL] : [])];
  const dfs = [...vaL, ...(s.vaSq && vaL[0] ? [vaL[0]] : []), ...holeL, ...(trapL ? [trapL, trapL] : [])];
  return { nf: fact(s.kN ?? 1, nfs), df: fact(s.kD ?? 1, dfs), zeroL, vaL, holeL, trapL };
}

export const showFunc = (nf: Fact, df: Fact, expanded: boolean): string =>
  expanded ? fracTex(factPoly(nf), factPoly(df)) : fracTex(nf, df);

export const featuresOf = (f: Func): Features => features(f.nf, f.df);

export const xEq = (v: Frac): string => `x = ${v.toTex()}`;
export const yEq = (v: Frac): string => `y = ${v.toTex()}`;

/** Compact signature of a function's graph features (to make sure option graphs differ). */
export function signature(nf: Fact, df: Fact): string {
  const f = features(nf, df);
  return JSON.stringify([
    f.zeros.map((z) => [z.x.toString(), z.m]),
    f.vas.map((v) => [v.x.toString(), v.m]),
    f.holes.map((h) => [h.x.toString(), h.y.toString()]),
    f.ha?.toString() ?? "none",
    f.yint?.toString() ?? "none",
  ]);
}

export { factTex, linRoot };
