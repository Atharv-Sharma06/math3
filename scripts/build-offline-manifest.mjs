#!/usr/bin/env node
/**
 * Post-build: write public/offline-manifest.json, the list the service worker
 * uses to save the app for offline use.
 *
 *  - core:  the main screens (hubs) plus every /_next/static asset their HTML
 *           references (and fonts referenced from that CSS). Saved automatically
 *           when the service worker installs.
 *  - pages / assets: every prerendered page and every static asset, saved only
 *           when the student chooses "Download the whole course".
 *
 * Usage: node scripts/build-offline-manifest.mjs [projectDir]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CORE_ROUTES = [
  "/",
  "/curriculum",
  "/notes",
  "/practice",
  "/exams",
  "/exams/take",
  "/exams/results",
  "/diagnostic",
  "/flashcards",
  "/formulas",
  "/map",
  "/lab",
  "/mistakes",
  "/planner",
  "/settings",
  "/sources",
  "/offline",
];

/** Routes that are not real pages for students. */
const SKIP_ROUTES = new Set(["/_not-found", "/_global-error", "/favicon.ico", "/icon.svg", "/manifest.webmanifest", "/apple-icon.png"]);

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

/** HTML file for a route inside .next/server/app. */
export function htmlPathFor(serverAppDir, route) {
  return route === "/" ? path.join(serverAppDir, "index.html") : path.join(serverAppDir, `${route.slice(1)}.html`);
}

/** All /_next/static URLs referenced by an HTML or CSS document (absolute or relative to `baseUrl`). */
export function referencedStaticUrls(text, baseUrl = "/") {
  const urls = new Set();
  const abs = /\/_next\/static\/[^"'()\s<>\\`]+/g;
  let m;
  while ((m = abs.exec(text))) urls.add(m[0].replace(/&amp;/g, "&"));
  // CSS url(...) with relative paths, e.g. url(../media/KaTeX_Main-Regular.woff2)
  const rel = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g;
  while ((m = rel.exec(text))) {
    const ref = m[1];
    if (ref.startsWith("data:") || ref.startsWith("#") || /^[a-z]+:\/\//i.test(ref)) continue;
    const resolved = new URL(ref, `http://x${baseUrl}`).pathname;
    if (resolved.startsWith("/_next/static/")) urls.add(resolved);
  }
  return urls;
}

/** Chunk references inside a JS chunk (dynamic imports are referenced as "static/chunks/…"). */
export function referencedChunkUrls(js) {
  const urls = new Set();
  const re = /static\/(?:chunks|media)\/[^"'`\s\\)]+/g;
  let m;
  while ((m = re.exec(js))) urls.add(`/_next/${m[0]}`);
  return urls;
}

/** A prerendered route that is really a redirect (e.g. /learn → /curriculum). */
function isRedirectRoute(serverAppDir, route) {
  const meta = route === "/" ? path.join(serverAppDir, "index.meta") : path.join(serverAppDir, `${route.slice(1)}.meta`);
  if (!fs.existsSync(meta)) return false;
  try {
    const status = JSON.parse(fs.readFileSync(meta, "utf8")).status;
    return typeof status === "number" && status >= 300 && status < 400;
  } catch {
    return false;
  }
}

export function buildManifest(projectDir) {
  const nextDir = path.join(projectDir, ".next");
  const buildId = fs.readFileSync(path.join(nextDir, "BUILD_ID"), "utf8").trim();
  const serverAppDir = path.join(nextDir, "server", "app");
  const staticDir = path.join(nextDir, "static");

  // Every static asset with its size.
  const assetSize = new Map();
  for (const file of walk(staticDir)) {
    const rel = path.relative(staticDir, file).split(path.sep).join("/");
    assetSize.set(`/_next/static/${rel}`, fs.statSync(file).size);
  }

  // Every prerendered page (from the prerender manifest).
  const prerender = JSON.parse(fs.readFileSync(path.join(nextDir, "prerender-manifest.json"), "utf8"));
  const routes = Object.keys(prerender.routes ?? {})
    .filter((r) => !SKIP_ROUTES.has(r) && !r.startsWith("/api/") && !/\.\w+$/.test(r))
    .sort();
  const pages = [];
  for (const route of routes) {
    const file = htmlPathFor(serverAppDir, route);
    if (!fs.existsSync(file) || isRedirectRoute(serverAppDir, route)) continue;
    pages.push({ url: route, bytes: fs.statSync(file).size });
  }

  // Core assets: everything the core pages' HTML references, then the
  // transitive closure over chunk references (dynamic imports such as the
  // command palette and the math editor) and over CSS (fonts, incl. KaTeX's
  // relative url(../media/...) references).
  const coreAssets = new Set();
  for (const route of CORE_ROUTES) {
    const file = htmlPathFor(serverAppDir, route);
    if (!fs.existsSync(file)) continue;
    for (const u of referencedStaticUrls(fs.readFileSync(file, "utf8"))) if (assetSize.has(u)) coreAssets.add(u);
  }
  const queue = [...coreAssets];
  while (queue.length) {
    const u = queue.pop();
    const file = path.join(staticDir, u.slice("/_next/static/".length));
    if (!fs.existsSync(file)) continue;
    let refs = new Set();
    if (u.endsWith(".css")) refs = referencedStaticUrls(fs.readFileSync(file, "utf8"), u);
    else if (u.endsWith(".js")) refs = referencedChunkUrls(fs.readFileSync(file, "utf8"));
    for (const r of refs) {
      // Every supported browser uses .woff2; legacy .woff/.ttf fallbacks stay in the full download only.
      if (/\.(woff|ttf|eot)$/i.test(r)) continue;
      if (assetSize.has(r) && !coreAssets.has(r)) {
        coreAssets.add(r);
        queue.push(r);
      }
    }
  }

  const core = {
    pages: CORE_ROUTES.filter((r) => pages.some((p) => p.url === r)),
    assets: [...coreAssets].sort(),
  };
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const assets = [...assetSize].map(([url, bytes]) => ({ url, bytes })).sort((a, b) => a.url.localeCompare(b.url));
  return {
    version: 1,
    buildId,
    core,
    pages,
    assets,
    totals: {
      pages: pages.length,
      assets: assets.length,
      bytes: sum(pages.map((p) => p.bytes)) + sum(assets.map((a) => a.bytes)),
      coreBytes:
        sum(core.pages.map((r) => pages.find((p) => p.url === r)?.bytes ?? 0)) + sum(core.assets.map((u) => assetSize.get(u) ?? 0)),
    },
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const projectDir = path.resolve(process.argv[2] ?? process.cwd());
  const manifest = buildManifest(projectDir);
  const out = path.join(projectDir, "public", "offline-manifest.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(manifest));
  const mb = (b) => (b / 1024 / 1024).toFixed(1);
  console.log(
    `offline manifest: build ${manifest.buildId}, ${manifest.totals.pages} pages, ${manifest.totals.assets} assets, ` +
      `${mb(manifest.totals.bytes)} MB total, core ${manifest.core.pages.length} pages + ${manifest.core.assets.length} assets (${mb(manifest.totals.coreBytes)} MB)`,
  );
}
