"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { UNITS } from "@/lib/curriculum";
import type { UnitId } from "@/lib/curriculum";
import { UNIT_IDS } from "@/lib/curriculum/types";
import { useStudy } from "@/lib/store/store";
import type { ExamDate } from "@/lib/store/types";
import { cn, dayKey } from "@/lib/utils";
import { EXAM_KIND_LABELS } from "./derive";

type Kind = ExamDate["kind"];

/** Suggested coverage per kind: midterm is Units 1-3, final and end of course are everything. */
export function defaultUnitsFor(kind: Kind): UnitId[] {
  if (kind === "midterm") return ["u1", "u2", "u3"];
  if (kind === "final" || kind === "eoc") return [...UNIT_IDS];
  return ["u1"];
}

function defaultTitleFor(kind: Kind): string {
  return kind === "other" ? "" : EXAM_KIND_LABELS[kind];
}

function parseDate(v: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
}

export function ExamDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Add an exam date" description="Used for countdowns, readiness and study recommendations.">
        <ExamForm onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function ExamForm({ onDone }: { onDone: () => void }) {
  const addExamDate = useStudy((s) => s.addExamDate);
  const [kind, setKind] = useState<Kind>("unit-test");
  const [title, setTitle] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [units, setUnits] = useState<UnitId[] | null>(null);
  const [error, setError] = useState("");

  const effTitle = title ?? defaultTitleFor(kind);
  const effUnits = units ?? defaultUnitsFor(kind);
  const [today] = useState(() => dayKey(Date.now()));

  function toggle(id: UnitId) {
    setUnits(effUnits.includes(id) ? effUnits.filter((u) => u !== id) : UNIT_IDS.filter((u) => u === id || effUnits.includes(u)));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const ts = parseDate(date);
    if (!effTitle.trim()) return setError("Give the exam a title.");
    if (ts === null) return setError("Pick the exam date.");
    if (effUnits.length === 0) return setError("Select at least one unit.");
    addExamDate({ title: effTitle.trim(), date: ts, kind, unitIds: effUnits });
    onDone();
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="exam-kind">Type</Label>
          <Select id="exam-kind" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {(Object.keys(EXAM_KIND_LABELS) as Kind[]).map((k) => (
              <option key={k} value={k}>
                {EXAM_KIND_LABELS[k]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="exam-date">Date</Label>
          <Input id="exam-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="exam-title">Title</Label>
        <Input id="exam-title" value={effTitle} onChange={(e) => setTitle(e.target.value)} placeholder="Unit 2 test" />
      </div>
      <fieldset className="space-y-1.5">
        <legend className="text-[13px] font-medium text-fg-2">Units covered</legend>
        <div className="flex flex-wrap gap-1.5">
          {UNITS.map((u) => {
            const on = effUnits.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                role="checkbox"
                aria-checked={on}
                title={u.title}
                onClick={() => toggle(u.id)}
                className={cn(
                  "h-9 min-w-[3.25rem] rounded-md border px-2.5 text-[13px] font-medium tabular-nums transition-colors",
                  on ? "border-accent bg-accent-soft text-accent-text" : "border-border-strong text-muted hover:text-fg",
                )}
              >
                Unit {u.number}
              </button>
            );
          })}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Add exam
        </Button>
      </div>
    </form>
  );
}
