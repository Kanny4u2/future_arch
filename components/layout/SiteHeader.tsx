"use client";

import { useState } from "react";
import Logo from "@/components/ui/Logo";
import WithArrow from "@/components/ui/WithArrow";
import { spaced } from "@/components/ui/spaced";
import { useScrolled } from "@/hooks/useScrolled";
import { cx } from "@/lib/classnames";
import { useSite } from "@/components/layout/SiteContent";

/** Fixed top bar: logo, main menu (burger on small screens), and CTA. */
export default function SiteHeader({ current = "/" }: { current?: string }) {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);
  const { header } = useSite();

  return (
    <header className={cx("nav on-dark", scrolled && "scrolled")} id="nav">
      <div className="nav-inner">
        <a className="logo" href="/">
          <Logo />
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
            header.menu,
            (link) => (
              <a
                href={link.href}
                className={current === link.href || current.startsWith(`${link.href}/`) ? "active" : undefined}
              >
                {link.label}
              </a>
            ),
            (link) => link.label,
          )}
          <a href={header.button.href} className="nav-menu-cta">
            {header.button.label}
          </a>
        </nav>
        <div className="nav-right">
          <a className="btn btn-primary btn-sm nav-cta-btn" href={header.button.href}>
            <WithArrow>{header.button.label}</WithArrow>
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
