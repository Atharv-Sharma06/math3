/**
 * Answer validation. Never relies on raw string equality for math: numbers
 * are compared by value, expressions by evaluation at many sample points,
 * equations up to a non-zero scale factor, sets unordered, intervals after
 * normalisation. Required forms (exact, lowest terms, factored, …) are checked
 * separately so the student is told "equivalent, but not in the required form".
 */
import { createRng, hashString } from "@/lib/math/rng";
import { gcd } from "@/lib/math/frac";
import type { MathNode } from "mathjs";
import type { AnswerSpec, Distractor, ExpressionForm, Question, Response, ValidationResult } from "../types";
import type { MisconceptionId } from "../misconceptions";
import {
  ParseError,
  evaluate,
  isReal,
  normalizeText,
  parseExpression,
  splitTopLevel,
  type EvalValue,
  type ParsedExpr,
} from "./parse";
import { complement, complexClose, parsePoints, parseIntervals, parseSet, unionsEqual, unionsSameEndpoints } from "./structures";

type Spec<K extends AnswerSpec["kind"]> = Extract<AnswerSpec, { kind: K }>;

const ok = (extra: Partial<ValidationResult> = {}): ValidationResult => ({ correct: true, score: 1, ...extra });
const wrong = (extra: Partial<ValidationResult> = {}): ValidationResult => ({ correct: false, score: 0, ...extra });
const parseFail = (message: string): ValidationResult => ({ correct: false, score: 0, parseError: message });

function textOf(r: Response): string {
  return r.kind === "text" ? r.value : "";
}

/* ------------------------------------------------------------------ */
/* Numeric                                                             */
/* ------------------------------------------------------------------ */

function decimalsTyped(s: string): number {
  const m = /\.(\d+)/.exec(s);
  return m ? m[1]!.length : 0;
}

/** Is v (approximately) a terminating decimal with ≤ 4 places? */
function isShortDecimal(v: number): boolean {
  return Math.abs(Math.round(v * 1e4) - v * 1e4) < 1e-6;
}

function stripNumericDecorations(raw: string, spec: Spec<"numeric">): { text: string; percent: boolean } {
  let s = normalizeText(raw).trim();
  s = s.replace(/^[a-z]\s*=\s*/i, "");
  s = s.replace(/^\$\s*/, "").replace(/\$$/, "");
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s.replace(/\s/g, ""))) s = s.replace(/,/g, "");
  let percent = false;
  if (/%\s*$/.test(s)) {
    percent = true;
    s = s.replace(/%\s*$/, "");
  }
  s = s.replace(/°|\bdegrees?\b|\bdeg\b/gi, "");
  // trailing units like "cm^2", "square feet", "units", "people per sq mi"
  s = s.replace(
    /\s*(sq(uare)?\.?\s*|cubic\s*|cu\.?\s*)?(mm|cm|m|km|in|inch(es)?|ft|feet|foot|yd|yards?|mi|miles?|units?|meters?|people|persons?|g|kg|grams?|lbs?|pounds?|years?|yrs?|hours?|hrs?|minutes?|min|seconds?|sec|s|days?|radians?|rad|dollars?)(\s*(\^\s*\(?[23]\)?|²|³))?(\s*(per|\/)\s*.*)?\s*\.?$/i,
    "",
  );
  if (spec.unit === "%" && percent) percent = false; // value already in percent units
  return { text: s.trim(), percent };
}

function formIssueFor(form: ExpressionForm | undefined, p: ParsedExpr): string | undefined {
  if (!form || form === "any") return undefined;
  switch (form) {
    case "expanded":
      return isExpanded(p.node) ? undefined : "Expand and combine like terms (no parentheses left).";
    case "factored":
      return isFactored(p.node) ? undefined : "Write the answer in factored form.";
    case "single-log":
      return countLogs(p.node) === 1 && logIsOutermost(p.node) ? undefined : "Condense into a single logarithm.";
    case "expanded-log":
      return logsExpanded(p.node) ? undefined : "Expand completely so each logarithm has a single factor inside.";
    case "simplified-radical":
      return radicalsSimplified(p.node) ? undefined : "Simplify the radical completely (no perfect-square factors, no radical in a denominator).";
    default:
      return undefined;
  }
}

