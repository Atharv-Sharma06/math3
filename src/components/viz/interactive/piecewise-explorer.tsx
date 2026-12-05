"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { FnCurve, Plot, PlotPoint, VLine } from "../plot";
import { Tex } from "@/components/math/tex";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, Label } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { num } from "@/lib/math/tex";
import { intervalTex } from "@/lib/viz-math/functions-intervals";
import {
  analyze,
  conditionTex,
  defaultPieces,
  evalPiece,
  evalPieceExact,
  evaluateAt,
  isValidPiece,
  pieceExprTex,
  type Piece,
  type PieceKind,
} from "@/lib/viz-math/functions-piecewise";
import { Controls, Figure, NumField, Readout, VizLayout } from "./fn-kit";

const X: [number, number] = [-10, 10];
const Y: [number, number] = [-8, 8];
const TONES = ["accent", "secondary", "success"] as const;
const DOT_TONE = TONES;

const KIND_LABEL: Record<PieceKind, string> = { constant: "Constant", linear: "Linear", quadratic: "Quadratic" };

function fmtExact(piece: Piece, x: number): string {
  const e = evalPieceExact(piece, x);
  return e ? e.toTex() : num(evalPiece(piece, x));
}

export default function PiecewiseExplorer() {
  const [pieces, setPieces] = useState<Piece[]>(defaultPieces);
  const [x, setX] = useState(0);
  const [showBounds, setShowBounds] = useState(true);

  const an = useMemo(() => analyze(pieces), [pieces]);
  const res = useMemo(() => evaluateAt(pieces, x), [pieces, x]);

  const update = (i: number, patch: Partial<Piece>) => setPieces((ps) => ps.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const remove = (i: number) => setPieces((ps) => ps.filter((_, j) => j !== i));
  const add = () =>
    setPieces((ps) => {
      if (ps.length >= 3) return ps;
      const last = ps[ps.length - 1];
      const start = last?.hi ?? 5;
      return [...ps, { kind: "constant", a: 0, b: 0, c: 1, lo: start, hi: null, loClosed: true, hiClosed: false }];
    });

  const conflictXs = new Set(an.conflicts.filter((c) => c.conflicting).flatMap((c) => [c.overlap.lo, c.overlap.hi]).filter(Number.isFinite));
  const dots = pieces.flatMap((p, i) => {
    if (!isValidPiece(p)) return [];
    const out: { key: string; x: number; y: number; closed: boolean; i: number }[] = [];
    if (p.lo !== null) out.push({ key: `l${i}`, x: p.lo, y: evalPiece(p, p.lo), closed: p.loClosed, i });
    if (p.hi !== null && p.hi !== p.lo) out.push({ key: `r${i}`, x: p.hi, y: evalPiece(p, p.hi), closed: p.hiClosed, i });
    return out;
  });
  // Draw open dots first so a closed dot at the same spot stays visible on top.
  const orderedDots = [...dots.filter((d) => !d.closed), ...dots.filter((d) => d.closed)];

  const title = `Piecewise function with ${pieces.length} piece${pieces.length === 1 ? "" : "s"}. ${an.isFunction ? "It is a function" : "It is not a function: some inputs have two outputs"}${an.gaps.length ? ", with gaps in the domain" : ""}. At x = ${num(x)}: ${res.status === "ok" ? `f(x) = ${num(res.value)}` : res.status === "undefined" ? "undefined" : "two different outputs"}.`;

  const figure = (
    <Figure>
      <Plot x={X} y={Y} step={2} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        {showBounds && pieces.flatMap((p, i) => [p.lo, p.hi].map((b, k) => (b !== null ? <VLine key={`b${i}${k}`} x={b} tone="muted" /> : null)))}
        {pieces.map((p, i) =>
          isValidPiece(p) ? (
            <FnCurve key={i} f={(v) => evalPiece(p, v)} domain={[p.lo ?? -Infinity, p.hi ?? Infinity]} tone={TONES[i % 3]} width={2.75} />
          ) : null,
        )}
        {orderedDots.map((d) => (
          <PlotPoint key={d.key} x={d.x} y={d.y} open={!d.closed} tone={conflictXs.has(d.x) ? "danger" : DOT_TONE[d.i % 3]} r={5} />
        ))}
        <VLine x={x} tone="warning" />
        {res.status === "ok" && <PlotPoint x={x} y={res.value} tone="warning" r={6} label={`(${num(x)}, ${num(Math.round(res.value * 1000) / 1000)})`} />}
        {res.status === "multiple" && res.values.map((v, i) => <PlotPoint key={i} x={x} y={v} tone="danger" r={6} />)}
      </Plot>
    </Figure>
  );

  const side = (
    <Controls title="Evaluate">
      <Slider label="Input $x$" value={x} onChange={setX} min={-10} max={10} step={0.5} display={`$${num(x)}$`} />
      <Switch checked={showBounds} onChange={setShowBounds} label="Show boundaries" />
      <Button variant="secondary" size="sm" onClick={add} disabled={pieces.length >= 3} className="justify-self-start">
        <Plus /> Add a piece
      </Button>
      <Button variant="ghost" size="sm" onClick={() => setPieces(defaultPieces())} className="justify-self-start">
        Reset example
      </Button>
    </Controls>
  );

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />

      <div className="grid gap-3">
        {pieces.map((p, i) => (
          <fieldset key={i} className="grid min-w-0 gap-3 rounded-lg border border-border p-3">
            <legend className="px-1 text-[13px] font-semibold" style={{ color: `var(${i === 0 ? "--accent" : i === 1 ? "--plot-curve-2" : "--success"})` }}>
              Piece {i + 1}
            </legend>
            <div className="grid gap-3 @lg:grid-cols-[150px_minmax(0,1fr)]">
              <div className="grid content-start gap-1">
                <Label htmlFor={`pw-kind-${i}`}>Type</Label>
                <Select
                  id={`pw-kind-${i}`}
                  value={p.kind}
                  onChange={(e) => update(i, { kind: e.target.value as PieceKind })}
                >
                  {(Object.keys(KIND_LABEL) as PieceKind[]).map((k) => (
                    <option key={k} value={k}>
                      {KIND_LABEL[k]}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {p.kind === "linear" && (
                  <>
                    <NumField label="Slope m" value={p.a} onChange={(v) => update(i, { a: v ?? 0 })} />
                    <NumField label="Intercept b" value={p.b} onChange={(v) => update(i, { b: v ?? 0 })} />
                  </>
                )}
                {p.kind === "constant" && <NumField label="Value c" value={p.c} onChange={(v) => update(i, { c: v ?? 0 })} />}
                {p.kind === "quadratic" && (
                  <>
                    <NumField label="a" value={p.a} onChange={(v) => update(i, { a: v ?? 0 })} />
                    <NumField label="b" value={p.b} onChange={(v) => update(i, { b: v ?? 0 })} />
                    <NumField label="c" value={p.c} onChange={(v) => update(i, { c: v ?? 0 })} />
                  </>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 @lg:grid-cols-[1fr_auto_1fr_auto]">
              <NumField label="Left boundary (blank = −∞)" value={p.lo} allowEmpty placeholder="−∞" onChange={(v) => update(i, { lo: v })} />
              <div className="flex items-end pb-1">
                <Switch checked={p.lo !== null && p.loClosed} onChange={(v) => update(i, { loClosed: v })} label={`Piece ${i + 1} left end closed`} />
              </div>
              <NumField label="Right boundary (blank = ∞)" value={p.hi} allowEmpty placeholder="∞" onChange={(v) => update(i, { hi: v })} />
              <div className="flex items-end pb-1">
                <Switch checked={p.hi !== null && p.hiClosed} onChange={(v) => update(i, { hiClosed: v })} label={`Piece ${i + 1} right end closed`} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-fg-2">
                <Tex>{`f(x) = ${pieceExprTex(p)}, \\quad ${conditionTex(p)}`}</Tex>
                {!isValidPiece(p) && <Badge tone="danger" className="ml-2">Left boundary must be below the right one</Badge>}
              </div>
              <Button variant="ghost" size="sm" onClick={() => remove(i)} disabled={pieces.length <= 1} aria-label={`Remove piece ${i + 1}`}>
                <Trash2 /> Remove
              </Button>
            </div>
          </fieldset>
        ))}
      </div>

      <Readout label="Piecewise readout" className="grid gap-3">
        <div className="overflow-x-auto">
          <Tex display>{`f(x) = \\begin{cases} ${pieces
            .filter(isValidPiece)
            .map((p) => `${pieceExprTex(p)} & ${conditionTex(p)}`)
            .join(" \\\\ ")} \\end{cases}`}</Tex>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={an.isFunction ? "success" : "danger"}>{an.isFunction ? "A function" : "Not a function"}</Badge>
          <span className="text-fg-2">
            Domain: <Tex>{intervalTex(an.domain)}</Tex>
          </span>
        </div>
        {an.conflicts
          .filter((c) => c.conflicting)
          .map((c, i) => (
            <p key={i} className="text-danger">
              Pieces {c.i + 1} and {c.j + 1} overlap on <Tex>{intervalTex([c.overlap])}</Tex> and give different outputs, so some inputs have two outputs.
            </p>
          ))}
        {an.conflicts
          .filter((c) => !c.conflicting)
          .map((c, i) => (
            <p key={`ok${i}`} className="text-fg-2">
              Pieces {c.i + 1} and {c.j + 1} share <Tex>{intervalTex([c.overlap])}</Tex> but agree there, so this is still a function.
            </p>
          ))}
        {an.gaps.length > 0 && (
          <p className="text-warning">
            Gap: <Tex>f</Tex> is undefined on <Tex>{intervalTex(an.gaps)}</Tex>.
          </p>
        )}
        <div className="border-t border-border pt-2">
          <span className="text-[13px] text-muted">Evaluate at </span>
          <Tex>{`x = ${num(x)}`}</Tex>
          <div className="mt-1">
            {res.status === "ok" && (
              <>
                <Tex>{`x = ${num(x)}`}</Tex> satisfies <Tex>{conditionTex(pieces[res.piece]!)}</Tex>, so use piece {res.piece + 1}:{" "}
                <Tex>{`f(${num(x)}) = ${pieceExprTex(pieces[res.piece]!).replace(/x/g, `\\left(${num(x)}\\right)`)} = ${fmtExact(pieces[res.piece]!, x)}`}</Tex>
              </>
            )}
            {res.status === "undefined" && (
              <span className="text-warning">
                No piece contains <Tex>{`x = ${num(x)}`}</Tex>, so <Tex>{`f(${num(x)})`}</Tex> is undefined.
              </span>
            )}
            {res.status === "multiple" && (
              <span className="text-danger">
                Pieces {res.pieces.map((v) => v + 1).join(" and ")} all contain <Tex>{`x = ${num(x)}`}</Tex> but give {res.values.map((v) => num(Math.round(v * 1000) / 1000)).join(" and ")}: not a function.
              </span>
            )}
          </div>
        </div>
      </Readout>
    </div>
  );
}
