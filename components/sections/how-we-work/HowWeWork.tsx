import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_ILLUSTRATIONS } from "@/components/icons/how-we-work";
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
        <div className="why-cards">
          {WHY_REASONS.map((r, i) => (
            <article key={r.title} className="why-card reveal">
              <div className="wc-num">{String(i + 1).padStart(2, "0")}</div>
              <div className="wc-ill">{WHY_ILLUSTRATIONS[r.illustration]}</div>
              <h4 className="heading-card">{r.title}</h4>
              <p className="text-small">{r.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
