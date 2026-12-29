import type { CSSProperties } from "react";
import { cx } from "@/lib/classnames";
import WithArrow from "@/components/ui/WithArrow";
import { ArrowRightIcon } from "@/components/icons/ui";
import { METHOD_STAGES, PILLARS, PROGRAMMES, pillarHref } from "@/content/focus";
import { titleCase } from "@/lib/title-case";

/**
 * The six-stage research-to-delivery cycle, as HTML (blueprint page 03).
 * Each stage opens to explain itself; the last one leads back to the first.
 */
export function MethodCycle({ expandable = true }: { expandable?: boolean }) {
  return (
    <figure className="bp-cycle">
      <ol aria-label="Research-to-delivery cycle, six stages">
        {METHOD_STAGES.map((s, i) => (
          <li key={s.title} className={cx("bp-cycle-stage reveal", `d${(i % 3) + 1}`)}>
            {expandable ? (
              <details>
                <summary>
                  <strong>
                    <span>{titleCase(s.title)}</span>
                  </strong>
                  <span>{s.text}</span>
                </summary>
                <p>{s.detail}</p>
              </details>
            ) : (
              <div className="bp-cycle-static">
                <strong>
                    <span>{titleCase(s.title)}</span>
                  </strong>
                <span>{s.text}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
      <figcaption>Evidence and learning inform the next cycle.</figcaption>
    </figure>
  );
}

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
          {}
          <img src={p.img.src} alt={p.img.alt} loading="lazy" decoding="async" />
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
