"use client";

/**
 * Answer inputs for every AnswerSpec kind. Controlled: the parent owns the
 * Response. Keyboard-first: Enter submits, number keys pick choices.
 */
import { Check, Eraser, Plus, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { AnswerSpec, ChoiceOption, Diagram, Response, ValidationResult } from "@/lib/questions/types";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Plot, PlotPoint, compileFn, FnCurve, HLine, VLine } from "@/components/viz/plot";
import { parsePoints } from "@/lib/questions/validate/structures";
import { latexToPlain } from "./latex-to-plain";
import { MathField } from "./math-field";
import { previewTex } from "./preview";

export function emptyResponse(spec: AnswerSpec): Response {
  switch (spec.kind) {
    case "choice":
      return { kind: "choice", value: "" };
    case "multi":
      return { kind: "multi", value: [] };
    case "match":
      return { kind: "match", value: {} };
    case "plot":
      return { kind: "plot", value: [] };
    case "composite":
      return { kind: "composite", value: Object.fromEntries(spec.parts.map((p) => [p.id, emptyResponse(p.answer)])) };
    default:
      return { kind: "text", value: "" };
  }
}

/** Whether the response has anything worth submitting. */
export function hasResponse(r: Response | null): boolean {
  if (!r) return false;
  switch (r.kind) {
    case "text":
    case "choice":
      return r.value.trim() !== "";
    case "multi":
      return r.value.length > 0;
    case "match":
      return Object.values(r.value).some(Boolean);
    case "plot":
      return r.value.length > 0;
    case "composite":
      return Object.values(r.value).some(hasResponse);
  }
}

/** Compact string for storage / the mistake notebook. */
export function serializeResponse(r: Response | null, spec?: AnswerSpec): string {
  if (!r) return "";
  switch (r.kind) {
    case "text":
      return r.value;
    case "choice": {
      if (spec?.kind === "choice") return spec.options.find((o) => o.id === r.value)?.label ?? r.value;
      return r.value;
    }
    case "multi":
      if (spec?.kind === "multi") return r.value.map((v) => spec.options.find((o) => o.id === v)?.label ?? v).join("; ");
      return r.value.join("; ");
    case "match":
      if (spec?.kind === "match")
        return spec.left.map((l) => `${l.label} → ${spec.right.find((x) => x.id === r.value[l.id])?.label ?? "—"}`).join("; ");
      return JSON.stringify(r.value);
    case "plot":
      return r.value.map((p) => `(${p.x}, ${p.y})`).join(", ");
    case "composite":
      return Object.entries(r.value)
        .map(([k, v]) => {
          const part = spec?.kind === "composite" ? spec.parts.find((p) => p.id === k) : undefined;
          return `${part ? part.label.replace(/\$/g, "") : k}: ${serializeResponse(v, part?.answer)}`;
        })
        .join(" | ");
  }
}

export interface AnswerInputProps {
  spec: AnswerSpec;
  value: Response;
  onChange: (r: Response) => void;
  onSubmit?: () => void;
  disabled?: boolean;
  /** After grading: show per-option correctness. */
  result?: ValidationResult | null;
  /** Reveal the correct option(s) (after grading in practice mode). */
  revealCorrect?: boolean;
  inputHint?: string;
  autoFocus?: boolean;
  mathEditor?: boolean;
  label?: string;
  /** Enable global number-key shortcuts for choices (only for the page's primary question). */
  shortcuts?: boolean;
  /**
   * For plot answers: a graph diagram whose guide lines (asymptotes, given
   * curves, given points) are drawn ON the interactive grid instead of a
   * second static graph above it.
   */
  guide?: Diagram;
}

export function AnswerInput(props: AnswerInputProps) {
  const { spec } = props;
  switch (spec.kind) {
    case "choice":
      return <ChoiceInput {...props} spec={spec} />;
    case "multi":
      return <MultiInput {...props} spec={spec} />;
    case "match":
      return <MatchInput {...props} spec={spec} />;
    case "plot":
      return <PlotInput {...props} spec={spec} />;
    case "composite":
      return <CompositeInput {...props} spec={spec} />;
    default:
      return <TextAnswer {...props} />;
  }
}

