import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FOCUS_ICONS } from "@/components/icons/services";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";
import HeroSlides from "@/components/sections/HeroSlides";
import { CHARITY } from "@/content/site";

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

/** The Antalya tower first, then climate-impact photos, cross-fading in the hero panel. */
const HERO_SLIDES = [
  { src: "/images/hero-tower.webp", caption: "Antalya, Türkiye · COP31, November 2026" },
  ...["reservoir-drought", "flood-rescue", "thames-flood", "coastal-erosion"].map((n) => ({ src: `/images/donate/${n}.webp` })),
];

type Props = { content?: HomeContent["hero"] };

export default function Hero({ content = FALLBACK_HOME.hero }: Props) {
  const { lead, last } = splitLast(content.title);
  return (
    <section className="hero">
      <div className="hero-media">
        <HeroSlides slides={HERO_SLIDES} captionClass="hero-caption" />
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <SectionHeading
            as="h1"
            size="display"
            tone="dark"
            eyebrow={CHARITY.label}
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
