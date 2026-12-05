import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CONTACT, SOCIAL_LINKS } from "@/content/site";
import SiteFooter from "./SiteFooter";

describe("SiteFooter", () => {
  it("links every phone number with a dialable tel: href", () => {
    render(<SiteFooter />);
    for (const p of CONTACT.phones) {
      const link = screen.getByText(p.number).closest("a")!;
      expect(link.getAttribute("href")).toBe(`tel:${p.number.replace(/\s/g, "")}`);
    }
  });

  it("opens social profiles in a new tab", () => {
    render(<SiteFooter />);
    for (const s of SOCIAL_LINKS) {
      const link = screen.getByRole("link", { name: s.label });
      expect(link).toHaveAttribute("href", s.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener");
    }
  });

  it("shows the office address in the bottom bar", () => {
    render(<SiteFooter />);
    expect(screen.getByText(CONTACT.address)).toBeInTheDocument();
  });
});