/* ------------------------------------------------------------------ */
/* Text-like answers                                                   */
/* ------------------------------------------------------------------ */

const SYMBOLS: { label: string; insert: string; title: string }[] = [
  { label: "√", insert: "sqrt(", title: "Square root" },
  { label: "π", insert: "pi", title: "Pi" },
  { label: "^", insert: "^", title: "Exponent" },
  { label: "/", insert: "/", title: "Fraction bar" },
  { label: "( )", insert: "()", title: "Parentheses" },
  { label: "|x|", insert: "||", title: "Absolute value" },
  { label: "±", insert: "±", title: "Plus or minus" },
  { label: "∞", insert: "inf", title: "Infinity" },
  { label: "≤", insert: "<=", title: "Less than or equal" },
  { label: "≥", insert: ">=", title: "Greater than or equal" },
  { label: "∪", insert: " U ", title: "Union" },
  { label: "i", insert: "i", title: "Imaginary unit" },
];

function symbolsFor(spec: AnswerSpec): typeof SYMBOLS {
  switch (spec.kind) {
    case "interval":
      return SYMBOLS.filter((s) => ["∞", "≤", "≥", "∪", "√", "/"].includes(s.label));
    case "set":
      return SYMBOLS.filter((s) => ["√", "π", "/", "±", "i", "( )"].includes(s.label));
    case "expression":
    case "equation":
      return SYMBOLS.filter((s) => ["√", "π", "^", "/", "( )", "|x|"].includes(s.label));
    case "numeric":
    case "point":
    case "points":
      return SYMBOLS.filter((s) => ["√", "π", "^", "/", "( )"].includes(s.label));
    default:
      return [];
  }
}

