import SectionHeading from "@/components/ui/SectionHeading";
import { Actions } from "@/components/blocks/blocks";
import { FEATURED_EVIDENCE } from "@/content/research";

/**
 * Homepage featured research, set like a page from the report:
 * the text reads down one column, and beside it sits a captioned figure,
 * a horizontal bar chart on a 0–100% scale with its source, then the photo.
 */
export default function FeaturedEvidence() {
  const { title, lead, role, caption, actions, chart } = FEATURED_EVIDENCE;
  // one number format across the figures
  const digits = chart.rows.some((r) => !Number.isInteger(r.value)) ? 1 : 0;
  return (
    <section id="research" className="bp-sec bp-tint fe">
      <div className="container fe-grid">
        <div className="fe-text">
          <SectionHeading eyebrow="Featured research" title={title} />
          <p className="text-lead fe-lead reveal d2">{lead}</p>
          <div className="fe-contrib reveal d3">
            <p className="fe-contrib-label">Research contribution</p>
            <p className="text-body">{role}</p>
          </div>
          <Actions items={actions} />
        </div>

        <div className="fe-side">
          <figure className="fe-chart reveal">
            <figcaption className="fe-chart-title">
              <span>Figure 1</span>
              {chart.label}, Pakistan (n = 1,016)
            </figcaption>
            <ul>
              {chart.rows.map((r) => (
                <li key={r.label}>
                  <span className="fe-label">{r.label}</span>
                  <span className="fe-value">{`${r.value.toFixed(digits)}%`}</span>
                  <span className="fe-bar" aria-hidden="true">
                    <span style={{ width: `${r.value}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="fe-axis" aria-hidden="true">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
            <p className="fe-source">{chart.source}</p>
          </figure>

          <figure className="fe-photo reveal d2">
            <img
              src="/images/donate/reservoir-drought.webp"
              alt="Cracked earth in a reservoir dried out by drought"
              loading="lazy"
              decoding="async"
            />
            {/* the client's caption, keeping the agency credit Getty requires */}
            <figcaption>{`${caption}. PAUL ELLIS/AFP/Getty Images`}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
