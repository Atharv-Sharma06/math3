"use client";

/**
 * Page-side half of offline support: registers the service worker (production
 * only), tracks connectivity and update state, and talks to the worker for
 * status, "download the whole course" and "remove offline copy".
 */
import { create } from "zustand";

export interface OfflineStatus {
  build: string;
  manifest: boolean;
  coreReady: boolean;
  savedPages: number;
  totalPages: number;
  savedAssets: number;
  totalAssets: number;
  totalBytes: number;
  complete: boolean;
  /** This worker belongs to an older build than the server's (an update is pending). */
  outdated: boolean;
  /** The student chose "Download the whole course" at some point (restored after updates). */
  wantsFull: boolean;
  /** Pages saved under an older build that this build hasn't re-saved yet. */
  pendingCarryOver: number;
}

interface OfflineState {
  /** Browser supports service workers and this is a production build. */
  supported: boolean;
  /** A worker controls this page (offline caching is active). */
  active: boolean;
  /** A new version finished installing and is waiting. */
  updateReady: boolean;
  online: boolean;
  /** The main screens are saved (from the worker's status). */
  coreReady: boolean;
  /** A background restore of the offline copy after an update is running. */
  syncing: { done: number; total: number } | null;
}

export const useOffline = create<OfflineState>()(() => ({
  supported: false,
  active: false,
  updateReady: false,
  online: true,
  coreReady: false,
  syncing: null,
}));

const BUILD = process.env.NEXT_PUBLIC_BUILD_ID ?? "dev";
let registration: ServiceWorkerRegistration | null = null;
let started = false;
/** Set when this tab asked the waiting worker to take over, so it reloads into the new version. */
let reloadOnControllerChange = false;

function swSupported(): boolean {
  return typeof window !== "undefined" && "serviceWorker" in navigator && window.isSecureContext;
}

function trackWaiting(reg: ServiceWorkerRegistration) {
  // Only an UPDATE is interesting (a waiting worker while another controls the page).
  const check = () => useOffline.setState({ updateReady: !!reg.waiting && !!navigator.serviceWorker.controller });
  check();
  reg.addEventListener("updatefound", () => {
    const sw = reg.installing;
    sw?.addEventListener("statechange", check);
  });
}

/** Call once on app start (Providers). Safe to call repeatedly. */
export function startOffline(): void {
  if (started || typeof window === "undefined") return;
  started = true;

  const setOnline = () => useOffline.setState({ online: navigator.onLine });
  setOnline();
  window.addEventListener("online", setOnline);
  window.addEventListener("offline", setOnline);

  if (!swSupported()) return;

  if (process.env.NODE_ENV !== "production") {
    // Never serve cached pages while developing: remove any worker left from a production run.
    void navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => void r.unregister()));
    return;
  }

  useOffline.setState({ supported: true, active: !!navigator.serviceWorker.controller });
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // Whatever was waiting is now active (possibly applied from another tab).
    useOffline.setState({ active: true, updateReady: false });
    if (reloadOnControllerChange) window.location.reload();
    else void afterActive();
  });

  const register = (build: string) =>
    navigator.serviceWorker
      .register(`/sw.js?build=${encodeURIComponent(build)}`, { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        registration = reg;
        trackWaiting(reg);
        return reg;
      });

  // Always register the build the SERVER currently deploys — never the build of
  // the page itself, which may be an older saved copy. /sw.js is the same file
  // for every build, so the build id in the URL is what tells browsers a new
  // version exists. Offline we leave the registration alone.
  const ensureLatest = async () => {
    if (!navigator.onLine) {
      if (!(await navigator.serviceWorker.getRegistration())) await register(BUILD).catch(() => undefined);
      return;
    }
    let latest: string | null = null;
    try {
      const res = await fetch("/offline-manifest.json", { cache: "no-store" });
      if (res.ok) latest = ((await res.json()) as { buildId?: string }).buildId ?? null;
    } catch {
      latest = null;
    }
    if (latest) await register(latest);
    else if (!(await navigator.serviceWorker.getRegistration())) await register(BUILD);
  };

  const boot = () =>
    ensureLatest()
      .then(() => {
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") void ensureLatest().catch(() => undefined);
        });
        window.addEventListener("online", () => void ensureLatest().catch(() => undefined));
        void navigator.serviceWorker.ready.then(() => afterActive());
      })
      .catch(() => useOffline.setState({ supported: false }));
  if (document.readyState === "complete") void boot();
  else window.addEventListener("load", () => void boot(), { once: true });
}

/** After the worker controls the page: record status, restore the offline copy after updates, protect storage. */
async function afterActive() {
  const status = await refreshOfflineStatus();
  const needsSync =
    !!status &&
    !status.outdated &&
    navigator.onLine &&
    (status.pendingCarryOver > 0 || (status.wantsFull && !status.complete) || (status.manifest && !status.coreReady));
  if (needsSync) {
    useOffline.setState({ syncing: { done: 0, total: 1 } });
    try {
      await runSave("sync-saved", (done, total) => useOffline.setState({ syncing: { done, total } }));
    } catch {
      /* retried on the next visit */
    } finally {
      useOffline.setState({ syncing: null });
      await refreshOfflineStatus();
    }
  }
  await requestPersistenceOnce();
}

