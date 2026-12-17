import type { CategoryIconName } from "@/components/icons/services";
import type { SocialIconName } from "@/components/icons/social";
import * as about from "./about";
import { CONTACT, COPYRIGHT, SOCIAL_LINKS } from "./site";
import { FINANCE_CATEGORY, SERVICE_CATEGORIES } from "./what-we-do";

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
  who: { title: string; accent: string; text: string };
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
  footerAbout: "Research, policy and practice for resilient housing and sustainable communities.",
  copyright: COPYRIGHT,
};

export const FALLBACK_HOME: HomeContent = {
  hero: {
    title: "Climate-resilient housing,",
    accent: "delivered.",
    text: "Safe, affordable homes for low-income communities, built to withstand climate shocks and water scarcity.",
    primary: "Our work in practice",
    secondary: "IC-ARCH 2027",
  },
  who: {
    title: "From understanding risk",
    accent: "to affordable action.",
    text: "FutureARCH brings research, policy and practice together to deliver resilient housing and sustainable communities.",
  },
  closing: {
    title: "Build future",
    accent: "capacity",
    titleEnd: "with us.",
    text: "Partner with us, share expertise, speak at an event or support our research.",
  },
};

export const FALLBACK_ABOUT: AboutContent = {
  intro: {
    title: "One question.",
    accent: "How resilient housing gets delivered in practice.",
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
    focusAreas: c.services,
    icon: c.icon,
    anchor: THEME_ANCHORS[i],
    image: c.image,
    dark: false,
  })),
  {
    title: FINANCE_CATEGORY.title,
    focusAreas: FINANCE_CATEGORY.services,
    icon: "finance",
    anchor: "finance",
    image: null,
    dark: true,
  },
];
