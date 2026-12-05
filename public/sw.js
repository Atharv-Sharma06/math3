/* NC Math 3 Mastery — service worker (offline support).
 *
 * Caches
 *   m3-pages-<build>  HTML of pages for this build (keyed by path; query ignored)
 *   m3-static         content-hashed /_next/static assets (immutable, shared by builds)
 *   m3-misc-<build>   other same-origin files (icons, web manifest, offline manifest)
 *   m3-meta           flags that outlive builds (e.g. "the student downloaded the whole course")
 *
 * Strategies
 *   navigations          network first (4 s, then the saved page — this build's, else an
 *                        older build's — then /offline)
 *   RSC fetches          network only; offline → 503 so the Next.js router falls back to a
 *                        full navigation, which is served from the cache
 *   /_next/static/*      cache first
 *   /api/*, non-GET      never touched
 *   everything else      stale-while-revalidate
 *
 * Safety rules
 *   - Cache writes are best effort and never change what the page receives.
 *   - An older build's saved pages are kept (and still served offline) until this
 *     build's cache covers every page they had; only then are they and the unused
 *     hashed assets removed. A full download is restored automatically after updates.
 *   - Student progress lives in IndexedDB; this worker never touches it.
 */

const BUILD = new URL(self.location.href).searchParams.get("build") || "dev";
const PAGES = `m3-pages-${BUILD}`;
const STATIC = "m3-static";
const MISC = `m3-misc-${BUILD}`;
const META = "m3-meta";
const FULL_FLAG = "/__m3/full-download";
const MANIFEST_URL = `/offline-manifest.json?build=${encodeURIComponent(BUILD)}`;
const NAV_TIMEOUT_MS = 4000;
const CONCURRENCY = 6;

/* ---------------------------------------------------------------- */
/* Helpers                                                           */
/* ---------------------------------------------------------------- */

function pageKey(url) {
  const u = new URL(url, self.location.origin);
  const p = u.pathname.length > 1 ? u.pathname.replace(/\/+$/, "") : u.pathname;
  return `${u.origin}${p}`;
}

function isHtml(res) {
  return (res.headers.get("content-type") || "").includes("text/html");
}

/** A response we are willing to store: OK, not a redirect, not opaque. */
function storable(res) {
  return res && res.ok && !res.redirected && res.type === "basic";
}

/** Store without ever failing the caller (quota, private mode…). Resolves true on success. */
async function put(cacheName, key, res) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(key, res);
    return true;
  } catch (err) {
    lastWriteError = err && err.name === "QuotaExceededError" ? "quota" : "write";
    return false;
  }
}
let lastWriteError = null;

/**
 * The build the server is currently deploying ("" until known). The server
 * ignores ?build=, so a worker can tell it is outdated when this differs from
 * BUILD. An outdated worker never saves or deletes anything.
 */
let serverBuild = "";

function outdated() {
  return serverBuild !== "" && serverBuild !== BUILD;
}

const MANIFEST_TIMEOUT_MS = 4000;

/** fetch() that gives up after `ms` (a stalled captive-portal connection must not hang the worker). */
function fetchWithTimeout(url, init, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
}

/** This build's manifest (fresh when online and still current, else the copy saved at install). */
async function getManifest() {
  try {
    const res = await fetchWithTimeout(MANIFEST_URL, { cache: "no-store" }, MANIFEST_TIMEOUT_MS);
    if (!res.ok) throw new Error("manifest");
    const m = await res.json();
    if (!m || m.version !== 1) throw new Error("manifest");
    serverBuild = m.buildId || "";
    if (m.buildId === BUILD) {
      await put(MISC, MANIFEST_URL, new Response(JSON.stringify(m), { headers: { "Content-Type": "application/json" } }));
      return m;
    }
  } catch {
    /* offline: use the saved copy below */
  }
  try {
    const cached = await caches.match(MANIFEST_URL);
    return cached ? await cached.json() : null;
  } catch {
    return null;
  }
}

