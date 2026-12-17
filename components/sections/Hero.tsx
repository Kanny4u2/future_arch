import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FOCUS_ICONS } from "@/components/icons/services";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

/** Keeps the last word of the headline on one line with the green part, as the design expects. */
function splitLast(title: string) {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? "";
  return { lead: words.join(" "), last };
}

/** The four areas the work is about, named on the first screen. */
const HERO_FOCUS = [
  { label: "Affordable housing", icon: FOCUS_ICONS.housing },
  { label: "Climate resilience", icon: FOCUS_ICONS.resilience },
  { label: "Sustainability", icon: FOCUS_ICONS.sustainability },
  { label: "Water security", icon: FOCUS_ICONS.water },
];

type Props = { content?: HomeContent["hero"] };

export default function Hero({ content = FALLBACK_HOME.hero }: Props) {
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

        {/* on phones the list scrolls edge to edge as a marquee; the copy is for the seamless loop */}
        <div className="hero-focus-wrap reveal d3">
          <div className="hero-focus-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className={copy ? "hero-focus hero-focus-dup" : "hero-focus"}
                aria-label={copy ? undefined : "What we work on"}
                aria-hidden={copy ? true : undefined}
              >
                {HERO_FOCUS.map((f) => (
                  <li key={f.label} className="hfo-title">
                    <span className="hfo-ic">{f.icon}</span>
                    {f.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