function validateNumeric(spec: Spec<"numeric">, raw: string): ValidationResult {
  const { text, percent } = stripNumericDecorations(raw, spec);
  let p: ParsedExpr;
  try {
    p = parseExpression(text, []);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Could not read that number.");
  }
  let v = evaluate(p);
  if (!isReal(v)) return wrong({ interpreted: text, feedback: "That evaluates to a non-real number." });
  if (!Number.isFinite(v)) return parseFail("That value is undefined.");
  if (percent) v = v / 100;
  const target = spec.value;
  const typed = decimalsTyped(text);
  const hasDecimal = p.hasDecimal;

  let correct: boolean;
  if (!hasDecimal) {
    correct = Math.abs(v - target) <= 1e-9 * Math.max(1, Math.abs(target));
    if (!correct && spec.tolerance !== undefined) correct = Math.abs(v - target) <= spec.tolerance + 1e-12;
  } else if (spec.places !== undefined) {
    correct = Math.abs(v - target) <= 0.5 * 10 ** -spec.places + 1e-9;
  } else if (spec.tolerance !== undefined) {
    correct = Math.abs(v - target) <= spec.tolerance + 1e-12;
  } else if (Math.abs(v - target) <= 1e-9 * Math.max(1, Math.abs(target))) {
    correct = true;
  } else {
    // An approximation of a non-terminating value: accept it if it is the value
    // correctly ROUNDED or TRUNCATED to the number of places typed (at least 2).
    const f = 10 ** typed;
    const rounded = Math.round(target * f) / f;
    const truncated = Math.trunc(target * f) / f;
    correct =
      !isShortDecimal(target) &&
      typed >= 2 &&
      (Math.abs(v - rounded) < 1e-9 || Math.abs(v - truncated) < 1e-9);
  }

  if (correct) {
    if (spec.requireExact && hasDecimal && !isShortDecimal(target)) {
      return wrong({
        interpreted: text,
        formIssue: "Your decimal is close, but this question asks for the EXACT value (fraction, radical or π form).",
      });
    }
    if (spec.lowestTerms) {
      const m = /^\s*(-?\d+)\s*\/\s*(-?\d+)\s*$/.exec(text);
      if (m && gcd(Number(m[1]), Number(m[2])) > 1) {
        return wrong({ interpreted: text, formIssue: "Reduce the fraction to lowest terms." });
      }
    }
    const fi = formIssueFor(spec.form, p);
    if (fi) return wrong({ interpreted: text, formIssue: fi });
    return ok({ interpreted: text });
  }
  const result = wrong({ interpreted: text });
  if (spec.places !== undefined && Math.abs(v - target) <= 10 ** -(spec.places - 1)) {
    result.misconception = "rounding";
    result.feedback = `Close — check your rounding to ${spec.places} decimal place${spec.places === 1 ? "" : "s"}.`;
  } else if (target !== 0 && Math.abs(v + target) <= 1e-6 * Math.max(1, Math.abs(target))) {
    result.misconception = "sign-error";
    result.feedback = "Check your sign — the magnitude is right.";
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* Expressions                                                         */
/* ------------------------------------------------------------------ */

function valuesClose(a: EvalValue, b: EvalValue, rel = 1e-6): boolean {
  if (isReal(a) && isReal(b)) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
    return Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));
  }
  return complexClose(a, isReal(b) ? b : b, rel);
}

function isUsable(v: EvalValue): boolean {
  return isReal(v) ? Number.isFinite(v) : Number.isFinite(v.re) && Number.isFinite(v.im);
}

