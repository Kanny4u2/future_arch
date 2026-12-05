import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** Keeps type consistent: sizes and weights must come from the tokens in base.css, never raw numbers. */

const dir = __dirname;
const sheets = fs.readdirSync(dir).filter((f) => f.endsWith(".css") && f !== "base.css");

/** Class names built at runtime (so a text search won't find them) must still have CSS. */
describe("runtime-built classes have styles", () => {
  const typography = fs.readFileSync(path.join(dir, "typography.css"), "utf8");
  const ui = fs.readFileSync(path.join(dir, "ui.css"), "utf8");
  it.each([
    ...["display", "section", "sub"].map((s) => `heading-${s}`), // <SectionHeading size>
    ...["lead", "body", "small"].map((s) => `text-${s}`), // <SectionHeading descriptionSize>
  ])(".%s in typography.css", (cls) => {
    // its own rule, e.g. ".heading-display {" (a mention inside another selector doesn't count)
    expect(typography).toMatch(new RegExp(`(^|\\n)\\.${cls}\\s*\\{`));
  });
  it.each([1, 2, 3, 4, 5])(".reveal.d%i in ui.css (reveal(delay))", (d) => {
    expect(ui).toContain(`.reveal.d${d}`);
  });
});

describe.each(sheets)("%s", (file) => {
  const css = fs.readFileSync(path.join(dir, file), "utf8");

  it.each(["font-size", "font-weight"])("uses tokens for %s", (prop) => {
    const raw = [...css.matchAll(new RegExp(`${prop}:\\s*([^;]+);`, "g"))]
      .map((m) => m[1].trim())
      // a value passes if it is built on a token, e.g. var(--fs-sm) or min(var(--fs-display), 9vh)
      .filter((v) => !/var\(--(fs|fw)-/.test(v) && v !== "inherit");
    expect(raw, `raw ${prop} values in ${file}; use a --fs-* / --fw-* token`).toEqual([]);
  });
});
