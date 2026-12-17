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

/** "Who we work with": one icon per audience, same outline style. */
export const AUDIENCE_ICONS = {
  /** governments & ministries: a civic building */
  government: (
    <Icon>
      <path d="M3.5 9.5 12 4l8.5 5.5" />
      <path d="M5 9.5h14M6.5 9.5v8M10 9.5v8M14 9.5v8M17.5 9.5v8M4 20h16" />
    </Icon>
  ),
  /** municipalities: a small city skyline */
  municipality: (
    <Icon>
      <path d="M3.5 20V10l5-3v13M8.5 20V5.5l7 2V20M15.5 20v-8l5 2v6M2.5 20h19" />
      <path d="M11 10.5h2M11 13.5h2M11 16.5h2" />
    </Icon>
  ),
  /** universities & NGOs: a graduation cap */
  university: (
    <Icon>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4c1.5 1.5 3.4 2.25 5.5 2.25s4-.75 5.5-2.25v-4M21.5 9.5v5" />
    </Icon>
  ),
  /** policymakers: a policy document */
  policy: (
    <Icon>
      <path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z" />
      <path d="M14 3.5V8h4.5M9 12h6M9 15.5h6" />
    </Icon>
  ),
  /** researchers: a magnifying glass over data */
  research: (
    <Icon>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5M8 12.5v-2M10.5 12.5v-4M13 12.5V11" />
    </Icon>
  ),
  /** communities: people together */
  community: (
    <Icon>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5c0-3 2.5-5.25 5.5-5.25s5.5 2.25 5.5 5.25" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M15.5 14.4c2.9-.4 5 1.7 5 4.6" />
    </Icon>
  ),
};
