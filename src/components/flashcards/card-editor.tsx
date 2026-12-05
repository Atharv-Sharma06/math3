"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Label, Select, Textarea } from "@/components/ui/input";
import { MathText } from "@/components/math/math-text";
import { CARD_TYPES, CARD_TYPE_LABELS, type CardType, type Flashcard } from "@/lib/flashcards";
import { UNIT_IDS, getUnit, type SkillGroup } from "@/lib/curriculum";
import { useStudy } from "@/lib/store/store";

const UNIT_OPTIONS: SkillGroup[] = ["f", ...UNIT_IDS];

export function unitLabel(u: SkillGroup): string {
  return u === "f" ? "Foundations" : `Unit ${u.slice(1)}: ${getUnit(u)?.shortTitle ?? ""}`;
}

function EditorForm({ card, onClose }: { card?: Flashcard; onClose: () => void }) {
  const addCustomCard = useStudy((s) => s.addCustomCard);
  const [type, setType] = useState<CardType>(card?.type ?? "concept");
  const [unitId, setUnitId] = useState<SkillGroup>(card?.unitId ?? "u1");
  const [front, setFront] = useState(card?.front ?? "");
  const [back, setBack] = useState(card?.back ?? "");
  const [why, setWhy] = useState(card?.why ?? "");
  const valid = front.trim().length > 0 && back.trim().length > 0;

  const save = () => {
    if (!valid) return;
    addCustomCard({
      id: card?.id,
      type,
      unitId,
      skillIds: card?.skillIds ?? [],
      front: front.trim(),
      back: back.trim(),
      why: why.trim() || undefined,
      tags: card?.tags,
    });
    onClose();
  };

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="card-type">Type</Label>
          <Select id="card-type" value={type} onChange={(e) => setType(e.target.value as CardType)}>
            {CARD_TYPES.map((t) => (
              <option key={t} value={t}>
                {CARD_TYPE_LABELS[t]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="card-unit">Unit</Label>
          <Select id="card-unit" value={unitId} onChange={(e) => setUnitId(e.target.value as SkillGroup)}>
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {unitLabel(u)}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="card-front">Front (prompt)</Label>
        <Textarea id="card-front" value={front} onChange={(e) => setFront(e.target.value)} placeholder="What is the domain of $\ln x$?" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="card-back">Back (answer)</Label>
        <Textarea id="card-back" value={back} onChange={(e) => setBack(e.target.value)} placeholder="$x>0$, because logs only accept positive inputs." />
      </div>
      <div className="space-y-1">
        <Label htmlFor="card-why">Why it works (optional)</Label>
        <Textarea id="card-why" value={why} onChange={(e) => setWhy(e.target.value)} className="min-h-14" />
      </div>
      <p className="text-[12px] text-muted">Write math between dollar signs, like $x^2$. Use $$…$$ for display math and **bold** for emphasis.</p>
      <div className="grid gap-2 rounded-md border border-border bg-surface-2 p-3 sm:grid-cols-2" aria-label="Live preview">
        <div>
          <p className="mb-1 text-[12px] font-medium text-muted">Front preview</p>
          {front.trim() ? <MathText className="font-serif text-[16px] text-fg">{front}</MathText> : <p className="text-[13px] text-faint">Nothing yet</p>}
        </div>
        <div>
          <p className="mb-1 text-[12px] font-medium text-muted">Back preview</p>
          {back.trim() ? <MathText className="font-serif text-[16px] text-fg">{back}</MathText> : <p className="text-[13px] text-faint">Nothing yet</p>}
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary" disabled={!valid}>
          {card ? "Save changes" : "Add card"}
        </Button>
      </div>
    </form>
  );
}

/** Create (no `card`) or edit a custom card. The form remounts each time it opens. */
export function CardEditorDialog({ open, onOpenChange, card }: { open: boolean; onOpenChange: (o: boolean) => void; card?: Flashcard }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={card ? "Edit card" : "New card"} description="Custom cards are scheduled like any other card." className="max-h-[80vh] w-[min(680px,calc(100vw-32px))] overflow-y-auto">
        <EditorForm card={card} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
