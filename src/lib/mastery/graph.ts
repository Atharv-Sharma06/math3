/**
 * Knowledge map data.
 * Layout (deterministic): x = prerequisite depth (longest prerequisite chain, 0 = no prerequisites) * COL_W;
 * y = unit band (foundations, then units 1..8 top to bottom), with skills at the same depth stacked
 * in curriculum order inside their band. Units therefore read left-to-right as "learn this, then this".
 */
import { GROUP_LABELS, SKILLS, getSkill, LESSON_ORDER, primaryLessonForSkill } from "@/lib/curriculum";
import type { SkillGroup } from "@/lib/curriculum";
import { masteryOf } from "./model";
import { isStrong, type MasteryMap, type SkillStatus } from "./types";

export interface GraphNode {
  id: string;
  label: string;
  group: SkillGroup;
  status: SkillStatus;
  estimate: number;
  x: number;
  y: number;
}
export interface GraphEdge {
  from: string;
  to: string;
  kind: "prerequisite" | "related";
}
export interface GraphBand {
  group: SkillGroup;
  label: string;
  y: number;
  height: number;
}
export interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  bands: GraphBand[];
  width: number;
  height: number;
}

export const GRAPH_LAYOUT = { colW: 210, rowH: 64, padX: 40, padY: 40, bandGap: 36, nodeW: 170, nodeH: 44 } as const;
const GROUP_ORDER: SkillGroup[] = ["f", "u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"];

function depths(): Map<string, number> {
  const memo = new Map<string, number>();
  const visiting = new Set<string>();
  const dfs = (id: string): number => {
    const known = memo.get(id);
    if (known !== undefined) return known;
    if (visiting.has(id)) return 0; // cycle guard
    visiting.add(id);
    let d = 0;
    for (const p of getSkill(id)?.prerequisites ?? []) if (getSkill(p)) d = Math.max(d, dfs(p) + 1);
    visiting.delete(id);
    memo.set(id, d);
    return d;
  };
  SKILLS.forEach((s) => dfs(s.id));
  return memo;
}

export function knowledgeGraph(masteries: MasteryMap): KnowledgeGraph {
  const L = GRAPH_LAYOUT;
  const depth = depths();
  const nodes: GraphNode[] = [];
  const bands: GraphBand[] = [];
  let y = L.padY;
  let maxDepth = 0;
  for (const g of GROUP_ORDER) {
    const skills = SKILLS.filter((s) => s.group === g);
    if (!skills.length) continue;
    const perDepth = new Map<number, number>();
    for (const s of skills) {
      const d = depth.get(s.id) ?? 0;
      const row = perDepth.get(d) ?? 0;
      perDepth.set(d, row + 1);
      maxDepth = Math.max(maxDepth, d);
      const m = masteryOf(masteries, s.id);
      nodes.push({
        id: s.id,
        label: s.name,
        group: g,
        status: m.status,
        estimate: m.estimate,
        x: L.padX + d * L.colW,
        y: y + row * L.rowH,
      });
    }
    const rows = Math.max(...perDepth.values());
    const height = rows * L.rowH;
    bands.push({ group: g, label: GROUP_LABELS[g], y: y - 12, height });
    y += height + L.bandGap;
  }
  const ids = new Set(nodes.map((n) => n.id));
  const edges: GraphEdge[] = [];
  const seenRelated = new Set<string>();
  for (const s of SKILLS) {
    for (const p of s.prerequisites) if (ids.has(p)) edges.push({ from: p, to: s.id, kind: "prerequisite" });
  }
  for (const s of SKILLS) {
    for (const r of s.related) {
      if (!ids.has(r) || r === s.id) continue;
      const key = [s.id, r].sort().join("|");
      if (seenRelated.has(key)) continue;
      seenRelated.add(key);
      // a prerequisite edge already connects them
      if (s.prerequisites.includes(r) || getSkill(r)?.prerequisites.includes(s.id)) continue;
      edges.push({ from: s.id, to: r, kind: "related" });
    }
  }
  return {
    nodes,
    edges,
    bands,
    width: L.padX * 2 + (maxDepth + 1) * L.colW,
    height: y,
  };
}

/** Skills whose prerequisites are all proficient+ but which are not yet mastered: what to study next. */
export function nextFrontier(masteries: MasteryMap): string[] {
  const out = SKILLS.filter((s) => {
    const m = masteryOf(masteries, s.id);
    if (m.status === "mastered" || m.status === "review-due") return false;
    return s.prerequisites.every((p) => !getSkill(p) || isStrong(masteryOf(masteries, p).status));
  });
  const key = (id: string) => {
    const l = primaryLessonForSkill(id);
    return l ? (LESSON_ORDER.get(l.id) ?? 1e6) : -1; // foundations first
  };
  return out
    .map((s, i) => ({ id: s.id, k: key(s.id), i }))
    .sort((a, b) => a.k - b.k || a.i - b.i)
    .map((x) => x.id);
}
