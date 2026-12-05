import { LEGEND_ORDER, STATUS_HINT, STATUS_LABEL, StatusIcon } from "./status";

/** Status legend. Each state has its own glyph, so colour is never the only cue. */
export function Legend() {
  return (
    <ul aria-label="Legend" className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {LEGEND_ORDER.map((s) => (
        <li key={s} className="flex items-center gap-1.5 text-[12px] text-muted" title={STATUS_HINT[s]}>
          <StatusIcon status={s} size={15} />
          {STATUS_LABEL[s]}
        </li>
      ))}
    </ul>
  );
}
