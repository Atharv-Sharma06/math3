"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Input, Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/panel";
import { MathText } from "@/components/math/math-text";
import { allCards, CARD_TYPE_LABELS, cardStatus, inCourseOrder, type FilterOpts, type Flashcard } from "@/lib/flashcards";
import { setCardSuspended } from "@/lib/flashcards/actions";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { CardSide } from "./card-face";
import { CardEditorDialog, unitLabel } from "./card-editor";
import { scheduleLabel } from "./schedule-label";

type StatusFilter = "all" | "new" | "learning" | "review" | "due" | "suspended" | "custom";
const PAGE = 40;

export function BrowseCards({
  scope,
  now,
  onStudyOne,
  onCramOne,
}: {
  scope: FilterOpts;
  now: number;
  onStudyOne: (id: string) => void;
  onCramOne: (id: string) => void;
}) {
  const state = useStudy();
  const deleteCustomCard = useStudy((s) => s.deleteCustomCard);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [editor, setEditor] = useState<{ card?: Flashcard } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Flashcard | null>(null);

  const { customCards, cards: cardStates } = state;
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = inCourseOrder(allCards({ customCards } as Parameters<typeof allCards>[0]));
    return list.filter((c) => {
      if (scope.unitIds?.length && !scope.unitIds.includes(c.unitId)) return false;
      if (scope.types?.length && !scope.types.includes(c.type)) return false;
      const cs = cardStates[c.id];
      const st = cardStatus(cs);
      if (status === "new" && st !== "new") return false;
      if (status === "learning" && st !== "learning" && st !== "relearning") return false;
      if (status === "review" && st !== "review") return false;
      if (status === "due" && !(st !== "new" && st !== "suspended" && cs!.due <= now)) return false;
      if (status === "suspended" && st !== "suspended") return false;
      if (status === "custom" && c.source !== "custom") return false;
      if (needle) {
        const hay = `${c.front} ${c.back} ${c.why ?? ""} ${(c.tags ?? []).join(" ")} ${CARD_TYPE_LABELS[c.type]}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, status, scope, customCards, cardStates, now]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          type="search"
          aria-label="Search cards"
          placeholder="Search cards"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setLimit(PAGE);
          }}
          className="max-w-xs"
        />
        <Select
          aria-label="Schedule state"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as StatusFilter);
            setLimit(PAGE);
          }}
          className="w-auto"
        >
          <option value="all">All states</option>
          <option value="new">New</option>
          <option value="learning">Learning</option>
          <option value="review">Review</option>
          <option value="due">Due now</option>
          <option value="suspended">Suspended</option>
          <option value="custom">My cards</option>
        </Select>
        <span className="text-[13px] tabular-nums text-muted">{rows.length} {rows.length === 1 ? "card" : "cards"}</span>
        <Button variant="primary" className="ml-auto" onClick={() => setEditor({})}>
          <Plus /> New card
        </Button>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No cards match"
          body="Clear the search or loosen the unit and type filters."
          action={
            status === "custom" ? (
              <Button variant="primary" onClick={() => setEditor({})}>
                Create your first card
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {rows.slice(0, limit).map((c) => {
            const cs = cardStates[c.id];
            const sl = scheduleLabel(cs, now);
            const expanded = open === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : c.id)}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-surface-2"
                >
                  <MathText inline className="min-w-0 flex-1 truncate text-sm text-fg">
                    {c.front.replace(/\*\*/g, "").replace(/([.?!:])\s*\n\s*/, "$1 ").replace(/\s*\n\s*/, ": ")}
                  </MathText>
                  <span className="hidden gap-1.5 sm:flex">
                    <Badge>{CARD_TYPE_LABELS[c.type]}</Badge>
                    <Badge tone="outline">{c.unitId === "f" ? "Found." : c.unitId.toUpperCase()}</Badge>
                  </span>
                  <Badge tone={sl.tone}>{sl.text}</Badge>
                  <ChevronDown className={cn("size-4 shrink-0 text-faint transition-transform", expanded && "rotate-180")} aria-hidden />
                </button>
                {expanded && (
                  <div className="space-y-4 border-t border-border bg-surface-2/50 px-4 py-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="mb-1 text-[12px] font-medium text-muted">Front</p>
                        <CardSide text={c.front} diagram={c.frontDiagram} className="[&_.font-serif]:text-[16px]" />
                      </div>
                      <div>
                        <p className="mb-1 text-[12px] font-medium text-muted">Back</p>
                        <CardSide text={c.back} diagram={c.backDiagram} className="[&_.font-serif]:text-[16px]" />
                      </div>
                    </div>
                    <p className="text-[13px] tabular-nums text-muted">
                      {unitLabel(c.unitId)}
                      {cs && cs.phase !== "new" ? ` · ${cs.reps} reviews · ${cs.lapses} lapses · interval ${Math.round(cs.intervalDays)}d · ease ${cs.ease.toFixed(2)}` : " · not reviewed yet"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="primary" onClick={() => onStudyOne(c.id)}>
                        Review now
                      </Button>
                      <Button size="sm" onClick={() => onCramOne(c.id)}>
                        Cram this card
                      </Button>
                      <Button size="sm" onClick={() => setCardSuspended(c.id, !cs?.suspended)}>
                        {cs?.suspended ? "Unsuspend" : "Suspend"}
                      </Button>
                      {c.source === "custom" && (
                        <>
                          <Button size="sm" onClick={() => setEditor({ card: c })}>
                            Edit
                          </Button>
                          <Button size="sm" variant="ghost" className="text-danger" onClick={() => setConfirmDelete(c)}>
                            Delete
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {rows.length > limit && (
        <Button className="w-full" onClick={() => setLimit((l) => l + PAGE)}>
          Show {Math.min(PAGE, rows.length - limit)} more
        </Button>
      )}

      {editor && <CardEditorDialog open onOpenChange={(o) => !o && setEditor(null)} card={editor.card} />}
      <Dialog open={!!confirmDelete} onOpenChange={(o) => !o && setConfirmDelete(null)}>
        <DialogContent title="Delete this card?" description="Its review history is removed too. This cannot be undone.">
          <div className="flex justify-end gap-2">
            <DialogClose asChild>
              <Button>Cancel</Button>
            </DialogClose>
            <Button
              variant="danger"
              onClick={() => {
                if (confirmDelete) deleteCustomCard(confirmDelete.id);
                setConfirmDelete(null);
              }}
            >
              Delete card
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
