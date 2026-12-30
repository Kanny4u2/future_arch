import type { ReactNode } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { cx } from "@/lib/classnames";
import { SUPPORT, type Step } from "@/content/focus";
import { PHOTO_CAPTIONS } from "@/content/photos";
import { SDG_DISCLAIMER, SDG_LINKS, SDG_NAMES, sdgIcon } from "@/content/sdg";
import { titleCase } from "@/lib/title-case";
import { SiteText } from "@/components/layout/SiteContent";

/*
 * Building blocks for the blueprint pages (styles/blocks.css).
 * Every page is: PageHero, then Sections holding Cards, Flow, Bars, SdgRow and Actions.
 */

export type Action = { label: string; href: string; variant?: "primary" | "outline" };

/** Buttons. On dark backgrounds the outline button turns light. */
export function Actions({ items, dark = false, className }: { items: Action[]; dark?: boolean; className?: string }) {
  return (
    <div className={cx("bp-actions", className)}>
      {items.map((a, i) => {
        const primary = (a.variant ?? (i === 0 ? "primary" : "outline")) === "primary";
        return (
          <a
            key={a.href + a.label}
            href={a.href}
            className={cx("btn", primary ? "btn-primary" : "btn-outline", dark && !primary && "light")}
          >
            <WithArrow>{a.label}</WithArrow>
          </a>
        );
      })}
    </div>
  );
}

type HeroProps = {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: string;
  /** background photo; `credit` shows under the hero as a small caption */
  photo?: { src: string; credit?: string; position?: string };
  actions?: Action[];
};

/** Dark page header with an optional photo behind it. */
export function PageHero({ title, lead, eyebrow, photo, actions }: HeroProps) {
  return (
    <section className={cx("bp-hero on-dark", photo && "has-photo")}>
      {photo && (
        <img
          className="bp-hero-bg"
          src={photo.src}
          alt=""
          decoding="async"
          fetchPriority="high"
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      )}
      <div className="bp-hero-shade" aria-hidden="true" />
      <div className="container">
        <SectionHeading as="h1" size="display" tone="dark" eyebrow={eyebrow} title={title} description={lead} />
        {actions && <Actions items={actions} dark className="reveal d3" />}
      </div>
      {photo?.credit && <p className="bp-credit container">{photo.credit}</p>}
    </section>
  );
}

type SectionProps = {
  id?: string;
  title?: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  tone?: "white" | "tint" | "navy";
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
  /** a photo beside the text: heading and content on one side, the photo on the other; two photos sit side by side */
  photo?: SidePhoto | SidePhoto[];
  photoSide?: "left" | "right";
  /** content shown under the photo */
  aside?: ReactNode;
};

/** `title` shows in bold before the caption */
export type SidePhoto = { src: string; alt: string; title?: string; caption?: string; position?: string };

