import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import type { HomeContent } from "@/content/defaults";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import { CONTACT } from "@/content/site";

/** The last word on most pages: an invitation to collaborate (Revision Brief, 29 Dec 2026), with the direct email and phone. */
export default function Closing({
  content,
  section = HOME_SECTIONS.closing,
}: {
  /** the older Homepage fields from WordPress; used for the title and text when given */
  content?: HomeContent["closing"];
  /** the edited closing section (homepage editor) */
  section?: HomeSections["closing"];
}) {
  const phone = CONTACT.phones[0];
  const title = content ? `${content.title} ${content.accent} ${content.titleEnd}`.trim() : section.title;
  const text = content?.text || section.text;
  return (
    <section className="closing">
      {section.photo && <img className="closing-bg" src={section.photo} alt="" loading="lazy" decoding="async" />}
      <div className="closing-shade" aria-hidden="true" />
      <div className="container reveal">
        <SectionHeading
          size="section"
          align="center"
          tone="dark"
          reveal={false}
          title={title}
          description={text}
        />
        <div className="closing-actions">
          <a href={section.primary.href} className="btn btn-primary">
            <WithArrow>{section.primary.label}</WithArrow>
          </a>{" "}
          <a href={section.secondary.href} className="btn btn-outline light">
            {section.secondary.label}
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
