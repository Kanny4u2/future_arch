import { cx } from "@/lib/classnames";

/**
 * FutureARCH logo, redrawn from the original artwork so every element reads at
 * small sizes: the asymmetric house outline, the leaf rising inside it, and the
 * growing community (homes and trees along a rising ground line).
 * The wordmark is live text: "Future" in white, "ARCH" in green, set in Anton,
 * close to the original's tall condensed lettering.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("logo-lockup", className)}>
      <svg className="logo-mark" viewBox="0 0 290 432" aria-hidden="true" focusable="false">
        {/* house outline: peak off-centre to the right, as in the original */}
        <path
          d="M12 424 V150 L205 12 L278 86 V424 Z"
          fill="none"
          stroke="#fff"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        {/* leaf */}
        <path
          d="M52 404 C20 300 40 170 214 64 C232 196 182 318 62 344 C58 362 56 382 52 404 Z"
          fill="#27a33b"
        />
        {/* leaf vein */}
        <path d="M56 396 C70 300 120 200 196 96" fill="none" stroke="#0f1a14" strokeWidth="9" strokeLinecap="round" />
        {/* rising ground line */}
        <path d="M84 414 L268 244" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
        {/* the community along it: trees and homes */}
        <path d="M121 374 V354" stroke="#8a5a34" strokeWidth="7" strokeLinecap="round" />
        <circle cx="121" cy="338" r="21" fill="#3fbf55" />
        <path d="M141 337 V311 L161 289 L181 311 V337 Z" fill="#fff" />
        <path d="M136 313 L161 287 L186 313" fill="none" stroke="#d2452e" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="155" y="321" width="12" height="16" fill="#0f1a14" />
        <path d="M202 299 V279" stroke="#8a5a34" strokeWidth="7" strokeLinecap="round" />
        <circle cx="202" cy="263" r="21" fill="#3fbf55" />
        <path d="M219 265 V239 L239 217 L259 239 V265 Z" fill="#fff" />
        <path d="M214 241 L239 215 L264 241" fill="none" stroke="#d2452e" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="233" y="249" width="12" height="16" fill="#0f1a14" />
      </svg>
      <span className="logo-word">
        Future<span className="logo-arch">ARCH</span>
      </span>
    </span>
  );
}