/** Compare two parsed expressions by evaluating at deterministic random points. */
export function expressionsEquivalent(
  expected: ParsedExpr,
  student: ParsedExpr,
  variables: readonly string[],
  sample: { min: number; max: number } = { min: -5, max: 5 },
  scaleFree = false,
): { equal: boolean; ratio?: number; checked: number } {
  const rng = createRng(hashString(expected.source + "|" + variables.join(",")));
  let checked = 0;
  let ratio: number | undefined;
  for (let attempt = 0; attempt < 80 && checked < 14; attempt++) {
    const vars: Record<string, number> = {};
    for (const v of variables) vars[v] = sample.min + (sample.max - sample.min) * rng.next();
    const e = evaluate(expected, vars);
    if (!isUsable(e) || !isReal(e)) continue;
    const s = evaluate(student, vars);
    if (scaleFree) {
      if (Math.abs(e) < 1e-7) continue;
      if (!isReal(s) || !Number.isFinite(s)) return { equal: false, checked };
      const r = s / e;
      if (ratio === undefined) {
        if (Math.abs(r) < 1e-9) return { equal: false, checked };
        ratio = r;
      } else if (Math.abs(r - ratio) > 1e-6 * Math.max(1, Math.abs(ratio))) return { equal: false, checked };
      checked++;
      continue;
    }
    if (!isUsable(s)) return { equal: false, checked };
    if (!valuesClose(e, s)) return { equal: false, checked };
    checked++;
  }
  return { equal: checked >= 5, ratio, checked };
}

const DEFAULT_LABELS = ["y", "f(x)", "g(x)", "h(x)", "p(x)", "q(x)", "r(x)", "a(t)", "h(t)", "p(t)", "f^-1(x)", "f^(-1)(x)", "g^-1(x)", "f-1(x)", "finverse(x)", "f'(x)", "y^-1"];

function stripLabel(raw: string, labels: readonly string[] | undefined): string {
  const s = normalizeText(raw);
  const sides = splitTopLevel(s, /^=(?!=)/);
  if (sides.length !== 2) return s;
  const norm = (t: string) => t.replace(/\s/g, "").toLowerCase().replace(/\{/g, "(").replace(/\}/g, ")");
  const accepted = new Set([...(labels ?? []), ...DEFAULT_LABELS].map(norm));
  const isLabel = (t: string) => accepted.has(norm(t)) || /^[a-z](\^\(?-1\)?)?\([a-z]\)$/.test(norm(t));
  if (isLabel(sides[0]!)) return sides[1]!;
  if (isLabel(sides[1]!)) return sides[0]!;
  return s;
}

function validateExpression(spec: Spec<"expression">, raw: string): ValidationResult {
  const text = stripLabel(raw, spec.labels);
  let student: ParsedExpr;
  let expected: ParsedExpr;
  try {
    expected = parseExpression(spec.expr, spec.variables);
  } catch (e) {
    throw new Error(`Invalid expected expression "${spec.expr}": ${(e as Error).message}`);
  }
  try {
    student = parseExpression(text, spec.variables);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Could not read that expression.");
  }
  const { equal } = expressionsEquivalent(expected, student, spec.variables, spec.sample);
  if (!equal) {
    const res = wrong({ interpreted: student.node.toTex() });
    // Generic diagnosis: the opposite of the answer → sign error.
    const neg = parseExpression(`-(${spec.expr})`, spec.variables);
    if (expressionsEquivalent(neg, student, spec.variables, spec.sample).equal) {
      res.misconception = "sign-error";
      res.feedback = "Your answer is the opposite of the correct one — check your signs.";
    }
    return res;
  }
  if (spec.mustBeDefinedAt?.length) {
    for (const x0 of spec.mustBeDefinedAt) {
      const vars: Record<string, number> = {};
      for (const v of spec.variables) vars[v] = x0;
      const sv = evaluate(student, vars);
      if (!isUsable(sv)) {
        return wrong({
          interpreted: student.node.toTex(),
          formIssue: "Equivalent, but not fully simplified — cancel the common factors.",
        });
      }
    }
  }
  const fi = formIssueFor(spec.form, student);
  if (fi) return wrong({ interpreted: student.node.toTex(), formIssue: fi });
  return ok({ interpreted: student.node.toTex() });
}

/* ------------------------------------------------------------------ */
/* Equations (implicit)                                                */
/* ------------------------------------------------------------------ */

