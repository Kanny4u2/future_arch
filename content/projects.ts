import type { Link } from "./types";

/** Category chips: link to the matching theme on the work page, or to the events page. */
export const PROJECT_FILTERS: Link[] = [
  { label: "All themes", href: "/work" },
  { label: "Housing", href: "/work#housing" },
  { label: "Climate", href: "/work#water" },
  { label: "Cities", href: "/work#planning" },
  { label: "Events", href: "/events" },
];

const PROJECT_LINKS: Record<string, string> = {
  "affordable-housing": "/work#housing",
  "climate-adaptation": "/work#water",
  "sustainable-development": "/work#sdg",
  "global-dialogues": "/events",
  "technical-visits": "/events",
};

export const projectHref = (slug: string) => PROJECT_LINKS[slug] ?? "/work";

type Image = { src: string; alt: string; width: number; height: number };

export const FEATURED_PROJECT = {
  slug: "affordable-housing",
  name: "Affordable Housing",
  category: "Housing",
  dataCat: "housing",
  location: "Finance, policy and delivery",
  image: {
    src: "/images/site/scaffolded-brick-houses-yellow-barriers.webp",
    alt: "Affordable brick homes under construction",
    width: 1600,
    height: 1200,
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
    image: { src: "/images/site/red-steel-frame-cherry-pickers.webp", alt: "Steel frame of a new building on site", width: 1200, height: 1600 },
  },
  {
    slug: "sustainable-development",
    name: "Sustainable Development",
    category: "Cities",
    dataCat: "cities",
    location: "SDG 1, 6, 11 and 13",
    image: { src: "/images/site/tile-hung-gable-scaffold-trees.webp", alt: "New homes going up among mature trees", width: 1200, height: 1600 },
  },
  {
    slug: "global-dialogues",
    name: "Global dialogues",
    category: "Events",
    dataCat: "events",
    location: "Evidence-led conversations",
    image: { src: "/images/gallery/wuf13-partners.webp", alt: "FutureARCH partners at the World Urban Forum", width: 1600, height: 1200 },
  },
  {
    slug: "technical-visits",
    name: "Technical visits",
    category: "Events",
    dataCat: "events",
    location: "Lessons governments can adopt",
    image: {
      src: "/images/site/site-access-road-telehandler-roof-truss.webp",
      alt: "Roof trusses arriving on a live housing site",
      width: 1200,
      height: 1600,
    },
  },
];
