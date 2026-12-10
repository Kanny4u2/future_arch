"use client";

import { useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons/ui";
import WithArrow from "@/components/ui/WithArrow";
import { spaced } from "@/components/ui/spaced";
import { useDismiss } from "@/hooks/useDismiss";
import { useScrolled } from "@/hooks/useScrolled";
import { cx } from "@/lib/classnames";
import { ARABIC_HOME, MAIN_NAV, GET_INVOLVED } from "@/content/site";

/** Fixed top bar: logo, main menu (burger on small screens), CTA and language switch. */
export default function SiteHeader({ current = "/" }: { current?: string }) {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  useDismiss({ active: langOpen, onDismiss: () => setLangOpen(false), outsideOf: langRef });

  return (
    <header className={cx("nav on-dark", scrolled && "scrolled")} id="nav">
      <div className="nav-inner">
        <a className="logo" href="/">
          <img
            decoding="async"
            className="logo-img"
            src="/images/futurearch-logo-light.svg"
            alt="FutureARCH"
            width="332"
            height="98"
          />
        </a>
        <nav
          className={cx("nav-menu", menuOpen && "open")}
          id="menu"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) {
              setMenuOpen(false);
            }
          }}
        >
          {spaced(
            MAIN_NAV,
            (link) => (
              <a href={link.href} className={link.href === current ? "active" : undefined}>
                {link.label}
              </a>
            ),
            (link) => link.label,
          )}{" "}
          <a className="nav-menu-lang" href={ARABIC_HOME} lang="ar">
            العربية
          </a>
        </nav>
        <div className="nav-right">
          <a className="btn btn-primary btn-sm nav-cta-btn" href={GET_INVOLVED}>
            <WithArrow>Get involved</WithArrow>
          </a>
          <div className="lang-wrap" ref={langRef}>
            <button
              className="lang"
              id="langBtn"
              aria-haspopup="true"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((o) => !o)}
            >
              {"ENG "}
              <ChevronDownIcon />
            </button>
            <div className={cx("lang-menu", langOpen && "open")} id="langMenu" role="menu">
              <a className="lang-opt active" href="/" role="menuitem">
                English
              </a>{" "}
              <a className="lang-opt" href={ARABIC_HOME} role="menuitem" lang="ar">
                العربية
              </a>
            </div>
          </div>
          <button
            className={cx("burger", menuOpen && "open")}
            id="burger"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
