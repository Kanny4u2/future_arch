"use client";

import { useEffect, useState } from "react";

export type Slide = { src: string; caption?: string };

/** Full-bleed background that cross-fades through the images. Under "reduce motion" it swaps without the fade. */
export default function HeroSlides({ slides, interval = 6000, captionClass }: { slides: Slide[]; interval?: number; captionClass?: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);

  const caption = slides[active]?.caption;

  return (
    <>
      <div className="dn-slides" aria-hidden="true">
        {slides.map((s, i) => (
          <img key={s.src} src={s.src} alt="" decoding="async" className={i === active ? "is-active" : undefined} />
        ))}
      </div>
      {caption && (
        <p className={captionClass}>
          <span className="hero-caption-dot" aria-hidden="true" />
          {caption}
        </p>
      )}
    </>
  );
}
