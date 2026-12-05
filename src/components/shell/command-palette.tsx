"use client";

import { Command } from "cmdk";
import { Dialog as RDialog } from "radix-ui";
import {
  BookText,
  Download,
  FlaskConical,
  FunctionSquare,
  GraduationCap,
  Keyboard,
  Layers,
  Maximize2,
  Palette,
  Search,
  Target,
  Clock,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { Kbd } from "@/components/ui/kbd";
import { LESSONS, SKILLS, getUnit } from "@/lib/curriculum";
import { LAB_TOOLS, VISUALS } from "@/lib/content/visuals";
import { FORMULAS } from "@/content/formulas";
import { NOTE_GROUPS, noteHref } from "@/lib/notes";
import { cn } from "@/lib/utils";
import { downloadProgress } from "./export-progress";
import { useFocusMode } from "./focus-mode";
import { NAV_ITEMS } from "./nav";
import { useThemeCycle } from "./theme-toggle";

type ActionId =
  "theme" | "focus" | "review" | "diagnostic" | "export" | "shortcuts";

interface PaletteItem {
  key: string;
  group: string;
  title: string;
  hint?: string;
  icon: LucideIcon;
  href?: string;
  action?: ActionId;
  keywords: string[];
  chord?: string;
}

const GROUPS = [
  "Pages",
  "Actions",
  "Lessons",
  "Practice a skill",
  "Formulas",
  "Lab tools",
] as const;
const RECENT_KEY = "m3-palette-recent";
const MAX_RECENT = 5;

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(v)
      ? v.filter((x): x is string => typeof x === "string").slice(0, MAX_RECENT)
      : [];
  } catch {
    return [];
  }
}
function saveRecent(keys: string[]) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(keys.slice(0, MAX_RECENT)));
  } catch {}
}

let cachedItems: PaletteItem[] | null = null;

export function buildPaletteItems(): PaletteItem[] {
  if (cachedItems) return cachedItems;
  const items: PaletteItem[] = [];

  for (const n of NAV_ITEMS) {
    items.push({
      key: `page:${n.id}`,
      group: "Pages",
      title: n.label,
      icon: n.icon,
      href: n.href,
      keywords: ["go", "open", n.id],
      chord: n.chord,
    });
  }
  items.push({
    key: "page:sources",
    group: "Pages",
    title: "Sources & notes",
    icon: Search,
    href: "/sources",
    keywords: [
      "sources",
      "notes",
      "teacher",
      "documentation",
      "standards",
      "eoc",
      "discrepancies",
    ],
  });

  const actions: [ActionId, string, string, LucideIcon, string[]][] = [
    [
      "theme",
      "Toggle theme",
      "Cycle system, light and dark",
      Palette,
      ["dark mode", "light mode", "appearance"],
    ],
    [
      "focus",
      "Toggle focus mode",
      "Hide the sidebar and top bar",
      Maximize2,
      ["distraction", "hide", "full screen"],
    ],
    [
      "review",
      "Start daily review",
      "Flashcards that are due",
      Layers,
      ["srs", "spaced", "flashcards", "due"],
    ],
    [
      "diagnostic",
      "Take the diagnostic",
      "Find out where to start",
      Stethoscope,
      ["placement", "assessment", "gaps"],
    ],
    [
      "export",
      "Export progress",
      "Download your data as JSON",
      Download,
      ["backup", "save", "download", "data"],
    ],
    [
      "shortcuts",
      "Keyboard shortcuts",
      "Show every shortcut",
      Keyboard,
      ["help", "keys", "hotkeys"],
    ],
  ];
  for (const [action, title, hint, icon, keywords] of actions) {
    items.push({
      key: `action:${action}`,
      group: "Actions",
      title,
      hint,
      icon,
      action,
      keywords,
    });
  }

  for (const l of LESSONS) {
    const unit = getUnit(l.unitId);
    items.push({
      key: `lesson:${l.id}`,
      group: "Lessons",
      title: l.title,
      hint: `Unit ${unit?.number ?? ""} · ${l.day}`,
      icon: GraduationCap,
      href: `/learn/${l.id}`,
      keywords: [
        unit?.title ?? "",
        l.day,
        l.summary,
        ...l.topics,
        ...l.objectives,
      ],
    });
  }

  for (const g of NOTE_GROUPS) {
    for (const n of g.items) {
      items.push({
        key: `notes:${n.id}`,
        group: "Notes from scratch",
        title: n.title,
        hint: `Notes · ${g.label}`,
        icon: BookText,
        href: noteHref(n.id),
        keywords: ["notes", "video", "from scratch", "beginner", g.title, n.summary],
      });
    }
  }

  for (const s of SKILLS) {
    items.push({
      key: `skill:${s.id}`,
      group: "Practice a skill",
      title: s.name,
      hint: s.group === "f" ? "Foundations" : `Unit ${s.group.slice(1)}`,
      icon: Target,
      href: `/practice?skill=${encodeURIComponent(s.id)}`,
      keywords: ["practice", "drill", s.description],
    });
  }

  for (const f of FORMULAS) {
    items.push({
      key: `formula:${f.id}`,
      group: "Formulas",
      title: f.name,
      hint: f.unitId === "f" ? "Foundations" : `Unit ${f.unitId.slice(1)}`,
      icon: FunctionSquare,
      href: `/formulas?f=${encodeURIComponent(f.id)}`,
      keywords: [...f.tags, ...f.variables.map((v) => v.meaning)],
    });
  }

  for (const kind of LAB_TOOLS) {
    items.push({
      key: `lab:${kind}`,
      group: "Lab tools",
      title: VISUALS[kind].title,
      hint: "Math Laboratory",
      icon: FlaskConical,
      href: `/lab/${kind}`,
      keywords: ["lab", "interactive", "explore", kind.replace(/-/g, " ")],
    });
  }
  cachedItems = items;
  return items;
}