/** Fetch and store one URL. Resolves to "ok" | "fail" | "quota". */
async function save(url, cacheName, isPage) {
  let res;
  try {
    res = await fetch(url, { cache: isPage ? "no-cache" : "default", credentials: "same-origin" });
  } catch {
    return "fail";
  }
  if (!storable(res) || (isPage && !isHtml(res))) return "fail";
  const ok = await put(cacheName, isPage ? pageKey(url) : url, res);
  return ok ? "ok" : lastWriteError === "quota" ? "quota" : "fail";
}

/** Run tasks with limited concurrency. Returns { failed, quota }. */
async function runPool(tasks, onDone) {
  let next = 0;
  let failed = 0;
  let quota = false;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      const r = await tasks[i]();
      if (r !== "ok") failed++;
      if (r === "quota") quota = true;
      onDone();
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, worker));
  return { failed, quota };
}

async function cacheKeys(cacheName) {
  try {
    const cache = await caches.open(cacheName);
    return new Set((await cache.keys()).map((r) => r.url));
  } catch {
    return new Set();
  }
}

async function olderPageCaches() {
  return (await caches.keys()).filter((n) => n.startsWith("m3-pages-") && n !== PAGES);
}

async function wantsFull() {
  try {
    return !!(await (await caches.open(META)).match(FULL_FLAG));
  } catch {
    return false;
  }
}

/** Pages saved under older builds that this build hasn't re-saved yet (and still exist). */
async function pendingCarryOver(m) {
  if (!m) return [];
  const current = await cacheKeys(PAGES);
  const valid = new Set(m.pages.map((p) => pageKey(p.url)));
  const pending = new Set();
  for (const name of await olderPageCaches()) {
    for (const key of await cacheKeys(name)) if (valid.has(key) && !current.has(key)) pending.add(key);
  }
  return [...pending];
}

async function status(manifest) {
  const m = manifest === undefined ? await getManifest() : manifest;
  const pages = await cacheKeys(PAGES);
  const assets = await cacheKeys(STATIC);
  const origin = self.location.origin;
  const totalPages = m ? m.pages.length : 0;
  const savedPages = m ? m.pages.filter((p) => pages.has(pageKey(p.url))).length : pages.size;
  const totalAssets = m ? m.assets.length : 0;
  const savedAssets = m ? m.assets.filter((a) => assets.has(origin + a.url)).length : assets.size;
  const coreReady = m ? m.core.pages.every((r) => pages.has(pageKey(r))) && m.core.assets.every((u) => assets.has(origin + u)) : false;
  return {
    build: BUILD,
    manifest: !!m,
    coreReady,
    savedPages,
    totalPages,
    savedAssets,
    totalAssets,
    totalBytes: m ? m.totals.bytes : 0,
    complete: m ? savedPages === totalPages && savedAssets === totalAssets : false,
    outdated: outdated(),
    wantsFull: await wantsFull(),
    pendingCarryOver: (await pendingCarryOver(m)).length,
  };
}

/**
 * Remove an older build's offline copy only once this build covers it:
 * core saved and every page the older cache had is saved again. Then drop
 * hashed assets this build doesn't use.
 */
async function cleanup(manifest) {
  const m = manifest === undefined ? await getManifest() : manifest;
  // Only the current build cleans up; an outdated worker must not touch newer caches.
  if (!m || outdated() || m.buildId !== BUILD) return;
  const s = await status(m);
  if (!s.coreReady) return;
  const current = await cacheKeys(PAGES);
  const valid = new Set(m.pages.map((p) => pageKey(p.url)));
  let remaining = 0;
  for (const name of await olderPageCaches()) {
    const keys = await cacheKeys(name);
    const covered = [...keys].every((k) => !valid.has(k) || current.has(k));
    if (covered) await caches.delete(name);
    else remaining++;
  }
  if (remaining > 0) return; // older pages still need their assets
  const keep = new Set(m.assets.map((a) => self.location.origin + a.url));
  try {
    const cache = await caches.open(STATIC);
    const keys = await cache.keys();
    await Promise.all(keys.filter((r) => !keep.has(r.url)).map((r) => cache.delete(r)));
  } catch {
    /* best effort */
  }
}

