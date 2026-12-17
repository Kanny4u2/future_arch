"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/ui";

/** "From mud to home": one home, step by step. Real site photos only. */
const STEPS = [
  { src: "/images/site/concrete-slab-foundation-landscape.webp", alt: "A bare plot with a concrete slab ready", line: "It starts with bare ground." },
  { src: "/images/site/foundation-groundworks-jcb-workers.webp", alt: "Workers and an excavator laying foundations", line: "Foundations go in, built to last." },
  { src: "/images/site/brick-shell-scaffold-heras-fence.webp", alt: "Brick walls rising inside scaffolding", line: "Walls rise, brick by brick." },
  { src: "/images/site/plot-3-house-for-sale.webp", alt: "A finished family home", line: "Until a family has a safe home." },
  { src: "/images/site/man-hivis-completed-housing-street.webp", alt: "A FutureARCH team member on a finished housing street", line: "This is what we work for.", end: true },
];

/**
 * Phones only: a short story right after the hero.
 * A human line first, then a swipeable sequence from bare ground to a finished street.
 */
export default function MobileStory() {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // the dot and counter follow whichever card is mostly in view
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const li = track.current?.querySelectorAll("li")[i];
    li?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <section className="mstory" aria-labelledby="mstory-title">
      <div className="container">
        <h2 id="mstory-title" className="mstory-title">
          Every safe home starts with <span className="accent">someone on the ground.</span>
        </h2>
        <p className="mstory-hint">
          From mud to home <span aria-hidden="true">· swipe</span>
        </p>
      </div>

      <ol ref={track} className="mstory-track" aria-label="From mud to home, in five steps">
        {STEPS.map((s, i) => (
          <li key={s.src} data-i={i} className={s.end ? "mstory-card is-end" : "mstory-card"}>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
            <div className="mstory-cap">
              <span className="mstory-step">
                {String(i + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              </span>
              <p>{s.line}</p>
              {s.end && (
                <a href="/work" className="mstory-link">
                  See our work
                  <ArrowRightIcon />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="container mstory-dots" role="group" aria-label="Choose a step">
        {STEPS.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={i === active ? "is-active" : undefined}
            aria-label={`Step ${i + 1}: ${s.line}`}
            aria-current={i === active ? "step" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
