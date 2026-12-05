/**
 * Student-input normalization and SAFE math parsing.
 *
 * Students type math the way they would on a calculator or in Desmos:
 * "2x^2-3x", "x(x+1)", "√3/2", "3π/4", "log_2(8)", "|x-2|", "(-∞, 3]".
 * This module turns that into a restricted mathjs AST (no assignment, no
 * property access, whitelisted functions/symbols only) and evaluates it with
 * school conventions: log = base 10, ln = natural log.
 */
import { create, all, type MathNode, type EvalFunction } from "mathjs";

export const math = create(all, { number: "number", predictable: false });

/** Functions a student may call. */
export const FUNCTION_NAMES = [
  "sqrt",
  "cbrt",
  "root",
  "abs",
  "sin",
  "cos",
  "tan",
  "csc",
  "sec",
  "cot",
  "asin",
  "acos",
  "atan",
  "arcsin",
  "arccos",
  "arctan",
  "ln",
  "log",
  "logb",
  "exp",
] as const;

const FUNCTION_SET = new Set<string>(FUNCTION_NAMES);
const CONSTANT_SET = new Set(["pi", "e", "i", "inf"]);

/** Multi-letter names recognised inside runs of letters (longest first). */
const KNOWN_WORDS = [...FUNCTION_NAMES, "pi", "inf", "theta"].sort((a, b) => b.length - a.length);

export class ParseError extends Error {}

/* ------------------------------------------------------------------ */
/* Normalization                                                       */
/* ------------------------------------------------------------------ */

const SUPERSCRIPTS: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
};

/** Character-level clean-up shared by every answer kind. */
export function normalizeText(raw: string): string {
  let s = raw.normalize("NFKC").trim();
  // MathLive / LaTeX leftovers.
  s = s
    .replace(/\\left|\\right/g, "")
    .replace(/\\cdot|\\times/g, "*")
    .replace(/\\div/g, "/")
    .replace(/\\pi/g, "pi")
    .replace(/\\infty/g, "inf")
    .replace(/\\le(q)?/g, "<=")
    .replace(/\\ge(q)?/g, ">=")
    .replace(/\\ne(q)?/g, "!=")
    .replace(/\\pm/g, "±")
    .replace(/\\cup/g, " U ")
    .replace(/\\emptyset|\\varnothing/g, "∅")
    .replace(/\\theta/g, "theta")
    .replace(/\\(ln|log|sin|cos|tan|sec|csc|cot)/g, "$1")
    .replace(/\\sqrt\[3\]\{([^{}]*)\}/g, "cbrt($1)")
    .replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
    .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
    .replace(/\\circ/g, "°")
    .replace(/\^\{([^{}]*)\}/g, "^($1)")
    .replace(/_\{([^{}]*)\}/g, "_($1)")
    .replace(/\\/g, "");
  s = s
    .replace(/[−–—]/g, "-")
    .replace(/[×·∙]/g, "*")
    .replace(/÷/g, "/")
    .replace(/π/g, "pi")
    .replace(/∞/g, "inf")
    .replace(/≤|=</g, "<=")
    .replace(/≥|=>/g, ">=")
    .replace(/≠|=\/=/g, "!=")
    .replace(/∪/g, " U ")
    .replace(/θ/g, "theta")
    .replace(/\+\/-|\+-/g, "±")
    .replace(/\*\*/g, "^")
    .replace(/∛/g, "cbrt")
    .replace(/√/g, "sqrt");
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => `^(${[...m].map((c) => SUPERSCRIPTS[c] ?? "").join("")})`);
  s = s.replace(/\binfinity\b/gi, "inf").replace(/\boo\b/g, "inf");
  return s;
}

/** Convert |...| absolute-value bars into abs(...). */
export function convertAbsBars(s: string): string {
  if (!s.includes("|")) return s;
  let out = "";
  const stack: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]!;
    if (ch !== "|") {
      out += ch;
      continue;
    }
    // Opening if nothing is open yet, or the previous significant character is
    // an operator / opening bracket / comma; otherwise it closes the last bar.
    const prev = out.trimEnd().slice(-1);
    const opening = stack.length === 0 || prev === "" || "+-*/^(,=<>".includes(prev);
    if (opening) {
      stack.push(out.length);
      out += "abs(";
    } else {
      stack.pop();
      out += ")";
    }
  }
  if (stack.length) throw new ParseError("Unbalanced absolute value bars.");
  return out;
}

