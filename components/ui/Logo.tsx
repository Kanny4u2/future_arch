import { cx } from "@/lib/classnames";

/**
 * The FutureARCH symbol: the blue tile with two green squares (public/logo-mark.png).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src="/logo-mark.png" width={287} height={283} alt="" aria-hidden="true" />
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
