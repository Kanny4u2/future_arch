import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import WithArrow from "@/components/ui/WithArrow";
import { cx, reveal } from "@/lib/classnames";
import { WHO_METRICS } from "@/content/who-we-are";

export default function WhoWeAre() {
  return (
    <section className="who" id="about">
      <div className="container who-grid">
        <div className="who-intro">
          <SectionHeading
            title={
              <>
                {"From understanding risk "}
                <span className="accent">to affordable action.</span>
              </>
            }
            description="FutureARCH brings research, policy and practice together to deliver resilient housing and sustainable communities."
          />
          <a href="/about.html" className="txtlink reveal d3">
            <WithArrow>Read about us</WithArrow>
          </a>
        </div>
        <div className="metrics">
          {WHO_METRICS.map((m, i) => (
            <div key={m.label} className={cx("metric", reveal(i))}>
              {"count" in m ? (
                <CountUp as="div" className="mval" to={m.count} suffix={m.suffix} />
              ) : (
                <div className="mval sm">{m.text}</div>
              )}
              <div className="mlabel">{m.label}</div>
              <div className="msub">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
