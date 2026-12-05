/**
 * Shared exact-arithmetic helpers for the Unit 6 (rational expressions)
 * templates: factored polynomials, rational functions, features of a rational
 * function (holes, asymptotes, intercepts) and answer-building utilities.
 * Everything a prompt shows is computed from the same Fact/Poly objects as the
 * answer, so the two can never drift apart.
 */
import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import { Poly, rationalRoots } from "@/lib/math/poly";
import { num, plain as plainNum, polyPlain, polyTex } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Diagram, Distractor, IntervalPart, Question } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { checkAnswer } from "../../validate/validate";
import { evaluate, parseExpression } from "../../validate/parse";

/* ------------------------------------------------------------------ */
/* Linear factors and factored polynomials                              */
/* ------------------------------------------------------------------ */

/** a·x + b with a > 0. */
export interface Lin {
  a: number;
  b: number;
}
/** k · Π (a_i x + b_i) · Π irreducible polynomials. */
export interface Fact {
  k: Frac;
  fs: Lin[];
  irr?: Poly[];
}

export const X: Lin = { a: 1, b: 0 };

/** The factor (x − root); root may be a fraction. */
export function lin(root: number | Frac): Lin {
  const r = Frac.of(root);
  return { a: r.d, b: -r.n };
}
export const linRoot = (l: Lin): Frac => frac(-l.b, l.a);
export const linEq = (p: Lin, q: Lin): boolean => p.a === q.a && p.b === q.b;
export const linPoly = (l: Lin): Poly => new Poly([l.b, l.a]);
const isBareX = (l: Lin): boolean => l.a === 1 && l.b === 0;

export function fact(k: number | Frac, fs: Lin[], irr: Poly[] = []): Fact {
  return { k: Frac.of(k), fs, irr };
}

export function factPoly(f: Fact): Poly {
  let p = new Poly([f.k]);
  for (const l of f.fs) p = p.mul(linPoly(l));
  for (const q of f.irr ?? []) p = p.mul(q);
  return p;
}

export function factDegree(f: Fact): number {
  return f.fs.length + (f.irr ?? []).reduce((s, q) => s + q.degree(), 0);
}

function groups(fs: Lin[]): { l: Lin; m: number }[] {
  const sorted = [...fs].sort((p, q) => (isBareX(p) ? -1e9 : linRoot(p).toNumber()) - (isBareX(q) ? -1e9 : linRoot(q).toNumber()));
  const out: { l: Lin; m: number }[] = [];
  for (const l of sorted) {
    const g = out.find((o) => linEq(o.l, l));
    if (g) g.m++;
    else out.push({ l, m: 1 });
  }
  return out;
}

export function linTex(l: Lin, wrap = true): string {
  const inner = polyTex([l.a, l.b], "x");
  return wrap && !isBareX(l) ? `(${inner})` : inner;
}

export function linPlain(l: Lin): string {
  return isBareX(l) ? "x" : `(${polyPlain([l.a, l.b], "x")})`;
}

export function factTex(f: Fact): string {
  const gs = groups(f.fs);
  const parts: string[] = gs.map((g) => (g.m > 1 ? `${linTex(g.l)}^{${g.m}}` : linTex(g.l)));
  for (const q of f.irr ?? []) parts.push(`(${q.toTex()})`);
  if (parts.length === 0) return num(f.k);
  const prefix = f.k.equals(1) ? "" : f.k.equals(-1) ? "-" : num(f.k);
  if (parts.length === 1 && prefix === "" && gs.length + (f.irr?.length ?? 0) === 1 && (gs[0]?.m ?? 1) === 1) {
    return gs.length === 1 ? linTex(gs[0]!.l, false) : (f.irr![0] as Poly).toTex();
  }
  return prefix + parts.join("");
}

/** Like factTex, but a lone binomial is wrapped in parentheses so it can sit next to \cdot without ambiguity. */
export function factTexP(f: Fact): string {
  const t = factTex(f);
  const lone = f.k.equals(1) && (f.irr?.length ?? 0) === 0 && f.fs.length === 1 && !isBareX(f.fs[0]!);
  return lone ? `(${t})` : t;
}

