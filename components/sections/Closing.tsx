import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { GET_INVOLVED } from "@/content/site";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

export default function Closing({ content = FALLBACK_HOME.closing }: { content?: HomeContent["closing"] }) {
  return (
    <section className="closing">
      <img className="closing-bg" src="/images/site/housing-street-euromix-silo.webp" alt="" loading="lazy" decoding="async" />
      <div className="closing-shade" aria-hidden="true" />
      <div className="container reveal">
        <SectionHeading
          size="display"
          align="center"
          tone="dark"
          reveal={false}
          title={
            <>
              {content.title}
              <br className="br-desktop" /> <span className="accent">{content.accent}</span>
              {` ${content.titleEnd}`}
            </>
          }
          description={content.text}
        />
        <div className="closing-actions">
          <a href={GET_INVOLVED} className="btn btn-primary">
            <WithArrow>Get involved</WithArrow>
          </a>{" "}
          <a href="/contact" className="btn btn-outline light">
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
