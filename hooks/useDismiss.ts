"use client";

import { type RefObject, useEffect, useEffectEvent } from "react";

type Options = {
  /** Only listen while the element is open. */
  active: boolean;
  onDismiss: () => void;
  /** Dismiss on clicks outside this element. */
  outsideOf?: RefObject<HTMLElement | null>;
  /** Dismiss on the Escape key. */
  escape?: boolean;
};

/** Closes popovers/panels on outside click and/or Escape. */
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
