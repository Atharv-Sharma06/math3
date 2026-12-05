"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { NumberLineDiagram } from "../diagram/number-line-diagram";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";
import { num } from "@/lib/math/tex";
import type { IntervalPart } from "@/lib/questions/types";
import { ParseError } from "@/lib/questions/validate/parse";
import { parseIntervals } from "@/lib/questions/validate/structures";
import {
  describeParts,
  fitWindow,
  inequalityTex,
  intervalTex,
  setBuilderTex,
  solveCompound,
  type Clause,
  type Joiner,
  type Rel,
} from "@/lib/viz-math/functions-intervals";
import { Figure, NumField, Readout, VizLayout } from "./fn-kit";

const RELS: { value: Rel; label: string }[] = [
  { value: "<", label: "x < a" },
  { value: "<=", label: "x ≤ a" },
  { value: ">", label: "x > a" },
  { value: ">=", label: "x ≥ a" },
  { value: "!=", label: "x ≠ a" },
];

type Mode = "build" | "type";

export default function IntervalNumberLine() {
  const [mode, setMode] = useState<Mode>("build");
  const [clauses, setClauses] = useState<Clause[]>([
    { rel: ">", value: -2 },
    { rel: "<=", value: 3 },
  ]);
  const [joiner, setJoiner] = useState<Joiner>("and");
  const [text, setText] = useState("(-inf, -1) U [2, 5]");

  const built = useMemo(() => solveCompound(clauses, joiner), [clauses, joiner]);
  const typed = useMemo<{ parts: IntervalPart[]; error: string | null }>(() => {
    try {
      return { parts: parseIntervals(text).parts, error: null };
    } catch (e) {
      return { parts: [], error: e instanceof ParseError ? e.message : "That could not be read." };
    }
  }, [text]);

  const parts = useMemo(() => (mode === "build" ? built : typed.error ? [] : typed.parts), [mode, built, typed]);
  const win = useMemo(() => fitWindow(parts), [parts]);
  const spec = useMemo(() => ({ type: "number-line" as const, min: win.min, max: win.max, step: win.step, parts }), [win, parts]);

  const setClause = (i: number, patch: Partial<Clause>) => setClauses((cs) => cs.map((c, j) => (j === i ? { ...c, ...patch } : c)));

  const statement = clauses.map((c) => `x ${{ "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge", "!=": "\\neq" }[c.rel]} ${num(c.value)}`).join(joiner === "and" ? " \\ \\text{and}\\ " : " \\ \\text{or}\\ ");

  const figure = (
    <Figure>
      <div className="px-1 py-3">
        <NumberLineDiagram d={spec} title={mode === "type" && typed.error ? "Number line, waiting for valid input" : describeParts(parts)} />
      </div>
      <p className="px-2 pb-1 text-[12px] text-muted">Filled dot: the endpoint is included. Open dot: it is not. An arrow means the shading continues forever.</p>
    </Figure>
  );

  const side = (
    <div className="grid gap-3">
      <Segmented
        value={mode}
        onChange={setMode}
        ariaLabel="Input method"
        options={[
          { value: "build", label: "Build an inequality" },
          { value: "type", label: "Type notation" },
        ]}
      />
      {mode === "build" ? (
        <div className="grid gap-3">
          {clauses.map((c, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,90px)_auto] items-end gap-2">
              <div className="grid gap-1">
                <Label htmlFor={`iv-rel-${i}`}>Condition {i + 1}</Label>
                <Select id={`iv-rel-${i}`} value={c.rel} onChange={(e) => setClause(i, { rel: e.target.value as Rel })}>
                  {RELS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </Select>
              </div>
              <NumField label={`Value a for condition ${i + 1}`} value={c.value} onChange={(v) => v !== null && setClause(i, { value: v })} hideLabel />
              <Button variant="ghost" size="icon" aria-label={`Remove condition ${i + 1}`} disabled={clauses.length <= 1} onClick={() => setClauses((cs) => cs.filter((_, j) => j !== i))}>
                <Trash2 />
              </Button>
            </div>
          ))}
          {clauses.length < 2 ? (
            <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => setClauses((cs) => [...cs, { rel: ">=", value: 1 }])}>
              <Plus /> Add a second condition
            </Button>
          ) : (
            <div className="grid gap-1.5">
              <span className="text-[13px] text-fg-2">Combine with</span>
              <Segmented
                value={joiner}
                onChange={setJoiner}
                ariaLabel="Compound connective"
                options={[
                  { value: "and", label: "and (both)" },
                  { value: "or", label: "or (either)" },
                ]}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-1.5">
          <Label htmlFor="iv-text">Interval or inequality notation</Label>
          <Input
            id="iv-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={typed.error ? true : undefined}
            aria-describedby="iv-help"
            className="font-mono"
            placeholder="[-3, 4) U (7, inf)"
          />
          <p id="iv-help" className={typed.error ? "text-[12px] text-danger" : "text-[12px] text-muted"}>
            {typed.error ?? "Use inf for infinity and U for union. Also accepts x < 2 or x >= 5."}
          </p>
        </div>
      )}
    </div>
  );

  const showNotation = mode === "build" || !typed.error;

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="Notation readout" className="grid gap-2">
        {mode === "build" && (
          <div>
            <span className="text-[13px] text-muted">You wrote </span>
            <Tex>{statement}</Tex>
          </div>
        )}
        {showNotation ? (
          <dl className="grid gap-x-6 gap-y-1.5 @lg:grid-cols-[auto_minmax(0,1fr)]">
            <dt className="text-[13px] text-muted">Interval notation</dt>
            <dd className="overflow-x-auto">
              <Tex>{intervalTex(parts)}</Tex>
            </dd>
            <dt className="text-[13px] text-muted">Inequality notation</dt>
            <dd className="overflow-x-auto">
              <Tex>{inequalityTex(parts)}</Tex>
            </dd>
            <dt className="text-[13px] text-muted">Set-builder notation</dt>
            <dd className="overflow-x-auto">
              <Tex>{setBuilderTex(parts)}</Tex>
            </dd>
          </dl>
        ) : (
          <p className="text-fg-2">Fix the notation above to see the number line and the other forms.</p>
        )}
        {mode === "build" && parts.length === 0 && clauses.length === 2 && joiner === "and" && (
          <p className="text-warning">No number satisfies both conditions at once, so the solution set is empty.</p>
        )}
        {mode === "build" && parts.length === 1 && parts[0]!.lo === -Infinity && parts[0]!.hi === Infinity && clauses.length === 2 && joiner === "or" && (
          <p className="text-fg-2">Together the two conditions cover every real number.</p>
        )}
        <p className="text-[13px] text-muted">
          Parentheses and open dots exclude an endpoint; brackets and filled dots include it. Infinity always gets a parenthesis.
        </p>
      </Readout>
    </div>
  );
}