export function factPlain(f: Fact): string {
  const gs = groups(f.fs);
  const parts: string[] = gs.map((g) => (g.m > 1 ? `${linPlain(g.l)}^${g.m}` : linPlain(g.l)));
  for (const q of f.irr ?? []) parts.push(`(${q.toPlain()})`);
  if (parts.length === 0) return `(${f.k.toString()})`;
  const prefix = f.k.equals(1) ? "" : f.k.equals(-1) ? "-" : `(${f.k.toString()})*`;
  return prefix + parts.join("*");
}

export type PF = Fact | Poly;
export const pfTex = (x: PF): string => (x instanceof Poly ? x.toTex() : factTex(x));
export const pfPlain = (x: PF): string => (x instanceof Poly ? x.toPlain() : factPlain(x));
export const pfPoly = (x: PF): Poly => (x instanceof Poly ? x : factPoly(x));

export const fracTex = (n: PF, d: PF): string => `\\frac{${pfTex(n)}}{${pfTex(d)}}`;
export const dfracTex = (n: PF, d: PF): string => `\\dfrac{${pfTex(n)}}{${pfTex(d)}}`;
export const fracPlain = (n: PF, d: PF): string => `(${pfPlain(n)})/(${pfPlain(d)})`;

/* ------------------------------------------------------------------ */
/* Picking parameters                                                   */
/* ------------------------------------------------------------------ */

/** Distinct linear factors with distinct roots. `nonMonic` of them have a leading coefficient 2 or 3. */
export function pickLins(rng: Rng, n: number, o: { hi?: number; nonMonic?: number; avoid?: (Frac | number)[] } = {}): Lin[] {
  const hi = o.hi ?? 7;
  const avoid = (o.avoid ?? []).map((v) => Frac.of(v));
  const out: Lin[] = [];
  const nm = Math.min(o.nonMonic ?? 0, n);
  let guard = 0;
  while (out.length < n) {
    if (guard++ > 2000) throw new Error("pickLins: could not find distinct factors");
    const wantNonMonic = out.length < nm;
    let cand: Lin;
    if (wantNonMonic) {
      const a = rng.pick([2, 3]);
      const b = rng.nonZero(Math.min(hi, 7));
      if (gcd(a, Math.abs(b)) !== 1) continue;
      cand = { a, b };
    } else {
      cand = lin(rng.nonZero(hi));
    }
    const r = linRoot(cand);
    if (out.some((m) => linRoot(m).equals(r)) || avoid.some((v) => v.equals(r))) continue;
    out.push(cand);
  }
  return rng.shuffle(out);
}

/** Retry a generator until it returns a value (deterministic; throws if hopeless). */
export function search<T>(rng: Rng, gen: () => T | null, tries = 600): T {
  for (let i = 0; i < tries; i++) {
    const v = gen();
    if (v !== null) return v;
  }
  throw new Error("search: no acceptable parameters found");
}

/* ------------------------------------------------------------------ */
/* Rational functions as polynomial pairs                               */
/* ------------------------------------------------------------------ */

export interface Rat {
  n: Poly;
  d: Poly;
}
export const rat = (n: Poly, d: Poly): Rat => ({ n, d });
export const ratOf = (n: PF, d: PF): Rat => rat(pfPoly(n), pfPoly(d));
export const ratMul = (a: Rat, b: Rat): Rat => rat(a.n.mul(b.n), a.d.mul(b.d));
export const ratDiv = (a: Rat, b: Rat): Rat => rat(a.n.mul(b.d), a.d.mul(b.n));
export const ratAdd = (a: Rat, b: Rat): Rat => rat(a.n.mul(b.d).add(b.n.mul(a.d)), a.d.mul(b.d));
export const ratSub = (a: Rat, b: Rat): Rat => rat(a.n.mul(b.d).sub(b.n.mul(a.d)), a.d.mul(b.d));
export const ratInv = (a: Rat): Rat => rat(a.d, a.n);
export const ratConst = (c: number | Frac): Rat => rat(new Poly([c]), new Poly([1]));

/** Scale to integer coefficients with content 1 (keeps Euclid's algorithm small). */
function content1(p: Poly): Poly {
  let L = 1;
  for (const c of p.c) L = lcm(L, c.d);
  let q = p.scale(L);
  let G = 0;
  for (const c of q.c) G = gcd(G, Math.abs(c.n));
  if (G > 1) q = q.scale(frac(1, G));
  return q;
}

