import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_THEMES, type WorkTheme } from "@/content/defaults";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import CategoryCard from "./CategoryCard";

/** The cards are the Our Work themes (edited in WordPress → Our Work themes); the heading and button are a homepage section. */
export default function WhatWeDo({
  themes = FALLBACK_THEMES,
  content = HOME_SECTIONS.services,
}: {
  themes?: WorkTheme[];
  content?: HomeSections["services"];
}) {
  return (
    <section className="wwd" id="services">
      <div className="container">
        <SectionHeading align="center" title={content.title} description={content.lead} />
        <div className="wwd-cards">
          {themes.map((t) => (
            <CategoryCard key={t.title} theme={t} />
          ))}
        </div>
        <div className="wwd-more">
          <a href={content.button.href} className="btn btn-primary">
            <WithArrow>{content.button.label}</WithArrow>
          </a>
        </div>
      </div>
    </section>
  );
}