function validateEquation(spec: Spec<"equation">, raw: string): ValidationResult {
  const s = normalizeText(raw);
  const sides = splitTopLevel(s, /^=(?!=)/);
  if (sides.length !== 2) return parseFail("Enter an equation with one equals sign.");
  let student: ParsedExpr;
  let expected: ParsedExpr;
  try {
    expected = parseExpression(`(${spec.lhs}) - (${spec.rhs})`, spec.variables);
  } catch (e) {
    throw new Error(`Invalid expected equation: ${(e as Error).message}`);
  }
  try {
    student = parseExpression(`(${sides[0]}) - (${sides[1]})`, spec.variables);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Could not read that equation.");
  }
  const r = expressionsEquivalent(expected, student, spec.variables, spec.sample ?? { min: -6, max: 6 }, true);
  if (!r.equal || r.ratio === undefined) return wrong({ interpreted: student.node.toTex() + " = 0" });
  if (spec.requireSameScale && Math.abs(Math.abs(r.ratio) - 1) > 1e-6) {
    return wrong({ formIssue: "Equivalent, but write it in the requested standard form." });
  }
  return ok();
}

/* ------------------------------------------------------------------ */
/* Sets                                                                */
/* ------------------------------------------------------------------ */

function dedupe(values: EvalValue[], tol: number): EvalValue[] {
  const out: EvalValue[] = [];
  for (const v of values) if (!out.some((o) => complexClose(o, isReal(v) ? v : v, tol))) out.push(v);
  return out;
}

function validateSet(spec: Spec<"set">, raw: string): ValidationResult {
  let parsed;
  try {
    parsed = parseSet(raw);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Could not read those values.");
  }
  const tol = spec.tolerance ?? (spec.places !== undefined ? 0.5 * 10 ** -spec.places + 1e-9 : parsed.hasDecimal ? 0.01 : 1e-9);
  const relTol = parsed.hasDecimal && spec.tolerance === undefined && spec.places === undefined ? 0.005 : 1e-9;
  const student = dedupe(parsed.values, 1e-9);
  const expected = dedupe(spec.values.map((v) => (typeof v === "number" ? v : v.im === 0 ? v.re : v)), 1e-9);
  const close = (a: EvalValue, b: EvalValue) => {
    const br = isReal(b) ? b : b;
    if (isReal(a) && isReal(br)) return Math.abs(a - br) <= Math.max(tol, relTol * Math.abs(br));
    return complexClose(a, br, Math.max(tol, relTol));
  };
  const matchedStudent = new Set<number>();
  let hits = 0;
  for (const e of expected) {
    const idx = student.findIndex((s, i) => !matchedStudent.has(i) && close(s, e));
    if (idx !== -1) {
      matchedStudent.add(idx);
      hits++;
    }
  }
  const extras = student.length - matchedStudent.size;
  const allFound = hits === expected.length;
  if (allFound && extras === 0) {
    if (spec.requireExact && parsed.hasDecimal && expected.some((v) => isReal(v) && !isShortDecimal(v))) {
      return wrong({ formIssue: "Give exact values (fractions, radicals), not decimals." });
    }
    return ok();
  }
  const res = wrong({ score: expected.length ? Math.max(0, (hits - extras) / expected.length) : 0 });
  if (expected.length === 0 && student.length > 0) {
    res.misconception = "extraneous-solution";
    res.feedback = "Check each value in the original equation — does any of them actually work?";
  } else if (hits > 0 && hits < expected.length && extras === 0) {
    res.misconception = "missed-solution";
    res.feedback = `You found ${hits} of ${expected.length} solutions. Look for another case.`;
  } else if (allFound && extras > 0) {
    res.misconception = "extraneous-solution";
    res.feedback = "You have an extra value. Check every answer in the original equation.";
  } else if (student.length === 0 && expected.length > 0) {
    res.feedback = "This equation does have solutions.";
  }
  return res;
}

/* ------------------------------------------------------------------ */
/* Intervals                                                           */
/* ------------------------------------------------------------------ */

