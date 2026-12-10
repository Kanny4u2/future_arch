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

export const GET_INVOLVED = "/contact#get-involved";

export const CONTACT = {
  email: "contact@futurearch.org",
  website: { label: "futurearch.org", href: "https://futurearch.org" },
  phones: [{ country: "UK", number: "+44 74403 26461" }],
  address: "52 Carfax, Horsham, West Sussex RH12 1EQ, United Kingdom",
};

/** FutureARCH social profiles. Currently the platform home pages: replace each href with the real FutureARCH profile. The footer hides the row when this list is empty. */
export const SOCIAL_LINKS: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "X", href: "https://x.com/", icon: "x" },
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
];

/** Footer second column: the actions that are not in the main menu. */
export const FOOTER_ENGAGE: Link[] = [
  { label: "Get involved", href: GET_INVOLVED },
  { label: "Privacy Notice", href: "/privacy" },
];

export const COPYRIGHT = "© 2026 FutureARCH. Affordable housing, climate adaptation and sustainable cities.";
