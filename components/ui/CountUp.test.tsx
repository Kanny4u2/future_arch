import { act, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { intersect } from "@/tests/setup";
import CountUp from "./CountUp";

describe("CountUp", () => {
  it("shows 0 until it scrolls into view", () => {
    const { container } = render(<CountUp className="mval" as="div" to={450} suffix="+" />);
    const el = container.firstElementChild!;
    expect(el.tagName).toBe("DIV");
    expect(el).toHaveTextContent("0");
    expect(el).toHaveAttribute("data-to", "450");
  });

  it("counts up to the formatted target once visible", async () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame"] });
    const { container } = render(<CountUp className="kpi-num" to={181349} comma />);
    const el = container.firstElementChild!;

    act(() => intersect(el));
    expect(el.textContent).not.toBe("0"); // first frame already rendered
    await act(async () => vi.advanceTimersByTime(2000));
    expect(el).toHaveTextContent("181,349");
    vi.useRealTimers();
  });

  it("appends the suffix", async () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame"] });
    const { container } = render(<CountUp className="kpi-num" to={20} suffix="%" />);
    act(() => intersect(container.firstElementChild!));
    await act(async () => vi.advanceTimersByTime(2000));
    expect(container.firstElementChild).toHaveTextContent("20%");
    vi.useRealTimers();
  });
});