/** Re-read the worker's status into the store (and return it). */
export async function refreshOfflineStatus(): Promise<OfflineStatus | null> {
  const status = await getOfflineStatus();
  useOffline.setState({ coreReady: !!status?.coreReady });
  return status;
}

const PERSIST_FLAG = "m3-persist";
const PERSIST_MAX_TRIES = 5;
/**
 * Ask for persistent storage, retrying on later visits (browsers often grant it
 * only after engagement or once the app is installed). Skipped on Firefox, where
 * it shows a permission prompt — the Settings button still works there.
 */
async function requestPersistenceOnce() {
  let tries = 0;
  try {
    const v = localStorage.getItem(PERSIST_FLAG);
    if (v === "granted") return;
    tries = Number(v) || 0;
    if (tries >= PERSIST_MAX_TRIES) return;
  } catch {
    return;
  }
  if (/firefox/i.test(navigator.userAgent)) return;
  const already = await navigator.storage?.persisted?.().catch(() => false);
  const ok = already || (await requestPersistentStorage());
  try {
    localStorage.setItem(PERSIST_FLAG, ok ? "granted" : String(tries + 1));
  } catch {
    /* ignore */
  }
}

/** Activate the waiting version and reload into it. */
export function applyUpdate(): void {
  const waiting = registration?.waiting;
  if (!waiting) {
    // Already activated (e.g. from another tab): just load the new version.
    window.location.reload();
    return;
  }
  reloadOnControllerChange = true;
  waiting.postMessage({ type: "skip-waiting" });
}

async function activeWorker(): Promise<ServiceWorker | null> {
  if (!swSupported()) return null;
  const reg = registration ?? (await navigator.serviceWorker.getRegistration());
  return reg?.active ?? null;
}

/** Ask the worker for its status (null when offline support isn't running). */
export async function getOfflineStatus(): Promise<OfflineStatus | null> {
  const sw = await activeWorker();
  if (!sw) return null;
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), 5000);
    channel.port1.onmessage = (e) => {
      clearTimeout(timer);
      resolve(e.data?.type === "status" ? (e.data.status as OfflineStatus) : null);
    };
    sw.postMessage({ type: "status" }, [channel.port2]);
  });
}

export interface DownloadCallbacks {
  onProgress: (done: number, total: number) => void;
}

export interface DownloadResult {
  failed: number;
  /** The device ran out of storage space. */
  quota: boolean;
  status: OfflineStatus | null;
}

const STALL_MS = 90_000;

function runSave(type: "download-all" | "sync-saved", onProgress: (done: number, total: number) => void): Promise<DownloadResult> {
  return activeWorker().then(
    (sw) =>
      new Promise<DownloadResult>((resolve, reject) => {
        if (!sw) {
          reject(new Error("Offline support isn't running in this browser yet. Reload the page and try again."));
          return;
        }
        const channel = new MessageChannel();
        let timer: ReturnType<typeof setTimeout>;
        const finish = (fn: () => void) => {
          clearTimeout(timer);
          channel.port1.close();
          fn();
        };
        // If the worker is stopped mid-download, no message ever arrives — don't spin forever.
        const arm = () => {
          clearTimeout(timer);
          timer = setTimeout(() => finish(() => reject(new Error("Saving was interrupted. Press Download to continue where it stopped."))), STALL_MS);
        };
        arm();
        channel.port1.onmessage = (e) => {
          const d = e.data ?? {};
          if (d.type === "download-progress") {
            arm();
            onProgress(d.done, d.total);
          } else if (d.type === "download-done") finish(() => resolve({ failed: d.failed, quota: !!d.quota, status: d.status ?? null }));
          else if (d.type === "download-error") finish(() => reject(new Error(d.message)));
        };
        channel.port1.onmessageerror = () => finish(() => reject(new Error("Saving was interrupted. Press Download to continue.")));
        sw.postMessage({ type }, [channel.port2]);
      }),
  );
}

/** Save every page and asset for offline use. */
export async function downloadEverything({ onProgress }: DownloadCallbacks): Promise<DownloadResult> {
  const result = await runSave("download-all", onProgress);
  useOffline.setState({ coreReady: !!result.status?.coreReady });
  return result;
}

/** Delete every saved page and asset (study progress in IndexedDB is not affected). */
export async function clearOfflineCopy(): Promise<void> {
  const sw = await activeWorker();
  if (!sw) return;
  await new Promise<void>((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(resolve, 5000);
    channel.port1.onmessage = () => {
      clearTimeout(timer);
      resolve();
    };
    sw.postMessage({ type: "clear" }, [channel.port2]);
  });
  await refreshOfflineStatus();
}

/** Storage usage and whether the browser promised not to evict our data. */
export async function storageInfo(): Promise<{ usage: number | null; quota: number | null; persisted: boolean | null }> {
  if (typeof navigator === "undefined" || !navigator.storage) return { usage: null, quota: null, persisted: null };
  const [est, persisted] = await Promise.all([
    navigator.storage.estimate?.().catch(() => undefined),
    navigator.storage.persisted?.().catch(() => null) ?? Promise.resolve(null),
  ]);
  return { usage: est?.usage ?? null, quota: est?.quota ?? null, persisted: persisted ?? null };
}

/** Ask the browser to keep this site's data (progress + offline copy) even under storage pressure. */
export async function requestPersistentStorage(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0)} MB`;
}
