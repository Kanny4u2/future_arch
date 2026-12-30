import SectionHeading from "@/components/ui/SectionHeading";
import { AUDIENCE_ICONS } from "@/components/icons/services";
import { CLIENTS } from "@/content/clients";
import { PAGE_SECTIONS, type PageSections } from "@/content/page-sections";
import { cx, reveal } from "@/lib/classnames";

/** "Who we work with": six audience tiles, each with its own icon. */
/** The names are edited under Other pages → About; each keeps the icon of its place in the list. */
export default function Clients({ content = PAGE_SECTIONS.about.partners }: { content?: PageSections["about"]["partners"] }) {
  const items = content.items.filter((c) => c.name).slice(0, CLIENTS.length);
  return (
    <section className="clients">
      <div className="container">
        <SectionHeading
          align="center"
          className="clients-title"
          title={
            <>
              {`${content.title} `}
              <span className="accent">{content.accent}</span>
            </>
          }
        />
        <ul className="aud-grid" aria-label={`${content.title} ${content.accent}`}>
          {items.map((c, i) => (
            <li key={c.name + i} className={cx("aud", reveal(i % 3))}>
              <span className="aud-ic">{AUDIENCE_ICONS[CLIENTS[i].icon]}</span>
              <span className="aud-name">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
