import { Icon } from "./Icon";

export const CATEGORY_ICONS = {
  design: (
    <Icon>
      <path d="M4 20h16M6 20V9M10 20V9M14 20V9M18 20V9M4 9h16L12 3 4 9z" />
    </Icon>
  ),
  engineering: (
    <Icon>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 13a7.8 7.8 0 000-2l2-1.5-2-3.4-2.3 1a7.6 7.6 0 00-1.7-1l-.3-2.6H10.9l-.3 2.6a7.6 7.6 0 00-1.7 1l-2.3-1-2 3.4L4.6 11a7.8 7.8 0 000 2l-2 1.5 2 3.4 2.3-1c.5.4 1.1.8 1.7 1l.3 2.6h4.2l.3-2.6c.6-.2 1.2-.6 1.7-1l2.3 1 2-3.4z" />
    </Icon>
  ),
  delivery: (
    <Icon>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3a3 3 0 016 0v1M9 12l1.5 1.5L14 10M9 17h5" />
    </Icon>
  ),
  quality: (
    <Icon>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </Icon>
  ),
  finance: (
    <Icon>
      <path d="M3 10h18M5 10V8l7-4 7 4v2M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16" />
    </Icon>
  ),
  ai: (
    <Icon>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 10h4v4h-4z M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2" />
    </Icon>
  ),
};

/** Metrics bar icons (What We Do). */

export type CategoryIconName = keyof typeof CATEGORY_ICONS;
