import SectionHeading from "@/components/ui/SectionHeading";
import { FOCUS_ICONS } from "@/components/icons/services";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";
import HeroSlides from "@/components/sections/HeroSlides";

/** The four areas the work is about, named on the first screen. */
const HERO_FOCUS = [
  { label: "Affordable homes", icon: FOCUS_ICONS.housing },
  { label: "Floods and heat", icon: FOCUS_ICONS.resilience },
  { label: "Greener towns", icon: FOCUS_ICONS.sustainability },
  { label: "Water shortages", icon: FOCUS_ICONS.water },
];

/**
 * A group at a real event first, then what the work is about. No solo photos of one person: this is an organisation.
 * Every slide carries its image reference. Photos whose source is not yet confirmed say "Reference image".
 */
const HERO_SLIDES = [
  { src: "/images/gallery/wuf13-partners.webp", caption: "Partners at the World Urban Forum, Baku. Photo: FutureARCH" },
  {
    src: "/images/donate/reservoir-drought.webp",
    caption: "Wayoh Reservoir, Edgworth, near Bolton, August 2018. PAUL ELLIS/AFP/Getty Images",
  },
  { src: "/images/donate/flood-rescue.webp", caption: "Flood rescue, Carlisle. Image: Getty Images" },
  { src: "/images/donate/thames-flood.webp", caption: "Flooding along the River Thames, UK. Reference image" },
  { src: "/images/donate/coastal-erosion.webp", caption: "Coastal erosion, UK. Reference image" },
  { src: "/images/hero-tower.webp", caption: "Expo tower, Antalya, the COP31 venue. Photo: FutureARCH" },
];

type Props = { content?: HomeContent["hero"] };

export default function Hero({ content = FALLBACK_HOME.hero }: Props) {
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
            title={`${content.title} ${content.accent}`}
            description={content.text}
          />

          <div className="hero-actions reveal d3">
            <a href="/contact" className="btn btn-primary">
              {content.primary}
            </a>{" "}
            <a href="#services" className="btn btn-outline light">
              {content.secondary}
            </a>
          </div>
        </div>

        <ul className="hero-focus" aria-label="What we work on">
          {HERO_FOCUS.map((f) => (
            <li key={f.label} className="hfo-title">
              <span className="hfo-ic">{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
