"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/content/site";
import { SUPPORT } from "@/content/focus";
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
  const onSupportPage = usePathname() === "/donate";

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
        <a className={cx("fab fab-donate", away && "is-away")} href="/donate">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-7.5-4.6-9.7-9.3C.8 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z" />
          </svg>
          {SUPPORT.label}
        </a>
      )}

      {WHATSAPP && (
        <a
          className={cx("fab fab-whatsapp", away && "is-away")}
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello FutureARCH, ")}`}
          target="_blank"
          rel="noopener"
          aria-label="Chat with FutureARCH on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
            <path d="M12.04 2C6.53 2 2.06 6.46 2.06 11.97c0 1.76.46 3.48 1.34 5L2 22l5.16-1.35a9.96 9.96 0 0 0 4.88 1.25h.01c5.5 0 9.97-4.47 9.97-9.97A9.92 9.92 0 0 0 12.04 2zm0 18.22h-.01a8.27 8.27 0 0 1-4.22-1.16l-.3-.18-3.06.8.82-2.98-.2-.31a8.24 8.24 0 0 1-1.27-4.42c0-4.57 3.72-8.28 8.29-8.28a8.27 8.27 0 0 1 8.28 8.29c0 4.57-3.72 8.24-8.33 8.24z" />
          </svg>
        </a>
      )}
    </>
  );
}
