import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";

export default function Hero() {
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
                <span className="nowrap">Climate-resilient</span>{" "}
                <span className="nowrap">
                  housing, <span className="accent">delivered.</span>
                </span>
              </>
            }
            description="We turn global climate and housing commitments into practical, affordable action for communities."
          />

          <div className="hero-actions reveal d3">
            <a href="#evidence" className="btn btn-primary">
              <WithArrow>Our work in practice</WithArrow>
            </a>{" "}
            <a href="#projects" className="btn btn-outline light">
              IC-ARCH 2027
            </a>{" "}
            <a href="#about" className="hero-link">
              <WithArrow>About FutureARCH</WithArrow>
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  );
}
