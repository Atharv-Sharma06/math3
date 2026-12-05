/**
 * Deterministic exam assembly: ExamConfig -> ExamItem[].
 *
 * Same config (including seed) always yields the same items. Skills are
 * sampled proportionally across the included units (or by EOC domain
 * weights), as many distinct skills as possible are covered, templates are
 * varied by format, and every item is regenerated to prove it works.
 */
import { SKILLS } from "@/lib/curriculum";
import { createRng, hashString, type Rng } from "@/lib/math/rng";
import { parseQuestionId } from "@/lib/questions/registry";
import type { Difficulty, Question, QuestionTemplate } from "@/lib/questions/types";
import { defaultExamEnv, type ExamEnv } from "./env";
import { EOC_DOMAINS, eocDomainCounts, eocDomainOfSkill } from "./domains";
import type { ExamConfig, ExamItem } from "./types";

export interface BuildOptions {
  env?: ExamEnv;
}

/** Realistic spread for "mixed": mostly Standard/Honors with some easier and harder items. */
export const MIXED_DIFFICULTY_WEIGHTS: Record<Difficulty, number> = { 1: 0.1, 2: 0.3, 3: 0.35, 4: 0.15, 5: 0.1 };

const UNIT_RANK: Record<string, number> = { f: 0, u1: 1, u2: 2, u3: 3, u4: 4, u5: 5, u6: 6, u7: 7, u8: 8 };
export const unitRank = (u: string): number => UNIT_RANK[u] ?? 99;

/** Largest-remainder apportionment of `total` over weighted groups. */
export function apportion<K extends string>(groups: { key: K; weight: number }[], total: number): Record<K, number> {
  const sum = groups.reduce((a, g) => a + g.weight, 0);
  const out = {} as Record<K, number>;
  if (groups.length === 0 || sum <= 0) return out;
  const exact = groups.map((g) => ({ key: g.key, x: (g.weight / sum) * total }));
  for (const e of exact) out[e.key] = Math.floor(e.x);
  let left = total - exact.reduce((a, e) => a + Math.floor(e.x), 0);
  const order = [...exact].sort((a, b) => b.x - Math.floor(b.x) - (a.x - Math.floor(a.x)));
  for (let i = 0; left > 0; i = (i + 1) % order.length, left--) out[order[i]!.key]++;
  return out;
}

export function deriveSeed(baseSeed: number, slot: number, attempt: number): number {
  return (hashString(`${baseSeed}:${slot}:${attempt}`) % 2_000_000_000) + 1;
}

export function questionSignature(q: Question): string {
  return `${q.prompt}\u0000${q.diagram ? JSON.stringify(q.diagram) : ""}\u0000${
    q.answer.kind === "choice" || q.answer.kind === "multi" ? JSON.stringify(q.answer.options.map((o) => o.label)) : ""
  }`;
}

function difficultyList(config: ExamConfig, count: number, rng: Rng): Difficulty[] {
  if (config.difficulty !== "mixed") return Array.from({ length: count }, () => config.difficulty as Difficulty);
  const levels: Difficulty[] = [1, 2, 3, 4, 5];
  const counts = apportion(
    levels.map((l) => ({ key: String(l), weight: MIXED_DIFFICULTY_WEIGHTS[l] })),
    count,
  );
  const list: Difficulty[] = [];
  for (const l of levels) for (let i = 0; i < (counts[String(l)] ?? 0); i++) list.push(l);
  return rng.shuffle(list);
}

interface Slot {
  skillId: string;
  group: string;
  difficulty: Difficulty;
}

