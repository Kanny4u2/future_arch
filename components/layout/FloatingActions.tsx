"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/content/site";
import { useSite } from "@/components/layout/SiteContent";
import { cx } from "@/lib/classnames";

/** WhatsApp number in international form, digits only: "+44 74403 26461" -> "447440326461" */
const WHATSAPP = CONTACT.phones[0]?.number.replace(/\D/g, "") ?? "";

/**
 * Floating buttons on every page:
 * Support Our Mission above WhatsApp on the right (hidden on the support page itself), back to top on the left (after scrolling).
 * On phones they cover content, so they only show after scrolling back up.
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [away, setAway] = useState(true);
  const { floating } = useSite();
  const onSupportPage = usePathname() === floating.supportHref;

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 600);
      if (y <= 600) setAway(true);
      else if (Math.abs(y - lastY) > 8) setAway(y > lastY);
      else return;
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <button
        type="button"
        className={cx("fab fab-top", showTop && "is-visible", away && "is-away")}
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>

      {!onSupportPage && (
        <a className={cx("fab fab-donate", away && "is-away")} href={floating.supportHref}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-7.5-4.6-9.7-9.3C.8 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z" />
          </svg>
          {floating.supportLabel}
        </a>
      )}

      {WHATSAPP && (
        <a
          className={cx("fab fab-whatsapp", away && "is-away")}
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(floating.whatsappMessage)}`}
          target="_blank"
          rel="noopener"
          aria-label="Chat with FutureARCH on WhatsApp"
        >
          <img src="/images/whatsapp.png" alt="" width="52" height="52" />
        </a>
      )}
    </>
  );
}
