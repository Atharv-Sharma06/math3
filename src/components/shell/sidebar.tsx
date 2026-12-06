"use client";

import { Dialog as RDialog } from "radix-ui";
import { BookText, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import Link from "next/link";
import { Tooltip } from "@/components/ui/tooltip";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { BRAND_ICON, NAV_ITEMS, SOURCES_HREF, isNavActive } from "./nav";

function useOpenMistakeCount(): number {
  const hydrated = useStudy((s) => s.hydrated);
  const mistakes = useStudy((s) => s.mistakes);
  if (!hydrated) return 0;
  let n = 0;
  for (const m of Object.values(mistakes)) if (!m.resolved) n++;
  return n;
}

function Brand() {
  const Icon = BRAND_ICON;
  return (
    <Link href="/" className="flex h-8 items-center gap-2 rounded-md px-1.5 text-fg" aria-label="NC Math 3 Mastery, overview">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg">
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="truncate text-[15px] font-black tracking-tight text-accent-text">NC Math 3 Mastery</span>
    </Link>
  );
}

function NavList({ pathname, collapsed, onNavigate }: { pathname: string; collapsed: boolean; onNavigate?: () => void }) {
  const open = useOpenMistakeCount();
  return (
    <nav aria-label="Main" className="flex-1 overflow-y-auto px-2 py-1">
      <ul className="grid gap-0.5">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item, pathname);
          const badge = item.id === "mistakes" ? open : 0;
          const Icon = item.icon;
          const link = (
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              aria-label={collapsed ? (badge ? `${item.label}, ${badge} open` : item.label) : undefined}
              className={cn(
                "relative flex h-9 items-center gap-3 rounded-md px-2.5 text-[14.5px] font-bold transition-colors",
                collapsed && "justify-center px-0",
                active
                  ? "bg-accent-soft text-accent-text before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-accent"
                  : "text-fg-2 hover:bg-surface-2 hover:text-fg",
              )}
            >
              <Icon className="size-[18px] shrink-0" aria-hidden />
              {!collapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
              {badge > 0 && !collapsed && (
                <span className="rounded-full bg-surface-3 px-1.5 text-[11px] font-semibold tabular-nums leading-[18px] text-fg-2">
                  {badge > 99 ? "99+" : badge}
                  <span className="sr-only"> open</span>
                </span>
              )}
              {badge > 0 && collapsed && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" aria-hidden />}
            </Link>
          );
          return (
            <li key={item.id}>
              {collapsed ? (
                <Tooltip side="right" content={item.label}>
                  {link}
                </Tooltip>
              ) : (
                link
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function SourcesLink({ pathname, collapsed, onNavigate }: { pathname: string; collapsed: boolean; onNavigate?: () => void }) {
  const active = pathname === SOURCES_HREF;
  const link = (
    <Link
      href={SOURCES_HREF}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      aria-label={collapsed ? "Sources and notes" : undefined}
      className={cn(
        "flex h-8 items-center gap-2.5 rounded-md px-2 text-[13px] text-muted transition-colors hover:bg-surface-2 hover:text-fg",
        collapsed && "justify-center px-0",
        active && "text-fg",
      )}
    >
      <BookText className="size-4 shrink-0" aria-hidden />
      {!collapsed && <span>Sources & notes</span>}
    </Link>
  );
  return collapsed ? (
    <Tooltip side="right" content="Sources & notes">
      {link}
    </Tooltip>
  ) : (
    link
  );
}

/** Persistent desktop sidebar (240px) that collapses to a 56px icon rail. */
export function DesktopSidebar({ pathname, collapsed, onToggle }: { pathname: string; collapsed: boolean; onToggle: () => void }) {
  const Toggle = collapsed ? PanelLeftOpen : PanelLeftClose;
  const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
  const toggleButton = (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-expanded={!collapsed}
      className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
    >
      <Toggle className="size-4" aria-hidden />
    </button>
  );
  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        "no-print sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-surface md:flex",
        collapsed ? "w-14" : "w-60",
      )}
    >
      <div className={cn("flex h-12 items-center px-2", collapsed ? "justify-center" : "justify-between")}>
        {!collapsed && <Brand />}
        <Tooltip side={collapsed ? "right" : "top"} content={label}>
          {toggleButton}
        </Tooltip>
      </div>
      <NavList pathname={pathname} collapsed={collapsed} />
      <div className="border-t border-border p-2">
        <SourcesLink pathname={pathname} collapsed={collapsed} />
      </div>
    </aside>
  );
}

/** Slide-over drawer for < 768px. Radix Dialog traps focus and restores it on close. */
export function MobileDrawer({ open, onOpenChange, pathname }: { open: boolean; onOpenChange: (o: boolean) => void; pathname: string }) {
  const close = () => onOpenChange(false);
  return (
    <RDialog.Root open={open} onOpenChange={onOpenChange}>
      <RDialog.Portal>
        <RDialog.Overlay className="fixed inset-0 z-40 bg-black/40 md:hidden" />
        <RDialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            // The drawer is controlled (no Radix trigger), so return focus to the menu button ourselves.
            const opener = document.querySelector<HTMLElement>('button[aria-label="Open navigation"]');
            if (opener) {
              e.preventDefault();
              opener.focus();
            }
          }}
          className="fixed inset-y-0 left-0 z-50 flex w-[min(280px,85vw)] flex-col border-r border-border bg-surface pb-[env(safe-area-inset-bottom)] focus:outline-none md:hidden"
        >
          <RDialog.Title className="sr-only">Navigation</RDialog.Title>
          <div className="flex h-12 items-center justify-between px-2">
            <Brand />
            <RDialog.Close
              aria-label="Close navigation"
              className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-4" aria-hidden />
            </RDialog.Close>
          </div>
          <NavList pathname={pathname} collapsed={false} onNavigate={close} />
          <div className="border-t border-border p-2">
            <SourcesLink pathname={pathname} collapsed={false} onNavigate={close} />
          </div>
        </RDialog.Content>
      </RDialog.Portal>
    </RDialog.Root>
  );
}
