import SectionHeading from "@/components/ui/SectionHeading";
import { FOCUS_ICONS } from "@/components/icons/services";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import HeroSlides from "@/components/sections/HeroSlides";

/** Icons for the four themes under the buttons, in order; the labels are editable. */
const FOCUS_ICON_ORDER = [FOCUS_ICONS.housing, FOCUS_ICONS.resilience, FOCUS_ICONS.sustainability, FOCUS_ICONS.water];

type Props = { content?: HomeSections["hero"] };

/**
 * A group at a real event first, then what the work is about. No solo photos of one person: this is an organisation.
 * Every slide carries its image reference. Text, slides and the four themes are edited in WordPress.
 */
export default function Hero({ content = HOME_SECTIONS.hero }: Props) {
  const slides = content.slides.filter((s) => s.src);
  return (
    <section className="hero">
      <div className="hero-media">
        <HeroSlides slides={slides} captionClass="hero-caption" />
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <SectionHeading
            as="h1"
            size="display"
            tone="dark"
            title={`${content.title} ${content.accent}`}
            description={content.text}
          />

          <div className="hero-actions reveal d3">
            <a href={content.primary.href} className="btn btn-primary">
              {content.primary.label}
            </a>{" "}
            <a href={content.secondary.href} className="btn btn-outline light">
              {content.secondary.label}
            </a>
          </div>
        </div>

        <ul className="hero-focus" aria-label="What we work on">
          {content.focus.slice(0, FOCUS_ICON_ORDER.length).map((f, i) => (
            <li key={f.label} className="hfo-title">
              <span className="hfo-ic">{FOCUS_ICON_ORDER[i]}</span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
