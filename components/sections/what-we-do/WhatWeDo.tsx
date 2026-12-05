import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FINANCE_CATEGORY, SERVICE_CATEGORIES } from "@/content/what-we-do";
import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import CategoryCard from "./CategoryCard";

export default function WhatWeDo() {
  return (
    <section className="wwd" id="services">
      <div className="container">
        <div className="wwd-top">
          <div className="wwd-intro">
            <SectionHeading
              align="center"
              title={
                <>
                  Six themes, <span className="accent">one urban agenda.</span>
                </>
              }
              description="No single organisation can solve the housing and climate crises alone."
            />
          </div>
        </div>
        <div className="wwd-cards">
          {SERVICE_CATEGORIES.map((c, i) => (
            <CategoryCard key={c.title} category={c} delay={i} />
          ))}
          <article className={cx("cat ai", reveal(SERVICE_CATEGORIES.length))}>
            <div className="ai-net" aria-hidden="true"></div>
            <div className="cat-head">
              <span className="cat-ic">{CATEGORY_ICONS.ai}</span>
              <h3>{FINANCE_CATEGORY.title}</h3>
            </div>
            <ul className="cat-list">
              {FINANCE_CATEGORY.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="btn btn-outline light btn-sm ai-btn" href={FINANCE_CATEGORY.cta.href}>
              <WithArrow>{FINANCE_CATEGORY.cta.label}</WithArrow>
            </a>
          </article>
        </div>
        <div className="wwd-cta-wrap">
          <a href="/services.html" className="txtlink reveal">
            <WithArrow>See what we do</WithArrow>
          </a>
        </div>
      </div>
    </section>
  );
}
