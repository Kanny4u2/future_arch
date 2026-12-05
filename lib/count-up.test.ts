import { describe, expect, it } from "vitest";
import { COUNT_FRAMES, countSequence, countStep, formatCount } from "./count-up";

describe("countStep", () => {
  it("never goes below 1", () => {
    expect(countStep(4)).toBe(1);
    expect(countStep(0)).toBe(1);
  });
  it("spreads large numbers over ~45 frames", () => {
    expect(countStep(450)).toBe(10);
  });
});

describe("countSequence", () => {
  it("ends exactly on the target", () => {
    for (const to of [1, 4, 8, 20, 78, 450, 181349]) {
      const seq = countSequence(to);
      expect(seq.at(-1)).toBe(to);
    }
  });

  it("increases monotonically and never overshoots", () => {
    const seq = countSequence(181349);
    seq.forEach((v, i) => {
      expect(v).toBeLessThanOrEqual(181349);
      if (i) expect(v).toBeGreaterThan(seq[i - 1]);
    });
  });

  it("takes at most ~COUNT_FRAMES frames", () => {
    expect(countSequence(181349).length).toBeLessThanOrEqual(COUNT_FRAMES + 1);
    expect(countSequence(4)).toEqual([1, 2, 3, 4]);
  });
});

describe("formatCount", () => {
  it("adds thousands separators when asked", () => {
    expect(formatCount(181349, { comma: true })).toBe("181,349");
    expect(formatCount(181349)).toBe("181349");
  });
  it("appends the suffix", () => {
    expect(formatCount(20, { suffix: "%" })).toBe("20%");
    expect(formatCount(450, { suffix: "+" })).toBe("450+");
  });
});
