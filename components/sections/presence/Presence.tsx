import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import { EMERGING, REGIONS } from "@/content/regions";
import RegionsGlobe from "./RegionsGlobe";

/**
 * Homepage: the globe beside what FutureARCH did this year, with the countries named underneath.
 * The text and the event list are edited in WordPress; the globe's places stay in content/regions.ts.
 */
export default function Presence({ content = HOME_SECTIONS.engagement }: { content?: HomeSections["engagement"] }) {
  return (
    <section className="presence" id="projects">
      <div className="container">
        <div className="presence-top">
          <div className="presence-intro">
            <SectionHeading tone="dark" title={content.title} description={content.lead} />
            <ul className="been">
              {content.items.map((w, i) => (
                <li key={w.title + i}>
                  <a href={w.href || undefined}>
                    {w.image && <img src={w.image} alt={w.alt} loading="lazy" decoding="async" />}
                    <span className="been-body">
                      {/* the date leads, the place follows after a quiet dot */}
                      <span className="been-date">
                        <span>{w.date}</span>
                        {w.place && <span className="been-place">{w.place}</span>}
                      </span>
                      <strong>{w.title}</strong>
                      <span className="been-text">{w.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={content.button.href} className="btn btn-outline light presence-cta">
              <WithArrow>{content.button.label}</WithArrow>
            </a>
          </div>
          <div className="presence-globe">
            <RegionsGlobe />
            {content.globeCaption && <p className="rglobe-caption">{content.globeCaption}</p>}
          </div>
        </div>
        <ul className="been-countries" aria-label="Countries where we work or join events">
          {REGIONS.map((r) => (
            <li key={r.id}>{r.country}</li>
          ))}
        </ul>
        <div className="been-emerging">
          <p className="been-emerging-label">{content.emergingLabel}</p>
          <ul className="been-countries is-emerging" aria-label="Emerging research collaborations">
            {EMERGING.map((r) => (
              <li key={r.id}>{r.country}</li>
            ))}
          </ul>
          {content.emergingNote && <p className="been-emerging-note">{content.emergingNote}</p>}
        </div>
      </div>
    </section>
  );
}
