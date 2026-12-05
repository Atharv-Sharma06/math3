"use client";

/**
 * MathLive visual math editor (lazy-loaded only when the student turns it on in
 * Settings). Emits LaTeX; the caller converts it with latexToPlain().
 */
import { useEffect, useRef, useState } from "react";

type MathFieldElement = HTMLElement & {
  value: string;
  mathVirtualKeyboardPolicy?: string;
  smartFence?: boolean;
  defaultMode?: string;
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "math-field": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { "math-virtual-keyboard-policy"?: string };
    }
  }
}

let loader: Promise<unknown> | null = null;
function loadMathLive() {
  if (!loader) loader = import("mathlive");
  return loader;
}

export function MathField({
  latex,
  onLatex,
  onEnter,
  ariaLabel,
  disabled,
  autoFocus,
}: {
  latex: string;
  onLatex: (latex: string) => void;
  onEnter?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}) {
  const ref = useRef<MathFieldElement | null>(null);
  const [ready, setReady] = useState(false);
  const onLatexRef = useRef(onLatex);
  const onEnterRef = useRef(onEnter);
  useEffect(() => {
    onLatexRef.current = onLatex;
    onEnterRef.current = onEnter;
  });

  useEffect(() => {
    let alive = true;
    void loadMathLive().then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ready) return;
    el.smartFence = true;
    const onInput = () => onLatexRef.current(el.value);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onEnterRef.current?.();
      }
    };
    el.addEventListener("input", onInput);
    el.addEventListener("keydown", onKey);
    if (autoFocus) el.focus();
    return () => {
      el.removeEventListener("input", onInput);
      el.removeEventListener("keydown", onKey);
    };
  }, [ready, autoFocus]);

  useEffect(() => {
    const el = ref.current;
    if (el && ready && el.value !== latex) el.value = latex;
  }, [latex, ready]);

  if (!ready) {
    return <div className="h-11 w-full animate-pulse rounded-md border border-border-strong bg-surface-2" aria-busy="true" />;
  }
  return (
    <math-field
      ref={ref as unknown as React.Ref<HTMLElement>}
      aria-label={ariaLabel ?? "Answer"}
      math-virtual-keyboard-policy="auto"
      style={disabled ? { pointerEvents: "none", opacity: 0.6 } : undefined}
    />
  );
}
