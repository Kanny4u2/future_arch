import { chromium } from "playwright";
const b = await chromium.launch({ executablePath: process.env.HOME + "/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome" });
for (const [w, n] of [[1440, "d"], [390, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.evaluate(() => { document.querySelectorAll(".reveal").forEach(e => e.classList.add("in")); document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager"); document.querySelectorAll(".nav, .skip-link, [class*=float]").forEach(e => e.style.display = "none"); });
  await p.locator("#projects").scrollIntoViewIfNeeded(); await p.waitForTimeout(3000);
  await p.locator("#projects").screenshot({ path: "/tmp/claude-1000/-home-sultan-Desktop-futurearch-brand-clone-futurearch-next/275794a8-ed14-454b-b622-d81af0fca747/scratchpad/eng-" + n + ".png" });
  await p.close();
}
await b.close();
