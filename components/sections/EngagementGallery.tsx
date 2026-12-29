import SectionHeading from "@/components/ui/SectionHeading";
import { PAGE_SECTIONS, type PageSections } from "@/content/page-sections";
import { cx } from "@/lib/classnames";

type Gallery = PageSections["visits"]["gallery"];

/**
 * A simple photographic record of visits and meetings (Revision Brief, 29 Dec 2026):
 * the photographs as supplied, each with a short caption, a reserved space while a set is still to come,
 * and published references. Edited under WordPress → FutureARCH → Page sections → Visits gallery.
 */
export default function EngagementGallery({ id = "visits", content = PAGE_SECTIONS.visits.gallery }: { id?: string; content?: Gallery }) {
  const photos = content.photos.filter((v) => v.src);
  const refs = content.references.filter((r) => r.href);
  return (
    <section className="eg" id={id}>
      <div className="container">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.lead} />
        <ul className="eg-grid">
          {photos.map((v, i) => (
            <li key={v.src + i} className={cx("eg-item reveal", `d${(i % 3) + 1}`)}>
              <figure>
                <img src={v.src} alt={v.alt} loading="lazy" decoding="async" />
                {v.caption && <figcaption>{v.caption}</figcaption>}
              </figure>
            </li>
          ))}
          {content.pendingPlace && (
            <li className="eg-item eg-pending reveal">
              <div>
                <strong>{content.pendingPlace}</strong>
                <span>{content.pendingText}</span>
              </div>
            </li>
          )}
        </ul>
        {refs.length > 0 && (
          <p className="eg-refs">
            <span>{content.referencesLabel}</span>
            {refs.map((r) => (
              <a key={r.href} href={r.href} target="_blank" rel="noopener">
                {r.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