export function polyGcd(a: Poly, b: Poly): Poly {
  let p = content1(a);
  let q = b.isZero() ? b : content1(b);
  while (!q.isZero()) {
    const r = p.divmod(q).r;
    p = q;
    q = r.isZero() ? r : content1(r);
  }
  return p.isZero() ? new Poly([1]) : p.scale(frac(1).div(p.leading()));
}

/** Clear fractions and common content; make the denominator's leading coefficient positive. */
export function primitive(r: Rat): Rat {
  let L = 1;
  for (const c of [...r.n.c, ...r.d.c]) L = lcm(L, c.d);
  let n = r.n.scale(L);
  let d = r.d.scale(L);
  let G = 0;
  for (const c of [...n.c, ...d.c]) G = gcd(G, Math.abs(c.n));
  if (G > 1) {
    n = n.scale(frac(1, G));
    d = d.scale(frac(1, G));
  }
  if (d.leading().sign() < 0) {
    n = n.scale(-1);
    d = d.scale(-1);
  }
  return rat(n, d);
}

/** Cancel the polynomial GCD. `g` is the cancelled common factor (monic). */
export function reduceRat(r: Rat): { r: Rat; g: Poly } {
  if (r.n.isZero()) return { r: primitive(rat(r.n, new Poly([1]))), g: r.d };
  const g = polyGcd(r.n, r.d);
  const n = r.n.divmod(g).q;
  const d = r.d.divmod(g).q;
  return { r: primitive(rat(n, d)), g };
}

/** Factor out every rational root; leave one primitive irreducible-over-Q remainder if needed. */
export function partialFactor(p: Poly): Fact {
  if (p.isZero()) return fact(0, []);
  const roots = rationalRoots(p);
  let rest = p;
  const fs: Lin[] = [];
  for (const r of roots) {
    const l = lin(r);
    fs.push(l);
    rest = rest.divmod(linPoly(l)).q;
  }
  if (rest.degree() === 0) return fact(rest.c[0]!, fs);
  let L = 1;
  for (const c of rest.c) L = lcm(L, c.d);
  const ints = rest.scale(L);
  let G = 0;
  for (const c of ints.c) G = gcd(G, Math.abs(c.n));
  let prim = ints.scale(frac(1, G || 1));
  if (prim.leading().sign() < 0) prim = prim.scale(-1);
  return fact(rest.leading().div(prim.leading()), fs, [prim]);
}

export interface Shown {
  tex: string;
  plain: string;
  num: Fact;
  den: Fact;
}

/** Display a (reduced) rational as factored numerator over factored denominator. */
export function showRat(r: Rat, dfrac = false): Shown {
  const nf = partialFactor(r.n);
  const df = partialFactor(r.d);
  if (!nf.k.isZero()) {
    const ratio = nf.k.div(df.k);
    nf.k = frac(ratio.n);
    df.k = frac(ratio.d);
  }
  const denIsOne = df.fs.length === 0 && (df.irr?.length ?? 0) === 0 && df.k.equals(1);
  const tex = denIsOne ? factTex(nf) : dfrac ? dfracTex(nf, df) : fracTex(nf, df);
  const plain = denIsOne ? factPlain(nf) : fracPlain(nf, df);
  return { tex, plain, num: nf, den: df };
}

export interface RatAnswer {
  spec: Extract<AnswerSpec, { kind: "expression" }>;
  tex: string;
  plain: string;
  reduced: Rat;
  /** x-values whose factors were cancelled (and are gone from the simplified denominator). */
  cancelled: number[];
  shown: Shown;
}

/** Build the expression answer spec for the simplified form of `r` (which may be unreduced). */
export function ratAnswer(r: Rat, variables: string[] = ["x"]): RatAnswer {
  const { r: red, g } = reduceRat(r);
  const shown = showRat(red);
  const cancelled = rationalRoots(g)
    .filter((root, i, arr) => arr.findIndex((o) => o.equals(root)) === i)
    .filter((root) => !red.d.evalFrac(root).isZero())
    .map((root) => root.toNumber());
  const spec: Extract<AnswerSpec, { kind: "expression" }> = {
    kind: "expression",
    expr: shown.plain,
    variables,
    display: shown.tex,
    ...(cancelled.length ? { mustBeDefinedAt: cancelled } : {}),
  };
  return { spec, tex: shown.tex, plain: shown.plain, reduced: red, cancelled, shown };
}

