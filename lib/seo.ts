import type { Metadata } from "next";
import { getPageSections } from "@/lib/wp";
import type { SiteSections } from "@/content/site-sections";

/** A page's title and description for search engines and browser tabs, edited under Site-wide → Search engines. */
export async function pageMetadata(page: keyof SiteSections["seo"]): Promise<Metadata> {
  const { seo } = await getPageSections("site");
  const entry = seo[page];
  return entry ? { title: entry.title, description: entry.description } : {};
}
