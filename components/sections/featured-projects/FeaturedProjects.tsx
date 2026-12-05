import SectionHeading from "@/components/ui/SectionHeading";
import { spaced } from "@/components/ui/spaced";
import { PROJECT_CARDS, PROJECT_FILTERS } from "@/content/projects";
import FeaturedProjectCard from "./FeaturedProjectCard";
import ProjectCard from "./ProjectCard";

/** Reveal stagger for the supporting cards (two cards share the second row). */
const CARD_DELAYS = [1, 2, 2, 3];

export default function FeaturedProjects() {
  return (
    <section className="fp" id="projects">
      <div className="container">
        <div className="fp-head">
          <div className="fp-intro">
            <SectionHeading
              title={
                <>
                  Affordable housing,
                  <br />
                  {"climate and "}
                  <span className="accent">sustainable cities.</span>
                </>
              }
              description="Research, dialogue and policy, turned into city action."
            />
          </div>
        </div>
        <div className="fp-filters reveal d1">
          {spaced(
            PROJECT_FILTERS,
            (f) => (
              <a className="fpf" href={f.href}>
                {f.label}
              </a>
            ),
            (f) => f.href,
          )}
        </div>
        <div className="fp-grid">
          <FeaturedProjectCard />{" "}
          {spaced(
            PROJECT_CARDS,
            (p, i) => (
              <ProjectCard project={p} delay={CARD_DELAYS[i]} />
            ),
            (p) => p.slug,
          )}
        </div>
        <div className="fp-statement reveal">
          From global commitments to delivery.<span className="fp-line"></span>
        </div>
      </div>
    </section>
  );
}
