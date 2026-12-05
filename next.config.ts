import type { NextConfig } from "next";

/**
 * One id per build. It names the service worker's caches (so a new deploy
 * replaces the offline copy) and is passed to the client so it registers
 * `/sw.js?build=<id>` — a changed URL is what makes browsers install the new
 * worker. Set BUILD_ID (e.g. a git SHA) to make builds reproducible.
 */
const buildId = process.env.BUILD_ID ?? `b${Date.now().toString(36)}`;

// Cache Components is intentionally disabled: every page in this app is a static
// shell around client-side, locally persisted study state (IndexedDB). There is
// no server data to cache, and the classic static model keeps prerendering
// predictable for dynamic lesson routes that use generateStaticParams.
//
// experimental.useOffline is intentionally NOT enabled: it makes failed client
// navigations wait for the network. Instead the service worker answers failed
// RSC fetches with a 503, the router falls back to a full navigation, and the
// worker serves that page from its offline cache.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  generateBuildId: async () => buildId,
  env: { NEXT_PUBLIC_BUILD_ID: buildId },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
      {
        source: "/offline-manifest.json",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
    ];
  },
};

export default nextConfig;