type Tok = { t: "num" | "id" | "op" | "lp" | "rp" | "comma" | "space"; v: string };

function tokenize(s: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (/\s/.test(ch)) {
      toks.push({ t: "space", v: " " });
      while (i < s.length && /\s/.test(s[i]!)) i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j]!)) j++;
      // scientific notation like 1e-3 only when followed by digits
      const m = /^e[+-]?\d+/.exec(s.slice(j));
      if (m && /\d$/.test(s.slice(i, j))) j += m[0].length;
      toks.push({ t: "num", v: s.slice(i, j) });
      i = j;
      continue;
    }
    if (/[a-z_]/i.test(ch)) {
      let j = i;
      while (j < s.length && /[a-z_]/i.test(s[j]!)) j++;
      const run = s.slice(i, j);
      toks.push(...splitLetters(run));
      i = j;
      continue;
    }
    if (ch === "(" || ch === "[") {
      toks.push({ t: "lp", v: "(" });
      i++;
      continue;
    }
    if (ch === ")" || ch === "]") {
      toks.push({ t: "rp", v: ")" });
      i++;
      continue;
    }
    if (ch === ",") {
      toks.push({ t: "comma", v: "," });
      i++;
      continue;
    }
    // multi-char operators
    const two = s.slice(i, i + 2);
    if (["<=", ">=", "!=", "=="].includes(two)) {
      toks.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    toks.push({ t: "op", v: ch });
    i++;
  }
  return toks;
}

/** Split a run of letters into known words and single-letter variables. */
function splitLetters(run: string): Tok[] {
  const lower = run.toLowerCase();
  if (lower.startsWith("log_")) return [{ t: "id", v: lower }];
  const out: Tok[] = [];
  let i = 0;
  while (i < lower.length) {
    const word = KNOWN_WORDS.find((w) => lower.startsWith(w, i));
    if (word) {
      out.push({ t: "id", v: word });
      i += word.length;
    } else {
      const c = lower[i]!;
      if (c !== "_") out.push({ t: "id", v: c });
      i++;
    }
  }
  return out;
}

function isFunctionName(v: string): boolean {
  return FUNCTION_SET.has(v);
}

/**
 * Insert explicit multiplication and wrap bare function arguments so mathjs
 * sees the intended structure: "2x(x+1)" → "2*x*(x+1)", "sqrt3" → "sqrt(3)",
 * "ln x" → "ln(x)", "log_2(8)" → "logb(2,8)".
 */
