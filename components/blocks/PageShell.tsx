import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getSiteSettings } from "@/lib/wp";

/** Header, main and footer around a page. `current` highlights the matching menu link. */
export default async function PageShell({ current, children }: { current: string; children: ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <>
      <SiteHeader current={current} />
      <main id="main" className="bp-page">
        {children}
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
