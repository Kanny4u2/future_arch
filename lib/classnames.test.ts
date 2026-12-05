import { describe, expect, it } from "vitest";
import { cx, reveal } from "./classnames";

describe("cx", () => {
  it("joins truthy class names", () => {
    expect(cx("nav", false, "scrolled", undefined, null, "")).toBe("nav scrolled");
  });
});

describe("reveal", () => {
  it("has no delay class for 0", () => expect(reveal()).toBe("reveal"));
  it("adds the stagger class", () => expect(reveal(3)).toBe("reveal d3"));
});