function TextAnswer({ spec, value, onChange, onSubmit, disabled, inputHint, autoFocus, mathEditor, label }: AnswerInputProps) {
  const id = useId();
  const text = value.kind === "text" ? value.value : "";
  const inputRef = useRef<HTMLInputElement>(null);
  const [latex, setLatex] = useState("");
  const preview = useMemo(() => previewTex(spec, text), [spec, text]);
  const symbols = symbolsFor(spec);
  const useEditor = mathEditor && spec.kind !== "text";

  useEffect(() => {
    if (autoFocus && !useEditor) inputRef.current?.focus();
  }, [autoFocus, useEditor]);

  const insert = (s: string) => {
    const el = inputRef.current;
    if (!el) return onChange({ kind: "text", value: text + s });
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    const next = text.slice(0, start) + s + text.slice(end);
    onChange({ kind: "text", value: next });
    const caret = start + (s === "()" || s === "||" ? 1 : s.length);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-fg-2">
          <MathText inline>{label}</MathText>
        </label>
      )}
      {useEditor ? (
        <MathField
          latex={latex}
          onLatex={(l) => {
            setLatex(l);
            onChange({ kind: "text", value: latexToPlain(l) });
          }}
          onEnter={onSubmit}
          disabled={disabled}
          autoFocus={autoFocus}
          ariaLabel={label?.replace(/\$/g, "") ?? "Your answer"}
        />
      ) : (
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          disabled={disabled}
          value={text}
          placeholder={inputHint ?? "Type your answer"}
          aria-label={label ? undefined : "Your answer"}
          aria-describedby={`${id}-hint`}
          onChange={(e) => onChange({ kind: "text", value: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSubmit?.();
            }
          }}
          className="h-11 w-full rounded-md border border-border-strong bg-surface px-3 font-mono text-[16px] text-fg placeholder:font-sans placeholder:text-[14px] placeholder:text-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:opacity-60"
        />
      )}
      <div id={`${id}-hint`} className="flex min-h-6 flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 text-[13px] text-muted">
          {!useEditor && preview ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="text-faint">Reads as</span>
              <Tex className="text-fg">{preview}</Tex>
            </span>
          ) : inputHint && text === "" && useEditor ? (
            <span>{inputHint}</span>
          ) : null}
        </div>
        {!useEditor && symbols.length > 0 && !disabled && (
          <div className="flex flex-wrap gap-1" aria-label="Insert symbol">
            {symbols.map((s) => (
              <button
                key={s.label}
                type="button"
                title={s.title}
                aria-label={`Insert ${s.title}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insert(s.insert)}
                className="h-7 min-w-7 rounded-[5px] border border-border bg-surface-2 px-1.5 font-serif text-[14px] text-fg-2 hover:border-border-strong hover:text-fg"
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Choices                                                             */
/* ------------------------------------------------------------------ */

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

function optionState(opt: ChoiceOption, chosen: boolean, correct: boolean, graded: boolean, revealCorrect: boolean) {
  if (!graded) return chosen ? "chosen" : "idle";
  if (chosen && correct) return "right";
  if (chosen && !correct) return "wrong";
  if (!chosen && correct && revealCorrect) return "missed";
  return "idle";
}

function OptionRow({
  letter,
  opt,
  state,
  onClick,
  disabled,
  multi,
}: {
  letter: string;
  opt: ChoiceOption;
  state: string;
  onClick: () => void;
  disabled?: boolean;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={state === "chosen" || state === "right" || state === "wrong"}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group flex w-full items-start gap-3 rounded-md border px-3 py-2.5 text-left transition-colors",
        state === "idle" && "border-border bg-surface hover:border-border-strong hover:bg-surface-2",
        state === "chosen" && "border-accent bg-accent-soft",
        state === "right" && "border-success bg-success-soft",
        state === "wrong" && "border-danger bg-danger-soft",
        state === "missed" && "border-success border-dashed bg-surface",
        disabled && "cursor-default",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[5px] border text-[12px] font-semibold",
          state === "chosen" ? "border-accent bg-accent text-accent-fg" : "border-border-strong text-muted",
          state === "right" && "border-success bg-success text-white",
          state === "wrong" && "border-danger bg-danger text-white",
          multi && "rounded-[4px]",
        )}
        aria-hidden
      >
        {state === "right" ? <Check className="size-3.5" /> : state === "wrong" ? <X className="size-3.5" /> : letter}
      </span>
      <span className="min-w-0 flex-1 pt-0.5 font-serif text-[16px] leading-snug text-fg">
        <MathText inline>{opt.label}</MathText>
      </span>
    </button>
  );
}

function useNumberKeys(count: number, onPick: (i: number) => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || t.tagName === "MATH-FIELD")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= count) {
        e.preventDefault();
        onPick(n - 1);
        return;
      }
      const li = LETTERS.indexOf(e.key.toUpperCase());
      if (e.key.length === 1 && li >= 0 && li < count && /[a-h]/i.test(e.key)) {
        // letters only when not used for app shortcuts (h/s/n are reserved)
        if (["h", "s", "n", "g", "e"].includes(e.key.toLowerCase())) return;
        e.preventDefault();
        onPick(li);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [count, onPick, enabled]);
}

function ChoiceInput({ spec, value, onChange, onSubmit, disabled, result, revealCorrect, shortcuts }: AnswerInputProps & { spec: Extract<AnswerSpec, { kind: "choice" }> }) {
  const chosen = value.kind === "choice" ? value.value : "";
  const graded = !!result && !result.parseError;
  useNumberKeys(spec.options.length, (i) => onChange({ kind: "choice", value: spec.options[i]!.id }), !!shortcuts && !disabled && !graded);
  return (
    <div role="radiogroup" aria-label="Answer choices" className="grid grid-cols-[minmax(0,1fr)] gap-2" onKeyDown={(e) => e.key === "Enter" && onSubmit?.()}>
      {spec.options.map((o, i) => (
        <OptionRow
          key={o.id}
          letter={LETTERS[i] ?? String(i + 1)}
          opt={o}
          state={optionState(o, chosen === o.id, spec.correct === o.id, graded, !!revealCorrect)}
          onClick={() => onChange({ kind: "choice", value: o.id })}
          disabled={disabled || graded}
        />
      ))}
    </div>
  );
}

function MultiInput({ spec, value, onChange, disabled, result, revealCorrect, shortcuts }: AnswerInputProps & { spec: Extract<AnswerSpec, { kind: "multi" }> }) {
  const chosen = value.kind === "multi" ? value.value : [];
  const graded = !!result && !result.parseError;
  const toggle = (id: string) => onChange({ kind: "multi", value: chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id] });
  useNumberKeys(spec.options.length, (i) => toggle(spec.options[i]!.id), !!shortcuts && !disabled && !graded);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <p className="text-[13px] text-muted">Select all that apply.</p>
      {spec.options.map((o, i) => (
        <OptionRow
          key={o.id}
          multi
          letter={LETTERS[i] ?? String(i + 1)}
          opt={o}
          state={optionState(o, chosen.includes(o.id), spec.correct.includes(o.id), graded, !!revealCorrect)}
          onClick={() => toggle(o.id)}
          disabled={disabled || graded}
        />
      ))}
    </div>
  );
}

function MatchInput({ spec, value, onChange, disabled, result, revealCorrect }: AnswerInputProps & { spec: Extract<AnswerSpec, { kind: "match" }> }) {
  const pairs = value.kind === "match" ? value.value : {};
  const graded = !!result && !result.parseError;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      {spec.left.map((l, i) => {
        const picked = pairs[l.id] ?? "";
        const ok = graded && picked === spec.pairs[l.id];
        return (
          <div
            key={l.id}
            className={cn(
              "grid items-center gap-2 rounded-md border px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
              !graded && "border-border",
              graded && ok && "border-success bg-success-soft",
              graded && !ok && "border-danger bg-danger-soft",
            )}
          >
            <div className="font-serif text-[16px]">
              <span className="mr-2 text-[12px] font-semibold text-muted">{i + 1}</span>
              <MathText inline>{l.label}</MathText>
            </div>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Match for item ${i + 1}`}>
              {spec.right.map((r) => {
                const active = picked === r.id;
                const isAnswer = spec.pairs[l.id] === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={disabled || graded}
                    onClick={() => onChange({ kind: "match", value: { ...pairs, [l.id]: r.id } })}
                    className={cn(
                      "rounded-[5px] border px-2 py-1 font-serif text-[15px] transition-colors",
                      active ? "border-accent bg-accent-soft text-fg" : "border-border bg-surface text-fg-2 hover:border-border-strong",
                      graded && revealCorrect && isAnswer && !active && "border-dashed border-success",
                    )}
                  >
                    <MathText inline>{r.label}</MathText>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plot                                                                */
/* ------------------------------------------------------------------ */

/** Asymptotes, given curves and given points from the question's graph, drawn as quiet guides. */
function GuideLayer({ guide }: { guide: Diagram }) {
  if (guide.type !== "graph") return null;
  return (
    <>
      {guide.vlines?.map((v, i) => <VLine key={`gv${i}`} x={v.x} tone={v.tone ?? "muted"} label={v.label} />)}
      {guide.hlines?.map((h, i) => <HLine key={`gh${i}`} y={h.y} tone={h.tone ?? "muted"} label={h.label} />)}
      {guide.curves?.map((c, i) =>
        c.kind === "fn" ? <FnCurve key={`gc${i}`} f={compileFn(c.expr)} domain={c.domain} tone={c.tone ?? "muted"} dashed={c.dashed} /> : null,
      )}
      {guide.points?.map((p, i) => <PlotPoint key={`gp${i}`} x={p.x} y={p.y} label={p.label} open={p.open} tone={p.tone ?? "muted"} r={4} />)}
    </>
  );
}

function PlotInput({ spec, value, onChange, disabled, result, revealCorrect, guide }: AnswerInputProps & { spec: Extract<AnswerSpec, { kind: "plot" }> }) {
  const pts = value.kind === "plot" ? value.value : [];
  const step = spec.grid.step ?? 1;
  const graded = !!result && !result.parseError;
  const [typed, setTyped] = useState("");
  const [typedError, setTypedError] = useState<string | null>(null);
  const snap = (v: number) => Math.round(v / step) * step;
  const toggle = (p: { x: number; y: number }) => {
    if (disabled || graded) return;
    const x = snap(p.x);
    const y = snap(p.y);
    if (x < spec.grid.xMin || x > spec.grid.xMax || y < spec.grid.yMin || y > spec.grid.yMax) return;
    const exists = pts.findIndex((q) => Math.abs(q.x - x) < 1e-9 && Math.abs(q.y - y) < 1e-9);
    onChange({ kind: "plot", value: exists >= 0 ? pts.filter((_, i) => i !== exists) : [...pts, { x, y }] });
  };
  const addTyped = () => {
    try {
      const parsed = parsePoints(typed).points;
      const next = [...pts];
      for (const p of parsed) if (!next.some((q) => q.x === p.x && q.y === p.y)) next.push({ x: snap(p.x), y: snap(p.y) });
      onChange({ kind: "plot", value: next });
      setTyped("");
      setTypedError(null);
    } catch (e) {
      setTypedError((e as Error).message);
    }
  };
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="mx-auto w-full max-w-[460px] cursor-crosshair rounded-md">
        <Plot
          x={[spec.grid.xMin, spec.grid.xMax]}
          y={[spec.grid.yMin, spec.grid.yMax]}
          step={step}
          title="Click grid points to place or remove them"
          onPointerDown={(p) => toggle(p)}
        >
          {guide && <GuideLayer guide={guide} />}
          {graded && revealCorrect && spec.mode === "on-curve" && spec.expr && <FnCurve f={compileFn(spec.expr)} tone="success" dashed />}
          {graded &&
            revealCorrect &&
            spec.mode === "points" &&
            (spec.points ?? []).map((p, i) => <PlotPoint key={`t${i}`} x={p.x} y={p.y} open tone="success" r={7} />)}
          {pts.map((p, i) => (
            <PlotPoint key={i} x={p.x} y={p.y} tone={graded ? (result?.correct ? "success" : "danger") : "accent"} label={`(${p.x}, ${p.y})`} />
          ))}
        </Plot>
      </div>
      {!graded && (
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTyped())}
            placeholder="Or type: (1, 2), (3, 4)"
            aria-label="Type points to add"
            disabled={disabled}
            className="h-8.5 min-w-[13rem] flex-1 rounded-md border border-border-strong bg-surface px-2.5 font-mono text-sm focus:border-accent focus:outline-none"
          />
          <Button size="sm" onClick={addTyped} disabled={disabled || !typed.trim()}>
            <Plus /> Add
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onChange({ kind: "plot", value: [] })} disabled={disabled || pts.length === 0}>
            <Eraser /> Clear
          </Button>
          <span className="text-[12px] text-muted">
            {pts.length} point{pts.length === 1 ? "" : "s"} placed{spec.mode === "on-curve" && spec.count ? ` · need ${spec.count}` : ""}
          </span>
          {typedError && <p className="w-full text-[12px] text-danger">{typedError}</p>}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Composite                                                           */
/* ------------------------------------------------------------------ */

function CompositeInput({ spec, value, onChange, onSubmit, disabled, result, revealCorrect, mathEditor, autoFocus }: AnswerInputProps & { spec: Extract<AnswerSpec, { kind: "composite" }> }) {
  const parts = value.kind === "composite" ? value.value : {};
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      {spec.parts.map((p, i) => {
        const partResult = result?.parts?.[p.id];
        return (
          <div key={p.id} className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
            <div className="flex items-center gap-2 text-[13px] font-medium text-fg-2">
              <MathText inline>{p.label}</MathText>
              {partResult && !partResult.parseError && (
                <span className={cn("inline-flex items-center", partResult.correct ? "text-success" : "text-danger")}>
                  {partResult.correct ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                </span>
              )}
            </div>
            <AnswerInput
              spec={p.answer}
              value={parts[p.id] ?? emptyResponse(p.answer)}
              onChange={(r) => onChange({ kind: "composite", value: { ...parts, [p.id]: r } })}
              onSubmit={onSubmit}
              disabled={disabled}
              result={partResult}
              revealCorrect={revealCorrect}
              inputHint={p.inputHint}
              mathEditor={mathEditor}
              autoFocus={autoFocus && i === 0}
            />
          </div>
        );
      })}
    </div>
  );
}