export function factMul(...fs: Fact[]): Fact {
  return fact(
    fs.reduce((k, f) => k.mul(f.k), frac(1)),
    fs.flatMap((f) => f.fs),
    fs.flatMap((f) => f.irr ?? []),
  );
}

/** Answer for n/d given as factored polynomials: cancels by matching factors (no polynomial GCD). */
export function ratAnswerFacts(n: Fact, d: Fact, variables: string[] = ["x"]): RatAnswer {
  const rn = [...n.fs];
  const rd = [...d.fs];
  const gone: Lin[] = [];
  for (const l of [...rn]) {
    const j = rd.findIndex((o) => linEq(o, l));
    if (j >= 0) {
      rd.splice(j, 1);
      rn.splice(
        rn.findIndex((o) => linEq(o, l)),
        1,
      );
      gone.push(l);
    }
  }
  const red = primitive(rat(factPoly(fact(n.k, rn, n.irr)), factPoly(fact(d.k, rd, d.irr))));
  const shown = showRat(red);
  const cancelled = gone
    .map(linRoot)
    .filter((root, i, arr) => arr.findIndex((o) => o.equals(root)) === i)
    .filter((root) => !red.d.evalFrac(root).isZero())
    .map((root) => root.toNumber());
  const spec: Extract<AnswerSpec, { kind: "expression" }> = {
    kind: "expression",
    expr: shown.plain,
    variables,
    display: shown.tex,
    ...(cancelled.length ? { mustBeDefinedAt: cancelled } : {}),
  };
  return { spec, tex: shown.tex, plain: shown.plain, reduced: red, cancelled, shown };
}

/* ------------------------------------------------------------------ */
/* Sums over a least common denominator                                 */
/* ------------------------------------------------------------------ */

export interface Term {
  /** +1 or −1 */
  sign: 1 | -1;
  n: Poly;
  /** factored denominator (constant 1 for a whole-number term) */
  d: Fact;
}

export function lcdOf(dens: Fact[]): Fact {
  let k = 1;
  for (const d of dens) k = lcm(k, Math.abs(d.k.n));
  const out: { l: Lin; m: number }[] = [];
  for (const d of dens) {
    for (const g of groups(d.fs)) {
      const o = out.find((x) => linEq(x.l, g.l));
      if (o) o.m = Math.max(o.m, g.m);
      else out.push({ l: g.l, m: g.m });
    }
  }
  const fs: Lin[] = [];
  for (const o of out) for (let i = 0; i < o.m; i++) fs.push(o.l);
  return fact(k, fs);
}

/** LCD / d as a Fact (the factor each numerator must be multiplied by). */
export function multiplier(lcd: Fact, d: Fact): Fact {
  const rest = [...lcd.fs];
  for (const l of d.fs) {
    const i = rest.findIndex((o) => linEq(o, l));
    if (i >= 0) rest.splice(i, 1);
  }
  return fact(lcd.k.div(d.k), rest);
}

export function termsOverLcd(terms: Term[], lcd: Fact): Poly {
  let total = new Poly([0]);
  for (const t of terms) {
    total = total.add(t.n.mul(factPoly(multiplier(lcd, t.d))).scale(t.sign));
  }
  return total;
}

/* ------------------------------------------------------------------ */
/* Features of a rational function                                      */
/* ------------------------------------------------------------------ */

export interface Features {
  holes: { x: Frac; y: Frac }[];
  vas: { x: Frac; m: number }[];
  zeros: { x: Frac; m: number }[];
  yint: Frac | null;
  ha: Frac | null;
  slant: { m: Frac; k: Frac } | null;
  redN: Fact;
  redD: Fact;
  degN: number;
  degD: number;
}

