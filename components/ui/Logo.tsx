import { cx } from "@/lib/classnames";

/**
 * FutureARCH logo, redrawn from the original artwork so every element reads at
 * small sizes: the asymmetric house outline, the leaf rising inside it, and the
 * growing community (homes along a rising ground line). Each part has its own space.
 * The wordmark is live text: "Future" in white, "ARCH" in green, set in Anton,
 * close to the original's tall condensed lettering.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("logo-lockup", className)}>
      <svg className="logo-mark" viewBox="0 0 290 432" aria-hidden="true" focusable="false">
        {/* house outline: peak off-centre to the right, as in the original */}
        <path d="M16 422 V150 L205 16 L274 84 V422 Z" fill="none" stroke="#fff" strokeWidth="13" strokeLinejoin="round" />
        {/* the leaf, growing up from where the ground line starts */}
        <path
          d="M50 390 C26 300 56 176 212 80 C224 176 186 226 104 256 C84 296 66 340 50 390 Z"
          fill="var(--logo-green)"
        />
        <path d="M52 382 C70 300 116 196 198 108" fill="none" stroke="#0f1a14" strokeWidth="8" strokeLinecap="round" />
        {/* rising ground line with the community on it */}
        <path d="M44 404 L258 254" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
        <path d="M146 322 V292 L170 268 L194 292 V322 Z" fill="#fff" />
        <path d="M140 294 L170 263 L200 294" fill="none" stroke="#e0533a" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="163" y="304" width="14" height="18" fill="#0f1a14" />
        <path d="M206 280 V254 L227 233 L248 254 V280 Z" fill="#fff" />
        <path d="M201 256 L227 229 L253 256" fill="none" stroke="#e0533a" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="221" y="264" width="12" height="16" fill="#0f1a14" />
      </svg>
      <span className="logo-word">
        Future<span className="logo-arch">ARCH</span>
      </span>
    </span>
  );
}
