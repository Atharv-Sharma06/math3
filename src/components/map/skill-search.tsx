"use client";

import { Search, X } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { getSkill, GROUP_LABELS } from "@/lib/curriculum";
import { cn } from "@/lib/utils";
import { searchSkills } from "./graph-utils";

/** Combobox that finds a skill by name or description. */
export function SkillSearch({ onPick, className }: { onPick: (id: string) => void; className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchSkills(query), [query]);
  const showList = open && query.trim().length > 0;
  const activeIdx = Math.min(active, Math.max(results.length - 1, 0));

  const pick = (id: string) => {
    onPick(id);
    setQuery("");
    setOpen(false);
    setActive(0);
    inputRef.current?.blur();
  };

  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label="Find a skill"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && results.length ? `${listId}-${activeIdx}` : undefined}
        autoComplete="off"
        spellCheck={false}
        placeholder="Find a skill"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && results.length) {
            e.preventDefault();
            setOpen(true);
            setActive((activeIdx + 1) % results.length);
          } else if (e.key === "ArrowUp" && results.length) {
            e.preventDefault();
            setActive((activeIdx - 1 + results.length) % results.length);
          } else if (e.key === "Enter" && showList && results[activeIdx]) {
            e.preventDefault();
            pick(results[activeIdx]);
          } else if (e.key === "Escape" && query) {
            e.preventDefault();
            e.stopPropagation();
            setQuery("");
          }
        }}
        className="h-9 w-full rounded-md border border-border-strong bg-surface pl-8 pr-8 text-sm text-fg placeholder:text-faint transition-[border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          className="absolute right-1 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded text-muted hover:text-fg"
        >
          <X className="size-3.5" />
        </button>
      )}
      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Matching skills"
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-72 min-w-64 overflow-y-auto rounded-lg border border-border bg-surface p-1 shadow-pop"
        >
          {results.length === 0 && <li className="px-2.5 py-2 text-[13px] text-muted">No skills match “{query.trim()}”.</li>}
          {results.map((id, i) => {
            const s = getSkill(id)!;
            return (
              <li
                key={id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === activeIdx}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(id)}
                className={cn(
                  "flex min-h-9 cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-[13px]",
                  i === activeIdx ? "bg-surface-2 text-fg" : "text-fg-2",
                )}
              >
                <span className="min-w-0 leading-snug">{s.name}</span>
                <span className="shrink-0 text-[12px] text-muted">{GROUP_LABELS[s.group]}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
