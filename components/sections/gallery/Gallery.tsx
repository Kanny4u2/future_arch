"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { cx } from "@/lib/classnames";
import { GALLERY } from "@/content/gallery";
import type { PageSections } from "@/content/page-sections";

type GalleryContent = PageSections["work"]["gallery"];
type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: string;
  width: number;
  height: number;
  focus?: string;
};

const KNOWN = new Map(GALLERY.map((g) => [g.src, g]));

const fill = <T,>(list: T[], min: number) => {
  const out = [...list];
  while (out.length < min && list.length) out.push(...list);
  return out;
};

function Row({ items, reverse }: { items: { item: GalleryItem; n: number }[]; reverse?: boolean }) {
  const loop = fill(items, 8);
  return (
    <div
      className={cx("gal-row", reverse && "is-reverse")}
      style={{ "--dur": `${loop.length * 7}s` } as React.CSSProperties}
    >
      <div className="gal-track">
        {[0, 1].flatMap((copy) =>
          loop.map(({ item }, i) => (
            <figure key={`${copy}-${i}`} className="gal-card" aria-hidden={copy === 1 || undefined}>
              <img
                src={item.src}
                alt={copy === 1 ? "" : item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                style={item.focus === "top" ? { objectPosition: "top" } : undefined}
              />
              <figcaption>
                <span className="gal-cat">{item.category}</span>
                {item.caption}
              </figcaption>
            </figure>
          )),
        )}
      </div>
    </div>
  );
}

export default function Gallery({ content }: { content: GalleryContent }) {
  const items: GalleryItem[] = content.photos
    .filter((p) => p.image)
    .map((p) => {
      const k = KNOWN.get(p.image);
      return {
        src: p.image,
        alt: p.alt,
        caption: p.caption,
        category: p.category,
        width: k?.width ?? 1600,
        height: k?.height ?? 1200,
        focus: k?.focus,
      };
    });
  const filters = [content.allLabel, ...new Set(items.map((i) => i.category).filter(Boolean))];
  const [filter, setFilter] = useState(content.allLabel);
  const numbered = items.map((item, i) => ({ item, n: i + 1 }));
  const shown = numbered.filter(({ item }) => filter === content.allLabel || item.category === filter);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <SectionHeading
          tone="dark"
          title={
            <>
              {`${content.title} `}
              <span className="accent">{content.accent}</span>
            </>
          }
          description={content.lead}
        />
        <div className="gal-filters reveal d2" role="group" aria-label="Filter gallery">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={cx("gal-chip", filter === f && "is-active")}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="gal-rows reveal d3">
        <Row key={`a-${filter}`} items={shown} />
        <Row key={`b-${filter}`} items={[...shown].reverse()} reverse />
      </div>
    </section>
  );
}
