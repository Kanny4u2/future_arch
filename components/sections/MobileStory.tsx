"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/ui";
import type { PageSections } from "@/content/page-sections";

type Story = PageSections["work"]["story"];

/**
 * Phones only, right after the hero: a guided journey.
 * The section pins to the screen; scrolling down moves through the cards one by one,
 * and while it is in focus every other section fades to grey.
 * With reduced motion it falls back to a plain horizontal swipe.
 */
/** "From housing policy to sustainable human settlements": one home, step by step. Edited under Other pages → Our Work → Story. */
export default function MobileStory({ content }: { content: Story }) {
  const STEPS = content.steps.filter((s) => s.image).map((s, i, all) => ({ src: s.image, alt: s.alt, line: s.line, end: i === all.length - 1 }));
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
  }, [STEPS.length]);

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
            {`${content.title} `}
            <span className="accent">{content.accent}</span>
          </h2>
          <p className="mstory-lead">{content.lead}</p>
          <p className="mstory-hint">{guided ? content.hintGuided : content.hintSwipe}</p>
        </div>

        <div className="mstory-viewport">
          <ol className="mstory-track" aria-label={`${content.title} ${content.accent}, in ${STEPS.length} steps`}>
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
                    <a href={content.endHref} className="mstory-link">
                      {content.endLabel}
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
