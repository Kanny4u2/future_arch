import { cx } from "@/lib/classnames";
import { EMERGING, MAP_FRAME, project, REGIONS } from "@/content/regions";

const { width: W, height: H } = MAP_FRAME;
const hub = REGIONS.find((r) => r.hub)!;
const from = project(hub.lon, hub.lat);

/** Curved arc from the hub to a point, bowing upwards. */
const arc = (to: { x: number; y: number }) => {
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - Math.abs(to.x - from.x) * 0.28 - 18;
  return `M${from.x.toFixed(1)} ${from.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
};

/** Dotted world map with a pin per region and arcs from the London hub. Positions come from real coordinates. */
export default function RegionsMap() {
  return (
    <figure className="rmap" aria-label="Map of the countries where FutureARCH works">
      <img className="rmap-dots" src="/images/world-dots.svg" alt="" width={W} height={H} loading="lazy" />
      <svg className="rmap-arcs" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {REGIONS.filter((r) => !r.hub).map((r, i) => (
          <path key={r.id} d={arc(project(r.lon, r.lat))} style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </svg>
      {REGIONS.map((r) => {
        const p = project(r.lon, r.lat);
        return (
          <div
            key={r.id}
            className={cx("rpin", r.hub && "is-hub")}
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
          >
            <i />
            <span>{r.city}</span>
          </div>
        );
      })}
      {EMERGING.map((r) => {
        const p = project(r.lon, r.lat);
        return (
          <div
            key={r.id}
            className="rpin is-emerging"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
          >
            <i />
            <span>{r.country}</span>
          </div>
        );
      })}
    </figure>
  );
}