/** Every query word must appear somewhere; title matches rank highest. */
function scoreItem(
  _value: string,
  search: string,
  keywords?: string[],
): number {
  const tokens = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return 1;
  const title = (keywords?.[0] ?? "").toLowerCase();
  const rest = (keywords ?? []).slice(1).join(" ").toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (title.startsWith(t)) score += 1;
    else if (title.split(/[\s\-/(),:]+/).some((w) => w.startsWith(t)))
      score += 0.85;
    else if (title.includes(t)) score += 0.6;
    else if (rest.includes(t)) score += 0.25;
    else return 0;
  }
  return score / tokens.length;
}

interface PaletteProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onOpenShortcuts: () => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
  onOpenShortcuts,
}: PaletteProps) {
  return (
    <RDialog.Root open={open} onOpenChange={onOpenChange}>
      <RDialog.Portal>
        <RDialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <RDialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[10vh] z-50 w-[min(640px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-surface shadow-pop focus:outline-none"
        >
          <RDialog.Title className="sr-only">Command palette</RDialog.Title>
          {/* Mounted only while open, so the query and recent list reset on every open. */}
          <PaletteBody
            onOpenChange={onOpenChange}
            onOpenShortcuts={onOpenShortcuts}
          />
        </RDialog.Content>
      </RDialog.Portal>
    </RDialog.Root>
  );
}

function PaletteBody({
  onOpenChange,
  onOpenShortcuts,
}: Omit<PaletteProps, "open">) {
  const router = useRouter();
  const { toggleFocus } = useFocusMode();
  const { cycle } = useThemeCycle();
  const [query, setQuery] = useState("");
  const [recent] = useState<string[]>(loadRecent);
  const items = useMemo(() => buildPaletteItems(), []);
  const byKey = useMemo(() => new Map(items.map((i) => [i.key, i])), [items]);

  const run = useCallback(
    (item: PaletteItem) => {
      saveRecent([item.key, ...loadRecent().filter((k) => k !== item.key)]);
      onOpenChange(false);
      if (item.href) {
        router.push(item.href);
        return;
      }
      switch (item.action) {
        case "theme":
          cycle();
          break;
        case "focus":
          toggleFocus();
          break;
        case "review":
          router.push("/flashcards");
          break;
        case "diagnostic":
          router.push("/diagnostic");
          break;
        case "export":
          downloadProgress();
          break;
        case "shortcuts":
          // Wait for the palette to unmount its focus trap before opening another dialog.
          setTimeout(onOpenShortcuts, 0);
          break;
      }
    },
    [cycle, onOpenChange, onOpenShortcuts, router, toggleFocus],
  );

  const searching = query.trim().length > 0;
  const recentItems = recent
    .map((k) => byKey.get(k))
    .filter((i): i is PaletteItem => !!i);
  const visibleGroups = searching
    ? GROUPS
    : (["Pages", "Actions", "Lab tools"] as const);

  const renderItem = (item: PaletteItem, keyPrefix = "") => (
    <Command.Item
      key={keyPrefix + item.key}
      value={keyPrefix + item.key}
      keywords={[item.title, item.hint ?? "", ...item.keywords]}
      onSelect={() => run(item)}
      className="group flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-fg-2 data-[selected=true]:bg-accent-soft data-[selected=true]:text-fg"
    >
      <item.icon
        className="size-4 shrink-0 text-muted group-data-[selected=true]:text-accent-text"
        aria-hidden
      />
      <span className="min-w-0 flex-1 truncate">{item.title}</span>
      {item.hint && (
        <span className="hidden shrink-0 text-[12px] text-faint sm:inline">
          {item.hint}
        </span>
      )}
      {item.chord && (
        <span className="hidden shrink-0 gap-1 sm:flex" aria-hidden>
          <Kbd>g</Kbd>
          <Kbd>{item.chord}</Kbd>
        </span>
      )}
    </Command.Item>
  );

  return (
    <>
      <Command label="Command palette" filter={scoreItem} loop>
        <div className="flex items-center gap-2 border-b border-border px-3">
          <Search className="size-4 shrink-0 text-muted" aria-hidden />
          <Command.Input
            value={query}
            onValueChange={setQuery}
            placeholder="Search pages, lessons, skills, formulas and tools"
            className="h-11 w-full bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
          />
          <Kbd>Esc</Kbd>
        </div>
        <Command.List className="max-h-[min(420px,60vh)] overflow-y-auto p-1.5">
          <Command.Empty className="px-3 py-8 text-center text-sm text-muted">
            Nothing matches that. Try a topic, a skill or a formula name.
          </Command.Empty>
          {!searching && recentItems.length > 0 && (
            <Command.Group heading={<GroupHeading>Recent</GroupHeading>}>
              {recentItems.map((i) => renderItem(i, "recent:"))}
            </Command.Group>
          )}
          {visibleGroups.map((g) => {
            const groupItems = items.filter((i) => i.group === g);
            if (groupItems.length === 0) return null;
            return (
              <Command.Group key={g} heading={<GroupHeading>{g}</GroupHeading>}>
                {groupItems.map((i) => renderItem(i))}
              </Command.Group>
            );
          })}
        </Command.List>
        <div className="flex items-center justify-between gap-3 border-t border-border px-3 py-2 text-[12px] text-muted">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden />
            {searching
              ? "Enter to open"
              : "Type to search lessons, skills and formulas"}
          </span>
          <span className="hidden items-center gap-1 sm:flex">
            <Kbd>{"↑"}</Kbd>
            <Kbd>{"↓"}</Kbd> to move
          </span>
        </div>
      </Command>
    </>
  );
}

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("px-2.5 pb-1 pt-2 text-[12px] font-medium text-muted")}>
      {children}
    </div>
  );
}
