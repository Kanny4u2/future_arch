import { ArrowRightIcon } from "@/components/icons/ui";
import { cx, reveal } from "@/lib/classnames";
import type { PageSections } from "@/content/page-sections";
import ProjectLocation from "./ProjectLocation";

type Card = PageSections["work"]["projects"]["cards"][number];

/** Photo card linking to one topic: category on top, name and line at the bottom. */
export default function ProjectCard({ project: p, delay }: { project: Card; delay: number }) {
  return (
    <a className={cx("fp-card", reveal(delay))} href={p.href}>
      <img loading="lazy" decoding="async" src={p.image} alt={p.alt} width={1200} height={1600} />
      {p.category && <span className="fp-pill">{p.category}</span>}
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
