import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_THEMES, type WorkTheme } from "@/content/defaults";
import CategoryCard from "./CategoryCard";

export default function WhatWeDo({ themes = FALLBACK_THEMES }: { themes?: WorkTheme[] }) {
  return (
    <section className="wwd" id="services">
      <div className="container">
        <SectionHeading title="What we do" description="Our advice covers five things that make homes and towns safer." />
        <div className="wwd-cards">
          {themes.map((t) => (
            <CategoryCard key={t.title} theme={t} />
          ))}
        </div>
        <div className="wwd-more">
          <a href="/work" className="btn btn-primary">
            <WithArrow>See our work in full</WithArrow>
          </a>
        </div>
      </div>
    </section>
  );
}
