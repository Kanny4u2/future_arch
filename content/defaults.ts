import type { CategoryIconName } from "@/components/icons/services";
import type { SocialIconName } from "@/components/icons/social";
import * as about from "./about";
import { CONTACT, COPYRIGHT, SOCIAL_LINKS } from "./site";
import { FINANCE_CATEGORY, PLAIN_THEMES, SERVICE_CATEGORIES } from "./what-we-do";

/**
 * Shapes of the editable content, and the built-in values used when WordPress is off (see lib/wp.ts).
 * Components take these shapes as props and default to these values.
 */

/* ------------------------------------------------------------------ types */

export type SiteSettings = {
  contact: typeof CONTACT;
  social: { label: string; href: string; icon: SocialIconName }[];
  footerAbout: string;
  copyright: string;
};

export type HomeContent = {
  hero: { title: string; accent: string; text: string; primary: string; secondary: string };
  /** title + accent form the small "Who We Are" label; heading is the section heading */
  who: { title: string; accent: string; heading: string; text: string };
  closing: { title: string; accent: string; titleEnd: string; text: string };
};

export type AboutContent = {
  intro: {
    title: string;
    accent: string;
    intro: string;
    profile: string;
    portrait: string;
    name: string;
    role: string;
  };
  vision: { lead: string; sections: { title: string; paras: string[] }[] };
  mission: { title: string; text: string }[];
  founder: {
    credentials: string;
    qualifications: { items: string[]; note: string };
    experience: string;
    policy: string;
    research: { intro: string; publications: string[]; note: string };
    engagementsNote: string;
    network: string;
    contactText: string;
  };
};

export type WorkTheme = {
  title: string;
  /** one plain sentence (built-in themes only) */
  text?: string;
  focusAreas: string[];
  icon: CategoryIconName;
  anchor: string;
  image: { src: string; alt: string } | null;
  dark: boolean;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  /** ISO date, for <time dateTime> */
  iso: string;
  excerpt: string;
  html: string;
  image: { src: string; alt: string } | null;
};

export type PrivacyContent = { updated: string; sections: { title: string; paras: string[] }[]; html?: string };

/* ------------------------------------------------------------------ fallbacks (the built-in content) */

export const FALLBACK_SITE: SiteSettings = {
  contact: CONTACT,
  social: SOCIAL_LINKS,
  footerAbout:
    "A UK-based initiative connecting research, policy and international cooperation for sustainable human settlements.",
  copyright: COPYRIGHT,
};

export const FALLBACK_HOME: HomeContent = {
  hero: {
    title: "We help plan safer homes",
    accent: "for families on low incomes",
    text: "FutureARCH advises governments, councils and NGOs on homes that can stand up to floods, heat and drought.",
    primary: "Work with us",
    secondary: "What we do",
  },
  who: {
    title: "Who",
    accent: "we are",
    heading: "Research and Advice for Safer, Affordable Homes",
    text: "FutureARCH is a UK-based initiative connecting research, policy and international cooperation to advance affordable housing, climate resilience, environmental protection and sustainable human settlements.",
  },
  closing: {
    title: "Together, We Can Shape",
    accent: "a Better Future",
    titleEnd: "",
    text: "We welcome governments, universities, development institutions, researchers and professionals to collaborate on practical solutions for people, places and the planet.",
  },
};

export const FALLBACK_ABOUT: AboutContent = {
  intro: {
    title: "We give advice on safer homes.",
    accent: "We started in London in 2022.",
    intro: about.FOUNDER.intro,
    profile: about.FOUNDER.profile,
    portrait: "/images/founder-strategist.webp",
    name: about.FOUNDER.name,
    role: about.FOUNDER.role,
  },
  vision: about.VISION,
  mission: about.MISSION,
  founder: {
    credentials: about.FOUNDER_CREDENTIALS,
    qualifications: about.QUALIFICATIONS,
    experience: about.EXPERIENCE,
    policy: about.POLICY,
    research: about.RESEARCH,
    engagementsNote: about.ENGAGEMENTS_NOTE,
    network: about.NETWORK,
    contactText: about.CONTACT_TEXT,
  },
};

export const THEME_ANCHORS = ["housing", "planning", "water", "sdg"];
export const FALLBACK_THEMES: WorkTheme[] = [
  ...SERVICE_CATEGORIES.map((c, i) => ({
    title: c.title,
    text: PLAIN_THEMES[THEME_ANCHORS[i]].text,
    focusAreas: c.services,
    icon: c.icon,
    anchor: THEME_ANCHORS[i],
    image: c.image,
    dark: false,
  })),
  {
    title: FINANCE_CATEGORY.title,
    text: PLAIN_THEMES.finance.text,
    focusAreas: FINANCE_CATEGORY.services,
    icon: "finance",
    anchor: "finance",
    image: null,
    dark: true,
  },
];
