import type { SocialIconName } from "@/components/icons/social";
import type { Link, NavItem } from "./types";

/**
 * Site-wide navigation, contact details and footer links.
 * Pages other than the homepage are not part of this clone, so those links keep the original paths.
 */

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about.html",
    children: [
      { label: "Our Vision", href: "/about.html#vision" },
      { label: "Our Mission", href: "/about.html#mission" },
      { label: "Our Journey", href: "/about.html#journey" },
    ],
  },
  { label: "What We Do", href: "#services" },
  { label: "Events", href: "#projects" },
  { label: "Contact", href: "/contact.html" },
];

/** Every menu link, dropdown entries included. */
export const MAIN_NAV_LINKS: Link[] = MAIN_NAV.flatMap(({ children, ...link }) => [link, ...(children ?? [])]);

export const ARABIC_HOME = "/index-ar.html";
export const GET_INVOLVED = "/contact.html#get-involved";

export const CONTACT = {
  email: "contact@futurearch.org",
  website: { label: "futurearch.org", href: "https://futurearch.org" },
  phones: [{ country: "UK", number: "+44 74403 26461" }],
  address: "52 Carfax, Horsham, West Sussex RH12 1EQ, United Kingdom",
};

/** FutureARCH social profiles. Empty until the real handles are confirmed; the footer hides the row when empty. */
export const SOCIAL_LINKS: { label: string; href: string; icon: SocialIconName }[] = [];

export const FOOTER_COMPANY: Link[] = [
  { label: "About Us", href: "/about.html" },
  { label: "Our Vision", href: "/about.html#vision" },
  { label: "Our Mission", href: "/about.html#mission" },
  { label: "Our Journey", href: "/about.html#journey" },
];

export const FOOTER_SERVICES: Link[] = [
  { label: "What We Do", href: "#services" },
  { label: "Who We Work With", href: "/about.html#partners" },
  { label: "Members", href: "/members.html" },
  { label: "Events", href: "#projects" },
];

export const FOOTER_RESOURCES: Link[] = [
  { label: "Engage", href: "/contact.html#get-involved" },
  { label: "Contact Us", href: "/contact.html" },
];

export const COPYRIGHT = "© 2026 FutureARCH. Affordable housing, climate adaptation and sustainable cities.";
