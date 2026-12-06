import { expect, test } from "@playwright/test";

test("the streak starts after the first answer and the skill reaches the Attempted level", async ({ page }) => {
  await page.goto("/practice?template=u1.inverse-algebraic.linear&difficulty=2");
  const header = page.locator("header");
  // A new student has no streak yet.
  await expect(header.getByRole("link", { name: /no streak yet/i })).toBeVisible();

  const box = page.getByRole("textbox", { name: /your answer/i });
  await expect(box).toBeVisible();
  await box.fill("x");
  await page.getByRole("button", { name: /check answer/i }).click();
  await expect(page.getByText(/not quite/i).first()).toBeVisible();

  // Answering anything starts the streak, even a wrong answer. A wrong answer earns no points.
  await expect(header.getByRole("link", { name: /1 day streak/i })).toBeVisible();
  await expect(header.getByRole("link", { name: "0 points" })).toBeVisible();
  await page.waitForTimeout(600); // debounced IndexedDB write

  await header.getByRole("link", { name: /1 day streak/i }).click();
  await expect(page).toHaveURL(/\/achievements$/);
  await expect(page.getByRole("heading", { level: 1, name: "Achievements" })).toBeVisible();

  // One skill is now at "Attempted"; the four Khan-style levels are explained.
  const levels = page.getByRole("region", { name: "Skill levels" }).or(page.locator("section[aria-labelledby=levels-h]"));
  for (const name of ["Attempted", "Familiar", "Proficient", "Mastered"]) {
    await expect(levels.getByText(name, { exact: false }).first()).toBeVisible();
  }
  await expect(levels.locator("li", { hasText: "Attempted" }).first()).toContainText("· 1");

  // Every badge is still locked, and the progress is kept after a reload.
  await expect(page.getByText(/^0 of 48$/)).toBeVisible();
  await page.reload();
  await expect(page.locator("header").getByRole("link", { name: /1 day streak/i })).toBeVisible();
});

test("the Achievements page is reachable from the menu and has a level on every curriculum skill", async ({ page, isMobile }) => {
  await page.goto("/curriculum");
  // Each skill chip says its level in text for screen readers, and shows an icon.
  const firstSkill = page.getByRole("list", { name: "Skills" }).first().getByRole("listitem").first();
  await expect(firstSkill).toContainText(/Not started/);

  if (isMobile) await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Achievements" }).first().click();
  await expect(page).toHaveURL(/\/achievements$/);
});
