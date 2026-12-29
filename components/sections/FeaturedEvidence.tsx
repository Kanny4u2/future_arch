import type { CSSProperties } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Actions } from "@/components/blocks/blocks";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";

/**
 * Homepage featured research, set like a page from the report:
 * the text reads down one column, and beside it sits a captioned figure,
 * a horizontal bar chart on a 0–100% scale with its source, then the photo.
 */
export default function FeaturedEvidence({ content = HOME_SECTIONS.research }: { content?: HomeSections["research"] }) {
  const { eyebrow, title, lead, contributionLabel, role, actions, chartLabel, source, contribution, photo } = content;
  // values are percentages: keep them on the 0–100 scale whatever an editor types
  const rows = content.rows.map((r) => ({ ...r, value: Math.min(100, Math.max(0, r.value)) }));
  // one number format across the figures
  const digits = rows.some((r) => !Number.isInteger(r.value)) ? 1 : 0;
  return (
    <section id="research" className="bp-sec bp-tint fe">
      <div className="container fe-grid">
        <div className="fe-text">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <p className="text-lead fe-lead reveal d2">{lead}</p>
          <div className="fe-contrib reveal d3">
            <p className="fe-contrib-label">{contributionLabel}</p>
            <p className="text-body">{role}</p>
          </div>
          <Actions items={actions} />
        </div>

        <div className="fe-side">
          <figure className="fe-chart reveal">
            <figcaption className="fe-chart-title">{chartLabel}</figcaption>
            <ul>
              {rows.map((r) => (
                <li key={r.label}>
                  <span className="fe-label">{r.label}</span>
                  {/* a thick bar on the 0–100% scale, the figure set just past its end (client's mockup) */}
                  <span className="fe-bar-row" style={{ "--v": `${r.value}%` } as CSSProperties}>
                    <span className="fe-bar" aria-hidden="true">
                      <span />
                    </span>
                    <span className="fe-value">{`${Number.isInteger(r.value) ? r.value : r.value.toFixed(digits)}%`}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="fe-axis" aria-hidden="true">
              {[0, 25, 50, 75, 100].map((t) => (
                <span key={t} style={{ left: `${t}%` }}>{`${t}%`}</span>
              ))}
            </div>
            {source && <p className="fe-source">{source}</p>}
            {contribution && <p className="fe-source">{contribution}</p>}
          </figure>

          {photo.src && (
            <figure className="fe-photo reveal d2">
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              {/* keep the photographer's or agency's credit in the caption */}
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
