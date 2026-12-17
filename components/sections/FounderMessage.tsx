import WithArrow from "@/components/ui/WithArrow";
import { FOUNDER } from "@/content/about";

/** Homepage: the founder, why FutureARCH exists, and a link to the full story on About. */
export default function FounderMessage() {
  return (
    <section className="founder" aria-labelledby="founder-title">
      <div className="container founder-grid">
        <figure className="founder-photo reveal">
          <img src="/images/founder-portrait.webp" alt={FOUNDER.name} width="625" height="652" loading="lazy" decoding="async" />
        </figure>
        <div className="founder-text">
          <p className="eyebrow reveal">From our founder</p>
          <h2 id="founder-title" className="heading-section reveal d1">
            Why FutureARCH <span className="accent">exists</span>
          </h2>
          <p className="text-lead reveal d2">{FOUNDER.profile}</p>
          <div className="founder-sign reveal d3">
            <strong>{FOUNDER.name}</strong>
            <span>{FOUNDER.role}</span>
          </div>
          <a href="/about" className="txtlink reveal d3">
            <WithArrow>Read the full story</WithArrow>
          </a>
        </div>
      </div>
    </section>
  );
}
