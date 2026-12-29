import SectionHeading from "@/components/ui/SectionHeading";
import { EMERGING, EMERGING_NOTE, REGIONS } from "@/content/regions";
import { cx, reveal } from "@/lib/classnames";

/** About page: every country, with the event or office that links FutureARCH to it. The globe is on the homepage. */
export default function Countries() {
  return (
    <section className="presence" id="regions">
      <div className="container">
        <SectionHeading
          tone="dark"
          title="Where we work"
          description="Our office is in the UK. We also work with people and join events in other countries."
        />
        <ol className="region-cards">
          {REGIONS.map((r, i) => (
            <li key={r.id} className={cx("region-card", reveal((i % 3) + 1))}>
              <h3 className="region-country">{r.country}</h3>
              <p className="region-role">{r.role}</p>
              <p className="region-places">{r.places}</p>
            </li>
          ))}
          {EMERGING.map((r, i) => (
            <li key={r.id} className={cx("region-card is-emerging", reveal((i % 3) + 1))}>
              <h3 className="region-country">{r.country}</h3>
              <p className="region-role">Emerging research collaboration</p>
              <p className="region-places">{r.note}</p>
            </li>
          ))}
        </ol>
        <p className="been-emerging-note">{EMERGING_NOTE}</p>
      </div>
    </section>
  );
}