export function features(nf: Fact, df: Fact): Features {
  const rn = [...nf.fs];
  const rd = [...df.fs];
  const cancelled: Lin[] = [];
  for (const l of [...rn]) {
    const j = rd.findIndex((o) => linEq(o, l));
    if (j >= 0) {
      rd.splice(j, 1);
      rn.splice(
        rn.findIndex((o) => linEq(o, l)),
        1,
      );
      cancelled.push(l);
    }
  }
  const redN = fact(nf.k, rn, nf.irr);
  const redD = fact(df.k, rd, df.irr);
  const pn = factPoly(redN);
  const pd = factPoly(redD);
  const vas = groups(rd).map((g) => ({ x: linRoot(g.l), m: g.m }));
  const holes: { x: Frac; y: Frac }[] = [];
  for (const g of groups(cancelled)) {
    if (rd.some((o) => linEq(o, g.l))) continue;
    const x = linRoot(g.l);
    holes.push({ x, y: pn.evalFrac(x).div(pd.evalFrac(x)) });
  }
  const zeros = groups(rn)
    .filter((g) => !cancelled.some((c) => linEq(c, g.l)))
    .map((g) => ({ x: linRoot(g.l), m: g.m }));
  const zeroIsBad = vas.some((v) => v.x.isZero()) || holes.some((h) => h.x.isZero());
  const yint = zeroIsBad ? null : pn.evalFrac(0).div(pd.evalFrac(0));
  const degN = factDegree(nf);
  const degD = factDegree(df);
  const ha = degN < degD ? frac(0) : degN === degD ? factPoly(nf).leading().div(factPoly(df).leading()) : null;
  let slant: Features["slant"] = null;
  if (pn.degree() === pd.degree() + 1) {
    const { q } = pn.divmod(pd);
    slant = { m: q.coeff(1), k: q.coeff(0) };
  }
  return { holes, vas, zeros, yint, ha, slant, redN, redD, degN, degD };
}

/* ------------------------------------------------------------------ */
/* Answer-spec / display helpers                                        */
/* ------------------------------------------------------------------ */

export function uniqSorted(vals: Frac[]): Frac[] {
  const out: Frac[] = [];
  for (const v of [...vals].sort((a, b) => a.compare(b))) if (!out.some((o) => o.equals(v))) out.push(v);
  return out;
}

export const valsTex = (vals: Frac[]): string => (vals.length ? vals.map((v) => v.toTex()).join(",\\ ") : "\\text{no solution}");
export const valsPlain = (vals: Frac[]): string => (vals.length ? vals.map((v) => v.toString()).join(", ") : "no solution");

export function setSpec(vals: Frac[], display?: string): Extract<AnswerSpec, { kind: "set" }> {
  return {
    kind: "set",
    values: vals.map((v) => v.toNumber()),
    exact: vals.map((v) => v.toString()),
    display: display ?? valsTex(vals),
    requireExact: true,
  };
}

export const ptTex = (x: Frac, y: Frac): string => `\\left(${x.toTex()},\\ ${y.toTex()}\\right)`;
export const ptPlain = (x: Frac, y: Frac): string => `(${x.toString()}, ${y.toString()})`;

/** Interval notation for "all reals except the given values". */
export function exceptParts(excl: Frac[]): IntervalPart[] {
  const e = uniqSorted(excl).map((v) => v.toNumber());
  const parts: IntervalPart[] = [];
  let lo = -Infinity;
  for (const v of e) {
    parts.push({ lo, hi: v, loClosed: false, hiClosed: false });
    lo = v;
  }
  parts.push({ lo, hi: Infinity, loClosed: false, hiClosed: false });
  return parts;
}

const endTex = (v: number): string => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : num(Frac.fromDecimal(v)));
const endPlain = (v: number): string => (v === Infinity ? "inf" : v === -Infinity ? "-inf" : String(v));

export function intervalTex(parts: IntervalPart[]): string {
  return parts
    .map((p) => `${p.loClosed ? "[" : "("}${endTex(p.lo)},\\ ${endTex(p.hi)}${p.hiClosed ? "]" : ")"}`)
    .join(" \\cup ");
}
export function intervalPlain(parts: IntervalPart[]): string {
  return parts.map((p) => `${p.loClosed ? "[" : "("}${endPlain(p.lo)}, ${endPlain(p.hi)}${p.hiClosed ? "]" : ")"}`).join(" U ");
}

/** Drop distractors the validator accepts (or cannot parse) and duplicates. */
export function safeDistractors(spec: AnswerSpec, list: Distractor[]): Distractor[] {
  const seen = new Set<string>();
  const out: Distractor[] = [];
  for (const d of list) {
    const key = d.value.replace(/\s/g, "");
    if (seen.has(key)) continue;
    let r;
    try {
      r = checkAnswer(spec, { kind: "text", value: d.value });
    } catch {
      continue;
    }
    if (r.correct || r.parseError) continue;
    seen.add(key);
    out.push(d);
  }
  return out;
}

