"use client";

import { CloudOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { applyUpdate, useOffline } from "@/lib/offline/sw-client";
import { useStudy } from "@/lib/store/store";

function offlineMessage(supported: boolean, coreReady: boolean): string {
  if (!supported)
    return "You're offline. Offline access isn't available in this browser or window, so only the page you have open keeps working. Your progress is still saved on this device.";
  return coreReady
    ? "You're offline. Saved screens, practice, flashcards and exams keep working, and your progress is saved on this device. Videos and the AI tutor need internet; the notes and the built-in tutor work."
    : "You're offline. This page keeps working and your progress is saved on this device. Other pages need to be saved first: Settings → Offline access.";
}

/** Top-bar badge while the device has no connection, plus an always-mounted live region that announces the change. */
export function OfflineIndicator() {
  const online = useOffline((s) => s.online);
  const coreReady = useOffline((s) => s.coreReady);
  const supported = useOffline((s) => s.supported);
  const active = useOffline((s) => s.active);
  const message = online ? "" : offlineMessage(supported && active, coreReady);
  return (
    <>
      <span role="status" aria-live="polite" className="sr-only">
        {message}
      </span>
      {!online && (
        <Tooltip content={message}>
          <span
            tabIndex={0}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-warning/40 bg-warning-soft px-2.5 text-[12.5px] font-medium text-warning focus-visible:outline-2 focus-visible:outline-warning"
          >
            <CloudOff className="size-3.5" aria-hidden />
            <span className="sr-only sm:not-sr-only">Offline</span>
          </span>
        </Tooltip>
      )}
    </>
  );
}

/** Small prompt when a new version of the app has been downloaded. */
export function UpdatePrompt() {
  const updateReady = useOffline((s) => s.updateReady);
  if (!updateReady) return null;
  return (
    <div
      role="status"
      className="no-print fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-[13px] text-fg-2 shadow-pop"
    >
      <span>A new version of the app is ready.</span>
      <Button size="sm" variant="primary" onClick={applyUpdate}>
        <RefreshCw /> Reload
      </Button>
    </div>
  );
}

/** Shown when saved progress exists but couldn't be read: we stop saving rather than risk overwriting it. */
export function StorageWarning() {
  const error = useStudy((s) => s.storageError);
  if (!error) return null;
  const text =
    error === "newer-version"
      ? "Your saved progress was written by a newer version of this app. To protect it, nothing new will be saved here. Reload to get the newest version."
      : "Your saved progress couldn't be read just now. To protect it, nothing new will be saved until it loads. Reload the page; if this keeps happening, close other tabs of this app and try again.";
  return (
    <div role="alert" className="no-print fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-xl items-center gap-3 rounded-lg border border-danger/40 bg-surface px-3.5 py-2.5 text-[13px] text-fg-2 shadow-pop">
      <span className="min-w-0 flex-1">{text}</span>
      <Button size="sm" variant="primary" onClick={() => window.location.reload()}>
        <RefreshCw /> Reload
      </Button>
    </div>
  );
}
