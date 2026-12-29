import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { RECENT_WORK } from "@/content/recent-work";
import { EMERGING, EMERGING_NOTE, REGIONS } from "@/content/regions";
import RegionsGlobe from "./RegionsGlobe";

/** Homepage: the globe beside what FutureARCH did this year, with the countries named underneath. */
export default function Presence() {
  return (
    <section className="presence" id="projects">
      <div className="container">
        <div className="presence-top">
          <div className="presence-intro">
            <SectionHeading tone="dark" title="Global Engagement" description="Connecting international expertise, research and policy dialogue to address shared development challenges." />
            <ul className="been">
              {RECENT_WORK.map((w) => (
                <li key={w.title}>
                  <a href={w.href}>
                    <img src={w.image.src} alt={w.image.alt} loading="lazy" decoding="async" />
                    <span className="been-body">
                      {/* "November 2026 | Antalya, Türkiye": the date leads, the place follows after a quiet dot */}
                      <span className="been-date">
                        {w.date.split(" | ").map((part, i) => (
                          <span key={part} className={i ? "been-place" : undefined}>
                            {part}
                          </span>
                        ))}
                      </span>
                      <strong>{w.title}</strong>
                      <span className="been-text">{w.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="/global-engagement" className="btn btn-outline light presence-cta">
              <WithArrow>Explore Our Global Engagement</WithArrow>
            </a>
          </div>
          <div className="presence-globe">
            <RegionsGlobe />
            <p className="rglobe-caption">Connecting Global Knowledge. Addressing Shared Challenges</p>
          </div>
        </div>
        <ul className="been-countries" aria-label="Countries where we work or join events">
          {REGIONS.map((r) => (
            <li key={r.id}>{r.country}</li>
          ))}
        </ul>
        <div className="been-emerging">
          <p className="been-emerging-label">Emerging research collaborations</p>
          <ul className="been-countries is-emerging" aria-label="Emerging research collaborations">
            {EMERGING.map((r) => (
              <li key={r.id}>{r.country}</li>
            ))}
          </ul>
          <p className="been-emerging-note">{EMERGING_NOTE}</p>
        </div>
      </div>
    </section>
  );
}
