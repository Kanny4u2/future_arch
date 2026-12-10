import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_THEMES, type WorkTheme } from "@/content/defaults";
import CategoryCard from "./CategoryCard";

export default function WhatWeDo({ themes = FALLBACK_THEMES }: { themes?: WorkTheme[] }) {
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
          {themes.map((t, i) => (
            <CategoryCard key={t.title} theme={t} delay={i} />
          ))}
        </div>
        <div className="wwd-cta-wrap">
          <a href="/work" className="txtlink reveal">
            <WithArrow>See what we do</WithArrow>
          </a>
        </div>
      </div>
    </section>
  );
}
