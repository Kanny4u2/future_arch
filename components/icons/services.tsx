import { Icon } from "./Icon";

/**
 * Theme icons: one outline style (24px grid, 1.6 stroke, round caps and joins),
 * each drawn for what the theme is about. The keys stay the same because
 * WordPress stores them.
 */
export const CATEGORY_ICONS = {
  /** Climate-Resilient Housing: a home inside a protective shield */
  design: (
    <Icon>
      <path d="M12 3l7.5 2.8v5.6c0 4.6-3.2 8-7.5 9.6-4.3-1.6-7.5-5-7.5-9.6V5.8z" />
      <path d="M8.75 12.5 12 9.75l3.25 2.75V16.5h-6.5z" />
      <path d="M11 16.5v-2.25h2v2.25" />
    </Icon>
  ),
  /** Urban Planning & Governance: a folded plan */
  engineering: (
    <Icon>
      <path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </Icon>
  ),
  /** Water-Sensitive Infrastructure: a water drop */
  delivery: (
    <Icon>
      <path d="M12 3.2s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z" />
      <path d="M9.25 14.75a2.75 2.75 0 0 0 2.75 2.75" />
    </Icon>
  ),
  /** SDG Localisation: the globe, from global frameworks to local action */
  quality: (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5z" />
    </Icon>
  ),
  /** Housing Finance: a home with a coin */
  finance: (
    <Icon>
      <path d="M3.5 11 11 4.5l7.5 6.5" />
      <path d="M5.5 9.5V19h6" />
      <circle cx="16.75" cy="16.25" r="3.75" />
      <path d="M16.75 14.75v3" />
    </Icon>
  ),
  /** kept for WordPress content that still names it */
  ai: (
    <Icon>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 10h4v4h-4zM9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2" />
    </Icon>
  ),
};

/** The four focus areas named in the hero, in the same style. */
export const FOCUS_ICONS = {
  housing: (
    <Icon>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9v11h13V9" />
      <path d="M10 20v-5.5h4V20" />
    </Icon>
  ),
  resilience: CATEGORY_ICONS.design,
  sustainability: (
    <Icon>
      <path d="M5 19c0-7.5 5-13 15-14-.5 9.5-5.5 15-13 14" />
      <path d="M5 19c2.5-4 5.5-7 9-9" />
    </Icon>
  ),
  water: CATEGORY_ICONS.delivery,
};

export type CategoryIconName = keyof typeof CATEGORY_ICONS;
