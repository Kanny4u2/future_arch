"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SITE_SECTIONS, type SiteSections } from "@/content/site-sections";
import { cx, reveal } from "@/lib/classnames";

/**
 * Site-wide content (header, footer, floating buttons, contact form, shared labels) for every component on the page.
 * app/layout.tsx loads it once (built-in content with WordPress edits laid over it) and provides it here;
 * without a provider (tests, previews) components get the built-in content.
 */
const SiteContext = createContext<SiteSections>(SITE_SECTIONS);

export function SiteContentProvider({ value, children }: { value: SiteSections; children: ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

type Groups = { [G in keyof SiteSections]: keyof SiteSections[G] & string };

/**
 * One site-wide text, for server-rendered parts of the page: <SiteText group="footer" name="contactTitle" />.
 * Only text fields; lists (menu, footer columns, topics) are read with useSite() in their own components.
 */
export function SiteText<G extends keyof SiteSections>({ group, name }: { group: G; name: Groups[G] }) {
  const value = (useSite()[group] as Record<string, unknown>)[name];
  return <>{typeof value === "string" ? value : ""}</>;
}

/** The footer's link columns, from the site-wide content. */
export function FooterColumns() {
  const { footer } = useSite();
  return (
    <>
      {footer.columns.map((c, i) => (
        <nav key={c.title + i} className={cx("foot-col", reveal(i + 1))} aria-label={c.title}>
          <h5>{c.title}</h5>
          {c.links.map((l, j) => (
            <a key={l.href + j} className="fl" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      ))}
    </>
  );
}
