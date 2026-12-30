import SectionHeading from "@/components/ui/SectionHeading";
import { spaced } from "@/components/ui/spaced";
import { PAGE_SECTIONS, type PageSections } from "@/content/page-sections";
import FeaturedProjectCard from "./FeaturedProjectCard";
import ProjectCard from "./ProjectCard";

/** Reveal stagger for the supporting cards (two cards share the second row). */
const CARD_DELAYS = [1, 2, 2, 3];

type Projects = PageSections["work"]["projects"];

/** "Find out more": topic chips, one large card and the supporting cards. Edited under Other pages → Our Work. */
export default function FeaturedProjects({ content = PAGE_SECTIONS.work.projects }: { content?: Projects }) {
  return (
    <section className="fp" id="projects">
      <div className="container">
        <div className="fp-head">
          <div className="fp-intro">
            <SectionHeading title={content.title} description={content.lead} />
          </div>
        </div>
        <div className="fp-filters reveal d1">
          {spaced(
            content.filters,
            (f) => (
              <a className="fpf" href={f.href}>
                {f.label}
              </a>
            ),
            (f) => f.label + f.href,
          )}
        </div>
        <div className="fp-grid">
          <FeaturedProjectCard project={content.featured} />{" "}
          {spaced(
            content.cards.filter((p) => p.image),
            (p, i) => (
              <ProjectCard project={p} delay={CARD_DELAYS[i % CARD_DELAYS.length]} />
            ),
            (p) => p.name + p.href,
          )}
        </div>
      </div>
    </section>
  );
}
