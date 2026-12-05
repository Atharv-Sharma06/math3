"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Printer } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { FORMULAS } from "@/content/formulas";
import { UNIT_IDS, getUnit } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

const PRINT_CSS = `
@media print {
  @page { margin: 0.5in; }
  html, body { background: #fff !important; color: #000 !important; }
  aside, header.sticky { display: none !important; }
  main { padding: 0 !important; }
  .print-sheet, .print-sheet * { color: #000 !important; background: transparent !important; border-color: #000 !important; }
  .print-sheet { font-size: 9pt; max-width: none !important; padding: 0 !important; }
  .print-sheet .katex { font-size: 1em; }
  .print-cols { column-count: 2; column-gap: 0.3in; }
}
`;

function Inner() {
  const param = useSearchParams().get("units");
  const [units, setUnits] = useState<string[]>(() => {
    const valid = (param ?? "").split(",").filter((u) => (UNIT_IDS as readonly string[]).includes(u));
    return valid.length ? valid : [...UNIT_IDS];
  });
  const [vars, setVars] = useState(true);
  const toggle = (u: string) => setUnits((l) => (l.includes(u) ? l.filter((x) => x !== u) : [...l, u]));
  const chosen = UNIT_IDS.filter((u) => units.includes(u));

  return (
    <div className="print-sheet mx-auto w-full max-w-5xl bg-bg px-4 py-6 md:px-8 md:py-8">
      <style>{PRINT_CSS}</style>
      <div className="no-print">
        <PageHeader
          title="Printable formula sheet"
          description="Choose units, then print. The sheet prints in black and white on a plain background."
          breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Formula library", href: "/formulas" }, { label: "Printable sheet" }]}
          actions={
            <>
              <Button asChild variant="ghost">
                <Link href="/formulas">Back to library</Link>
              </Button>
              <Button variant="primary" disabled={chosen.length === 0} onClick={() => window.print()}>
                <Printer /> Print
              </Button>
            </>
          }
        />
        <div className="mb-6 flex flex-wrap items-center gap-1.5">
          {UNIT_IDS.map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={units.includes(u)}
              onClick={() => toggle(u)}
              className={cn(
                "h-9 rounded-md border px-3 text-[13px] font-medium transition-colors",
                units.includes(u) ? "border-accent bg-accent-soft text-accent-text" : "border-border text-muted hover:border-border-strong hover:text-fg",
              )}
            >
              Unit {u.slice(1)}
            </button>
          ))}
          <Button size="sm" variant="ghost" onClick={() => setUnits(units.length === UNIT_IDS.length ? [] : [...UNIT_IDS])}>
            {units.length === UNIT_IDS.length ? "Clear" : "Select all"}
          </Button>
          <Switch checked={vars} onChange={setVars} label="Show variables" className="ml-3" />
        </div>
      </div>

      {chosen.length === 0 ? (
        <p className="no-print rounded-lg border border-dashed border-border-strong p-6 text-sm text-muted">Select at least one unit to build the sheet.</p>
      ) : (
        <div data-testid="sheet">
          <h1 className="mb-3 hidden border-b border-border-strong pb-1 text-base font-semibold print:block">NC Math 3 Honors formula sheet</h1>
          <div className="print-cols [column-gap:2rem] md:columns-2">
            {chosen.map((u) => (
              <section key={u} aria-label={`Unit ${u.slice(1)}`} className="mb-4">
                <h2 className="mb-1 break-after-avoid border-b border-border-strong pb-0.5 text-[13px] font-semibold text-fg">
                  Unit {u.slice(1)}: {getUnit(u)?.shortTitle}
                </h2>
                {FORMULAS.filter((f) => f.unitId === u).map((f) => (
                  <div key={f.id} className="print-break mb-2 border-b border-border/60 pb-1.5">
                    <p className="text-[12px] font-medium text-fg">{f.name}</p>
                    <Tex display className="text-[14px] [&_.katex-display]:!my-0.5 [&_.katex-display]:!text-left">
                      {f.latex}
                    </Tex>
                    {vars && (
                      <p className="text-[11px] leading-snug text-fg-2">
                        {f.variables.map((v, i) => (
                          <span key={v.symbol}>
                            {i > 0 && "; "}
                            <Tex>{v.symbol}</Tex>: <MathText inline>{v.meaning}</MathText>
                          </span>
                        ))}
                      </p>
                    )}
                    {f.conditions && (
                      <p className="text-[11px] leading-snug text-fg-2">
                        Conditions: <MathText inline>{f.conditions}</MathText>
                      </p>
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function PrintView() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-8" aria-busy="true"><div className="h-8 w-48 animate-pulse rounded bg-surface-2" /></div>}>
      <Inner />
    </Suspense>
  );
}