/* ---------------------------------------------------------------- */
/* Lifecycle                                                         */
/* ---------------------------------------------------------------- */

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const m = await getManifest();
      // Refuse to install a worker for a build the server no longer deploys
      // (e.g. registered from an old saved page): the newer worker stays.
      if (outdated()) throw new Error(`outdated worker ${BUILD}; server is on ${serverBuild}`);
      if (!m) return; // development / manifest missing: nothing to pre-save
      const tasks = [
        ...m.core.pages.map((url) => () => save(url, PAGES, true)),
        ...m.core.assets.map((url) => () => save(url, STATIC, false)),
      ];
      // Never fail installation over a flaky request: status() reports gaps and
      // cleanup() keeps the older copy until this one is complete.
      await runPool(tasks, () => {});
    })(),
  );
});

self.addEventListener("activate", (event) => {
  // Take control right away; tidying caches must never delay the update reload
  // or hold up the page's requests (fetch events wait while activating).
  event.waitUntil(
    Promise.all([
      self.clients.claim(),
      (async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((n) => n.startsWith("m3-misc-") && n !== MISC).map((n) => caches.delete(n)));
        await cleanup();
      })().catch(() => undefined),
    ]),
  );
});

/* ---------------------------------------------------------------- */
/* Fetch                                                             */
/* ---------------------------------------------------------------- */

function isRscRequest(request, url) {
  return request.headers.get("RSC") === "1" || url.searchParams.has("_rsc");
}

/** Saved copy of a page: this build's first, then any older build's. */
async function savedPage(key) {
  try {
    const own = await (await caches.open(PAGES)).match(key);
    if (own) return own;
    for (const name of await olderPageCaches()) {
      const hit = await (await caches.open(name)).match(key);
      if (hit) return hit;
    }
  } catch {
    /* fall through */
  }
  return undefined;
}

async function offlineFallback() {
  return (await savedPage(pageKey("/offline"))) || Response.error();
}

async function handleNavigation(event) {
  const { request } = event;
  const key = pageKey(request.url);
  const network = fetch(request).then((res) => {
    if (storable(res) && isHtml(res)) event.waitUntil(put(PAGES, key, res.clone()));
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(() => resolve("timeout"), NAV_TIMEOUT_MS));
  try {
    const first = await Promise.race([network, timeout]);
    if (first !== "timeout") return first;
    // Slow network: show the saved copy if we have one, keep updating in the background.
    const saved = await savedPage(key);
    if (saved) {
      event.waitUntil(network.catch(() => undefined));
      return saved;
    }
    return await network;
  } catch {
    return (await savedPage(key)) || offlineFallback();
  }
}

async function cacheFirst(event, cacheName) {
  const { request } = event;
  try {
    const hit = await (await caches.open(cacheName)).match(request);
    if (hit) return hit;
  } catch {
    /* fall through to network */
  }
  const res = await fetch(request);
  if (storable(res)) event.waitUntil(put(cacheName, request, res.clone()));
  return res;
}

async function staleWhileRevalidate(event, cacheName) {
  const { request } = event;
  let hit;
  try {
    hit = await (await caches.open(cacheName)).match(request);
  } catch {
    hit = undefined;
  }
  const network = fetch(request)
    .then((res) => {
      if (storable(res)) event.waitUntil(put(cacheName, request, res.clone()));
      return res;
    })
    .catch(() => undefined);
  if (hit) {
    event.waitUntil(network);
    return hit;
  }
  return (await network) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname === "/sw.js" || url.pathname === "/offline-manifest.json") return;

  if (isRscRequest(request, url)) {
    event.respondWith(
      fetch(request).catch(
        () => new Response("offline", { status: 503, headers: { "Content-Type": "text/plain", "Cache-Control": "no-store" } }),
      ),
    );
    return;
  }
  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(event));
    return;
  }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(event, STATIC));
    return;
  }
  event.respondWith(staleWhileRevalidate(event, MISC));
});

