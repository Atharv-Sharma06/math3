import { evaluate, parseExpression } from "@/lib/questions/validate/parse";

const cache = new Map<string, (x: number) => number>();

/**
 * Compile a plain-math expression in `x` (same syntax students type, e.g.
 * "2(x-1)^2 - 3", "log_2(x+1)", "|x|") into a fast numeric function. Complex
 * or undefined results become NaN so the plotter breaks the curve there.
 */
export function compileFn(expr: string, variable = "x"): (x: number) => number {
  const key = `${variable}|${expr}`;
  const hit = cache.get(key);
  if (hit) return hit;
  let fn: (x: number) => number;
  try {
    const parsed = parseExpression(expr, [variable]);
    fn = (x: number) => {
      const v = evaluate(parsed, { [variable]: x });
      return typeof v === "number" ? v : NaN;
    };
  } catch {
    fn = () => NaN;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(key, fn);
  return fn;
}