export interface Opt {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/** Shuffle one correct + several wrong options (labels deduplicated). */
export function makeChoice(rng: Rng, correct: Opt, wrongs: Opt[], maxOptions = 4): { options: ChoiceOption[]; correct: string } {
  const labels = new Set<string>([correct.label.trim()]);
  const chosen: Opt[] = [];
  for (const w of wrongs) {
    if (labels.has(w.label.trim())) continue;
    labels.add(w.label.trim());
    chosen.push(w);
    if (chosen.length >= maxOptions - 1) break;
  }
  const all = rng.shuffle([{ ...correct, isCorrect: true }, ...chosen.map((c) => ({ ...c, isCorrect: false }))]);
  const options: ChoiceOption[] = all.map((o, i) => ({
    id: "abcdefgh"[i]!,
    label: o.label,
    ...(o.isCorrect ? {} : { misconception: o.misconception, feedback: o.feedback }),
  }));
  const correctId = options[all.findIndex((o) => o.isCorrect)]!.id;
  return { options, correct: correctId };
}

/* ------------------------------------------------------------------ */
/* Independent numeric checks (used by verify())                        */
/* ------------------------------------------------------------------ */

const SAMPLE_XS = [-6.37, -4.21, -2.63, -1.19, -0.41, 0.37, 0.83, 1.77, 2.91, 3.43, 5.17, 6.71, 9.13];

/** Compare the question's expression answer with an independently built expression string. */
export function checkEquivalent(q: Question, original: string, label = "answer"): string[] {
  if (q.answer.kind !== "expression") return ["expected an expression answer"];
  const a = parseExpression(q.answer.expr, ["x"]);
  const b = parseExpression(original, ["x"]);
  let compared = 0;
  const problems: string[] = [];
  for (const x of SAMPLE_XS) {
    const va = evaluate(a, { x });
    const vb = evaluate(b, { x });
    if (typeof va !== "number" || typeof vb !== "number" || !Number.isFinite(va) || !Number.isFinite(vb)) continue;
    if (Math.abs(vb) > 1e6) continue;
    compared++;
    if (Math.abs(va - vb) > 1e-7 * Math.max(1, Math.abs(vb))) problems.push(`${label} differs at x=${x}: ${va} vs ${vb}`);
  }
  if (compared < 6) problems.push(`only ${compared} comparable sample points`);
  return problems;
}

/** All n/d (d ≤ 3, |x| ≤ 12) that make `expr` evaluate to exactly zero. */
export function bruteZeros(expr: string): number[] {
  const p = parseExpression(expr, ["x"]);
  const out: number[] = [];
  for (const d of [1, 2, 3]) {
    for (let n = -12 * d; n <= 12 * d; n++) {
      if (gcd(Math.abs(n), d) !== 1) continue;
      const v = evaluate(p, { x: n / d });
      if (typeof v === "number" && Math.abs(v) < 1e-9) out.push(n / d);
    }
  }
  return out.sort((x, y) => x - y);
}

export function plainOf(v: number | Frac): string {
  return v instanceof Frac ? v.toString() : plainNum(v);
}

/* ------------------------------------------------------------------ */
/* Graph diagrams                                                       */
/* ------------------------------------------------------------------ */

export function ratGraph(
  nf: Fact,
  df: Fact,
  o: { x?: [number, number]; y?: [number, number]; asymptotes?: boolean; holes?: boolean; caption?: string } = {},
): Diagram {
  const f = features(nf, df);
  const showAsy = o.asymptotes ?? false;
  return {
    type: "graph",
    x: o.x ?? [-8, 8],
    y: o.y ?? [-8, 8],
    curves: [{ kind: "fn", expr: fracPlain(nf, df), tone: "accent" }],
    points: (o.holes ?? true) ? f.holes.map((h) => ({ x: h.x.toNumber(), y: h.y.toNumber(), open: true, tone: "accent" as const })) : [],
    vlines: showAsy ? f.vas.map((v) => ({ x: v.x.toNumber(), tone: "muted" as const, label: `x = ${v.x.toString()}` })) : [],
    hlines: showAsy && f.ha !== null ? [{ y: f.ha.toNumber(), tone: "muted" as const, label: `y = ${f.ha.toString()}` }] : [],
    step: 1,
    caption: o.caption,
  };
}

/** Plain text list "a, b, c" for hints. */
export const listPlain = (xs: string[]): string => xs.join(", ");
