import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

/** Keeps the last word of the headline on one line with the green part, as the design expects. */
function splitLast(title: string) {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? "";
  return { lead: words.join(" "), last };
}

export default function Hero({ content = FALLBACK_HOME.hero }: { content?: HomeContent["hero"] }) {
  const { lead, last } = splitLast(content.title);
  return (
    <section className="hero">
      <div className="hero-media">
        <picture>
          <source type="image/webp" srcSet="/images/hero_img-m.webp 960w, /images/hero_img.webp 1920w" sizes="100vw" />
          <img
            decoding="async"
            src="/images/hero_img.jpg"
            alt="Waterfall flowing into a green highland valley"
            width="2560"
            height="1440"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <SectionHeading
            as="h1"
            size="display"
            align="center"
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
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  );
}
