/** Join class names, skipping falsy values. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/**
 * Scroll-reveal classes. `delay` 1–5 staggers the animation (`.reveal.d1` … `.reveal.d5`).
 * reveal() -> "reveal", reveal(2) -> "reveal d2"
 */
export const reveal = (delay = 0) => (delay ? `reveal d${delay}` : "reveal");
