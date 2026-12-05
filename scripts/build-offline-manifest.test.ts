import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildManifest, referencedStaticUrls, CORE_ROUTES } from "./build-offline-manifest.mjs";

function fakeBuild(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "m3-manifest-"));
  const next = path.join(dir, ".next");
  const write = (p: string, c: string) => {
    fs.mkdirSync(path.dirname(path.join(next, p)), { recursive: true });
    fs.writeFileSync(path.join(next, p), c);
  };
  write("BUILD_ID", "test123\n");
  write("prerender-manifest.json", JSON.stringify({ routes: { "/": {}, "/practice": {}, "/learn": {}, "/learn/u1-d1-linear-review": {}, "/_not-found": {}, "/icon.svg": {} } }));
  write("server/app/index.html", '<script src="/_next/static/chunks/a.js"></script><link href="/_next/static/chunks/s.css" rel="stylesheet">');
  write("server/app/practice.html", '<script src="/_next/static/chunks/b.js"></script>');
  write("server/app/learn/u1-d1-linear-review.html", '<script src="/_next/static/chunks/lesson.js"></script>');
  write("server/app/_not-found.html", "x");
  write("static/chunks/b.js", "bb");
  write("static/chunks/lesson.js", "llll");
  write("static/chunks/lazy-three.js", "tttttttt");
  write("static/chunks/s.css", "@font-face{src:url(/_next/static/media/font.woff2)}@font-face{src:url(../media/KaTeX_Main-Regular.woff2) format(woff2)}");
  write("static/media/font.woff2", "ffff");
  write("static/media/KaTeX_Main-Regular.woff2", "kkkk");
  // a.js lazily imports the palette chunk; the palette imports nothing else.
  write("static/chunks/a.js", 'import("static/chunks/palette.js")');
  write("static/chunks/palette.js", "pp");
  write("server/app/learn.html", "redirect");
  write("server/app/learn.meta", JSON.stringify({ status: 307 }));
  return dir;
}

describe("offline manifest", () => {
  it("lists every page and asset, and only the core screens' assets as core", () => {
    const m = buildManifest(fakeBuild());
    expect(m.buildId).toBe("test123");
    expect(m.pages.map((p: { url: string }) => p.url)).toEqual(["/", "/learn/u1-d1-linear-review", "/practice"]);
    expect(m.assets).toHaveLength(8);
    expect(m.core.pages).toEqual(["/", "/practice"]);
    // From core HTML: a.js, b.js, s.css. Closure: palette.js (lazy import in a.js), both fonts from s.css
    // (absolute and relative url()). Never the lesson-only or three.js chunks; the /learn redirect is not a page.
    expect(m.core.assets).toEqual([
      "/_next/static/chunks/a.js",
      "/_next/static/chunks/b.js",
      "/_next/static/chunks/palette.js",
      "/_next/static/chunks/s.css",
      "/_next/static/media/KaTeX_Main-Regular.woff2",
      "/_next/static/media/font.woff2",
    ]);
    expect(m.totals.bytes).toBeGreaterThan(m.totals.coreBytes);
  });

  it("extracts absolute and relative static URLs from HTML and CSS", () => {
    const urls = referencedStaticUrls('<a href="/_next/static/x.js?v=1&amp;b=2"></a> url(/_next/static/media/f.woff2) url("../media/k.woff2") url(data:font/woff2;base64,AA)', "/_next/static/chunks/s.css");
    expect([...urls].sort()).toEqual(["/_next/static/media/f.woff2", "/_next/static/media/k.woff2", "/_next/static/x.js?v=1&b=2"]);
  });

  it("core routes include the offline fallback page", () => {
    expect(CORE_ROUTES).toContain("/offline");
  });
});