function SideFigure({ photo, className }: { photo: SidePhoto; className?: string }) {
  const caption = photo.caption ?? PHOTO_CAPTIONS[photo.src];
  return (
    <figure className={cx("bp-side-photo reveal", className)}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      {(photo.title || caption) && (
        <figcaption>
          {photo.title && <strong>{photo.title}</strong>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/** A page section with an optional heading. */
export function Section({
  id,
  title,
  eyebrow,
  lead,
  tone = "white",
  align = "left",
  children,
  className,
  photo,
  photoSide = "right",
  aside,
}: SectionProps) {
  const heading = (title || eyebrow) && (
    <SectionHeading
      className="bp-head"
      eyebrow={eyebrow}
      title={title ?? ""}
      description={lead}
      align={photo ? "left" : align}
      tone={tone === "navy" ? "dark" : "light"}
    />
  );
  const photos = photo ? (Array.isArray(photo) ? photo : [photo]) : [];
  return (
    <section id={id} className={cx("bp-sec", `bp-${tone}`, tone === "navy" && "on-dark", className)}>
      {photos.length > 0 ? (
        <div className={cx("container bp-with-photo", photoSide === "left" && "is-left")}>
          <div className="bp-with-photo-text">
            {heading}
            {children}
          </div>
          <div className="bp-with-photo-side">
            {photos.length === 1 ? (
              <SideFigure photo={photos[0]} className="d2" />
            ) : (
              <div className="bp-side-photos">
                {photos.map((p, i) => (
                  <SideFigure key={p.src} photo={p} className={`d${i + 2}`} />
                ))}
              </div>
            )}
            {aside}
          </div>
        </div>
      ) : (
        <div className="container">
          {heading}
          {children}
        </div>
      )}
    </section>
  );
}

export type CardItem = Step & { href?: string; cta?: string; tag?: string; img?: { src: string; alt: string } };

/** A grid of short cards; a card with `href` is a link. */
export function Cards({
  items,
  cols = 3,
  numbered = false,
  className,
}: {
  items: CardItem[];
  cols?: 2 | 3 | 4;
  numbered?: boolean;
  className?: string;
}) {
  return (
    <ul className={cx("bp-cards", `bp-cols-${cols}`, numbered && "is-numbered", className)}>
      {items.map((c, i) => {
        const body = (
          <>
            {c.img && <img className="bp-card-img" src={c.img.src} alt={c.img.alt} loading="lazy" decoding="async" />}
            <div className="bp-card-body">
              {c.tag && <span className="bp-tag">{c.tag}</span>}
              <h3 className="heading-card">{titleCase(c.title)}</h3>
              <p className="text-small">{c.text}</p>
              {c.href && c.cta && (
                <span className="txtlink">
                  <WithArrow>{c.cta}</WithArrow>
                </span>
              )}
            </div>
          </>
        );
        return (
          <li key={c.title} className={cx("bp-card reveal", `d${(i % 4) + 1}`, c.href && "is-link")}>
            {c.href ? <a href={c.href}>{body}</a> : body}
          </li>
        );
      })}
    </ul>
  );
}

/** Steps joined by arrows: blue, then teal, then green (the blueprint's diagram colours). */
export function Flow({ steps, label, numbered = false }: { steps: Step[]; label: string; numbered?: boolean }) {
  return (
    <ol className="bp-flow" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s.title} className={cx("bp-flow-step reveal", `d${i + 1}`)}>
          <strong>
            {numbered && <span className="bp-flow-n">{String(i + 1).padStart(2, "0")}</span>}
            <span>{titleCase(s.title)}</span>
          </strong>
          <span>{s.text}</span>
        </li>
      ))}
    </ol>
  );
}

/** Horizontal percentage bars with the source and its limits underneath. */
export function Bars({
  rows,
  source,
  label,
}: {
  /** `key` marks the one figure that carries the accent; the rest stay neutral */
  rows: { label: string; value: number; key?: boolean }[];
  source: string;
  label: string;
}) {
  // one number format per chart: if any value has a decimal, all get one
  const digits = rows.some((r) => !Number.isInteger(r.value)) ? 1 : 0;
  return (
    <figure className="bp-bars">
      <ul aria-label={label}>
        {rows.map((r) => (
          <li key={r.label}>
            <span className="bp-bar-head">
              <span className="bp-bar-label">{r.label}</span>
              <span className="bp-bar-value">{`${r.value.toFixed(digits)}%`}</span>
            </span>
            <span className="bp-bar-track">
              <span className={cx("bp-bar", r.key && "is-key")} style={{ width: `${r.value}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <figcaption>{source}</figcaption>
    </figure>
  );
}

/** Official SDG icons, intact, each linked to nothing (they are alignment, not proof of impact). */
export function SdgRow({ goals, size = "md" }: { goals: number[]; size?: "sm" | "md" }) {
  return (
    <ul className={cx("bp-sdgs", `is-${size}`)}>
      {goals.map((n) => (
        <li key={n}>
          {}
          <img
            src={sdgIcon(n)}
            alt={`Goal ${n}: ${SDG_NAMES[n]}`}
            width={466}
            height={466}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

/** Goals with a line each on how FutureARCH contributes (homepage). Icons stay intact and unlinked. */
export function GoalCards({ goals }: { goals: { n: number; text: string }[] }) {
  // only real goal numbers have official UN artwork
  const valid = goals.filter((g) => Number.isInteger(g.n) && g.n >= 1 && g.n <= 17);
  return (
    <ul className="bp-goal-cards">
      {valid.map((g, i) => (
        <li key={g.n} className={cx("reveal", `d${(i % 4) + 1}`)}>
          <img src={sdgIcon(g.n)} alt={`Goal ${g.n}: ${SDG_NAMES[g.n]}`} width={466} height={466} loading="lazy" decoding="async" />
          <p className="text-small">{g.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** The UN disclaimer, required wherever SDG icons are shown. */
export function SdgNotice() {
  return (
    <p className="bp-sdg-notice">
      {SDG_DISCLAIMER}{" "}
      {SDG_LINKS.map((l, i) => (
        <span key={l.href}>
          {i > 0 && " | "}
          <a href={l.href} target="_blank" rel="noopener">
            {l.label}
          </a>
        </span>
      ))}
    </p>
  );
}

/** Related goals block used at the foot of pillar and project pages: text and buttons beside the icons, the UN notice underneath. */
export function RelatedGoals({ goals, actions }: { goals: number[]; actions?: Action[] }) {
  return (
    <div className="bp-related reveal">
      <div className="bp-related-main">
        <div className="bp-related-text">
          <p className="eyebrow">
            <SiteText group="labels" name="relatedGoalsEyebrow" />
          </p>
          <h3 className="heading-sub">
            <SiteText group="labels" name="relatedGoalsTitle" />
          </h3>
          <p className="text-body">
            This work supports {goals.length} of the 17 UN goals:{" "}
            {goals.map((n, i) => (
              <span key={n}>
                {i > 0 && (i === goals.length - 1 ? " and " : ", ")}
                {SDG_NAMES[n]?.toLowerCase()}
              </span>
            ))}
            .
          </p>
          {actions && <Actions items={actions} />}
        </div>
        <SdgRow goals={goals} size="sm" />
      </div>
      <SdgNotice />
    </div>
  );
}

/** A short status label: published / under development / proposed. */
export function Status({ children }: { children: string }) {
  return <span className={cx("bp-status", `is-${children.toLowerCase().replace(/\s+/g, "-")}`)}>{children}</span>;
}

/** Small italic caption for diagrams and figures. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="bp-note">{children}</p>;
}

/** The fundamental theme of FutureARCH, as a quiet full-width statement. */
export function ThemeLine({ children, label = "Our founding principle" }: { children: string; label?: string }) {
  return (
    <section className="bp-theme" aria-label="Our fundamental theme">
      <div className="container">
        <blockquote className="reveal">
          <p>{children}</p>
          {label && <footer>{label}</footer>}
        </blockquote>
      </div>
    </section>
  );
}

/** Support Our Mission: funding, sponsorship and institutional collaboration, by enquiry (no payments yet). */
export type SupportContent = {
  title: string;
  text: string;
  body: string;
  actions: { label: string; href: string }[];
  photo: string;
};

export function SupportBand({ content = SUPPORT }: { content?: SupportContent }) {
  return (
    <Section tone="navy" className="bp-support" align="center" title={content.title} lead={content.text}>
      {content.photo && <img className="bp-support-bg" src={content.photo} alt="" loading="lazy" decoding="async" />}
      {content.body && <p className="text-body bp-support-body reveal d2">{content.body}</p>}
      <Actions className="is-center reveal d3" dark items={content.actions} />
    </Section>
  );
}
