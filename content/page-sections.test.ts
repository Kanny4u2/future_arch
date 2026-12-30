import { describe, expect, it } from "vitest";
import { PAGE_SECTIONS, type PillarPage } from "./page-sections";
import { PILLARS } from "./focus";
import { HOME_SECTIONS } from "./home-sections";
import { mergeContent } from "@/lib/merge-content";

describe("PAGE_SECTIONS", () => {
  it("has an editable entry for every pillar page", () => {
    for (const p of PILLARS) {
      const entry = PAGE_SECTIONS.pillar[p.slug] as PillarPage;
      expect(entry?.name).toBe(p.name);
      expect(entry.priorities.length).toBeGreaterThan(0);
    }
  });

  it("gives every page only sections at the top level (one editor tab each)", () => {
    for (const [page, sections] of Object.entries({ ...PAGE_SECTIONS, home: HOME_SECTIONS })) {
      for (const [key, value] of Object.entries(sections)) {
        expect(typeof value === "object" && value !== null && !Array.isArray(value), `${page}.${key}`).toBe(true);
      }
    }
  });

  it("keeps the Our Approach cycle at six stages", () => {
    expect(PAGE_SECTIONS["our-approach"].cycle.stages).toHaveLength(6);
  });

  it("lets an edit change one pillar page without touching the others", () => {
    const out = mergeContent(PAGE_SECTIONS.pillar, { "housing-finance": { title: "Edited" } });
    expect((out["housing-finance"] as PillarPage).title).toBe("Edited");
    expect(out.governance).toEqual(PAGE_SECTIONS.pillar.governance);
  });
});
