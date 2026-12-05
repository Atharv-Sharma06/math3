/** Formatting helpers for exam results. */
import { getUnit } from "@/lib/curriculum";
import type { Question, Response } from "@/lib/questions/types";
import type { ExamResult } from "./types";

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
  if (m > 0) return `${m}m ${String(s).padStart(2, "0")}s`;
  return `${s}s`;
}

/** 0.734 -> "73%". */
export function formatPercent(fraction: number, digits = 0): string {
  if (!Number.isFinite(fraction)) return "0%";
  return `${(fraction * 100).toFixed(digits)}%`;
}

export function accuracy(x: { correct: number; total: number } | undefined): number {
  return x && x.total > 0 ? x.correct / x.total : 0;
}

/** "37 of 50 correct (74%)". */
export function formatScoreLine(result: ExamResult): string {
  return `${result.correct} of ${result.total} correct (${formatPercent(result.total ? result.correct / result.total : 0)})`;
}

export function unitLabel(unitId: string): string {
  if (unitId === "f") return "Foundations";
  const u = getUnit(unitId);
  return u ? `Unit ${u.number}: ${u.shortTitle}` : unitId;
}

/** Per-unit rows ready for a table, in course order. */
export function unitBreakdown(result: ExamResult): { unitId: string; label: string; correct: number; total: number; accuracy: number }[] {
  const order = ["f", "u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"];
  return Object.entries(result.byUnit)
    .filter(([, v]) => v && v.total > 0)
    .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
    .map(([unitId, v]) => ({ unitId, label: unitLabel(unitId), correct: v!.correct, total: v!.total, accuracy: accuracy(v) }));
}

/** Human-readable text of a student's response (for review screens and the tutor). */
export function responseToText(q: Pick<Question, "answer">, response: Response | null | undefined): string {
  if (!response) return "";
  const labelOf = (opts: { id: string; label: string }[], id: string) => opts.find((o) => o.id === id)?.label ?? id;
  switch (response.kind) {
    case "text":
      return response.value;
    case "choice": {
      const a = q.answer;
      return a.kind === "choice" || a.kind === "multi" ? labelOf(a.options, response.value) : response.value;
    }
    case "multi": {
      const a = q.answer;
      return response.value.map((id) => (a.kind === "multi" || a.kind === "choice" ? labelOf(a.options, id) : id)).join("; ");
    }
    case "match": {
      const a = q.answer;
      if (a.kind !== "match") return JSON.stringify(response.value);
      return Object.entries(response.value)
        .map(([l, r]) => `${labelOf(a.left, l)} → ${labelOf(a.right, r)}`)
        .join("; ");
    }
    case "plot":
      return response.value.map((p) => `(${p.x}, ${p.y})`).join(", ");
    case "composite":
      return Object.entries(response.value)
        .map(([id, r]) => {
          const part = q.answer.kind === "composite" ? q.answer.parts.find((p) => p.id === id) : undefined;
          return `${id}: ${responseToText(part ? { answer: part.answer } : q, r)}`;
        })
        .join("; ");
  }
}

export function isBlankResponse(r: Response | null | undefined): boolean {
  if (!r) return true;
  switch (r.kind) {
    case "text":
    case "choice":
      return r.value.trim() === "";
    case "multi":
    case "plot":
      return r.value.length === 0;
    case "match":
      return Object.keys(r.value).length === 0;
    case "composite":
      return Object.values(r.value).every((x) => isBlankResponse(x));
  }
}
