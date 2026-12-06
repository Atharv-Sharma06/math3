"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Medal } from "./medal";
import { useToasts, type Toast } from "./toast-store";

const SHOW_MS = 9000;

function ToastCard({ toast }: { toast: Toast }) {
  const dismiss = useToasts((s) => s.dismiss);
  useEffect(() => {
    const id = setTimeout(() => dismiss(toast.id), SHOW_MS);
    return () => clearTimeout(id);
  }, [toast.id, dismiss]);
  return (
    <div className="toast-in pointer-events-auto flex items-center gap-3 rounded-lg border border-border bg-surface p-3 pr-2 shadow-pop">
      {toast.badge && <Medal icon={toast.badge.icon} tier={toast.badge.tier} earned />}
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-black uppercase tracking-[0.08em] text-accent-text">{toast.title}</p>
        <p className="text-[14.5px] font-bold leading-snug text-fg">{toast.body}</p>
        {toast.href && (
          <Link href={toast.href} onClick={() => dismiss(toast.id)} className="text-[13px] font-bold text-accent-text underline-offset-2 hover:underline">
            See all badges
          </Link>
        )}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss"
        className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/** Bottom-corner pop-ups (new badges). Announced politely to screen readers. */
export function Toaster() {
  const toasts = useToasts((s) => s.toasts);
  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      className="no-print pointer-events-none fixed inset-x-3 bottom-3 z-[60] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[360px]"
    >
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} />
      ))}
    </div>
  );
}
