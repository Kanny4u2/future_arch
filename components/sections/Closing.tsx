import SectionHeading from "@/components/ui/SectionHeading";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

export default function Closing({ content = FALLBACK_HOME.closing }: { content?: HomeContent["closing"] }) {
  return (
    <section className="closing">
      <img className="closing-bg" src="/images/donate/thames-flood.webp" alt="" loading="lazy" decoding="async" />
      <div className="closing-shade" aria-hidden="true" />
      <div className="container reveal">
        <SectionHeading
          size="section"
          align="center"
          tone="dark"
          reveal={false}
          title={`${content.title} ${content.accent} ${content.titleEnd}`.trim()}
          description={content.text}
        />
        <div className="closing-actions">
          <a href="/contact" className="btn btn-primary">
            Get a free consultation
          </a>{" "}
          <a href="/donate" className="btn btn-outline light">
            Support Our Mission
          </a>
        </div>
      </div>
    </section>
  );
}
