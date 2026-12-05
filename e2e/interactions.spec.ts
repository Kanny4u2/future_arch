import { expect, test } from "@playwright/test";

test.describe("interactions", () => {
  test("header turns solid on scroll", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("#nav");
    await expect(nav).not.toHaveClass(/scrolled/);
    await page.mouse.wheel(0, 500);
    await expect(nav).toHaveClass(/scrolled/);
  });

  test("language dropdown opens and closes", async ({ page, isMobile }) => {
    test.skip(isMobile, "language switch lives in the mobile menu");
    await page.goto("/");
    await page.click("#langBtn");
    await expect(page.locator("#langMenu")).toHaveClass(/open/);
    await expect(page.getByRole("menuitem", { name: "العربية" })).toBeVisible();
    await page.mouse.click(700, 500);
    await expect(page.locator("#langMenu")).not.toHaveClass(/open/);
  });

  test("mobile menu opens from the burger and closes after choosing a link", async ({ page, isMobile }) => {
    test.skip(!isMobile, "burger is only shown on small screens");
    await page.goto("/");
    await page.click("#burger");
    const menu = page.locator("#menu");
    await expect(menu).toHaveClass(/open/);
    await expect(menu.getByRole("link", { name: "Projects" })).toBeInViewport();
    await menu.getByRole("link", { name: "AI Solutions" }).click();
    await expect(menu).not.toHaveClass(/open/);
    await expect(page).toHaveURL(/#ai$/);
  });

  test("hero button jumps to the evidence section", async ({ page }) => {
    await page.goto("/");
    await page.locator(".hero .btn-primary").click();
    await expect(page).toHaveURL(/#evidence$/);
  });

  test("counters count up to their targets", async ({ page }) => {
    await page.goto("/");
    const kpis = page.locator(".aiser .dash-facts .kpi-num");
    await kpis.first().scrollIntoViewIfNeeded();
    await expect(kpis.first()).toHaveText("3");
    await expect(kpis.nth(1)).toHaveText("1");
  });

  test("scroll reveals content", async ({ page }) => {
    await page.goto("/");
    const statement = page.locator(".fp-statement");
    await expect(statement).not.toHaveClass(/\bin\b/);
    await statement.scrollIntoViewIfNeeded();
    await expect(statement).toHaveClass(/\bin\b/);
    await expect(statement).toHaveCSS("opacity", "1");
  });
});