export function toMathSyntax(input: string): string {
  let s = convertAbsBars(input);
  // log_b(...) and log_b x  → logb(b, ...)
  s = s.replace(/log_\(?([0-9.]+|[a-z])\)?\s*\(/gi, "logb($1,");
  s = s.replace(/log_\(?([0-9.]+|[a-z])\)?\s*([0-9.]+|[a-z])/gi, "logb($1,$2)");
  const toks = tokenize(s).filter((t, idx, arr) => {
    // keep spaces only between two numbers (mathjs implicit mult) — otherwise drop
    if (t.t !== "space") return true;
    const prev = arr[idx - 1];
    const next = arr[idx + 1];
    return prev?.t === "num" && next?.t === "num";
  });
  const out: string[] = [];
  for (let i = 0; i < toks.length; i++) {
    const tok = toks[i]!;
    const prev = i > 0 ? toks[i - 1]! : undefined;
    // Implicit multiplication.
    if (prev) {
      const prevIsValue = prev.t === "num" || prev.t === "rp" || (prev.t === "id" && !isFunctionName(prev.v));
      const curStartsValue = tok.t === "num" || tok.t === "lp" || tok.t === "id";
      if (prevIsValue && curStartsValue && !(prev.t === "num" && tok.t === "num")) out.push("*");
    }
    if (tok.t === "id" && isFunctionName(tok.v)) {
      const next = toks[i + 1];
      if (next && next.t !== "lp") {
        // Bare argument: wrap the next atom, allowing a leading minus and a following ^power.
        let j = i + 1;
        let arg = "";
        if (toks[j]?.t === "op" && toks[j]!.v === "-") {
          arg += "-";
          j++;
        }
        const atom = toks[j];
        if (!atom || (atom.t !== "num" && atom.t !== "id")) throw new ParseError(`"${tok.v}" needs an argument.`);
        arg += atom.v;
        j++;
        // Allow implicit products like "ln 2x" → ln(2x)
        while (toks[j] && toks[j]!.t === "id" && !isFunctionName(toks[j]!.v)) {
          arg += "*" + toks[j]!.v;
          j++;
        }
        out.push(`${tok.v}(${arg})`);
        i = j - 1;
        continue;
      }
    }
    out.push(tok.v);
  }
  return out.join("");
}

/* ------------------------------------------------------------------ */
/* Safe AST                                                            */
/* ------------------------------------------------------------------ */

const ALLOWED_NODE_TYPES = new Set(["ConstantNode", "SymbolNode", "OperatorNode", "ParenthesisNode", "FunctionNode"]);

export interface ParsedExpr {
  node: MathNode;
  code: EvalFunction;
  symbols: Set<string>;
  source: string;
  /** The input contained a decimal point (an approximation was typed). */
  hasDecimal: boolean;
}

export function parseExpression(raw: string, variables: readonly string[] = []): ParsedExpr {
  const text = normalizeText(raw).toLowerCase().replace(/\{/g, "(").replace(/\}/g, ")");
  if (text === "") throw new ParseError("Enter an answer.");
  if (/[<>=]/.test(text.replace(/\^-/g, ""))) throw new ParseError("Enter an expression, not an equation or inequality.");
  if (text.includes("±")) throw new ParseError("Enter each value separately instead of using ±.");
  const syntax = toMathSyntax(text);
  let node: MathNode;
  try {
    node = math.parse(syntax);
  } catch {
    throw new ParseError("That expression could not be read. Check parentheses and operators.");
  }
  const allowedVars = new Set(variables.map((v) => v.toLowerCase()));
  const symbols = new Set<string>();
  node.traverse((n: MathNode, _path: string, parent: MathNode | null) => {
    if (!ALLOWED_NODE_TYPES.has(n.type)) throw new ParseError("That input uses a feature that isn't allowed here.");
    if (n.type === "FunctionNode") {
      const fn = (n as unknown as { fn: MathNode & { name?: string } }).fn;
      const name = fn?.name ?? "";
      if (!FUNCTION_SET.has(name)) throw new ParseError(`Unknown function "${name}".`);
    }
    if (n.type === "SymbolNode") {
      const name = (n as unknown as { name: string }).name;
      const isFnName = parent?.type === "FunctionNode" && (parent as unknown as { fn: MathNode }).fn === n;
      if (isFnName) return;
      if (CONSTANT_SET.has(name)) return;
      if (allowedVars.has(name)) {
        symbols.add(name);
        return;
      }
      throw new ParseError(
        allowedVars.size
          ? `Unexpected symbol "${name}". Use ${[...allowedVars].join(", ")}.`
          : `Unexpected symbol "${name}". Enter a number.`,
      );
    }
  });
  return { node, code: node.compile(), symbols, source: syntax, hasDecimal: /\d\.\d|\.\d|\d\./.test(text) };
}

/* ------------------------------------------------------------------ */
/* Evaluation                                                          */
/* ------------------------------------------------------------------ */

export type EvalValue = number | { re: number; im: number };

export function baseScope(): Record<string, unknown> {
  return {
    pi: Math.PI,
    e: Math.E,
    inf: Infinity,
    ln: (x: number) => Math.log(x),
    log: (x: number, b?: number) => (b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b)),
    logb: (b: number, x: number) => Math.log(x) / Math.log(b),
    cbrt: (x: number) => Math.cbrt(x),
    root: (x: number, n: number) => (x < 0 && n % 2 === 1 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n)),
    sec: (x: number) => 1 / Math.cos(x),
    csc: (x: number) => 1 / Math.sin(x),
    cot: (x: number) => Math.cos(x) / Math.sin(x),
    arcsin: Math.asin,
    arccos: Math.acos,
    arctan: Math.atan,
  };
}

