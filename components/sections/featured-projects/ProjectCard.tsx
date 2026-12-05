import { ArrowRightIcon } from "@/components/icons/ui";
import { cx, reveal } from "@/lib/classnames";
import { projectHref, type ProjectCard as Project } from "@/content/projects";
import ProjectLocation from "./ProjectLocation";

/** Photo card linking to one project: category on top, name and location at the bottom. */
export default function ProjectCard({ project: p, delay }: { project: Project; delay: number }) {
  return (
    <a className={cx("fp-card", reveal(delay))} data-cat={p.dataCat} href={projectHref(p.slug)} data-tilt="7">
      <img
        loading="lazy"
        decoding="async"
        src={p.image.src}
        alt={p.image.alt}
        width={p.image.width}
        height={p.image.height}
      />
      <span className="fp-pill">{p.category}</span>
      <div className="fp-card-body">
        <div>
          <h3>{p.name}</h3>
          <ProjectLocation location={p.location} />
        </div>
        <span className="fp-go" aria-hidden="true">
          <ArrowRightIcon />
        </span>
      </div>
    </a>
  );
}
