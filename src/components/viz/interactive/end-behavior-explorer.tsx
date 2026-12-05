"use client";

import { useState } from "react";
import { Plot, FnCurve } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { endBehavior } from "@/lib/viz-math/polynomial";
import { cn } from "@/lib/utils";
import { Figure, Group, Readout, VizLayout } from "./algebra-kit";

interface Props {
  degree?: number;
  leading?: number;
}

const arrowWord = (s: string) => (s === "\\infty" ? "up" : "down");

/** Mini arrow glyph for a matrix cell: left arm and right arm directions. */
function Glyph({ left, right }: { left: "up" | "down"; right: "up" | "down" }) {
  const y = (d: "up" | "down") => (d === "up" ? 4 : 28);
  return (
    <svg viewBox="0 0 64 32" className="h-8 w-16" aria-hidden>
      <path d={`M4,${y(left)} Q32,${left === right ? (left === "up" ? 32 : 0) : 16} 60,${y(right)}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export default function EndBehaviorExplorer({ degree: initDegree, leading: initLeading }: Props = {}) {
  const [degree, setDegree] = useState(() => Math.max(1, Math.min(8, Math.round(initDegree ?? 3))));
  const [lead, setLead] = useState(() => (initLeading && initLeading !== 0 ? Math.max(-5, Math.min(5, initLeading)) : 1));
  const [lower, setLower] = useState(true);

  const eb = endBehavior(degree, lead);
  const even = degree % 2 === 0;
  const pos = lead > 0;

  // f(x) = a x^n plus lower-degree terms that bend the middle but never change the ends.
  const f = (x: number) => {
      let v = lead * x ** degree;
      if (lower) {
        if (degree >= 2) v += -2 * lead * x ** (degree - 1);
        if (degree >= 3) v += -3 * lead * x ** (degree - 2);
        if (degree >= 4) v += 2 * lead * x ** (degree - 3);
      }
      return v;
  };
  const Y = Math.max(4, Math.ceil(Math.max(Math.abs(f(2.5)), Math.abs(f(-2.5)), Math.abs(f(1.5)), Math.abs(f(-1.5))) * 0.9));

  const pick = (wantEven: boolean, wantPos: boolean) => {
    // Move to the nearest degree of the requested parity, and set the sign.
    if (wantEven !== even) setDegree((d) => (d >= 8 ? d - 1 : d + 1));
    if (wantPos !== pos) setLead((a) => -a);
  };

  const cells: { even: boolean; pos: boolean; left: "up" | "down"; right: "up" | "down"; name: string }[] = [
    { even: true, pos: true, left: "up", right: "up", name: "even degree, positive leading coefficient" },
    { even: true, pos: false, left: "down", right: "down", name: "even degree, negative leading coefficient" },
    { even: false, pos: true, left: "down", right: "up", name: "odd degree, positive leading coefficient" },
    { even: false, pos: false, left: "up", right: "down", name: "odd degree, negative leading coefficient" },
  ];

  const title = `Graph of a degree ${degree} polynomial with leading coefficient ${lead}. The left end goes ${arrowWord(eb.left)} and the right end goes ${arrowWord(eb.right)}.`;

  const figure = (
    <Figure>
      <Plot x={[-3, 3]} y={[-Y, Y]} aspect={0.62} xLabel="x" yLabel="y" title={title}>
        <FnCurve f={f} samples={500} />
      </Plot>
      <p className="mt-1 px-1 text-[12px] text-muted">
        Only the leading term <Tex>{`${lead === 1 ? "" : lead === -1 ? "-" : lead}x^{${degree}}`}</Tex> decides what the ends do.
      </p>
    </Figure>
  );

  const controls = (
    <>
      <Slider label="Degree $n$" display={`$${degree}$`} value={degree} min={1} max={8} step={1} onChange={setDegree} />
      <Slider
        label="Leading coefficient $a$"
        display={`$${lead}$`}
        value={lead}
        min={-5}
        max={5}
        step={1}
        onChange={(v) => setLead(v === 0 ? (lead < 0 ? 1 : -1) : v)}
      />
      <Switch checked={lower} onChange={setLower} label="Include lower-degree terms" />
      <Group title="Pick a case">
        <div role="radiogroup" aria-label="Degree parity and leading coefficient sign" className="grid grid-cols-2 gap-2">
          {cells.map((c) => {
            const active = c.even === even && c.pos === pos;
            return (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={c.name}
                onClick={() => pick(c.even, c.pos)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-md border p-2 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                  active ? "border-accent bg-accent-soft text-accent-text" : "border-border bg-surface text-muted hover:border-border-strong hover:text-fg",
                )}
              >
                <Glyph left={c.left} right={c.right} />
                <span>
                  {c.even ? "even" : "odd"}, <Tex>{c.pos ? "a>0" : "a<0"}</Tex>
                </span>
              </button>
            );
          })}
        </div>
      </Group>
    </>
  );

  const readout = (
    <Readout label="End behavior readout">
      <p className="text-fg">
        Degree <Tex>{`${degree}`}</Tex> is <strong>{even ? "even" : "odd"}</strong>, and <Tex>{`a=${lead}`}</Tex> is <strong>{pos ? "positive" : "negative"}</strong>.
      </p>
      <div className="space-y-1 text-fg">
        <div>
          <Tex>{`\\text{As } x\\to\\infty,\\ f(x)\\to ${eb.right}`}</Tex>
        </div>
        <div>
          <Tex>{`\\text{As } x\\to-\\infty,\\ f(x)\\to ${eb.left}`}</Tex>
        </div>
      </div>
      <p>
        {even ? "Even degree: both ends point the same way." : "Odd degree: the ends point opposite ways."}{" "}
        {pos ? "A positive leading coefficient makes the right end go up." : "A negative leading coefficient makes the right end go down."}
      </p>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
