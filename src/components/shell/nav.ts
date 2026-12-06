import {
  BookOpen,
  BookText,
  BrainCircuit,
  CalendarDays,
  ClipboardCheck,
  Home,
  Layers,
  LibraryBig,
  Network,
  NotebookPen,
  PencilLine,
  Settings,
  Trophy,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  /** Key pressed after "g" to jump here. */
  chord: string;
  /** Extra path prefixes that should highlight this item. */
  alsoActiveFor?: string[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "overview", label: "Overview", href: "/", icon: Home, chord: "o" },
  { id: "curriculum", label: "Curriculum", href: "/curriculum", icon: BookOpen, chord: "c", alsoActiveFor: ["/learn"] },
  { id: "notes", label: "Notes", href: "/notes", icon: BookText, chord: "r" },
  { id: "practice", label: "Practice", href: "/practice", icon: PencilLine, chord: "p" },
  { id: "exams", label: "Exams", href: "/exams", icon: ClipboardCheck, chord: "e", alsoActiveFor: ["/diagnostic"] },
  { id: "achievements", label: "Achievements", href: "/achievements", icon: Trophy, chord: "a" },
  { id: "flashcards", label: "Flashcards", href: "/flashcards", icon: Layers, chord: "f" },
  { id: "formulas", label: "Formula Library", href: "/formulas", icon: LibraryBig, chord: "l" },
  { id: "map", label: "Knowledge Map", href: "/map", icon: Network, chord: "k" },
  { id: "lab", label: "Math Laboratory", href: "/lab", icon: FlaskConical, chord: "m" },
  { id: "mistakes", label: "Mistake Notebook", href: "/mistakes", icon: NotebookPen, chord: "n" },
  { id: "planner", label: "Study Planner", href: "/planner", icon: CalendarDays, chord: "d" },
  { id: "settings", label: "Settings", href: "/settings", icon: Settings, chord: "s" },
];

export const SOURCES_HREF = "/sources";
export const BRAND_ICON = BrainCircuit;

export function isNavActive(item: NavItem, pathname: string): boolean {
  if (item.href === "/") return pathname === "/";
  const prefixes = [item.href, ...(item.alsoActiveFor ?? [])];
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Chord letter -> destination, for "g then <letter>" navigation. */
export const GO_CHORDS: Record<string, { href: string; label: string }> = Object.fromEntries(
  NAV_ITEMS.map((i) => [i.chord, { href: i.href, label: i.label }]),
);
