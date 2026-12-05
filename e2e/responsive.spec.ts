import { expect, test } from "@playwright/test";

const WIDTHS = [320, 375, 390, 768, 820, 1024, 1280, 1440, 1920];

test.describe("responsive layout", () => {
  test.skip(({ isMobile }) => isMobile, "runs once, resizing the desktop browser");

  for (const width of WIDTHS) {
    test(`page never scrolls sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const scrollX = await page.evaluate(() => {
        window.scrollTo(200, window.scrollY);
        return window.scrollX;
      });
      expect(scrollX).toBe(0);
    });
  }

  for (const width of WIDTHS.filter((w) => w > 320)) {
    test(`no content is clipped at the right edge at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      expect(await clippedElements(page)).toEqual([]);
    });
  }

  // Inherited from the live site: at 320px the footer "Company" and "Resources" columns are ~25px
  // too wide and get clipped. Kept to match the original; remove `fixme` once the footer grid is fixed.
  test.fixme("no content is clipped at the right edge at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto("/");
    expect(await clippedElements(page)).toEqual([]);
  });

  test("burger replaces the full menu at 1200px and below", async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto("/");
    await expect(page.locator("#burger")).toBeVisible();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator("#burger")).toBeHidden();
    await expect(page.locator("#menu").getByRole("link", { name: "Careers" })).toBeVisible();
  });
});

/** Elements (outside intentionally off-screen parts like the marquee and closed menu) that extend past the viewport. */
function clippedElements(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    return [...document.querySelectorAll("body *")]
      .filter((el) => !el.closest(".cmarquee, #menu, .lang-menu, #aiserSoon"))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.right > vw + 1 && getComputedStyle(el).position !== "fixed";
      })
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${el.className}`);
  });
}
