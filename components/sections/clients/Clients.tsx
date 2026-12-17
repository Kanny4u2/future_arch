import SectionHeading from "@/components/ui/SectionHeading";
import { AUDIENCE_ICONS } from "@/components/icons/services";
import { CLIENTS } from "@/content/clients";
import { cx, reveal } from "@/lib/classnames";

/** "Who we work with": six audience tiles, each with its own icon. */
export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <SectionHeading
          align="center"
          className="clients-title"
          title={
            <>
              {"Who we "}
              <span className="accent">work with</span>
            </>
          }
        />
        <ul className="aud-grid" aria-label="Who we work with">
          {CLIENTS.map((c, i) => (
            <li key={c.name} className={cx("aud", reveal(i % 3))}>
              <span className="aud-ic">{AUDIENCE_ICONS[c.icon]}</span>
              <span className="aud-name">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
