import type { SocialIconName } from "@/components/icons/social";
import type { Link } from "./types";

/**
 * Site-wide navigation, contact details and footer links.
 * Pages other than the homepage are not part of this clone, so those links keep the original paths.
 */

export const MAIN_NAV: Link[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

/** Every menu link. */
export const MAIN_NAV_LINKS: Link[] = MAIN_NAV;

export const ARABIC_HOME = "/index-ar.html";
export const GET_INVOLVED = "/contact#get-involved";

export const CONTACT = {
  email: "contact@futurearch.org",
  website: { label: "futurearch.org", href: "https://futurearch.org" },
  phones: [{ country: "UK", number: "+44 74403 26461" }],
  address: "52 Carfax, Horsham, West Sussex RH12 1EQ, United Kingdom",
};

/** FutureARCH social profiles. Empty until the real handles are confirmed; the footer hides the row when empty. */
export const SOCIAL_LINKS: { label: string; href: string; icon: SocialIconName }[] = [];

export const FOOTER_COMPANY: Link[] = [{ label: "About Us", href: "/about" }];

export const FOOTER_SERVICES: Link[] = [
  { label: "Our Work", href: "/work" },
  { label: "Who We Work With", href: "/about" },
  { label: "Members", href: "/members.html" },
  { label: "Events", href: "/events" },
];

export const FOOTER_RESOURCES: Link[] = [
  { label: "Engage", href: "/contact#get-involved" },
  { label: "Contact Us", href: "/contact" },
];

export const COPYRIGHT = "© 2026 FutureARCH. Affordable housing, climate adaptation and sustainable cities.";
