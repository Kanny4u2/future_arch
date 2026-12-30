"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SITE_SECTIONS, type SiteSections } from "@/content/site-sections";
import { cx, reveal } from "@/lib/classnames";

const SiteContext = createContext<SiteSections>(SITE_SECTIONS);

export function SiteContentProvider({ value, children }: { value: SiteSections; children: ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

type Groups = { [G in keyof SiteSections]: keyof SiteSections[G] & string };

export function SiteText<G extends keyof SiteSections>({ group, name }: { group: G; name: Groups[G] }) {
  const value = (useSite()[group] as Record<string, unknown>)[name];
  return <>{typeof value === "string" ? value : ""}</>;
}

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
