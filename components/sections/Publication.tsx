import { PAGE_SECTIONS, type PageSections } from "@/content/page-sections";
/** Book review: a neutral reading of a book relevant to the work, cover on one side, the review on the other. */
type Pub = PageSections["blog"]["publication"];

/** Book review on the blog page. Edited under Other pages → Blog. */
export default function Publication({ content: p = PAGE_SECTIONS.blog.publication }: { content?: Pub }) {
  return (
    <section className="pub" id="publication" aria-labelledby="pub-title">
      <div className="container pub-grid">
        {p.cover && (
          <figure className="pub-cover reveal">
            <img src={p.cover} alt={p.coverAlt} width="800" height="1000" loading="lazy" decoding="async" />
          </figure>
        )}

        <div className="pub-text">
          <p className="eyebrow reveal">{p.eyebrow}</p>
          <h2 id="pub-title" className="heading-section reveal d1">
            {`${p.title} `}
            <span className="accent">{p.accent}</span>
          </h2>
          {p.subtitle && <p className="pub-sub reveal d1">{p.subtitle}</p>}
          <p className="text-lead reveal d2">{p.lead}</p>

          {p.authors.length > 0 && (
            <dl className="pub-authors reveal d2">
              {p.authors.map((a, i) => (
                <div key={a.name + i}>
                  <dt>{a.name}</dt>
                  <dd>{a.role}</dd>
                </div>
              ))}
            </dl>
          )}

          {p.note && <p className="text-small pub-note reveal d3">{p.note}</p>}
        </div>
      </div>
    </section>
  );
}
