import { WHO_METRICS } from "@/content/who-we-are";

/** Three very large numbers on a solid green band. */
export default function Figures() {
  return (
    <section className="figures" aria-label="FutureARCH in numbers">
      <dl className="container figures-row">
        {WHO_METRICS.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
