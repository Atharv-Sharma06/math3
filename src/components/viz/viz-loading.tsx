export function VizLoading() {
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-border bg-surface-2/50" aria-busy="true" aria-live="polite">
      <span className="text-[13px] text-muted">Loading interactive…</span>
    </div>
  );
}
