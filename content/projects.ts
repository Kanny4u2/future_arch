import type { Link } from "./types";

const PROJECTS_PAGE = "/themes.html";

/** Category chips: links into the themes page (no filtering on the homepage). */
export const PROJECT_FILTERS: Link[] = [
  { label: "All Themes", href: PROJECTS_PAGE },
  { label: "Housing", href: `${PROJECTS_PAGE}#housing` },
  { label: "Climate", href: `${PROJECTS_PAGE}#climate` },
  { label: "Cities", href: `${PROJECTS_PAGE}#cities` },
  { label: "Events", href: `${PROJECTS_PAGE}#events` },
];

export const projectHref = (slug: string) => `${PROJECTS_PAGE}#open-${slug}`;

type Image = { src: string; alt: string; width: number; height: number };

export const FEATURED_PROJECT = {
  slug: "affordable-housing",
  name: "Affordable Housing",
  category: "Housing",
  dataCat: "housing",
  location: "Finance, policy and delivery",
  image: {
    src: "/images/fp-ammariyah.jpg",
    alt: "Residential and mixed-use development",
    width: 1500,
    height: 1388,
  } satisfies Image,
  stats: [
    { value: "SDG 1", label: "Poverty Reduction" },
    { value: "SDG 11", label: "Sustainable Cities" },
    { value: "SDG 6", label: "Water" },
    { value: "SDG 13", label: "Climate Action" },
  ] satisfies { value: string; label: string }[],
};

export type ProjectCard = {
  slug: string;
  name: string;
  category: string;
  /** space-separated categories, kept as data-cat for the themes page filters */
  dataCat: string;
  location: string;
  image: Image;
};

export const PROJECT_CARDS: ProjectCard[] = [
  {
    slug: "climate-adaptation",
    name: "Climate Adaptation",
    category: "Climate",
    dataCat: "climate",
    location: "Design, infrastructure and preparedness",
    image: { src: "/images/fp-crimson.jpg", alt: "High-rise buildings in a city", width: 1500, height: 1167 },
  },
  {
    slug: "sustainable-development",
    name: "Sustainable Development",
    category: "Cities",
    dataCat: "cities",
    location: "SDG 1, 6, 11 and 13",
    image: { src: "/images/fp-pearl.jpg", alt: "Waterfront urban development", width: 1100, height: 1100 },
  },
  {
    slug: "global-dialogues",
    name: "Global dialogues",
    category: "Events",
    dataCat: "events",
    location: "Evidence-led conversations",
    image: { src: "/images/fp-radisson.jpg", alt: "Coastal resort buildings", width: 1100, height: 1100 },
  },
  {
    slug: "technical-visits",
    name: "Technical visits",
    category: "Events",
    dataCat: "events",
    location: "Lessons governments can adopt",
    image: {
      src: "/images/fp-riwaq.jpg",
      alt: "Residential and mixed-use buildings",
      width: 1100,
      height: 1100,
    },
  },
];
