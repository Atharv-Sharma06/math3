import { expect, test } from "@playwright/test";
import { stubYouTube } from "./helpers";

test.beforeEach(async ({ page }) => {
  await stubYouTube(page);
});

for (const route of ["/notes", "/notes/f-numbers", "/notes/u2-d3-graphing-polynomials", "/notes/u7-d2-unit-circle"]) {
  test(`renders ${route} without errors or horizontal overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const ids = await page.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id));
    expect(ids.filter((id, i) => ids.indexOf(id) !== i), "duplicate ids").toEqual([]);
    expect(errors.filter((e) => !/favicon|DevTools/i.test(e))).toEqual([]);
  });
}

test("a notes page has every part, and the video loads only on press", async ({ page }) => {
  await page.goto("/notes/u7-d2-unit-circle", { waitUntil: "networkidle" });
  const article = page.locator("article");
  for (const name of ["Videos", "Every equation on this page", "Summary review table"]) {
    await expect(article.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  // Every equation card says what its symbols mean.
  expect(await article.locator("figure:has(dl)").count()).toBeGreaterThan(3);

  // No YouTube player until the student presses play; then a privacy-enhanced embed.
  await expect(article.locator("iframe")).toHaveCount(0);
  await article.getByRole("button", { name: /^Play video:/ }).first().click();
  const frame = article.locator("iframe").first();
  await expect(frame).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}\?/);

  // A "try it" answer stays hidden until asked for.
  const tryIt = article.locator('section[aria-label="Try it"]').first();
  const answer = tryIt.locator("strong", { hasText: "Answer:" });
  await expect(answer).toBeHidden();
  await tryIt.getByRole("button", { name: "Show answer" }).click();
  await expect(answer).toBeVisible();
});

test("a lesson links to its notes and video", async ({ page }) => {
  await page.goto("/learn/u1-d1-linear-review", { waitUntil: "networkidle" });
  const start = page.getByRole("region", { name: /Start here/ });
  await expect(start).toBeVisible();
  await expect(start.getByRole("button", { name: /^Play video:/ })).toBeVisible();
  await start.getByRole("link", { name: /Read the notes from scratch/ }).click();
  await expect(page).toHaveURL(/\/notes\/u1-d1-linear-review$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("the notes index lists the foundations and every unit", async ({ page }) => {
  await page.goto("/notes", { waitUntil: "networkidle" });
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: /Numbers and the Number Line/ }).first()).toBeVisible();
  await expect(main.getByRole("link", { name: /Unit Circle/ }).first()).toBeVisible();
  await main.getByRole("link", { name: /Numbers and the Number Line/ }).first().click();
  await expect(page).toHaveURL(/\/notes\/f-numbers$/);
});
