"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/exams";
import { cn } from "@/lib/utils";

/** The disclaimer shown on every exam surface. */
export function UnofficialNote({ className }: { className?: string }) {
  return <p className={cn("text-[12.5px] text-muted", className)}>{UNOFFICIAL_DISCLAIMER}.</p>;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  tone = "primary",
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  tone?: "primary" | "danger";
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={title} description={description}>
        {children && <div className="mb-4 grid gap-3 text-[14px] text-fg-2">{children}</div>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={() => onOpenChange(false)}>{cancelLabel}</Button>
          <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Skeleton for pre-hydration states. */
export function PageSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-10" role="status" aria-label={label}>
      <div className="h-3 w-24 animate-pulse rounded bg-surface-3" />
      <div className="mt-3 h-7 w-64 max-w-full animate-pulse rounded bg-surface-3" />
      <div className="mt-8 grid gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-14 animate-pulse rounded-lg bg-surface-2" />
        ))}
      </div>
    </div>
  );
}
