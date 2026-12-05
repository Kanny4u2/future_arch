import type { Page } from "@playwright/test";

/** Scroll through the whole page so lazy images load and scroll-triggered effects fire. */
export async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

/** Freeze the page for screenshots: show all reveal content, stop motion, hide live iframes. */
export async function settleForScreenshot(page: Page) {
  await page.addStyleTag({
    content: `*,*::before,*::after{animation:none!important;transition:none!important}
              iframe{visibility:hidden!important}`,
  });
  await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in")));
  await page.evaluate(() => document.fonts.ready);
}