/* ---------------------------------------------------------------- */
/* Messages from the page                                            */
/* ---------------------------------------------------------------- */

let job = null;

/**
 * Save pages and assets, reporting progress on `port`.
 *  mode "all":  every page (re-fetched for this build) + every missing asset; remembers the choice
 *  mode "sync": restore what an older build had saved (or everything, if the student chose a full download)
 */
async function runSave(port, mode) {
  try {
    const m = await getManifest();
    if (outdated()) {
      port.postMessage({ type: "download-error", message: "A newer version of the app is ready. Press Reload in the update banner, then download again." });
      return;
    }
    if (!m) {
      port.postMessage({ type: "download-error", message: "The offline file list is unavailable. Connect to the internet and try again." });
      return;
    }
    const origin = self.location.origin;
    const assets = await cacheKeys(STATIC);
    const full = mode === "all" || (await wantsFull());
    const savedPages = await cacheKeys(PAGES);
    let pageUrls;
    let assetUrls;
    if (full) {
      pageUrls = m.pages.map((p) => p.url);
      assetUrls = m.assets.filter((a) => !assets.has(origin + a.url)).map((a) => a.url);
    } else {
      // Restore what an older build had saved, plus any core screen or asset a flaky install missed.
      const carry = (await pendingCarryOver(m)).map((k) => new URL(k).pathname);
      const missingCore = m.core.pages.filter((r) => !savedPages.has(pageKey(r)));
      pageUrls = [...new Set([...missingCore, ...carry])];
      assetUrls = m.core.assets.filter((u) => !assets.has(origin + u));
    }
    const tasks = [...assetUrls.map((u) => () => save(u, STATIC, false)), ...pageUrls.map((u) => () => save(u, PAGES, true))];
    const total = tasks.length;
    let done = 0;
    port.postMessage({ type: "download-progress", done, total });
    const { failed, quota } = await runPool(tasks, () => {
      done++;
      if (done === total || done % 4 === 0) port.postMessage({ type: "download-progress", done, total });
    });
    if (mode === "all" && failed === 0) await put(META, FULL_FLAG, new Response("1"));
    await cleanup(m);
    port.postMessage({ type: "download-done", failed, quota, status: await status(m) });
  } catch (err) {
    port.postMessage({ type: "download-error", message: `Saving stopped: ${(err && err.message) || "unknown error"}. Press Download to continue.` });
  }
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  const port = event.ports && event.ports[0];
  const reply = (msg) => (port ? port.postMessage(msg) : event.source && event.source.postMessage(msg));

  if (data.type === "skip-waiting") {
    self.skipWaiting();
    return;
  }
  if (data.type === "status") {
    event.waitUntil(status().then((s) => reply({ type: "status", status: s })));
    return;
  }
  if ((data.type === "download-all" || data.type === "sync-saved") && port) {
    if (job) {
      port.postMessage({ type: "download-error", message: "Saving is already in progress." });
      return;
    }
    job = runSave(port, data.type === "download-all" ? "all" : "sync").finally(() => {
      job = null;
    });
    event.waitUntil(job);
    return;
  }
  if (data.type === "clear") {
    event.waitUntil(
      (async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((n) => n.startsWith("m3-")).map((n) => caches.delete(n)));
        // Keep the small offline page so unsaved pages still get a friendly message.
        await save("/offline", PAGES, true);
        reply({ type: "cleared" });
      })(),
    );
  }
});
