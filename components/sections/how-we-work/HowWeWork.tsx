import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_REASONS } from "@/content/how-we-work";

export default function HowWeWork() {
  return (
    <section className="why">
      <div className="container why-grid">
        <div className="why-intro">
          <SectionHeading
            align="center"
            title={
              <>
                {"Every engagement "}
                <span className="accent">builds capacity.</span>
              </>
            }
            eyebrow="How we work"
            description="Climate resilience takes more than declarations: safe homes, affordable finance and capable institutions."
          />
        </div>
        {/* a rising pathway: the four steps climb like the ground line in the logo */}
        <ol className="why-path">
          <svg className="why-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100 L100 0" vectorEffect="non-scaling-stroke" />
          </svg>
          {WHY_REASONS.map((r, i) => (
            <li key={r.title} className="why-step reveal" style={{ "--i": i } as React.CSSProperties}>
              <span className="why-node" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <article className="why-card has-photo">
                <div className="wc-photo">
                  <img src={r.photo} alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="heading-card">{r.title}</h3>
                <p className="text-small">{r.body}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
