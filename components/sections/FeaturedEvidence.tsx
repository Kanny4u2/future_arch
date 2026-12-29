import SectionHeading from "@/components/ui/SectionHeading";
import { Actions } from "@/components/blocks/blocks";
import { FEATURED_EVIDENCE } from "@/content/research";

/**
 * Homepage featured research: the three survey figures lead, set large in ruled columns.
 * The photo, its credit and the founder's contribution sit underneath as supporting context.
 */
export default function FeaturedEvidence() {
  const { title, lead, role, caption, actions, chart } = FEATURED_EVIDENCE;
  // one number format across the figures
  const digits = chart.rows.some((r) => !Number.isInteger(r.value)) ? 1 : 0;
  return (
    <section id="research" className="bp-sec bp-tint fe">
      <div className="container">
        <div className="fe-head">
          <SectionHeading eyebrow="Featured research" title={title} />
          <p className="text-lead fe-lead reveal d2">{lead}</p>
        </div>

        <figure className="fe-figures">
          <ul aria-label={chart.label}>
            {chart.rows.map((r, i) => (
              <li key={r.label} className={`reveal d${i + 1}`}>
                <span className="fe-value">{`${r.value.toFixed(digits)}%`}</span>
                <span className="fe-label">{r.label}</span>
                <span className="fe-track" aria-hidden="true">
                  <span style={{ width: `${r.value}%` }} />
                </span>
              </li>
            ))}
          </ul>
          <figcaption>{chart.source}</figcaption>
        </figure>

        <div className="fe-foot">
          <figure className="fe-photo reveal">
            <img
              src="/images/donate/reservoir-drought.webp"
              alt="Cracked earth in a reservoir dried out by drought"
              loading="lazy"
              decoding="async"
            />
            {/* the client's caption, keeping the agency credit Getty requires */}
            <figcaption>{`${caption}. PAUL ELLIS/AFP/Getty Images`}</figcaption>
          </figure>
          <div className="fe-contrib reveal d2">
            <p className="eyebrow">Research contribution</p>
            <p className="text-body">{role}</p>
            <Actions items={actions} />
          </div>
        </div>
      </div>
    </section>
  );
}
