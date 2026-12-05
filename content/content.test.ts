import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CLIENTS } from "./clients";
import { MAP_FRAME, project, REGIONS } from "./regions";
import { GALLERY } from "./gallery";
import { FEATURED_PROJECT, PROJECT_CARDS, PROJECT_FILTERS } from "./projects";
import { CONTACT, FOOTER_COMPANY, FOOTER_RESOURCES, FOOTER_SERVICES, MAIN_NAV_LINKS, SOCIAL_LINKS } from "./site";
import { SERVICE_CATEGORIES } from "./what-we-do";

/** Guards against typos when content is edited: missing files, duplicates, malformed links. */

const publicFile = (url: string) => path.join(process.cwd(), "public", decodeURIComponent(url));
const unique = (values: string[]) => new Set(values).size === values.length;

describe("referenced files exist in public/", () => {
  const files = [
    ...SERVICE_CATEGORIES.map((c) => c.image.src),
    FEATURED_PROJECT.image.src,
    ...PROJECT_CARDS.map((p) => p.image.src),
    ...GALLERY.map((g) => g.src),
  ];
  it.each(files)("%s", (file) => {
    expect(fs.existsSync(publicFile(file)), `${file} is missing from public/`).toBe(true);
  });
});

describe("lists have unique keys (React keys and anchors)", () => {
  it.each([
    ["nav labels", MAIN_NAV_LINKS.map((l) => l.label)],
    ["region ids", REGIONS.map((r) => r.id)],
    ["project slugs", [FEATURED_PROJECT.slug, ...PROJECT_CARDS.map((p) => p.slug)]],
    ["project filters", PROJECT_FILTERS.map((f) => f.href)],
    ["client names", CLIENTS.map((c) => c.name)],
    ["footer services", FOOTER_SERVICES.map((l) => l.href)],
  ])("%s", (_, values) => {
    expect(unique(values)).toBe(true);
  });
});

describe("links are well formed", () => {
  const internal = [...MAIN_NAV_LINKS, ...FOOTER_COMPANY, ...FOOTER_SERVICES, ...FOOTER_RESOURCES, ...PROJECT_FILTERS];
  it.each(internal.map((l) => [l.label, l.href]))("%s -> %s", (_, href) => {
    expect(href).toMatch(/^(\/|#)/);
  });

  it.each(SOCIAL_LINKS.map((s) => [s.label, s.href]))("social %s uses https", (_, href) => {
    expect(new URL(href).protocol).toBe("https:");
  });

  it("phone numbers are international format", () => {
    for (const p of CONTACT.phones.map((x) => x.number)) {
      expect(p).toMatch(/^\+\d[\d ]+$/);
    }
  });

  it("email is valid", () => {
    expect(CONTACT.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
  });
});

describe("regions map", () => {
  it("has exactly one hub (arcs start there)", () => {
    expect(REGIONS.filter((r) => r.hub)).toHaveLength(1);
  });
  it.each(REGIONS.map((r) => [r.city, r]))("%s sits inside the map frame", (_, r) => {
    const { x, y } = project(r.lon, r.lat);
    expect(x).toBeGreaterThan(0);
    expect(x).toBeLessThan(MAP_FRAME.width);
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(MAP_FRAME.height);
  });
  it("map artwork matches the frame size", () => {
    const svg = fs.readFileSync(path.join(process.cwd(), "public/images/world-dots.svg"), "utf8");
    expect(svg).toContain(`viewBox="0 0 ${MAP_FRAME.width} ${MAP_FRAME.height}"`);
  });
});
