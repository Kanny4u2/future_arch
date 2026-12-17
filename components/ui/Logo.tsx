import { cx } from "@/lib/classnames";

/**
 * FutureARCH logo, redrawn as vector: the house outline with the leaf inside,
 * and the wordmark as real text ("Future" in white, "ARCH" in brand green).
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("brand", className)}>
      <svg className="brand-mark" viewBox="0 0 48 56" aria-hidden="true" focusable="false">
        {/* house outline */}
        <path d="M4 22 L24 4 L44 22 V52 H4 Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        {/* leaf */}
        <path d="M14 46 C10 32 18 20 34 15 C35 31 28 42 14 46 Z" fill="var(--brand-soft)" />
        {/* leaf vein */}
        <path d="M14 46 C19 37 24 29 30 21" fill="none" stroke="var(--dark-warm)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="brand-name">
        Future<span className="brand-arch">ARCH</span>
      </span>
    </span>
  );
}
