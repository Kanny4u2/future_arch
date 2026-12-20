import { cx } from "@/lib/classnames";

/**
 * The FutureARCH symbol: two steps, with F and A. Drawn in the brand green.
 * public/favicon.svg draws the same shapes.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="10 40 755 630" aria-hidden="true" focusable="false">
      <path d="M25 638H160V262H390V68H740V443H510V638H232" fill="none" stroke="var(--logo-green, #3db454)" strokeWidth="32" strokeLinejoin="miter"/><path fill="var(--logo-green, #3db454)" d="M279 368H395V402H313V443H388V477H313V545H279Z"/><path fill="var(--logo-green, #3db454)" d="M497 352L563 172H601L667 352H629L615 324H549L535 352ZM558 286H606L582 222Z" fillRule="evenodd"/>
    </svg>
  );
}

/**
 * Symbol + wordmark. The wordmark is live text: "Future" in white, "ARCH" in green, set in Anton.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("logo-lockup", className)}>
      <LogoMark className="logo-mark" />
      <span className="logo-word">
        Future<span className="logo-arch">ARCH</span>
      </span>
    </span>
  );
}