function validateInterval(spec: Spec<"interval">, raw: string): ValidationResult {
  let parsed;
  try {
    parsed = parseIntervals(raw, spec.variable ?? "x");
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Could not read that interval.");
  }
  const equal = unionsEqual(parsed.parts, spec.parts);
  if (equal) {
    if (parsed.infinityBracket) {
      return wrong({ misconception: "interval-notation", formIssue: "Infinity always gets a parenthesis, never a bracket." });
    }
    if (spec.notation === "interval" && parsed.notation === "inequality") {
      return wrong({ formIssue: "Correct set — now write it in interval notation, like (-2, 5]." });
    }
    if (spec.notation === "inequality" && parsed.notation === "interval") {
      return wrong({ formIssue: "Correct set — now write it as an inequality, like -2 < x ≤ 5." });
    }
    return ok();
  }
  const res = wrong();
  if (unionsSameEndpoints(parsed.parts, spec.parts)) {
    res.misconception = "interval-notation";
    res.feedback = "Right endpoints — check which ones are included ( [ ] ) or excluded ( ( ) ).";
  } else if (unionsEqual(parsed.parts, complement(spec.parts)) || unionsSameEndpoints(parsed.parts, complement(spec.parts))) {
    res.misconception = "inequality-direction";
    res.feedback = "You have the opposite region. Check the direction of the inequality (between vs. outside).";
  }
  return res;
}

/* ------------------------------------------------------------------ */
/* Points                                                              */
/* ------------------------------------------------------------------ */

function validatePoint(spec: Spec<"point">, raw: string): ValidationResult {
  let parsed;
  try {
    parsed = parsePoints(raw);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Write the point as (x, y).");
  }
  if (parsed.points.length !== 1) return parseFail("Enter exactly one point.");
  const pt = parsed.points[0]!;
  const tol = spec.tolerance ?? (parsed.hasDecimal ? 0.01 : 1e-9);
  const good = Math.abs(pt.x - spec.x) <= tol * Math.max(1, Math.abs(spec.x)) && Math.abs(pt.y - spec.y) <= tol * Math.max(1, Math.abs(spec.y));
  if (good) {
    if (spec.requireExact && parsed.hasDecimal && (!isShortDecimal(spec.x) || !isShortDecimal(spec.y))) {
      return wrong({ formIssue: "Give exact coordinates." });
    }
    return ok();
  }
  const res = wrong();
  if (Math.abs(pt.x - spec.y) <= tol && Math.abs(pt.y - spec.x) <= tol && spec.x !== spec.y) {
    res.misconception = "concept-misread";
    res.feedback = "Your coordinates are swapped — write (x, y).";
  } else if (
    (Math.abs(pt.x + spec.x) <= tol && Math.abs(pt.y - spec.y) <= tol && spec.x !== 0) ||
    (Math.abs(pt.y + spec.y) <= tol && Math.abs(pt.x - spec.x) <= tol && spec.y !== 0)
  ) {
    res.misconception = "sign-error";
    res.feedback = "One coordinate has the wrong sign.";
  }
  return res;
}

function validatePoints(spec: Spec<"points">, raw: string): ValidationResult {
  let parsed;
  try {
    parsed = parsePoints(raw);
  } catch (e) {
    return parseFail(e instanceof ParseError ? e.message : "Write points as (x, y), separated by commas.");
  }
  const tol = spec.tolerance ?? (parsed.hasDecimal ? 0.01 : 1e-9);
  const same = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) <= tol && Math.abs(a.y - b.y) <= tol;
  if (spec.ordered) {
    const good = parsed.points.length === spec.points.length && spec.points.every((p, i) => same(p, parsed.points[i]!));
    return good ? ok() : wrong();
  }
  const used = new Set<number>();
  let hits = 0;
  for (const p of spec.points) {
    const idx = parsed.points.findIndex((q, i) => !used.has(i) && same(p, q));
    if (idx !== -1) {
      used.add(idx);
      hits++;
    }
  }
  const extras = parsed.points.length - used.size;
  if (hits === spec.points.length && extras === 0) return ok();
  return wrong({ score: Math.max(0, (hits - extras) / spec.points.length) });
}

