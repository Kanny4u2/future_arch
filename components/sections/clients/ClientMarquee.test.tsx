import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CLIENTS } from "@/content/clients";
import ClientMarquee from "./ClientMarquee";

describe("ClientMarquee", () => {
  it("renders the list twice for a seamless loop", () => {
    const { container } = render(<ClientMarquee />);
    expect(container.querySelectorAll(".cli")).toHaveLength(CLIENTS.length * 2);
  });

  it("hides the duplicate set from screen readers", () => {
    const { container } = render(<ClientMarquee />);
    const items = [...container.querySelectorAll(".cli")];
    expect(items.slice(0, CLIENTS.length).every((a) => !a.hasAttribute("aria-hidden"))).toBe(true);
    expect(items.slice(CLIENTS.length).every((a) => a.getAttribute("aria-hidden") === "true")).toBe(true);
  });
});
