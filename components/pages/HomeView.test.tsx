import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "./HomeView";

describe("HomePage", () => {
  it("renders every section in page order", () => {
    const { container } = render(<HomePage />);
    const order = [...container.querySelectorAll(":scope > header, :scope > main > section, :scope > footer")].map(
      (el) => el.className.split(" ")[0],
    );
    expect(order).toEqual([
      "nav",
      "hero",
      "bp-theme",
      "who",
      "bp-sec",
      "wwd",
      "bp-sec",
      "figures",
      "bp-sec",
      "presence",
      "bp-sec",
      "bp-sec",
      "why",
      "bp-sec",
      "bp-sec",
      "closing",
      "footer",
    ]);
  });

  it("has exactly one h1", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
  });

  it("gives every image alt text", () => {
    const { container } = render(<HomePage />);
    const missing = [...container.querySelectorAll("img")].filter((img) => !img.hasAttribute("alt"));
    expect(missing).toHaveLength(0);
  });

  it("anchors the in-page links (#services, #projects) to real sections", () => {
    const { container } = render(<HomePage />);
    for (const id of ["services", "projects"]) expect(container.querySelector(`#${id}`)).not.toBeNull();
  });
});
