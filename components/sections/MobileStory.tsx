"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/ui";

/** "From housing policy to sustainable human settlements": one home, step by step. Real site photos only; captions are the client's (Dec 2026). */
const STEPS = [
  {
    src: "/images/site/concrete-slab-foundation-landscape.webp",
    alt: "A bare plot with a concrete slab ready",
    line: "Land, Planning and Enabling Infrastructure",
  },
  {
    src: "/images/site/foundation-groundworks-jcb-workers.webp",
    alt: "Workers and an excavator laying foundations",
    line: "Resilient Infrastructure and Sustainable Housing Foundations",
  },
  {
    src: "/images/site/brick-shell-scaffold-heras-fence.webp",
    alt: "Brick walls rising inside scaffolding",
    line: "Sustainable Construction and Building Standards",
  },
  { src: "/images/site/plot-3-house-for-sale.webp", alt: "A finished family home", line: "Delivering Adequate and Affordable Housing" },
  {
    src: "/images/site/man-hivis-completed-housing-street.webp",
    alt: "A FutureARCH team member on a finished housing street",
    line: "Inclusive, Safe and Resilient Human Settlements",
    end: true,
  },
];

/**
 * Phones only, right after the hero: a guided journey.
 * The section pins to the screen; scrolling down moves through the cards one by one,
 * and while it is in focus every other section fades to grey.
 * With reduced motion it falls back to a plain horizontal swipe.
 */
export default function MobileStory() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [guided, setGuided] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let frame = 0;
    let last = { on: false, step: -1, focus: false };

    // reads layout once per frame and touches React/DOM only when something actually changed
    const measure = () => {
      frame = 0;
      const on = phone.matches && !reduce.matches;
      const el = section.current;
      let step = 0;
      let focus = false;
      if (el && on) {
        const r = el.getBoundingClientRect();
        const run = Math.max(1, el.offsetHeight - window.innerHeight); // scroll distance while pinned
        const progress = Math.min(1, Math.max(0, -r.top / run));
        step = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
        // in focus from when it reaches the top until it is about to leave
        focus = r.top < window.innerHeight * 0.25 && r.bottom > window.innerHeight * 0.75;
      }
      if (on !== last.on) setGuided(on);
      if (step !== last.step) setActive(step);
      if (focus !== last.focus) root.classList.toggle("story-focus", focus);
      last = { on, step, focus };
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    phone.addEventListener("change", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      phone.removeEventListener("change", onScroll);
      reduce.removeEventListener("change", onScroll);
      root.classList.remove("story-focus");
    };
  }, []);

  /** a dot jumps to the scroll position where that card is shown */
  const go = (i: number) => {
    const el = section.current;
    if (!el) return;
    if (!guided) {
      el.querySelectorAll(".mstory-card")[i]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      return;
    }
    const run = el.offsetHeight - window.innerHeight;
    const top = window.scrollY + el.getBoundingClientRect().top + ((i + 0.5) / STEPS.length) * run;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={section}
      className={guided ? "mstory is-guided" : "mstory"}
      style={{ "--steps": STEPS.length, "--active": active } as React.CSSProperties}
      aria-labelledby="mstory-title"
    >
      <div className="mstory-pin">
        <div className="container">
          <h2 id="mstory-title" className="heading-section mstory-title">
            From Housing Policy to <span className="accent">Sustainable Human Settlements</span>
          </h2>
          <p className="mstory-lead">Translating housing policy into safe, adequate, affordable and resilient communities.</p>
          <p className="mstory-hint">{guided ? "Keep scrolling through the build" : "Swipe through the build"}</p>
        </div>

        <div className="mstory-viewport">
          <ol className="mstory-track" aria-label="From housing policy to sustainable human settlements, in five steps">
            {STEPS.map((s, i) => (
              <li
                key={s.src}
                className={["mstory-card", s.end && "is-end", i === active && "is-current"].filter(Boolean).join(" ")}
                aria-current={i === active ? "step" : undefined}
              >
                <img src={s.src} alt={s.alt} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                <div className="mstory-cap">
                  <p>{s.line}</p>
                  {s.end && (
                    <a href="#housing" className="mstory-link">
                      See what we advise on
                      <ArrowRightIcon />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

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
      </div>
    </section>
  );
}
