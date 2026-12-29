import SectionHeading from "@/components/ui/SectionHeading";
import { VISITS, VISITS_PENDING, VISIT_REFERENCES } from "@/content/engagement";
import { cx } from "@/lib/classnames";

/**
 * A simple photographic record of visits and meetings (Revision Brief, 29 Dec 2026):
 * the photographs as supplied, each with a short caption, a space kept for Tunisia, and UNESCO references.
 */
export default function EngagementGallery({ id = "visits" }: { id?: string }) {
  return (
    <section className="eg" id={id}>
      <div className="container">
        <SectionHeading
          eyebrow="International engagement"
          title="Visits and Meetings"
          description="Academic exchange, climate dialogue and urban forums, in the places where the conversations happen."
        />
        <ul className="eg-grid">
          {VISITS.map((v, i) => (
            <li key={v.src} className={cx("eg-item reveal", `d${(i % 3) + 1}`)}>
              <figure>
                <img src={v.src} alt={v.alt} loading="lazy" decoding="async" />
                <figcaption>{v.caption}</figcaption>
              </figure>
            </li>
          ))}
          <li className="eg-item eg-pending reveal">
            <div>
              <strong>{VISITS_PENDING.place}</strong>
              <span>{VISITS_PENDING.text}</span>
            </div>
          </li>
        </ul>
        <p className="eg-refs">
          <span>Wider research context:</span>
          {VISIT_REFERENCES.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noopener">
              {r.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
