import { expect, test } from "@playwright/test";
import { scrollThrough, settleForScreenshot } from "./helpers";

/**
 * Screenshot regression tests. The stored images were captured after the clone was verified
 * against the live site. If a change is intentional, refresh them with `npm run test:e2e:update`.
 */
test.describe("visual regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    await settleForScreenshot(page);
  });

  const masks = (page: import("@playwright/test").Page) => [page.locator(".cmarquee")];
  // The fixed header (and the mobile menu inside it) floats over whatever section is on screen, at a
  // position that depends on scroll. Section-only shots hide it; the full-page and first-screen shots cover the header.
  const NO_HEADER = "#nav{visibility:hidden!important}";

  test("full page", async ({ page }) => {
    await expect(page).toHaveScreenshot("home-full.png", { fullPage: true, mask: masks(page) });
  });

  test("first screen", async ({ page }) => {
    await expect(page).toHaveScreenshot("home-above-fold.png");
  });

  test("where we work", async ({ page }) => {
    await page.addStyleTag({ content: NO_HEADER });
    await expect(page.locator(".presence")).toHaveScreenshot("presence.png");
  });

  test("footer", async ({ page }) => {
    await page.addStyleTag({ content: NO_HEADER });
    await expect(page.locator("footer")).toHaveScreenshot("footer.png");
  });
});
