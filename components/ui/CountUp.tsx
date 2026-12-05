"use client";

import { useEffect, useRef, useState } from "react";
import { countSequence, formatCount } from "@/lib/count-up";

type Props = {
  to: number;
  suffix?: string;
  /** thousands separators: 181349 -> 181,349 */
  comma?: boolean;
  className: string;
  as?: "span" | "div";
};

/** Number that counts up from 0 to `to` the first time it is 60% visible. */
export default function CountUp({ to, suffix, comma, className, as: Tag = "span" }: Props) {
  const ref = useRef<HTMLDivElement & HTMLSpanElement>(null);
  const [value, setValue] = useState("0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const steps = countSequence(to);
        let i = 0;
        const tick = () => {
          setValue(formatCount(steps[i], { suffix, comma }));
          if (++i < steps.length) frame = requestAnimationFrame(tick);
        };
        tick();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, suffix, comma]);

  return (
    <Tag ref={ref} className={className} data-to={to} data-suffix={suffix} data-comma={comma ? "1" : undefined}>
      {value}
    </Tag>
  );
}
