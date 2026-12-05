/**
 * Pure helpers for the knowledge map: chain traversal, view filtering,
 * layout (re-stacked for the visible subset), edge geometry, keyboard
 * navigation, search and "what to study next" selection.
 */
import { GROUP_LABELS, SKILLS, getSkill, getUnit, prerequisiteClosure } from "@/lib/curriculum";
import type { SkillGroup } from "@/lib/curriculum";
import { GRAPH_LAYOUT, nextFrontier, masteryOf, type KnowledgeGraph, type MasteryMap, type SkillStatus } from "@/lib/mastery";

export const LABEL_H = 30;
export const NODE_W = GRAPH_LAYOUT.nodeW;
export const NODE_H = GRAPH_LAYOUT.nodeH;
const BAND_GAP = 18;

/* ------------------------------------------------------------------ */
/* Chains                                                              */
/* ------------------------------------------------------------------ */

const ancestorCache = new Map<string, ReadonlySet<string>>();
const childrenIndex: Map<string, string[]> = (() => {
  const m = new Map<string, string[]>();
  for (const s of SKILLS) for (const p of s.prerequisites) m.set(p, [...(m.get(p) ?? []), s.id]);
  return m;
})();
const descendantCache = new Map<string, ReadonlySet<string>>();

/** Every transitive prerequisite of a skill ("what do I need first"). */
export function ancestorsOf(id: string): ReadonlySet<string> {
  let hit = ancestorCache.get(id);
  if (!hit) {
    hit = new Set(prerequisiteClosure(id));
    ancestorCache.set(id, hit);
  }
  return hit;
}

/** Every transitive dependent of a skill ("what does this unlock"). */
export function descendantsOf(id: string): ReadonlySet<string> {
  let hit = descendantCache.get(id);
  if (!hit) {
    const out = new Set<string>();
    const queue = [...(childrenIndex.get(id) ?? [])];
    while (queue.length) {
      const c = queue.shift()!;
      if (out.has(c) || c === id) continue;
      out.add(c);
      queue.push(...(childrenIndex.get(c) ?? []));
    }
    hit = out;
    descendantCache.set(id, hit);
  }
  return hit;
}

