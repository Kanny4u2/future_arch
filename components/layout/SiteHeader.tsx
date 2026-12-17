"use client";

import { useState } from "react";
import WithArrow from "@/components/ui/WithArrow";
import { spaced } from "@/components/ui/spaced";
import { useScrolled } from "@/hooks/useScrolled";
import { cx } from "@/lib/classnames";
import { MAIN_NAV, GET_INVOLVED } from "@/content/site";

/** Fixed top bar: logo, main menu (burger on small screens), and CTA. */
export default function SiteHeader({ current = "/" }: { current?: string }) {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={cx("nav on-dark", scrolled && "scrolled")} id="nav">
      <div className="nav-inner">
        <a className="logo" href="/">
          <picture>
            <source type="image/webp" srcSet="/images/futurearch-logo.webp" />
            <img className="logo-img" src="/images/futurearch-logo.png" alt="FutureARCH" width="790" height="216" decoding="async" />
          </picture>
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
          )}
        </nav>
        <div className="nav-right">
          <a className="btn btn-primary btn-sm nav-cta-btn" href={GET_INVOLVED}>
            <WithArrow>Get involved</WithArrow>
          </a>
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
