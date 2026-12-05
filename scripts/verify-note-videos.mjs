#!/usr/bin/env node
/**
 * Re-checks every video used in src/content/notes and writes
 * src/content/notes/videos.verified.json (the list the notes test trusts).
 *
 *   npm run notes:videos            # check all, write the list
 *   npm run notes:videos -- --dry   # check and report only
 *
 * A video passes when YouTube's oEmbed endpoint returns it with author
 * "The Organic Chemistry Tutor" and it actually starts playing (muted) inside a
 * youtube-nocookie.com embed served from a local page — so it is public,
 * embeddable and not members-only. Needs network access and Playwright's
 * Chromium (npx playwright install chromium).
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const notesDir = path.join(root, "src/content/notes");
const outFile = path.join(notesDir, "videos.verified.json");
const CHANNEL = "The Organic Chemistry Tutor";
const dry = process.argv.includes("--dry");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** youtubeId -> [{ note, title, seconds }] as written in the notes files. */
function usedVideos() {
  const used = new Map();
  for (const unit of readdirSync(notesDir, { withFileTypes: true })) {
    if (!unit.isDirectory()) continue;
    for (const name of readdirSync(path.join(notesDir, unit.name))) {
      if (!name.endsWith(".ts") || name.endsWith(".test.ts")) continue;
      const src = readFileSync(path.join(notesDir, unit.name, name), "utf8");
      const re = /youtubeId:\s*"([A-Za-z0-9_-]{11})",\s*title:\s*("(?:[^"\\]|\\.)*"),\s*seconds:\s*(\d+)/g;
      let m;
      while ((m = re.exec(src))) {
        const list = used.get(m[1]) ?? [];
        list.push({ note: name.slice(0, -3), title: JSON.parse(m[2]), seconds: Number(m[3]) });
        used.set(m[1], list);
      }
    }
  }
  return used;
}

async function oembed(id) {
  const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`);
  if (!r.ok) return { error: `oEmbed ${r.status}` };
  const j = await r.json();
  return { title: j.title, author: j.author_name };
}

async function playsEmbedded(page, id) {
  await page.evaluate((id) => {
    document.getElementById("probe")?.remove();
    const f = document.createElement("iframe");
    Object.assign(f, { id: "probe", width: "640", height: "360", referrerPolicy: "strict-origin-when-cross-origin", allow: "autoplay; encrypted-media" });
    f.src = `https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&mute=1`;
    document.body.prepend(f);
  }, id);
  let frame = null;
  for (let i = 0; i < 40 && !frame; i++) {
    await sleep(250);
    frame = page.frames().find((fr) => fr.url().includes(`/embed/${id}`));
  }
  if (!frame) return { error: "embed did not load" };
  for (let i = 0; i < 50; i++) {
    await sleep(400);
    const res = await frame
      .evaluate((i) => {
        const err = document.querySelector(".ytp-error")?.textContent?.trim();
        if (err) return { error: err.slice(0, 200) };
        const mp = document.querySelector("#movie_player");
        if (!mp || typeof mp.getPlayerState !== "function") return null;
        if (i === 3 || i === 15) {
          mp.mute();
          mp.playVideo();
        }
        if (mp.getPlayerState() === 1 && mp.getCurrentTime() > 0.2) return { playing: true, duration: mp.getDuration() };
        return null;
      }, i)
      .catch(() => null);
    if (res) return res;
  }
  return { error: "did not start playing in an embedded player" };
}

const used = usedVideos();
console.log(`checking ${used.size} videos used by the notes…`);
const server = http.createServer((_, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<!doctype html><title>video check</title><body></body>");
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const page = await browser.newPage();
await page.goto(`http://localhost:${server.address().port}/`);

const verified = {};
const problems = [];
const checkedAt = new Date().toISOString().slice(0, 10);
for (const [id, uses] of [...used.entries()].sort()) {
  const o = await oembed(id).catch((e) => ({ error: e.message }));
  let problem = o.error ?? (o.author !== CHANNEL ? `uploaded by ${o.author}` : /membership/i.test(o.title) ? "members-only" : null);
  let seconds = null;
  if (!problem) {
    const p = await playsEmbedded(page, id);
    if (p.error) problem = p.error;
    else seconds = Math.round(p.duration);
  }
  if (problem) {
    problems.push(`${id} (${uses.map((u) => u.note).join(", ")}): ${problem}`);
    continue;
  }
  // The player's reported length wobbles by about a second between loads, so a
  // note's value within 2 s is kept as the recorded length.
  const close = uses.every((u) => Math.abs(u.seconds - seconds) <= 2);
  verified[id] = { title: o.title, seconds: close ? uses[0].seconds : seconds, checkedAt };
  for (const u of uses) {
    if (u.title !== o.title) problems.push(`${u.note}: ${id} title is ${JSON.stringify(u.title)}, YouTube says ${JSON.stringify(o.title)}`);
    if (Math.abs(u.seconds - seconds) > 2) problems.push(`${u.note}: ${id} seconds is ${u.seconds}, the player says ${seconds}`);
  }
}
await browser.close();
server.close();

console.log(`${Object.keys(verified).length} of ${used.size} videos pass.`);
for (const p of problems) console.log(`  ! ${p}`);
if (!dry) {
  writeFileSync(outFile, `${JSON.stringify(verified, null, 2)}\n`);
  console.log(`wrote ${path.relative(root, outFile)}`);
}
process.exitCode = problems.length ? 1 : 0;
