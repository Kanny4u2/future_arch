import SectionHeading from "@/components/ui/SectionHeading";
import { REGIONS } from "@/content/regions";
import { cx, reveal } from "@/lib/classnames";
import RegionsGlobe from "./RegionsGlobe";

/** "Where we work": intro and figures beside the map, then an index of countries. */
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
                  {"Six countries, "}
                  <span className="accent">three regions</span>
                </>
              }
              description="We convene and deliver across the UK, the Gulf, South Asia and a growing set of global forums."
            />
          </div>
          <div className="presence-globe reveal zoom d2">
            <RegionsGlobe />
          </div>
        </div>

        <ol className="region-cards">
          {REGIONS.map((r, i) => (
            <li key={r.id} className={cx("region-card", reveal((i % 3) + 1))}>
              <span className="region-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="region-country">{r.country}</h3>
              <p className="region-role">{r.role}</p>
              <p className="region-places">{r.places}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
