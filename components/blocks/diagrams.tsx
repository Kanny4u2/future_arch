import type { CSSProperties } from "react";
import { cx } from "@/lib/classnames";
import WithArrow from "@/components/ui/WithArrow";
import { ArrowRightIcon } from "@/components/icons/ui";
import { PILLARS, PROGRAMMES, pillarHref } from "@/content/focus";
import { titleCase } from "@/lib/title-case";

/** Seven pillars around one purpose (blueprint page 04). Every node opens its pillar page. */
export function PillarHub() {
  return (
    <figure className="bp-hub" aria-label="Seven pillars around one purpose: people, places and planet">
      <div className="bp-hub-core">
        <strong>FutureARCH</strong>
        <span>People, places and planet</span>
      </div>
      <ul>
        {PILLARS.map((p, i) => (
          <li key={p.slug} style={{ "--i": i } as CSSProperties}>
            <a href={pillarHref(p)}>{p.short}</a>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Seven tappable topic cards (under the hub, and on the homepage). */
export function PillarCards() {
  return (
    <ol className="bp-pillars" aria-label="Contents: the seven pillars">
      {PILLARS.map((p, i) => (
        <li key={p.slug} className={cx("reveal", `d${(i % 4) + 1}`)}>
          <a href={pillarHref(p)}>
            <img className="bp-pillar-img" src={p.side.src} alt="" loading="lazy" decoding="async" />
            <span className="bp-pillar-text">
              <h3 className="heading-card">{titleCase(p.name)}</h3>
              <span className="text-small">{p.caption}</span>
            </span>
            <ArrowRightIcon />
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Research & Academic Collaboration and the 2027 summer schools, as in the client's reference screenshot. */
export function Programmes() {
  return (
    <ul className="bp-programmes">
      {PROGRAMMES.map((p, i) => (
        <li key={p.title} className={cx("reveal", `d${i + 1}`)}>
          <figure className="bp-programme-photo">
            <img src={p.img.src} alt={p.img.alt} loading="lazy" decoding="async" />
            {p.img.caption && <figcaption>{p.img.caption}</figcaption>}
          </figure>
          <div>
            <h3 className="heading-card">{titleCase(p.title)}</h3>
            <p className="text-small">{p.text}</p>
            <a className="txtlink" href={p.href}>
              <WithArrow>{p.cta}</WithArrow>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