/** Skills shown when focusing a single unit: that unit plus every prerequisite it needs. */
export function visibleForGroup(group: SkillGroup | "all"): ReadonlySet<string> | null {
  if (group === "all") return null;
  const out = new Set<string>();
  for (const s of SKILLS) {
    if (s.group !== group) continue;
    out.add(s.id);
    for (const a of ancestorsOf(s.id)) out.add(a);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export interface LNode {
  id: string;
  label: string;
  group: SkillGroup;
  status: SkillStatus;
  estimate: number;
  x: number;
  y: number;
}
export interface LBand {
  group: SkillGroup;
  title: string;
  subtitle: string;
  y: number;
  height: number;
  nodeIds: string[];
}
export interface LEdge {
  key: string;
  from: string;
  to: string;
  kind: "prerequisite" | "related";
  d: string;
}
export interface Layout {
  nodes: LNode[];
  byId: Map<string, LNode>;
  bands: LBand[];
  edges: LEdge[];
  width: number;
  height: number;
}

function anchor(a: LNode, b: LNode): { x1: number; y1: number; x2: number; y2: number; vertical: boolean } {
  const cy1 = a.y + NODE_H / 2;
  const cy2 = b.y + NODE_H / 2;
  if (b.x >= a.x + NODE_W) return { x1: a.x + NODE_W, y1: cy1, x2: b.x - 1, y2: cy2, vertical: false };
  if (a.x >= b.x + NODE_W) return { x1: a.x, y1: cy1, x2: b.x + NODE_W + 1, y2: cy2, vertical: false };
  const down = b.y >= a.y;
  return {
    x1: a.x + NODE_W / 2,
    y1: down ? a.y + NODE_H : a.y,
    x2: b.x + NODE_W / 2,
    y2: down ? b.y - 1 : b.y + NODE_H + 1,
    vertical: true,
  };
}

/** Curved connector between two nodes, leaving and entering on facing sides. */
export function edgePath(a: LNode, b: LNode): string {
  const { x1, y1, x2, y2, vertical } = anchor(a, b);
  const f = (n: number) => Math.round(n * 10) / 10;
  if (vertical) {
    const my = (y2 - y1) * 0.5;
    return `M${f(x1)} ${f(y1)}C${f(x1)} ${f(y1 + my)} ${f(x2)} ${f(y2 - my)} ${f(x2)} ${f(y2)}`;
  }
  const mx = (x2 - x1) * 0.5;
  return `M${f(x1)} ${f(y1)}C${f(x1 + mx)} ${f(y1)} ${f(x2 - mx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
}

/**
 * Position the visible subset. Columns (prerequisite depth) come from the
 * engine's layout; rows are re-stacked per unit band so a filtered view
 * has no gaps.
 */
export function layoutGraph(graph: KnowledgeGraph, visible: ReadonlySet<string> | null): Layout {
  const L = GRAPH_LAYOUT;
  const nodes: LNode[] = [];
  const bands: LBand[] = [];
  let y = L.padY;
  let maxRight = 0;
  for (const band of graph.bands) {
    const inBand = graph.nodes
      .filter((n) => n.group === band.group && (!visible || visible.has(n.id)))
      .sort((a, b) => a.y - b.y || a.x - b.x);
    if (!inBand.length) continue;
    const rowsAtX = new Map<number, number>();
    let rows = 0;
    const top = y;
    const contentTop = top + LABEL_H;
    for (const n of inBand) {
      const row = rowsAtX.get(n.x) ?? 0;
      rowsAtX.set(n.x, row + 1);
      rows = Math.max(rows, row + 1);
      nodes.push({ ...n, y: contentTop + row * L.rowH });
      maxRight = Math.max(maxRight, n.x + NODE_W);
    }
    const height = LABEL_H + (rows - 1) * L.rowH + NODE_H + 16;
    const unit = getUnit(band.group);
    bands.push({
      group: band.group,
      title: GROUP_LABELS[band.group],
      subtitle: unit?.shortTitle ?? "Prerequisite skills",
      y: top,
      height,
      nodeIds: inBand.map((n) => n.id),
    });
    y = top + height + BAND_GAP;
  }
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const edges: LEdge[] = [];
  for (const e of graph.edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) continue;
    edges.push({ key: `${e.kind[0]}:${e.from}>${e.to}`, from: e.from, to: e.to, kind: e.kind, d: edgePath(a, b) });
  }
  return { nodes, byId, bands, edges, width: maxRight + L.padX, height: y - BAND_GAP + L.padY };
}

/* ------------------------------------------------------------------ */
/* Keyboard navigation                                                 */
/* ------------------------------------------------------------------ */

export type Direction = "left" | "right" | "up" | "down";

/** The nearest node whose centre lies in `dir` from `from`, favouring those closest to the axis. */
export function nearestInDirection(from: LNode, nodes: readonly LNode[], dir: Direction): LNode | undefined {
  let best: LNode | undefined;
  let bestScore = Infinity;
  for (const n of nodes) {
    if (n.id === from.id) continue;
    const dx = n.x - from.x;
    const dy = n.y - from.y;
    const along = dir === "right" ? dx : dir === "left" ? -dx : dir === "down" ? dy : -dy;
    if (along < 8) continue;
    const across = dir === "left" || dir === "right" ? dy : dx;
    const score = along + Math.abs(across) * 2.4;
    if (score < bestScore) {
      bestScore = score;
      best = n;
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/* Labels and search                                                   */
/* ------------------------------------------------------------------ */

/** Greedy word wrap to at most two lines, ellipsised. */
export function wrapLabel(label: string, perLine = 22): [string, string?] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= perLine) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length <= 2) return [lines[0] ?? "", lines[1]];
  let second = lines.slice(1).join(" ");
  if (second.length > perLine) second = second.slice(0, perLine - 1).trimEnd() + "…";
  return [lines[0]!, second];
}

export function searchSkills(query: string, limit = 8): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/);
  const scored: { id: string; score: number; i: number }[] = [];
  SKILLS.forEach((s, i) => {
    const name = s.name.toLowerCase();
    const desc = s.description.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (name.startsWith(t)) score += 4;
      else if (name.includes(` ${t}`)) score += 3;
      else if (name.includes(t)) score += 2;
      else if (desc.includes(t) || s.id.toLowerCase().includes(t)) score += 1;
      else return;
    }
    if (name === q) score += 5;
    scored.push({ id: s.id, score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((s) => s.id);
}

/* ------------------------------------------------------------------ */
/* Study next                                                          */
/* ------------------------------------------------------------------ */

/** Weak skills that hold back other skills, most blocking first. */
export function blockingWeak(masteries: MasteryMap): string[] {
  return SKILLS.filter((s) => masteryOf(masteries, s.id).status === "weak" && descendantsOf(s.id).size > 0)
    .map((s) => ({ id: s.id, n: descendantsOf(s.id).size, e: masteryOf(masteries, s.id).estimate }))
    .sort((a, b) => b.n - a.n || a.e - b.e)
    .map((s) => s.id);
}

export interface StudyNext {
  frontier: string[];
  blockers: string[];
}

export function studyNext(masteries: MasteryMap): StudyNext {
  const blockers = blockingWeak(masteries);
  const blockerSet = new Set(blockers);
  // A weak skill is "fix first", not "ready"; drop it from the frontier list.
  const frontier = nextFrontier(masteries).filter((id) => !blockerSet.has(id));
  return { frontier, blockers };
}

/** The weak prerequisite to repair before this skill (direct ones first, then deeper), or undefined. */
export function weakestBlockingPrerequisite(skillId: string, masteries: MasteryMap): string | undefined {
  const pick = (ids: readonly string[]) =>
    ids
      .filter((id) => masteryOf(masteries, id).status === "weak")
      .sort((a, b) => masteryOf(masteries, a).estimate - masteryOf(masteries, b).estimate)[0];
  return pick(getSkill(skillId)?.prerequisites ?? []) ?? pick([...ancestorsOf(skillId)]);
}
