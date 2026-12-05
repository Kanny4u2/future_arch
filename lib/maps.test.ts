import { describe, expect, it } from "vitest";
import { telHref } from "./maps";

describe("telHref", () => {
  it("strips spaces and punctuation, keeping the leading +", () => {
    expect(telHref("+44 74403 26461")).toBe("tel:+447440326461");
    expect(telHref("+1 (416) 555-0100")).toBe("tel:+14165550100");
  });
});