/** Evaluate a parsed expression. Returns NaN on any math error. */
export function evaluate(p: ParsedExpr, vars: Record<string, number> = {}): EvalValue {
  try {
    const r: unknown = p.code.evaluate({ ...baseScope(), ...vars });
    return toEvalValue(r);
  } catch {
    return NaN;
  }
}

export function toEvalValue(r: unknown): EvalValue {
  if (typeof r === "number") return r;
  if (r && typeof r === "object" && "re" in r && "im" in r) {
    const re = Number((r as { re: number }).re);
    const im = Number((r as { im: number }).im);
    if (Math.abs(im) < 1e-12) return re;
    return { re, im };
  }
  if (typeof r === "boolean") return NaN;
  return NaN;
}

/** Evaluate a constant expression string (no variables) to a number/complex. */
export function evalConstant(raw: string): EvalValue {
  return evaluate(parseExpression(raw, []));
}

export function isReal(v: EvalValue): v is number {
  return typeof v === "number";
}

/* ------------------------------------------------------------------ */
/* Splitting helpers                                                   */
/* ------------------------------------------------------------------ */

/** Split on separators at parenthesis depth 0. */
export function splitTopLevel(s: string, separators: RegExp): string[] {
  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (ch === "(" || ch === "[" || ch === "{") depth++;
    if (ch === ")" || ch === "]" || ch === "}") depth--;
    if (depth === 0) {
      const m = separators.exec(s.slice(i));
      if (m && m.index === 0 && m[0].length > 0) {
        parts.push(cur);
        cur = "";
        i += m[0].length;
        continue;
      }
    }
    cur += ch;
    i++;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter((p) => p !== "");
}

/** Expand a single "a ± b" into [a + b, a - b]. */
export function expandPlusMinus(item: string): string[] {
  const idx = item.indexOf("±");
  if (idx === -1) return [item];
  const before = item.slice(0, idx);
  const after = item.slice(idx + 1);
  const plus = `${before}+${after}`;
  const minus = `${before}-(${after.replace(/^\s*/, "")})`;
  // If ± is the leading sign ("±3"), produce "3" and "-3".
  if (before.trim() === "" || /[(=]\s*$/.test(before)) {
    return [...expandPlusMinus(`${before}${after}`), ...expandPlusMinus(`${before}-(${after})`)];
  }
  // Handle "(3 ± √5)/2": wrap the after-part up to the matching paren.
  const close = findGroupEnd(after);
  if (close !== -1) {
    const inner = after.slice(0, close);
    const rest = after.slice(close);
    return [...expandPlusMinus(`${before}+${inner}${rest}`), ...expandPlusMinus(`${before}-(${inner})${rest}`)];
  }
  return [...expandPlusMinus(plus), ...expandPlusMinus(minus)];
}

/** Index of the ")" that closes the group the string is currently inside, or -1. */
function findGroupEnd(s: string): number {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++;
    if (s[i] === ")") {
      if (depth === 0) return i;
      depth--;
    }
  }
  return -1;
}

/** Remove a leading "x =" (any single letter variable) from an item. */
export function stripVarPrefix(s: string): string {
  return s.replace(/^\s*[a-z]\s*=(?!=)\s*/i, "");
}

export function isEmptySetText(s: string): boolean {
  const t = normalizeText(s).toLowerCase().replace(/[.!]/g, "").trim();
  return /^(no( real)? solutions?|none|no answer|∅|empty( set)?|\(\)|null set|there (is|are) no( real)? solutions?|ns)$/.test(t);
}

export function isAllRealsText(s: string): boolean {
  const t = normalizeText(s).toLowerCase().replace(/[.!]/g, "").trim();
  return /^(all real numbers|all reals|ℝ|r|reals|\(-inf,\s*inf\)|-inf\s*<\s*x\s*<\s*inf|infinitely many( solutions)?|all real numbers are solutions)$/.test(t);
}
