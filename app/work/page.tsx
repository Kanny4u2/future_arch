import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import { getHome, getSiteSettings, getThemes } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Our Work — FutureARCH",
  description: "Five themes where FutureARCH connects research, policy and practice.",
};

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default async function WorkPage() {
  const [themes, home, settings] = await Promise.all([getThemes(), getHome(), getSiteSettings()]);
  return (
    <>
      <SiteHeader current="/work" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg" src="/images/site/red-steel-frame-wide-view.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {"Our "}
                  <span className="accent">work</span>
                </>
              }
              description="Five themes where research, policy and practice meet, from climate-resilient housing to the finance that makes it affordable."
            />
          </div>
        </section>

        <section className="work">
          <div className="container work-grid">
            {themes.map((t, i) =>
              t.dark ? (
                <article key={t.title} id={t.anchor} className={cx("work-card work-finance on-dark", reveal(i % 3))}>
                  <div className="work-photo">
                    <img src="/images/site/plot-3-house-for-sale.webp" alt="A finished family home" loading="lazy" width="1600" height="1200" />
                  </div>
                  <div className="work-body">
                    <span className="work-num">{pad(i)}</span>
                    <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
                    <h2 className="heading-card">{t.title}</h2>
                    <ul className="work-list">
                      {t.focusAreas.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ) : (
                <article key={t.title} id={t.anchor} className={cx("work-card", reveal(i % 3))}>
                  {t.image && (
                    <div className="work-photo">
                      <img src={t.image.src} alt={t.image.alt} loading="lazy" width="1600" height="1000" />
                      <span className="work-num">{pad(i)}</span>
                    </div>
                  )}
                  <div className="work-body">
                    {!t.image && <span className="work-num">{pad(i)}</span>}
                    <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
                    <h2 className="heading-card">{t.title}</h2>
                    <ul className="work-list">
                      {t.focusAreas.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>
        <Closing content={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
