import { cx } from "@/lib/classnames";

/**
 * The FutureARCH symbol: a home standing safe between the two climate forces it is built for,
 * sun (heat) above and water (flood) below. Three bold shapes, so it still reads at 16px.
 * `house` is white on dark backgrounds; pass a dark colour for light backgrounds.
 * public/favicon.svg draws the same paths.
 */
export function LogoMark({ className, house = "#fff" }: { className?: string; house?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {/* sun: five rays fanning out above the roof */}
      <g stroke="var(--logo-sun, #ef6a3a)" strokeWidth="7" strokeLinecap="round">
        <path d="M50 4 V13" />
        <path d="M27.5 11 L32.5 18.5" />
        <path d="M72.5 11 L67.5 18.5" />
        <path d="M12 25.5 L20 30" />
        <path d="M88 25.5 L80 30" />
      </g>
      {/* the home: a strong, open outline */}
      <path d="M21 76 V48 L50 24 L79 48 V76" fill="none" stroke={house} strokeWidth="11" strokeLinejoin="miter" />
      {/* the water it rides out */}
      <path
        d="M4 90 C18 74 38 70 56 78 C68 83 82 82 96 72 C90 88 74 96 58 93 C40 89 22 86 4 90 Z"
        fill="var(--logo-green, #3db454)"
      />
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
