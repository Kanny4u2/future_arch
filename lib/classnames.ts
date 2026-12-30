export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

export const reveal = (delay = 0) => (delay ? `reveal d${delay}` : "reveal");
