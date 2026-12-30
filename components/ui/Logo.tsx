import { cx } from "@/lib/classnames";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/images/brand/futurearch-mark.png"
      width={574}
      height={566}
      alt=""
      aria-hidden="true"
    />
  );
}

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