/* ------------------------------------------------------------------ */
/* Plot                                                                */
/* ------------------------------------------------------------------ */

function validatePlot(spec: Spec<"plot">, pts: { x: number; y: number }[]): ValidationResult {
  const tol = 1e-6;
  const uniq = pts.filter((p, i) => pts.findIndex((q) => Math.abs(q.x - p.x) < tol && Math.abs(q.y - p.y) < tol) === i);
  if (spec.mode === "points") {
    const target = spec.points ?? [];
    if (uniq.length === 0) return parseFail("Place your points on the grid.");
    const hits = target.filter((t) => uniq.some((p) => Math.abs(p.x - t.x) < 1e-6 && Math.abs(p.y - t.y) < 1e-6)).length;
    const extras = uniq.length - hits;
    if (hits === target.length && extras === 0) return ok();
    return wrong({ score: Math.max(0, (hits - extras) / Math.max(1, target.length)) });
  }
  const need = spec.count ?? 2;
  if (uniq.length < need) return parseFail(`Place at least ${need} different points.`);
  const f = parseExpression(spec.expr ?? "0", ["x"]);
  const onCurve = uniq.filter((p) => {
    const v = evaluate(f, { x: p.x });
    return isReal(v) && Math.abs(v - p.y) <= 0.05 * Math.max(1, Math.abs(v));
  }).length;
  return onCurve === uniq.length ? ok() : wrong({ score: onCurve / uniq.length });
}

/* ------------------------------------------------------------------ */
/* Text                                                                */
/* ------------------------------------------------------------------ */

function validateText(spec: Spec<"text">, raw: string): ValidationResult {
  const norm = (t: string) => {
    const base = normalizeText(t).trim().replace(/[.!]+$/, "").replace(/\s+/g, " ");
    return spec.caseSensitive ? base : base.toLowerCase();
  };
  const v = norm(raw);
  if (v === "") return parseFail("Enter an answer.");
  return spec.accept.some((a) => norm(a) === v) ? ok() : wrong();
}

/* ------------------------------------------------------------------ */
/* Dispatcher                                                          */
/* ------------------------------------------------------------------ */

/** Validate a response against an answer spec (no distractor analysis). */
export function checkAnswer(spec: AnswerSpec, response: Response): ValidationResult {
  switch (spec.kind) {
    case "numeric":
      return validateNumeric(spec, textOf(response));
    case "expression":
      return validateExpression(spec, textOf(response));
    case "equation":
      return validateEquation(spec, textOf(response));
    case "set":
      return validateSet(spec, textOf(response));
    case "interval":
      return validateInterval(spec, textOf(response));
    case "point":
      return validatePoint(spec, textOf(response));
    case "points":
      return validatePoints(spec, textOf(response));
    case "text":
      return validateText(spec, textOf(response));
    case "choice": {
      if (response.kind !== "choice" || !response.value) return parseFail("Choose an option.");
      if (response.value === spec.correct) return ok();
      const opt = spec.options.find((o) => o.id === response.value);
      return wrong({ misconception: opt?.misconception, feedback: opt?.feedback });
    }
    case "multi": {
      if (response.kind !== "multi" || response.value.length === 0) return parseFail("Select at least one option.");
      const chosen = new Set(response.value);
      const correctSet = new Set(spec.correct);
      const right = [...chosen].filter((c) => correctSet.has(c)).length;
      const wrongPicks = [...chosen].filter((c) => !correctSet.has(c));
      const exact = right === correctSet.size && wrongPicks.length === 0;
      if (exact) return ok();
      const firstWrong = spec.options.find((o) => o.id === wrongPicks[0]);
      const missed = spec.options.find((o) => correctSet.has(o.id) && !chosen.has(o.id));
      return wrong({
        score: Math.max(0, (right - wrongPicks.length) / correctSet.size),
        misconception: firstWrong?.misconception,
        feedback: firstWrong?.feedback ?? (missed ? "You missed at least one correct option." : undefined),
      });
    }
    case "match": {
      if (response.kind !== "match") return parseFail("Match every item.");
      const keys = Object.keys(spec.pairs);
      const missing = keys.filter((k) => !response.value[k]);
      if (missing.length === keys.length) return parseFail("Match every item.");
      const right = keys.filter((k) => response.value[k] === spec.pairs[k]).length;
      return right === keys.length ? ok() : wrong({ score: right / keys.length });
    }
    case "plot":
      if (response.kind !== "plot") return parseFail("Place your points on the grid.");
      return validatePlot(spec, response.value);
    case "composite": {
      if (response.kind !== "composite") return parseFail("Answer every part.");
      const parts: Record<string, ValidationResult> = {};
      let total = 0;
      let anyParseError: string | undefined;
      for (const part of spec.parts) {
        const r = response.value[part.id];
        const res = r ? checkAnswer(part.answer, r) : parseFail("Answer this part.");
        parts[part.id] = res;
        total += res.correct ? 1 : res.score;
        if (res.parseError && !anyParseError) anyParseError = `${part.id}: ${res.parseError}`;
      }
      const allCorrect = spec.parts.every((p) => parts[p.id]!.correct);
      const allEmpty = spec.parts.every((p) => {
        const r = response.value[p.id];
        return !r || (r.kind === "text" && r.value.trim() === "");
      });
      if (allEmpty) return parseFail("Answer every part.");
      const firstMis = spec.parts.map((p) => parts[p.id]!.misconception).find(Boolean);
      return {
        correct: allCorrect,
        score: total / spec.parts.length,
        parts,
        misconception: allCorrect ? undefined : firstMis,
      };
    }
  }
}

