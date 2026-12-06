"use client";

import { BadgeWatcher } from "@/components/gamify/badge-watcher";
import { ProgressChips } from "@/components/gamify/progress-chips";
import { Toaster } from "@/components/gamify/toaster";
import { OfflineIndicator } from "@/components/offline/offline-ui";
import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { lazy, Suspense, useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { FocusModeProvider, useFocusMode } from "./focus-mode";
import { DesktopSidebar, MobileDrawer } from "./sidebar";
import { ShortcutsDialog } from "./shortcuts-dialog";
import { ThemeToggle } from "./theme-toggle";
import { useGlobalShortcuts } from "./use-global-shortcuts";

const CommandPalette = lazy(() => import("./command-palette"));

const SIDEBAR_KEY = "m3-sidebar-collapsed";
const TITLE_SUFFIX = " · NC Math 3 Mastery";

const noSubscribe = () => () => {};
/** "⌘" on Apple devices, "Ctrl" elsewhere (server render and first paint use "Ctrl"). */
function useModifierLabel(): string {
  return useSyncExternalStore(
    noSubscribe,
    () => (/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

/** Records "continue where you left off" for lesson and practice routes. */
function useTrackLocation(pathname: string) {
  const hydrated = useStudy((s) => s.hydrated);
  useEffect(() => {
    if (!hydrated) return;
    if (!(pathname.startsWith("/learn/") || pathname === "/practice" || pathname.startsWith("/practice/"))) return;
    // The page sets document.title just after the route commits.
    const t = setTimeout(() => {
      const href = pathname + window.location.search;
      const title = document.title.endsWith(TITLE_SUFFIX) ? document.title.slice(0, -TITLE_SUFFIX.length) : document.title;
      useStudy.getState().setLastLocation(href, title || (pathname.startsWith("/learn/") ? "Lesson" : "Practice"));
    }, 400);
    return () => clearTimeout(t);
  }, [pathname, hydrated]);
}

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const hydrated = useStudy((s) => s.hydrated);
  const { focus } = useFocusMode();
  const mod = useModifierLabel();

  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    // Read after mount so server and first client render agree.
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCollapsed(localStorage.getItem(SIDEBAR_KEY) === "1");
    } catch {}
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => {
      try {
        localStorage.setItem(SIDEBAR_KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });
  }, []);

  const setPalette = useCallback((o: boolean) => {
    if (o) setPaletteMounted(true);
    setPaletteOpen(o);
  }, []);
  const togglePalette = useCallback(() => {
    setPaletteMounted(true);
    setPaletteOpen((o) => !o);
  }, []);
  const openShortcuts = useCallback(() => setShortcutsOpen(true), []);

  useGlobalShortcuts({ onTogglePalette: togglePalette, onOpenShortcuts: openShortcuts });
  useTrackLocation(pathname);

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Skip to content
      </a>

      {!focus && <DesktopSidebar pathname={pathname} collapsed={collapsed} onToggle={toggleCollapsed} />}
      {!focus && <MobileDrawer open={drawerOpen} onOpenChange={setDrawerOpen} pathname={pathname} />}

      <div className="flex min-w-0 flex-1 flex-col">
        {!focus && (
          <header className="no-print sticky top-0 z-30 flex h-12 shrink-0 items-center gap-2 border-b border-border bg-bg/90 px-3 backdrop-blur md:px-5">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu />
            </Button>
            <span className="text-[14px] font-semibold tracking-tight text-fg md:hidden">NC Math 3 Mastery</span>
            <div className="ml-auto flex items-center gap-1.5">
              <ProgressChips />
              <OfflineIndicator />
              <button
                type="button"
                onClick={togglePalette}
                aria-label="Open command palette"
                aria-haspopup="dialog"
                className="flex h-8 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-[13px] text-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <Search className="size-3.5" aria-hidden />
                <span className="hidden sm:inline">Search</span>
                <span className="hidden gap-0.5 sm:flex" aria-hidden>
                  <Kbd>{mod}</Kbd>
                  <Kbd>K</Kbd>
                </span>
              </button>
              <ThemeToggle />
            </div>
            {!hydrated && (
              <div className="absolute inset-x-0 -bottom-px h-px overflow-hidden" role="progressbar" aria-label="Loading your progress">
                <div className="shell-load h-full w-1/3 bg-accent" />
              </div>
            )}
          </header>
        )}
        <main id="main" tabIndex={-1} aria-busy={!hydrated} className={cn("min-w-0 flex-1 focus:outline-none", !focus && "pb-[env(safe-area-inset-bottom)]")}>
          {children}
        </main>
      </div>

      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onOpenChange={setPalette} onOpenShortcuts={openShortcuts} />
        </Suspense>
      )}
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
      <BadgeWatcher />
      <Toaster />
      <style>{`@keyframes shell-load{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}.shell-load{animation:shell-load 1.2s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.shell-load{animation:none;width:100%;opacity:.35}}.reduce-motion .shell-load{animation:none;width:100%;opacity:.35}`}</style>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <FocusModeProvider>
      <Shell>{children}</Shell>
    </FocusModeProvider>
  );
}
