import { expect, test, type Page } from "@playwright/test";
import { stubYouTube } from "./helpers";

// Lesson pages show a video thumbnail; keep the tests off YouTube.
test.beforeEach(async ({ page }) => {
  await stubYouTube(page);
});

const ROUTES = [
  "/",
  "/curriculum",
  "/learn/u1-d4-transformations",
  "/learn/u7-d2-unit-circle",
  "/practice",
  "/exams",
  "/achievements",
  "/diagnostic",
  "/flashcards",
  "/formulas",
  "/map",
  "/lab",
  "/lab/unit-circle",
  "/lab/polynomial-explorer",
  "/mistakes",
  "/planner",
  "/settings",
  "/sources",
];

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  return errors;
}

/** Elements that stick out past the viewport (deepest first) — for debugging overflow. */
function widestOffenders(): string[] {
  const vw = document.documentElement.clientWidth;
  const out: { d: number; s: string }[] = [];
  for (const el of Array.from(document.querySelectorAll("body *"))) {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 && r.width > 0) {
      let depth = 0;
      for (let p = el.parentElement; p; p = p.parentElement) depth++;
      const cls = (el.getAttribute("class") ?? "").split(/\s+/).slice(0, 6).join(".");
      out.push({ d: depth, s: `${el.tagName.toLowerCase()}${cls ? "." + cls : ""} right=${Math.round(r.right)} w=${Math.round(r.width)}` });
    }
  }
  return out.sort((a, b) => b.d - a.d).slice(0, 8).map((x) => x.s);
}

for (const route of ROUTES) {
  test(`renders ${route} without errors or horizontal overflow`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator("main")).toBeVisible();
    // Let hydration from IndexedDB settle.
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const culprits = overflow > 1 ? await page.evaluate(widestOffenders) : [];
    expect(overflow, `horizontal overflow of ${overflow}px — widest offenders:\n${culprits.join("\n")}`).toBeLessThanOrEqual(1);
    const relevant = errors.filter((e) => !/favicon|Download the React DevTools/i.test(e));
    expect(relevant, relevant.join("\n")).toEqual([]);
  });
}

test("theme switching persists across reload", async ({ page }) => {
  await page.goto("/settings");
  await page.getByRole("radio", { name: /^dark$/i }).first().click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("radio", { name: /^light$/i }).first().click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("command palette opens with keyboard and navigates", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard shortcut is desktop-only");
  await page.goto("/");
  await page.keyboard.press(process.platform === "darwin" ? "Meta+K" : "Control+K");
  const input = page.getByPlaceholder(/search/i);
  await expect(input).toBeVisible();
  await input.fill("unit circle");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/unit-circle/);
});

test("a practice answer is recorded and persists after refresh", async ({ page }) => {
  // A fixed expression template so the typed "x" is a readable (but wrong) answer.
  await page.goto("/practice?template=u1.inverse-algebraic.linear&difficulty=2");
  const box = page.getByRole("textbox", { name: /your answer/i });
  await expect(box).toBeVisible();
  await box.fill("x");
  await page.getByRole("button", { name: /check answer/i }).click();
  await expect(page.getByText(/correct|not quite/i).first()).toBeVisible();
  await page.waitForTimeout(600); // debounced IndexedDB write
  await page.goto("/mistakes");
  await page.reload();
  // The wrong answer "x" should now be in the mistake notebook, still open after the reload.
  await expect(page.getByRole("radio", { name: /open \(1\)/i })).toBeVisible();
  await expect(page.getByRole("region", { name: "Mistakes" }).getByRole("button", { name: /finding inverses algebraically/i })).toBeVisible();
});
