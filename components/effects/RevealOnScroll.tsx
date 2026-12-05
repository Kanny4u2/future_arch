"use client";

import { useEffect } from "react";

/**
 * Adds `.in` to every `.reveal` element when it scrolls into view, which plays its fade/slide-in
 * transition (see styles/ui.css). One shared observer for the whole page.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
