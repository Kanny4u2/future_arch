"use client";

import { useState } from "react";
import { cx } from "@/lib/classnames";
import type { PageSections } from "@/content/page-sections";
import { titleCase } from "@/lib/title-case";

/**
 * Our Approach: six stages in one continuous cycle around FutureARCH (the client's diagram, Revision Brief 29 Dec 2026).
 * Each card shows its stage and expected output; choosing a card opens what the stage involves,
 * in a panel under the cycle on wide screens and inside the card on phones.
 */
type CycleContent = PageSections["our-approach"]["cycle"];

export function MethodCycle({ content }: { content: CycleContent }) {
  const stages = content.stages;
  const [open, setOpen] = useState(0);
  const current = stages[Math.min(open, stages.length - 1)];
  if (!current) return null;
  return (
    <figure className="mc">
      <div className="mc-ring">
        <div className="mc-core" aria-hidden="true">
          <strong>{content.centreTitle}</strong>
          {content.centreLines.map((l, i) => (
            <span key={l.text + i}>{l.text}</span>
          ))}
        </div>
        <ol aria-label="Research-to-delivery cycle, six stages">
          {stages.slice(0, 6).map((s, i) => {
            const n = String(i + 1).padStart(2, "0");
            const selected = i === open;
            return (
              <li key={s.title} className={cx("mc-stage", `mc-s${i + 1}`, selected && "is-open")}>
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-controls={`mc-detail-${i}`}
                  onClick={() => setOpen(i)}
                >
                  <span className="mc-n">{n}</span>
                  <span className="mc-title">{titleCase(s.title)}</span>
                  <span className="mc-output">{s.output}</span>
                </button>
                {/* phones: the stage opens inside its own card */}
                <p className="mc-inline" id={`mc-detail-${i}`} hidden={!selected}>
                  {s.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
      {/* wide screens: the chosen stage explained under the cycle */}
      <div className="mc-panel" aria-live="polite">
        <span className="mc-n">{String(open + 1).padStart(2, "0")}</span>
        <div>
          <p className="mc-panel-title">{titleCase(current.title)}</p>
          <p className="mc-panel-text">{current.detail}</p>
          <p className="mc-panel-output">
            <span>{content.outputLabel}</span> {current.output}
          </p>
        </div>
      </div>
      {content.caption && <figcaption>{content.caption}</figcaption>}
    </figure>
  );
}
