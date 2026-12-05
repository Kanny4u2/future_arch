"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { cx } from "@/lib/classnames";
import { GALLERY, GALLERY_FILTERS, type GalleryItem } from "@/content/gallery";

type Filter = (typeof GALLERY_FILTERS)[number];

/** Repeat a list until it has at least `min` items, so a short filter result still fills a wide row. */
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
      {/* the set is rendered twice; the track moves by half its width for a seamless loop */}
      <div className="gal-track">
        {[0, 1].flatMap((copy) =>
          loop.map(({ item, n }, i) => (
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
              <span className="gal-num">
                {String(n).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")}
              </span>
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

/** "Our work, in pictures": filter chips over two rows that drift in opposite directions. */
export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const numbered = GALLERY.map((item, i) => ({ item, n: i + 1 }));
  const shown = numbered.filter(({ item }) => filter === "All" || item.category === filter);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <SectionHeading
          tone="dark"
          title={
            <>
              Our work, <span className="accent">in pictures.</span>
            </>
          }
          description="Forums, dialogues and the people turning commitments into action."
        />
        <div className="gal-filters reveal d2" role="group" aria-label="Filter gallery">
          {GALLERY_FILTERS.map((f) => (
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
        {/* keys restart the rows when the filter changes (the wrapper keeps its scroll-reveal state) */}
        <Row key={`a-${filter}`} items={shown} />
        <Row key={`b-${filter}`} items={[...shown].reverse()} reverse />
      </div>
    </section>
  );
}
