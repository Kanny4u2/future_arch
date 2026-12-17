import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_HOME, type HomeContent, type Post } from "@/content/defaults";

/** Keeps the last word of the headline on one line with the green part, as the design expects. */
function splitLast(title: string) {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? "";
  return { lead: words.join(" "), last };
}

/** The four areas the work is about, named on the first screen. */
const HERO_FOCUS = ["Affordable housing", "Climate resilience", "Sustainability", "Water security"];

type Props = { content?: HomeContent["hero"]; latest?: Post };

export default function Hero({ content = FALLBACK_HOME.hero, latest }: Props) {
  const { lead, last } = splitLast(content.title);
  return (
    <section className="hero">
      <div className="hero-media">
        <picture>
          <source type="image/webp" srcSet="/images/hero-tower-m.webp 800w, /images/hero-tower.webp 1200w" sizes="(max-width: 767px) 100vw, 62vw" />
          <img
            decoding="async"
            src="/images/hero-tower.jpg"
            alt="The Expo tower in Antalya, venue of the COP31 climate conference"
            width="1200"
            height="1600"
            fetchPriority="high"
          />
        </picture>
        {latest && (
          <a className="hero-latest" href={`/blog/${latest.slug}`}>
            {latest.image && <img src={latest.image.src} alt="" width="96" height="96" loading="lazy" decoding="async" />}
            <span className="hl-text">
              <span className="hl-tag">Latest · {latest.date}</span>
              <span className="hl-title">{latest.title}</span>
              <span className="hl-more">
                Read <span aria-hidden="true">→</span>
              </span>
            </span>
          </a>
        )}
        <p className="hero-caption">
          <span className="hero-caption-dot" aria-hidden="true" />
          Antalya, Türkiye · COP31, November 2026
        </p>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <SectionHeading
            as="h1"
            size="display"
            tone="dark"
            title={
              <>
                {lead && <span className="nowrap">{lead}</span>}{" "}
                <span className="nowrap">
                  {last} <span className="accent">{content.accent}</span>
                </span>
              </>
            }
            description={content.text}
          />

          <div className="hero-actions reveal d3">
            <a href="#evidence" className="btn btn-primary">
              <WithArrow>{content.primary}</WithArrow>
            </a>{" "}
            <a href="#projects" className="btn btn-outline light">
              {content.secondary}
            </a>
          </div>
        </div>

        <ul className="hero-focus reveal d3" aria-label="What we work on">
          {HERO_FOCUS.map((f) => (
            <li key={f} className="hfo-title">
              {f}
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
