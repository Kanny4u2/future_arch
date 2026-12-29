import { describe, expect, it } from "vitest";
import { mergeContent } from "./merge-content";
import { HOME_SECTIONS } from "@/content/home-sections";

const defaults = {
  title: "Default title",
  count: 3,
  link: { label: "Go", href: "/a" },
  items: [
    { title: "One", text: "First", image: "/one.webp" },
    { title: "Two", text: "Second", image: "/two.webp" },
  ],
};

describe("mergeContent", () => {
  it("returns the defaults when nothing is edited", () => {
    expect(mergeContent(defaults, undefined)).toEqual(defaults);
    expect(mergeContent(defaults, {})).toEqual(defaults);
  });

  it("uses edited text but never blanks a field", () => {
    const out = mergeContent(defaults, { title: "New title", link: { label: "   " } });
    expect(out.title).toBe("New title");
    expect(out.link).toEqual({ label: "Go", href: "/a" });
  });

  it("takes numbers, including numeric text from a form", () => {
    expect(mergeContent(defaults, { count: "7" }).count).toBe(7);
    expect(mergeContent(defaults, { count: "abc" }).count).toBe(3);
  });

  it("replaces a list, keeping default fields the edit leaves out", () => {
    const out = mergeContent(defaults, { items: [{ title: "Edited" }] });
    expect(out.items).toEqual([{ title: "Edited", text: "First", image: "/one.webp" }]);
  });

  it("does not copy another row's text into a newly added row", () => {
    const out = mergeContent(defaults, {
      items: [{ title: "A" }, { title: "B" }, { title: "C" }],
    });
    expect(out.items[2]).toEqual({ title: "C", text: "", image: "" });
  });

  it("keeps the default list when the edited list is empty", () => {
    expect(mergeContent(defaults, { items: [] }).items).toEqual(defaults.items);
  });

  it("ignores keys and types the defaults do not know", () => {
    const out = mergeContent(defaults, { extra: "x", title: 42, link: "nope" });
    expect(out).toEqual(defaults);
  });

  it("merges a WordPress edit into the real homepage content", () => {
    const out = mergeContent(HOME_SECTIONS, { pillars: { title: "Edited pillars" }, goals: { items: [{ n: "6" }] } });
    expect(out.pillars.title).toBe("Edited pillars");
    expect(out.pillars.items).toHaveLength(HOME_SECTIONS.pillars.items.length);
    expect(out.goals.items).toEqual([{ n: 6, text: HOME_SECTIONS.goals.items[0].text }]);
  });
});