/* ------------------------------------------------------------------ */
/* Distractors / full grading                                          */
/* ------------------------------------------------------------------ */

/** Build an answer spec from a distractor's plain-text value (same kind as the real answer). */
function specFromDistractor(spec: AnswerSpec, value: string): AnswerSpec | null {
  try {
    switch (spec.kind) {
      case "numeric": {
        const v = evaluate(parseExpression(value, []));
        return isReal(v) ? { kind: "numeric", value: v, places: spec.places, tolerance: spec.tolerance } : null;
      }
      case "expression":
        return { kind: "expression", expr: value, variables: spec.variables, sample: spec.sample };
      case "equation": {
        const sides = splitTopLevel(normalizeText(value), /^=(?!=)/);
        if (sides.length !== 2) return null;
        return { kind: "equation", lhs: sides[0]!, rhs: sides[1]!, variables: spec.variables, sample: spec.sample };
      }
      case "set": {
        const parsed = parseSet(value);
        return { kind: "set", values: parsed.values.map((v) => (isReal(v) ? v : v)), places: spec.places, tolerance: spec.tolerance };
      }
      case "interval":
        return { kind: "interval", parts: parseIntervals(value, spec.variable ?? "x").parts, variable: spec.variable };
      case "point": {
        const p = parsePoints(value).points[0];
        return p ? { kind: "point", x: p.x, y: p.y } : null;
      }
      case "points":
        return { kind: "points", points: parsePoints(value).points };
      case "text":
        return { kind: "text", accept: [value] };
      default:
        return null;
    }
  } catch {
    return null;
  }
}

/**
 * Grade a response for a full question: correctness + misconception diagnosis
 * from the question's distractors.
 */
