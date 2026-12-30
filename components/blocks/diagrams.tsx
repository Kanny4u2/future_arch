import type { CSSProperties } from "react";
import { cx } from "@/lib/classnames";
import WithArrow from "@/components/ui/WithArrow";
import { ArrowRightIcon } from "@/components/icons/ui";
import { PILLARS, PROGRAMMES, pillarHref } from "@/content/focus";
import { titleCase } from "@/lib/title-case";

export function PillarHub({
  title = "FutureARCH",
  text = "People, places and planet",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <figure className="bp-hub" aria-label={`Seven pillars around one purpose: ${text.toLowerCase()}`}>
      <div className="bp-hub-core">
        <strong>{title}</strong>
        <span>{text}</span>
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

export type PillarItem = { name: string; caption: string; image: string; href: string };

const PILLAR_ITEMS: PillarItem[] = PILLARS.map((p) => ({
  name: p.name,
  caption: p.caption,
  image: p.side.src,
  href: pillarHref(p),
}));

export function PillarCards({ items = PILLAR_ITEMS }: { items?: PillarItem[] }) {
  return (
    <ol className="bp-pillars" aria-label="Contents: the seven pillars">
      {items.map((p, i) => (
        <li key={p.name + i} className={cx("reveal", `d${(i % 4) + 1}`)}>
          <a href={p.href}>
            {p.image && <img className="bp-pillar-img" src={p.image} alt="" loading="lazy" decoding="async" />}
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

export type ProgrammeItem = {
  title: string;
  text: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
  caption: string;
};

const PROGRAMME_ITEMS: ProgrammeItem[] = PROGRAMMES.map((p) => ({
  title: p.title,
  text: p.text,
  cta: p.cta,
  href: p.href,
  image: p.img.src,
  alt: p.img.alt,
  caption: p.img.caption ?? "",
}));

export function Programmes({ items = PROGRAMME_ITEMS }: { items?: ProgrammeItem[] }) {
  return (
    <ul className="bp-programmes">
      {items.map((p, i) => (
        <li key={p.title + i} className={cx("reveal", `d${(i % 3) + 1}`)}>
          <figure className="bp-programme-photo">
            {p.image && <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />}
            {p.caption && <figcaption>{p.caption}</figcaption>}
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
