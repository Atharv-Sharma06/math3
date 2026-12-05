/** Shared helpers for the foundation templates that build expressions out of products like k(px + q). */
import { Poly } from "@/lib/math/poly";
import { term } from "@/lib/math/tex";

/** A summand k·p(x), displayed as k(p(x)) when p has more than one term. */
export interface Item {
  k: number;
  p: Poly;
}

export const itemsPoly = (items: Item[]): Poly => items.reduce((acc, it) => acc.add(it.p.scale(it.k)), new Poly([0]));

const nonZeroTerms = (p: Poly): number => p.c.filter((c) => !c.isZero()).length;

/** LaTeX for a sum of items, e.g. 3x - 2\left(4x - 5\right) + 7. */
export function itemsTex(items: Item[], v = "x"): string {
  let out = "";
  items.forEach((it, i) => {
    const first = i === 0;
    if (nonZeroTerms(it.p) <= 1) {
      const kp = it.p.scale(it.k);
      const deg = Math.max(0, kp.degree() === -Infinity ? 0 : kp.degree());
      out += term(kp.coeff(deg), v, deg, first);
      return;
    }
    const sign = it.k < 0 ? (first ? "-" : " - ") : first ? "" : " + ";
    const mag = Math.abs(it.k) === 1 ? "" : `${Math.abs(it.k)}`;
    out += `${sign}${mag}\\left(${it.p.toTex(v)}\\right)`;
  });
  return out === "" ? "0" : out;
}

/**
 * Two classic wrong expansions of Σ k·p(x):
 *  - signSlip: a negative factor changes the sign of the FIRST term only;
 *  - firstOnly: the factor multiplies only the first (highest-degree) term.
 */
export function wrongExpansions(items: Item[]): { signSlip: Poly; firstOnly: Poly } {
  let signSlip = new Poly([0]);
  let firstOnly = new Poly([0]);
  for (const it of items) {
    const deg = it.p.degree() === -Infinity ? 0 : it.p.degree();
    const lead = new Poly([...Array.from({ length: deg }, () => 0), it.p.coeff(deg)]);
    const rest = it.p.sub(lead);
    if (nonZeroTerms(it.p) <= 1) {
      signSlip = signSlip.add(it.p.scale(it.k));
      firstOnly = firstOnly.add(it.p.scale(it.k));
      continue;
    }
    signSlip = signSlip.add(lead.scale(it.k)).add(it.k < 0 ? rest.scale(Math.abs(it.k)) : rest.scale(it.k));
    firstOnly = firstOnly.add(lead.scale(it.k)).add(rest);
  }
  return { signSlip, firstOnly };
}
