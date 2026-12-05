/**
 * Convert LaTeX produced by the MathLive editor into the plain calculator-style
 * syntax the answer validator understands. Handles nested braces properly
 * (\frac{\sqrt{3}}{2}, x^{2n+1}, \sqrt[3]{x-1}, …).
 */

function readGroup(s: string, i: number): { body: string; end: number } {
  // s[i] should be "{"; returns the content up to the matching "}".
  if (s[i] !== "{") {
    // Single-token argument: \frac12 → 1, 2 ; or a command like \pi
    if (s[i] === "\\") {
      const m = /^\\[a-zA-Z]+/.exec(s.slice(i));
      if (m) return { body: m[0], end: i + m[0].length };
    }
    return { body: s[i] ?? "", end: i + 1 };
  }
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === "{") depth++;
    else if (s[j] === "}") {
      depth--;
      if (depth === 0) return { body: s.slice(i + 1, j), end: j + 1 };
    }
  }
  return { body: s.slice(i + 1), end: s.length };
}

const SIMPLE: [RegExp, string][] = [
  [/\\left|\\right|\\big|\\Big|\\bigg|\\Bigg/g, ""],
  [/\\cdot|\\times|\\ast/g, "*"],
  [/\\div/g, "/"],
  [/\\pi/g, "pi"],
  [/\\infty/g, "inf"],
  [/\\leq?(?![a-z])/g, "<="],
  [/\\geq?(?![a-z])/g, ">="],
  [/\\neq?(?![a-z])/g, "!="],
  [/\\pm/g, "±"],
  [/\\mp/g, "∓"],
  [/\\cup/g, " U "],
  [/\\cap/g, " and "],
  [/\\emptyset|\\varnothing|\\O(?![a-z])/g, "∅"],
  [/\\lbrack/g, "["],
  [/\\rbrack/g, "]"],
  [/\\lparen/g, "("],
  [/\\rparen/g, ")"],
  [/\\lbrace|\\\{/g, "{"],
  [/\\rbrace|\\\}/g, "}"],
  [/\\vert|\\mid|\\lvert|\\rvert/g, "|"],
  [/\\theta/g, "theta"],
  [/\\degree|\^\{?\\circ\}?/g, "°"],
  [/\\(ln|log|sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan|exp)(?![a-z])/g, "$1"],
  [/\\[,;:! ]|~/g, " "],
  [/\\quad|\\qquad/g, " "],
];

export function latexToPlain(latex: string): string {
  let s = latex;
  // \text{...}, \mathrm{...}, \operatorname{...} → content
  s = s.replace(/\\(?:text|mathrm|operatorname|mathit|mathbf)\{([^{}]*)\}/g, "$1");
  for (const [re, rep] of SIMPLE) s = s.replace(re, rep);

  let out = "";
  let i = 0;
  while (i < s.length) {
    if (s.startsWith("\\dfrac", i) || s.startsWith("\\tfrac", i) || s.startsWith("\\frac", i)) {
      const len = s.startsWith("\\frac", i) ? 5 : 6;
      const a = readGroup(s, skipSpaces(s, i + len));
      const b = readGroup(s, skipSpaces(s, a.end));
      out += `((${latexToPlain(a.body)})/(${latexToPlain(b.body)}))`;
      i = b.end;
      continue;
    }
    if (s.startsWith("\\sqrt", i)) {
      let j = skipSpaces(s, i + 5);
      let index: string | null = null;
      if (s[j] === "[") {
        const close = s.indexOf("]", j);
        index = s.slice(j + 1, close);
        j = close + 1;
      }
      const g = readGroup(s, skipSpaces(s, j));
      const inner = latexToPlain(g.body);
      out += index === null ? `sqrt(${inner})` : index.trim() === "3" ? `cbrt(${inner})` : `root(${inner},${latexToPlain(index)})`;
      i = g.end;
      continue;
    }
    if ((s[i] === "^" || s[i] === "_") && s[i + 1] === "{") {
      const g = readGroup(s, i + 1);
      out += `${s[i]}(${latexToPlain(g.body)})`;
      i = g.end;
      continue;
    }
    if (s[i] === "{" ) {
      const g = readGroup(s, i);
      out += `(${latexToPlain(g.body)})`;
      i = g.end;
      continue;
    }
    if (s[i] === "\\") {
      // Unknown command: drop the backslash, keep the name.
      const m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
      if (m) {
        out += m[1];
        i += m[0].length;
        continue;
      }
      i++;
      continue;
    }
    out += s[i];
    i++;
  }
  return out.replace(/\s+/g, " ").trim();
}

function skipSpaces(s: string, i: number): number {
  while (s[i] === " ") i++;
  return i;
}
