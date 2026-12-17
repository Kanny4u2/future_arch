import CountUp from "@/components/ui/CountUp";
import { cx, reveal } from "@/lib/classnames";
import { WHO_METRICS } from "@/content/who-we-are";

/** FutureARCH in figures: a bright site photo beside a 3×2 grid of figures. */
export default function Figures() {
  return (
    <section className="figures on-dark" aria-labelledby="figures-title">
      <div className="container figures-split">
        <figure className="figures-photo reveal">
          <img src="/images/site/red-steel-frame-wide-view.webp" alt="Steel frame going up on a FutureARCH site" loading="lazy" decoding="async" />
        </figure>
        <div className="figures-body">
        <h2 id="figures-title" className="figures-title reveal">
          FutureARCH <span className="accent">in figures</span>
        </h2>
        <ul className="figures-grid">
          {WHO_METRICS.map((m, i) => (
            <li key={m.label} className={cx("figure", reveal(i % 3))}>
              {"count" in m ? (
                <CountUp as="div" className="fig-val" to={m.count} suffix={m.suffix} />
              ) : (
                <div className="fig-val fig-text">{m.text}</div>
              )}
              <div className="fig-label">{m.label}</div>
              <div className="fig-sub">{m.sub}</div>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