export function buildExam(config: ExamConfig, opts: BuildOptions = {}): ExamItem[] {
  const env = opts.env ?? defaultExamEnv;
  const rng = createRng(hashString(`exam|${config.seed}|${config.kind}|${config.questionCount}`));

  // ---- template pools -------------------------------------------------
  const bySkill = new Map<string, QuestionTemplate[]>();
  for (const t of env.templates) {
    const list = bySkill.get(t.skillId) ?? [];
    list.push(t);
    bySkill.set(t.skillId, list);
  }
  const noCalc = config.calculator === "none";
  const usableTemplates = (skillId: string): QuestionTemplate[] => {
    const all = bySkill.get(skillId) ?? [];
    return noCalc ? all.filter((t) => (t.calculator ?? "optional") !== "required") : all;
  };

  // ---- skill scope ------------------------------------------------------
  const inScope = (skillId: string, group: string): boolean => {
    if (config.skillIds && config.skillIds.length > 0) return config.skillIds.includes(skillId);
    return group !== "f" && config.unitIds.includes(group as never);
  };
  let scope = SKILLS.filter((s) => inScope(s.id, s.group) && usableTemplates(s.id).length > 0);
  if (scope.length === 0 && noCalc) {
    // Nothing is calculator-free: fall back to every template rather than an empty exam.
    scope = SKILLS.filter((s) => inScope(s.id, s.group) && (bySkill.get(s.id)?.length ?? 0) > 0);
  }
  if (scope.length === 0 || config.questionCount <= 0) return [];
  const skillTemplates = (id: string) => {
    const u = usableTemplates(id);
    return u.length > 0 ? u : (bySkill.get(id) ?? []);
  };

  // ---- allocate slots to groups ---------------------------------------
  const groupOf = (skillId: string, skillGroup: string) => (config.kind === "eoc" ? eocDomainOfSkill(skillId) : skillGroup);
  const groups = new Map<string, string[]>();
  for (const s of scope) {
    const g = groupOf(s.id, s.group);
    groups.set(g, [...(groups.get(g) ?? []), s.id]);
  }
  let alloc: Record<string, number>;
  if (config.kind === "eoc") {
    const target = eocDomainCounts(config.questionCount);
    const present = EOC_DOMAINS.filter((d) => groups.has(d));
    const missingQuota = EOC_DOMAINS.filter((d) => !groups.has(d)).reduce((a, d) => a + target[d], 0);
    alloc = {};
    if (missingQuota === 0) for (const d of present) alloc[d] = target[d];
    else {
      // Some domain has no questions yet: redistribute its quota proportionally.
      const re = apportion(present.map((d) => ({ key: d as string, weight: target[d] })), config.questionCount);
      Object.assign(alloc, re);
    }
  } else {
    alloc = apportion(
      [...groups.entries()].map(([key, ids]) => ({ key, weight: ids.length })),
      config.questionCount,
    );
  }

  // ---- slots: round-robin over shuffled skills in each group ---------------
  const slots: Slot[] = [];
  const groupKeys = [...groups.keys()].sort((a, b) => unitRank(a) - unitRank(b) || a.localeCompare(b));
  for (const g of groupKeys) {
    const n = alloc[g] ?? 0;
    const ids = rng.fork(`group:${g}`).shuffle(groups.get(g)!);
    for (let i = 0; i < n; i++) slots.push({ skillId: ids[i % ids.length]!, group: g, difficulty: 2 });
  }
  const diffs = difficultyList(config, slots.length, rng.fork("difficulty"));
  const slotOrder = rng.fork("slot-difficulty").shuffle(slots.map((_, i) => i));
  slotOrder.forEach((slotIdx, k) => {
    slots[slotIdx]!.difficulty = diffs[k]!;
  });

  // ---- excluded questions (retakes) ---------------------------------------
  const usedSignatures = new Set<string>();
  const usedIds = new Set<string>(config.excludeQuestionIds ?? []);
  for (const id of config.excludeQuestionIds ?? []) {
    const p = parseQuestionId(id);
    if (!p) continue;
    try {
      usedSignatures.add(questionSignature(env.generate(p.templateId, p.difficulty, p.seed)));
    } catch {
      /* an old template may no longer exist; its id is still excluded */
    }
  }

  // ---- fill slots ----------------------------------------------------------
  const badTemplates = new Set<string>();
  const templateUse = new Map<string, number>();
  const formatUse = new Map<string, number>();
  const scopeIds = scope.map((s) => s.id);
  const built: { item: ExamItem; slot: number }[] = [];

  const tryTemplate = (t: QuestionTemplate, slotIdx: number, d: Difficulty): { q: Question; seed: number } | null => {
    for (let attempt = 0; attempt < 8; attempt++) {
      const seed = deriveSeed(config.seed, slotIdx, attempt + (t.id.length % 7) * 8);
      let q: Question;
      try {
        q = env.generate(t.id, d, seed);
      } catch {
        badTemplates.add(t.id);
        return null;
      }
      if (usedIds.has(q.id)) continue;
      const sig = questionSignature(q);
      if (usedSignatures.has(sig)) continue;
      usedSignatures.add(sig);
      usedIds.add(q.id);
      return { q, seed };
    }
    return null;
  };

  const orderTemplates = (skillId: string, d: Difficulty, noise: Rng): QuestionTemplate[] =>
    skillTemplates(skillId)
      .filter((t) => !badTemplates.has(t.id))
      .map((t) => ({
        t,
        score:
          (templateUse.get(t.id) ?? 0) * 100 +
          (t.difficulties.includes(d) ? 0 : 20) +
          (formatUse.get(t.formats[0] ?? "") ?? 0) * 3 +
          noise.next(),
      }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.t);

  slots.forEach((slot, slotIdx) => {
    const noise = rng.fork(`slot:${slotIdx}`);
    const sameGroup = groups.get(slot.group) ?? [];
    const fallbackSkills = [
      slot.skillId,
      ...noise.shuffle(sameGroup.filter((id) => id !== slot.skillId)),
      ...noise.shuffle(scopeIds.filter((id) => !sameGroup.includes(id))),
    ];
    for (const skillId of fallbackSkills) {
      for (const t of orderTemplates(skillId, slot.difficulty, noise)) {
        const res = tryTemplate(t, slotIdx, slot.difficulty);
        if (!res) continue;
        templateUse.set(t.id, (templateUse.get(t.id) ?? 0) + 1);
        formatUse.set(t.formats[0] ?? "", (formatUse.get(t.formats[0] ?? "") ?? 0) + 1);
        built.push({
          slot: slotIdx,
          item: {
            index: 0,
            templateId: t.id,
            skillId: t.skillId,
            unitId: res.q.unitId as ExamItem["unitId"],
            difficulty: res.q.difficulty,
            seed: res.seed,
          },
        });
        return;
      }
    }
  });

  // ---- order: by unit, then a light shuffle within each unit --------------
  const eoc = config.kind === "eoc";
  let items = built.map((b) => b.item);
  if (eoc) {
    // The real EOC mixes domains; interleave fully.
    items = rng.fork("order").shuffle(items);
  } else {
    const ordered = items
      .map((item, i) => ({ item, i }))
      .sort((a, b) => unitRank(a.item.unitId) - unitRank(b.item.unitId) || a.i - b.i)
      .map((x) => x.item);
    const lightRng = rng.fork("order");
    let start = 0;
    while (start < ordered.length) {
      let end = start;
      while (end < ordered.length && ordered[end]!.unitId === ordered[start]!.unitId) end++;
      for (let i = start; i < end - 1; i++) {
        if (lightRng.chance(0.4)) {
          const j = Math.min(end - 1, i + 1 + lightRng.int(0, 1));
          const tmp = ordered[i]!;
          ordered[i] = ordered[j]!;
          ordered[j] = tmp;
        }
      }
      start = end;
    }
    items = ordered;
  }
  return items.map((item, index) => ({ ...item, index }));
}

/** Prove every item regenerates. Returns the failures (empty = all good). */
export function verifyExamItems(items: ExamItem[], env: ExamEnv = defaultExamEnv): { index: number; error: string }[] {
  const failures: { index: number; error: string }[] = [];
  for (const item of items) {
    try {
      const q = env.generate(item.templateId, item.difficulty, item.seed);
      if (q.skillId !== item.skillId) failures.push({ index: item.index, error: `skill mismatch ${q.skillId} != ${item.skillId}` });
    } catch (e) {
      failures.push({ index: item.index, error: (e as Error).message });
    }
  }
  return failures;
}

/** Calculator-policy conformance helper: items whose template requires a calculator. */
export function itemsRequiringCalculator(items: ExamItem[], env: ExamEnv = defaultExamEnv): number[] {
  const byId = new Map(env.templates.map((t) => [t.id, t]));
  return items.filter((it) => (byId.get(it.templateId)?.calculator ?? "optional") === "required").map((it) => it.index);
}

