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
    title: "Affordable & Climate‑Resilient Housing",
    icon: "design",
    services: [
      "Homes people can afford",
      "Homes that cope with heat and floods",
      "Homes that leave no one out",
      "Housing rules and funding",
      "Improving homes in slums and informal areas",
    ],
    image: { src: "/images/donate/morpeth-flood.webp", alt: "A flooded residential street with a rescue boat beside brick homes" },
    link: "Read the housing brief",
  },
  {
    title: "Sustainable Urban Development",
    icon: "engineering",
    services: ["Planning where homes go", "How land is used", "Getting around", "Stronger local councils", "Towns for everyone"],
    image: { src: "/images/site/aerial-site-overview-triconnex-van.webp", alt: "Land laid out for new homes" },
    link: "See what we do",
  },
  {
    title: "Water Security & Environmental Resilience",
    icon: "delivery",
    services: [
      "Using water well",
      "Parks and ponds that soak up rain",
      "Protecting homes from floods",
      "Places short of water",
      "Homes in very dry places",
    ],
    image: { src: "/images/donate/reservoir-drought.webp", alt: "Cracked earth in a reservoir dried out by drought" },
    link: "MENA water-smart housing",
  },
  {
    title: "Research, Innovation & Capacity Building",
    icon: "quality",
    services: ["Turning UN goals into local action", "Training", "Research", "Working with partners"],
    image: { src: "/images/gallery/working-session.webp", alt: "People in a working session around a meeting table" },
    link: "Desert-city SDG gaps",
  },
];

/** The dark card that closes the category grid. */
export const FINANCE_CATEGORY = {
  title: "Housing Finance & Investment",
  services: ["How cheaper loans can support energy-saving homes", "How small loans can pay for repairs", "Mixing public and private money", "Insurance against floods and storms"],
};

/** Plain-language version of each theme for the homepage, by theme anchor. The full lists are on the work page. */
export const PLAIN_THEMES: Record<string, { title: string; text: string; image: { src: string; alt: string } }> = {
  housing: {
    title: "Affordable & Climate‑Resilient Housing",
    text: "How to build and repair homes so floods and heat do less damage.",
    image: { src: "/images/donate/morpeth-flood.webp", alt: "A flooded street with a rescue boat beside brick homes" },
  },
  planning: {
    title: "Sustainable Urban Development",
    text: "Where homes, roads and services should go.",
    image: { src: "/images/site/aerial-site-overview-triconnex-van.webp", alt: "Land laid out for new homes" },
  },
  water: {
    title: "Water Security & Environmental Resilience",
    text: "What to do when there is too much of it, or too little.",
    image: { src: "/images/donate/reservoir-drought.webp", alt: "Cracked earth in a dried-out reservoir" },
  },
  sdg: {
    title: "Research, Innovation & Capacity Building",
    text: "We find out what works and share it, so towns can use it.",
    image: { src: "/images/gallery/working-session.webp", alt: "People in a working session around a meeting table" },
  },
  finance: {
    title: "Housing Finance & Investment",
    text: "We advise on ways to pay for low-cost homes and repairs. We do not lend money.",
    image: { src: "/images/site/plot-3-house-for-sale.webp", alt: "A new brick home with a For sale sign" },
  },
};
