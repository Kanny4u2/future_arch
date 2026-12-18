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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate" },
];

/** Every menu link. */
export const MAIN_NAV_LINKS: Link[] = MAIN_NAV;

/**
 * Charity status. Set NEXT_PUBLIC_CHARITY_NUMBER to show the registration number site-wide, and
 * NEXT_PUBLIC_DONATE_URL to send the Donate button to a real payment page (JustGiving, Stripe, GoCardless…).
 * Until then, gifts are arranged by email.
 */
export const CHARITY = {
  label: "A charity for resilient homes",
  statement: "FutureARCH is a charity building safe, climate-resilient homes.",
  number: process.env.NEXT_PUBLIC_CHARITY_NUMBER ?? "",
  donateUrl: process.env.NEXT_PUBLIC_DONATE_URL ?? "",
};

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

export const COPYRIGHT = "© 2026 FutureARCH. Affordable housing, climate adaptation and sustainable cities.";
