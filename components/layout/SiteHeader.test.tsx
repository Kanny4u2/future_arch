import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MAIN_NAV_LINKS } from "@/content/site";
import SiteHeader from "./SiteHeader";

describe("SiteHeader", () => {
  it("renders every main nav link, with Home marked active", () => {
    render(<SiteHeader />);
    const menu = document.getElementById("menu")!;
    for (const link of MAIN_NAV_LINKS) {
      expect(menu.querySelector(`a[href="${link.href}"]`)).toHaveTextContent(link.label);
    }
    expect(menu.querySelector("a.active")).toHaveTextContent("Home");
  });

  it("turns solid after scrolling past 60px", () => {
    render(<SiteHeader />);
    const header = document.getElementById("nav")!;
    expect(header).not.toHaveClass("scrolled");
    act(() => {
      window.scrollY = 200;
      fireEvent.scroll(window);
    });
    expect(header).toHaveClass("scrolled");
    act(() => {
      window.scrollY = 0;
      fireEvent.scroll(window);
    });
    expect(header).not.toHaveClass("scrolled");
  });

  it("burger opens the mobile menu and choosing a link closes it", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);
    const burger = screen.getByRole("button", { name: "Menu" });
    const menu = document.getElementById("menu")!;

    await user.click(burger);
    expect(menu).toHaveClass("open");
    expect(burger).toHaveClass("open");

    await user.click(screen.getByRole("link", { name: "Our Work" }));
    expect(menu).not.toHaveClass("open");
    expect(burger).not.toHaveClass("open");
  });

  it("language dropdown toggles and closes on an outside click", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);
    const button = screen.getByRole("button", { name: /ENG/ });
    const dropdown = screen.getByRole("menu");

    await user.click(button);
    expect(dropdown).toHaveClass("open");
    expect(button).toHaveAttribute("aria-expanded", "true");

    await user.click(document.body);
    expect(dropdown).not.toHaveClass("open");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
