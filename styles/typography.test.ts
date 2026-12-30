import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const dir = __dirname;
const sheets = fs.readdirSync(dir).filter((f) => f.endsWith(".css") && f !== "base.css");

describe("runtime-built classes have styles", () => {
  const typography = fs.readFileSync(path.join(dir, "typography.css"), "utf8");
  const ui = fs.readFileSync(path.join(dir, "ui.css"), "utf8");
  it.each([
    ...["display", "section", "sub"].map((s) => `heading-${s}`),
    ...["lead", "body", "small"].map((s) => `text-${s}`),
  ])(".%s in typography.css", (cls) => {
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
      .filter((v) => !/var\(--(fs|fw)-/.test(v) && v !== "inherit");
    expect(raw, `raw ${prop} values in ${file}; use a --fs-* / --fw-* token`).toEqual([]);
  });
});
