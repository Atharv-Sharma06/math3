import { expect, test, type Page } from "@playwright/test";

/**
 * Real offline behavior: the service worker saves the core screens on first
 * visit; with the network cut, those screens, practice (generated on-device)
 * and saved progress keep working; unsaved pages show the offline page; and
 * "Download the whole course" makes every lesson and lab tool available.
 */

test.describe.configure({ mode: "serial" });
test.skip(({ browserName }) => browserName !== "chromium", "service-worker offline emulation is verified in Chromium");

async function waitForOfflineReady(page: Page) {
  // Controlled by the worker…
  await page.waitForFunction(() => !!navigator.serviceWorker?.controller, null, { timeout: 30_000 });
  // …and the core screens saved.
  await expect
    .poll(
      () =>
        page.evaluate(
          () =>
            new Promise<boolean>((resolve) => {
              const sw = navigator.serviceWorker.controller;
              if (!sw) return resolve(false);
              const ch = new MessageChannel();
              ch.port1.onmessage = (e) => resolve(!!e.data?.status?.coreReady);
              sw.postMessage({ type: "status" }, [ch.port2]);
              setTimeout(() => resolve(false), 3000);
            }),
        ),
      { timeout: 60_000, intervals: [500, 1000, 2000] },
    )
    .toBe(true);
}

test("core screens, practice and progress work offline; unsaved pages fall back; full download covers lessons and lab tools", async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "one viewport is enough for the offline flow");
  test.setTimeout(240_000);

  await page.goto("/", { waitUntil: "networkidle" });
  await waitForOfflineReady(page);

  // ---- Go offline -------------------------------------------------------
  await context.setOffline(true);

  // A core screen loads from the saved copy (full navigation, not a soft one).
  await page.goto("/practice?template=u1.inverse-algebraic.linear&difficulty=2");
  await expect(page.getByRole("textbox", { name: /your answer/i })).toBeVisible();
  // Visible badge, and an announced message that the saved screens keep working.
  await expect(page.getByText("Offline", { exact: true })).toBeVisible();
  await expect(page.getByText(/You're offline\. Saved screens, practice/)).toBeAttached();

  // Practice is generated on the device, and answers are graded and saved offline.
  await page.getByRole("textbox", { name: /your answer/i }).fill("x");
  await page.getByRole("button", { name: /check answer/i }).click();
  await expect(page.getByText(/not quite|correct/i).first()).toBeVisible();
  await page.waitForTimeout(400);

  // Reloading while offline still works and the progress is still there.
  await page.goto("/mistakes");
  await expect(page.getByRole("region", { name: "Mistakes" }).getByRole("button", { name: /finding inverses algebraically/i })).toBeVisible();

  // Client-side navigation while offline (the router falls back to a full load served from cache).
  await page.goto("/");
  await page.getByRole("link", { name: "Flashcards" }).first().click();
  await expect(page).toHaveURL(/\/flashcards/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // A lesson that was never opened isn't saved yet → friendly offline page.
  await page.goto("/learn/u3-d5-compound-interest");
  await expect(page.getByRole("heading", { name: /isn't saved for offline use yet/i })).toBeVisible();

  // ---- Back online: download the whole course ----------------------------
  await context.setOffline(false);
  // The offline page reloads itself when the connection returns; let that finish
  // first, or it can interrupt the next navigation.
  await expect(page.getByRole("heading", { name: /isn't saved for offline use yet/i })).toBeHidden({ timeout: 15_000 });
  await page.waitForLoadState("networkidle");
  await page.goto("/settings");
  await page.getByRole("button", { name: /^download$/i }).click();
  await expect(page.getByText(/the whole course is saved on this device/i)).toBeVisible({ timeout: 180_000 });

  // ---- Offline again: lessons and lazily loaded lab tools now work --------
  await context.setOffline(true);
  await page.goto("/learn/u3-d5-compound-interest");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/compound interest/i);
  await page.goto("/lab/unit-circle");
  await expect(page.getByText(/terminal point/i).first()).toBeVisible({ timeout: 15_000 });

  await context.setOffline(false);
});
