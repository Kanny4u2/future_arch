import WithArrow from "@/components/ui/WithArrow";
import { FEATURED_PROJECT as p, projectHref } from "@/content/projects";
import ProjectLocation from "./ProjectLocation";

/** Large lead card: category, name, location, key figures and a link to the project. */
export default function FeaturedProjectCard() {
  return (
    <article className="fp-featured reveal zoom" data-cat={p.dataCat}>
      <img
        loading="lazy"
        decoding="async"
        src={p.image.src}
        alt={p.image.alt}
        width={p.image.width}
        height={p.image.height}
        style={{ objectPosition: "center 33%" }}
      />
      <span className="fp-pill">{p.category}</span>
      <div className="fp-feat-body">
        <h3>{p.name}</h3>
        <ProjectLocation location={p.location} />
        <dl className="fp-feat-stats">
          {p.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <a href={projectHref(p.slug)} className="btn btn-primary fp-feat-btn">
          <WithArrow>Read more</WithArrow>
        </a>
      </div>
    </article>
  );
}
