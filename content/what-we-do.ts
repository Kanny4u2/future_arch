import type { CategoryIconName } from "@/components/icons/services";

export type ServiceCategory = {
  title: string;
  icon: CategoryIconName;
  services: string[];
  image: { src: string; alt: string };
  /** link label shown at the foot of the card */
  link: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Climate-Resilient Housing",
    icon: "design",
    services: [
      "Affordable housing systems",
      "Climate-adaptive housing",
      "Socially inclusive housing",
      "Policy and finance",
      "Informal settlement upgrading",
    ],
    image: { src: "/images/site/gable-house-mobile-tower-scaffold.webp", alt: "New brick homes being finished on a housing site" },
    link: "Read the housing brief",
  },
  {
    title: "Urban Planning & Governance",
    icon: "engineering",
    services: ["Strategic spatial planning", "Land use", "Mobility", "Institutional strengthening", "Inclusive cities"],
    image: { src: "/images/site/aerial-site-overview-triconnex-van.webp", alt: "Overview of a housing site laid out for development" },
    link: "See what we do",
  },
  {
    title: "Water-Sensitive Infrastructure",
    icon: "delivery",
    services: [
      "Integrated water management",
      "Blue-green infrastructure",
      "Flood resilience",
      "Water-stressed regions",
      "Arid-region housing",
    ],
    image: { src: "/images/site/brick-paving-being-laid.webp", alt: "Paving being laid across a new housing site" },
    link: "MENA water-smart housing",
  },
  {
    title: "SDG Localisation",
    icon: "quality",
    services: ["Global frameworks to local action", "Training", "Research", "Partnerships"],
    image: { src: "/images/theme/cop31-sign-antalya.webp", alt: "At the COP31 climate conference in Antalya" },
    link: "Desert-city SDG gaps",
  },
];

/** The dark card that closes the category grid. */
export const FINANCE_CATEGORY = {
  title: "Housing Finance",
  services: ["Green mortgages", "Retrofit microfinance", "Blended finance", "Insurance-linked models"],
};
