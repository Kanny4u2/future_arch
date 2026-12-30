import WithArrow from "@/components/ui/WithArrow";
import type { PageSections } from "@/content/page-sections";
import ProjectLocation from "./ProjectLocation";

type Featured = PageSections["work"]["projects"]["featured"];

/** Large lead card: category, name, line, key figures and a link. */
export default function FeaturedProjectCard({ project: p }: { project: Featured }) {
  return (
    <article className="fp-featured reveal zoom">
      {p.image && (
        <img
          loading="lazy"
          decoding="async"
          src={p.image}
          alt={p.alt}
          width={1200}
          height={1600}
          style={{ objectPosition: "center 33%" }}
        />
      )}
      {p.category && <span className="fp-pill">{p.category}</span>}
      <div className="fp-feat-body">
        <h3>{p.name}</h3>
        <ProjectLocation location={p.location} />
        <dl className="fp-feat-stats">
          {p.stats.map((s, i) => (
            <div key={s.label + i}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <a href={p.href} className="btn btn-primary fp-feat-btn">
          <WithArrow>{p.button}</WithArrow>
        </a>
      </div>
    </article>
  );
}
