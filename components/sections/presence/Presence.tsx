import SectionHeading from "@/components/ui/SectionHeading";
import { REGION_STATS, REGIONS } from "@/content/regions";
import { cx, reveal } from "@/lib/classnames";
import RegionsGlobe from "./RegionsGlobe";

/** "Where we work": intro and figures beside the map, then one card per country. */
export default function Presence() {
  return (
    <section className="presence" id="regions">
      <div className="container">
        <div className="presence-top">
          <div className="presence-intro">
            <SectionHeading
              tone="dark"
              title={
                <>
                  {"Welcome to "}
                  <span className="accent">FutureARCH.</span>
                  {" See where we work."}
                </>
              }
              description="We convene and deliver across the UK, the Gulf, South Asia and a growing set of global forums."
            />
            <dl className="presence-stats reveal d3">
              {REGION_STATS.map((s) => (
                <div key={s.label}>
                  <dd>{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="presence-globe reveal zoom d2">
            <RegionsGlobe />
          </div>
        </div>

        <ol className="region-cards">
          {REGIONS.map((r, i) => (
            <li key={r.id} className={cx("region-card", reveal((i % 3) + 1))} data-tilt="8">
              <span className="region-num">{String(i + 1).padStart(2, "0")}</span>
              <p className="region-role">{r.role}</p>
              <h3 className="heading-card">{r.country}</h3>
              <p className="text-small">{r.places}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
