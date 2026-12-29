import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";
import { CONTACT } from "@/content/site";

/** The last word on most pages: an invitation to collaborate (Revision Brief, 29 Dec 2026), with the direct email and phone. */
export default function Closing({ content = FALLBACK_HOME.closing }: { content?: HomeContent["closing"] }) {
  const phone = CONTACT.phones[0];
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
          <a href="/work-with-us" className="btn btn-primary">
            <WithArrow>Work With Us</WithArrow>
          </a>{" "}
          <a href="/donate" className="btn btn-outline light">
            Support Our Mission
          </a>
        </div>
        <p className="closing-direct">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          {phone && (
            <>
              <span aria-hidden="true">·</span>
              <a href={`tel:${phone.number.replace(/\s/g, "")}`}>{phone.number}</a>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