export function gradeResponse(
  q: Pick<Question, "answer" | "distractors">,
  response: Response,
): ValidationResult {
  const result = checkAnswer(q.answer, response);
  if (result.correct || result.parseError || result.formIssue) return result;
  const distractors: Distractor[] = q.distractors ?? [];
  for (const d of distractors) {
    if (q.answer.kind === "choice" || q.answer.kind === "multi" || q.answer.kind === "match") break;
    if (q.answer.kind === "composite") continue;
    const dSpec = specFromDistractor(q.answer, d.value);
    if (!dSpec) continue;
    const r = checkAnswer(dSpec, response);
    if (r.correct || r.formIssue) {
      return { ...result, misconception: d.misconception as MisconceptionId, feedback: d.feedback };
    }
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* Form checks on ASTs                                                 */
/* ------------------------------------------------------------------ */

type AnyNode = MathNode & {
  op?: string;
  fn?: MathNode & { name?: string };
  args?: MathNode[];
  content?: MathNode;
  name?: string;
  value?: unknown;
};

function unwrap(n: MathNode): AnyNode {
  let cur = n as AnyNode;
  while (cur.type === "ParenthesisNode" && cur.content) cur = cur.content as AnyNode;
  return cur;
}

function hasSymbol(n: MathNode): boolean {
  let found = false;
  n.traverse((c: MathNode, _p: string, parent: MathNode | null) => {
    if (c.type === "SymbolNode") {
      const isFn = parent?.type === "FunctionNode" && (parent as AnyNode).fn === c;
      const name = (c as AnyNode).name ?? "";
      if (!isFn && !["pi", "e", "i", "inf"].includes(name)) found = true;
    }
  });
  return found;
}

function isSum(n: MathNode): boolean {
  const u = unwrap(n);
  return u.type === "OperatorNode" && (u.op === "+" || (u.op === "-" && (u.args?.length ?? 0) === 2));
}

function isExpanded(node: MathNode): boolean {
  let ok = true;
  node.traverse((c: MathNode) => {
    const u = c as AnyNode;
    if (u.type !== "OperatorNode") return;
    if (u.op === "*" && u.args && u.args.length > 1 && u.args.some((a) => isSum(a) && hasSymbol(a))) ok = false;
    if (u.op === "^" && u.args && isSum(u.args[0]!) && hasSymbol(u.args[0]!)) ok = false;
    if (u.op === "/" && u.args && isSum(u.args[1]!) && hasSymbol(u.args[1]!)) ok = false;
  });
  return ok;
}

function isFactored(node: MathNode): boolean {
  let u = unwrap(node);
  if (u.type === "OperatorNode" && u.op === "-" && u.args?.length === 1) u = unwrap(u.args[0]!);
  if (u.type === "OperatorNode" && (u.op === "*" || u.op === "^" || u.op === "/")) return true;
  // A single linear factor like (x - 3) or a monomial counts as factored.
  return !isSum(u);
}

function isLogCall(n: MathNode): boolean {
  const u = n as AnyNode;
  return u.type === "FunctionNode" && ["log", "ln", "logb"].includes(u.fn?.name ?? "");
}

function countLogs(node: MathNode): number {
  let count = 0;
  node.traverse((c: MathNode) => {
    if (isLogCall(c)) count++;
  });
  return count;
}

function logIsOutermost(node: MathNode): boolean {
  let u = unwrap(node);
  if (u.type === "OperatorNode" && u.op === "-" && u.args?.length === 1) u = unwrap(u.args[0]!);
  return isLogCall(u);
}

function logsExpanded(node: MathNode): boolean {
  let ok = true;
  node.traverse((c: MathNode) => {
    if (!isLogCall(c)) return;
    const u = c as AnyNode;
    const arg = unwrap(u.fn?.name === "logb" ? u.args![1]! : u.args![0]!);
    if (arg.type === "OperatorNode" && ["*", "/", "^"].includes(arg.op ?? "") && hasSymbol(arg)) ok = false;
  });
  return ok;
}

function radicalsSimplified(node: MathNode): boolean {
  let ok = true;
  node.traverse((c: MathNode) => {
    const u = c as AnyNode;
    if (u.type === "FunctionNode" && u.fn?.name === "sqrt") {
      const arg = unwrap(u.args![0]!);
      if (arg.type === "ConstantNode") {
        const n = Number(arg.value);
        if (Number.isInteger(n)) {
          for (let f = 2; f * f <= n; f++) if (n % (f * f) === 0) ok = false;
        }
      }
    }
    if (u.type === "OperatorNode" && u.op === "/" && u.args) {
      let denomHasRoot = false;
      u.args[1]!.traverse((d: MathNode) => {
        if ((d as AnyNode).type === "FunctionNode" && (d as AnyNode).fn?.name === "sqrt") denomHasRoot = true;
      });
      if (denomHasRoot) ok = false;
    }
  });
  return ok;
}
