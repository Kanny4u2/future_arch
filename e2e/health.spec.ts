import { expect, test } from "@playwright/test";
import { scrollThrough } from "./helpers";

test.describe("page health", () => {
  test("loads with the right title and no console errors or failed requests", async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
    page.on("response", (r) => {
      const url = new URL(r.url());
      if (url.host.startsWith("localhost") && r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
    });

    await page.goto("/");
    await expect(page).toHaveTitle("FutureARCH — Climate-resilient housing, delivered");
    await scrollThrough(page);
    expect(problems).toEqual([]);
  });

  test("every image loads", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    const broken = await page.$$eval("img", (imgs) =>
      imgs
        .map((img) => img as HTMLImageElement)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src),
    );
    expect(broken).toEqual([]);
  });

  test("local downloads and assets are served", async ({ page, request }) => {
    await page.goto("/");
    for (const path of ["/favicon.ico", "/apple-touch-icon.png"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });
});
