import { getSkill } from "@/lib/curriculum";
import type { Formula } from "@/lib/formulas/types";

const cache = new WeakMap<Formula, string>();

function haystack(f: Formula): string {
  let h = cache.get(f);
  if (h === undefined) {
    h = [f.name, f.latex, f.tags.join(" "), f.variables.map((v) => `${v.symbol} ${v.meaning}`).join(" "), f.skillIds.map((s) => getSkill(s)?.name ?? s).join(" ")]
      .join(" ")
      .toLowerCase();
    cache.set(f, h);
  }
  return h;
}

/** Every whitespace-separated term must appear in the name, LaTeX, variables, tags or skills. */
export function searchFormulas(list: Formula[], query: string): Formula[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list.filter((f) => {
    const h = haystack(f);
    return terms.every((t) => h.includes(t));
  });
}
