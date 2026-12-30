"use client";

import { type RefObject, useEffect, useEffectEvent } from "react";

type Options = {
  active: boolean;
  onDismiss: () => void;
  outsideOf?: RefObject<HTMLElement | null>;
  escape?: boolean;
};

export function useDismiss({ active, onDismiss, outsideOf, escape = false }: Options) {
  const dismiss = useEffectEvent(onDismiss);
  useEffect(() => {
    if (!active) return;
    const onClick = (e: MouseEvent) => {
      if (outsideOf?.current && !outsideOf.current.contains(e.target as Node)) dismiss();
    };
    const onKey = (e: KeyboardEvent) => {
      if (escape && e.key === "Escape") dismiss();
    };
    if (outsideOf) document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [active, outsideOf, escape]);
}
