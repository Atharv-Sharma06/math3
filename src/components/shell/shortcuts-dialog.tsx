"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { NAV_ITEMS } from "./nav";

const GENERAL: { keys: string[]; label: string }[] = [
  { keys: ["⌘", "K"], label: "Open the command palette (Ctrl K on Windows and Linux)" },
  { keys: ["/"], label: "Open the command palette" },
  { keys: ["?"], label: "Show this list" },
  { keys: ["Esc"], label: "Close a dialog, or leave focus mode" },
];

export function ShortcutsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Keyboard shortcuts" description="Shortcuts that use a single key are off while you are typing in a field.">
        <div className="grid gap-5 sm:grid-cols-2">
          <section aria-labelledby="sc-general">
            <h3 id="sc-general" className="mb-2 text-[13px] font-semibold text-fg">General</h3>
            <ul className="grid gap-1.5">
              {GENERAL.map((s) => (
                <li key={s.label} className="flex items-start justify-between gap-3 text-[13px] text-fg-2">
                  <span>{s.label}</span>
                  <span className="flex shrink-0 gap-1">
                    {s.keys.map((k) => (
                      <Kbd key={k}>{k}</Kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="sc-go">
            <h3 id="sc-go" className="mb-2 text-[13px] font-semibold text-fg">Go to (press g, then a letter)</h3>
            <ul className="grid gap-1.5">
              {NAV_ITEMS.map((n) => (
                <li key={n.id} className="flex items-center justify-between gap-3 text-[13px] text-fg-2">
                  <span>{n.label}</span>
                  <span className="flex gap-1">
                    <Kbd>g</Kbd>
                    <Kbd>{n.chord}</Kbd>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
