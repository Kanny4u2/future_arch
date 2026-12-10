import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import { FINANCE_CATEGORY, SERVICE_CATEGORIES } from "@/content/what-we-do";

export const metadata: Metadata = {
  title: "Our Work — FutureARCH",
  description: "Five themes where FutureARCH connects research, policy and practice.",
};

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function WorkPage() {
  return (
    <>
      <SiteHeader current="/work" />
      <main>
        <section className="work-hero on-dark">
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
            {SERVICE_CATEGORIES.map((c, i) => (
              <article key={c.title} className={cx("work-card", reveal(i % 3))}>
                <div className="work-photo">
                  <img src={c.image.src} alt={c.image.alt} loading="lazy" width="1600" height="1000" />
                  <span className="work-num">{pad(i)}</span>
                </div>
                <div className="work-body">
                  <span className="cat-ic">{CATEGORY_ICONS[c.icon]}</span>
                  <h2 className="heading-card">{c.title}</h2>
                  <ul className="work-list">
                    {c.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <a className="txtlink work-link" href="/themes.html">
                    <WithArrow>{c.link}</WithArrow>
                  </a>
                </div>
              </article>
            ))}
            <article className={cx("work-card work-finance on-dark", reveal(1))}>
              <div className="work-body">
                <span className="work-num">{pad(SERVICE_CATEGORIES.length)}</span>
                <span className="cat-ic">{CATEGORY_ICONS.finance}</span>
                <h2 className="heading-card">{FINANCE_CATEGORY.title}</h2>
                <ul className="work-list">
                  {FINANCE_CATEGORY.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="btn btn-outline light btn-sm" href={FINANCE_CATEGORY.cta.href}>
                  <WithArrow>{FINANCE_CATEGORY.cta.label}</WithArrow>
                </a>
              </div>
            </article>
          </div>
        </section>
        <Closing />
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </>
  );
}
