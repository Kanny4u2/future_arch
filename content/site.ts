import type { SocialIconName } from "@/components/icons/social";
import type { Link } from "./types";

export const MAIN_NAV: Link[] = [
  { label: "About", href: "/about" },
  { label: "Our Focus", href: "/our-focus" },
  { label: "Research", href: "/research" },
  { label: "Global Engagement", href: "/global-engagement" },
  { label: "Work With Us", href: "/work-with-us" },
];

export const MAIN_NAV_LINKS: Link[] = MAIN_NAV;

export const FOOTER_COLUMNS: { title: string; links: Link[] }[] = [
  {
    title: "About",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our approach", href: "/our-approach" },
      { label: "Leadership & governance", href: "/about/leadership" },
      { label: "Our focus", href: "/our-focus" },
      { label: "Research & policy", href: "/research" },
      { label: "Our work", href: "/work" },
      { label: "Events", href: "/events" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Engage",
    links: [
      { label: "Global engagement", href: "/global-engagement" },
      { label: "Global dialogue", href: "/global-dialogue" },
      { label: "Knowledge hub", href: "/knowledge" },
      { label: "FutureARCH Academy", href: "/academy" },
      { label: "Sustainable Development Goals", href: "/sdg" },
      { label: "Work with us", href: "/work-with-us" },
      { label: "Collaborate with us", href: "/contact?topic=working-together" },
      { label: "Support our mission", href: "/donate" },
    ],
  },
];

export const CONTACT = {
  email: "contact@futurearch.org",
  website: { label: "futurearch.org", href: "https://futurearch.org" },
  phones: [{ country: "UK", number: "+44 74403 26461" }],
  address: "52 Carfax, Horsham, West Sussex RH12 1EQ, United Kingdom",
};

export const SOCIAL_LINKS: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/futurearchofficial/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/future.arch.uk/", icon: "instagram" },
];

export const COPYRIGHT = "© 2026 FutureARCH";
