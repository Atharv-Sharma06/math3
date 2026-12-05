"use client";

import { CheckCircle2, CloudDownload, ShieldCheck, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import {
  applyUpdate,
  clearOfflineCopy,
  downloadEverything,
  formatBytes,
  getOfflineStatus,
  requestPersistentStorage,
  storageInfo,
  useOffline,
  type OfflineStatus,
} from "@/lib/offline/sw-client";

type Storage = Awaited<ReturnType<typeof storageInfo>>;

/** Settings → Offline access. */
export function OfflinePanel() {
  const supported = useOffline((s) => s.supported);
  const active = useOffline((s) => s.active);
  const online = useOffline((s) => s.online);
  const syncing = useOffline((s) => s.syncing);
  const [status, setStatus] = useState<OfflineStatus | null>(null);
  const [storage, setStorage] = useState<Storage | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    const [s, st] = await Promise.all([getOfflineStatus(), storageInfo()]);
    setStatus(s);
    setStorage(st);
  }, []);

  useEffect(() => {
    let alive = true;
    void Promise.all([getOfflineStatus(), storageInfo()]).then(([s, st]) => {
      if (!alive) return;
      setStatus(s);
      setStorage(st);
    });
    return () => {
      alive = false;
    };
  }, [active, syncing]);

  const download = async () => {
    setBusy(true);
    setMessage(null);
    setProgress({ done: 0, total: 1 });
    try {
      await requestPersistentStorage();
      const { failed, quota } = await downloadEverything({ onProgress: (done, total) => setProgress({ done, total }) });
      setMessage(
        failed === 0
          ? { tone: "ok", text: "The whole course is saved on this device. Lessons, practice, exams, flashcards and the lab now work without internet." }
          : quota
            ? { tone: "error", text: "This device ran out of storage space, so part of the course isn't saved. Free up space, then press Download again to finish." }
            : { tone: "error", text: `${failed} file${failed === 1 ? "" : "s"} could not be saved. Check your connection and press Download again to finish.` },
      );
    } catch (e) {
      setMessage({ tone: "error", text: (e as Error).message });
    } finally {
      setBusy(false);
      setProgress(null);
      await refresh();
    }
  };

  const remove = async () => {
    setBusy(true);
    await clearOfflineCopy();
    setMessage({ tone: "ok", text: "Removed the saved pages. Your study progress was not touched; pages will be saved again as you open them." });
    setBusy(false);
    await refresh();
  };

  const protect = async () => {
    const ok = await requestPersistentStorage();
    setMessage(
      ok
        ? { tone: "ok", text: "This browser will keep your progress and offline copy even when storage runs low." }
        : { tone: "error", text: "The browser didn't grant persistent storage. Installing the app (Add to Home Screen) usually allows it." },
    );
    await refresh();
  };

  if (!supported) {
    return (
      <div className="px-4 py-3.5 text-[13px] text-muted">
        Offline access needs a browser with service workers on a secure (https) site, in the production build of the app. Your progress is always saved on
        this device either way.
      </div>
    );
  }

  const pct = status && status.totalPages + status.totalAssets > 0 ? (status.savedPages + status.savedAssets) / (status.totalPages + status.totalAssets) : 0;

  return (
    <div className="grid gap-0">
      <div className="grid gap-2 px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-fg">
            {!active
              ? "Setting up offline access. Reload the page once it finishes."
              : syncing
                ? "Updating your offline copy for the new version of the app…"
                : status?.complete
                  ? "The whole course is saved for offline use."
                  : status?.coreReady
                    ? "The main screens are saved. Lessons and lab tools are saved as you open them."
                    : status && status.savedPages + status.savedAssets === 0
                      ? "Nothing is saved for offline use yet. Press Download, or reload to save the main screens."
                      : "The main screens aren't fully saved yet. Reload while online, or press Download."}
          </p>
          {status?.complete && <CheckCircle2 className="size-4 text-success" aria-hidden />}
        </div>
        {status?.outdated && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-warning/40 bg-warning-soft px-3 py-2 text-[13px] text-fg-2">
            <span>A newer version of the app is ready. Update first, then manage the offline copy.</span>
            <Button size="sm" variant="primary" onClick={applyUpdate}>
              Update now
            </Button>
          </div>
        )}
        {status && (
          <>
            <Meter value={pct} tone={status.complete ? "success" : "accent"} label="Saved for offline use" />
            <p className="text-[12.5px] tabular-nums text-muted">
              {status.savedPages} of {status.totalPages} pages and {status.savedAssets} of {status.totalAssets} app files saved
              {storage?.usage != null ? ` · using ${formatBytes(storage.usage)} on this device` : ""}
            </p>
          </>
        )}
      </div>

      <div className="flex flex-col gap-2 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 sm:max-w-md">
          <p className="text-sm text-fg">Download the whole course</p>
          <p className="mt-0.5 text-[13px] text-muted">
            Saves all {status?.totalPages ?? "the"} lessons, tools and pages
            {status?.totalBytes ? ` (about ${formatBytes(status.totalBytes)})` : ""} so everything works without internet. Use Wi-Fi if you can.
          </p>
        </div>
        <Button onClick={download} disabled={busy || !!syncing || !online || !active} className="shrink-0">
          <CloudDownload /> {status?.complete ? "Update offline copy" : "Download"}
        </Button>
      </div>
      {syncing && !progress && (
        <div className="grid gap-1.5 border-t border-border px-4 py-3" role="status" aria-live="polite">
          <Meter value={syncing.total ? syncing.done / syncing.total : 0} label="Offline copy update progress" />
          <p className="text-[12.5px] tabular-nums text-muted">
            Re-saving {syncing.done} of {syncing.total} files for the new version…
          </p>
        </div>
      )}
      {progress && (
        <div className="grid gap-1.5 border-t border-border px-4 py-3" role="status" aria-live="polite">
          <Meter value={progress.total ? progress.done / progress.total : 0} label="Download progress" />
          <p className="text-[12.5px] tabular-nums text-muted">
            Saving {progress.done} of {progress.total} files…
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 sm:max-w-md">
          <p className="text-sm text-fg">Protect my data</p>
          <p className="mt-0.5 text-[13px] text-muted">
            {storage?.persisted
              ? "Your browser has agreed not to clear this site's data when storage is low."
              : "Ask the browser not to clear your progress and offline copy when the device runs low on storage. On iPhone and iPad, Safari can clear data for sites you haven't opened in about a week — add the app to your Home Screen and export a backup now and then."}
          </p>
        </div>
        <Button onClick={protect} disabled={busy || !!storage?.persisted} className="shrink-0">
          <ShieldCheck /> {storage?.persisted ? "Protected" : "Protect"}
        </Button>
      </div>

      <div className="flex flex-col gap-2 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 sm:max-w-md">
          <p className="text-sm text-fg">Remove offline copy</p>
          <p className="mt-0.5 text-[13px] text-muted">Frees space. Your progress, flashcards and settings are stored separately and stay.</p>
        </div>
        <Button variant="ghost" onClick={remove} disabled={busy || !status || status.savedPages + status.savedAssets === 0} className="shrink-0">
          <Trash2 /> Remove
        </Button>
      </div>

      {message && (
        <p role="status" className={`border-t border-border px-4 py-3 text-[13px] ${message.tone === "ok" ? "text-success" : "text-danger"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
