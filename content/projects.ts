import type { Link } from "./types";

/** Category chips: link to the matching theme on the work page, or to the events page. */
export const PROJECT_FILTERS: Link[] = [
  { label: "All topics", href: "/work" },
  { label: "Homes", href: "/work#housing" },
  { label: "Water", href: "/work#water" },
  { label: "Towns", href: "/work#planning" },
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
  name: "Affordable homes",
  category: "Homes",
  dataCat: "housing",
  location: "Advice on money, rules and planning",
  image: {
    src: "/images/site/man-hivis-completed-housing-street.webp",
    alt: "A completed street of new brick homes",
    width: 1200,
    height: 1600,
  } satisfies Image,
  stats: [
    { value: "Less poverty", label: "UN goal 1" },
    { value: "Better cities", label: "UN goal 11" },
    { value: "Clean water", label: "UN goal 6" },
    { value: "Climate", label: "UN goal 13" },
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
    name: "Floods, heat and drought",
    category: "Water",
    dataCat: "climate",
    location: "How homes and towns can get ready",
    image: { src: "/images/donate/coastal-erosion.webp", alt: "Homes close to the edge of an eroding coastal cliff", width: 1200, height: 1600 },
  },
  {
    slug: "sustainable-development",
    name: "UN goals",
    category: "Training",
    dataCat: "cities",
    location: "Poverty, water, cities and climate",
    image: { src: "/images/theme/cop31-expo-tower.webp", alt: "The Expo tower in Antalya, venue of COP31", width: 1200, height: 1600 },
  },
  {
    slug: "global-dialogues",
    name: "Talks and events",
    category: "Events",
    dataCat: "events",
    location: "Online and in person",
    image: { src: "/images/gallery/wuf13-partners.webp", alt: "FutureARCH partners at the World Urban Forum", width: 1600, height: 1200 },
  },
  {
    slug: "technical-visits",
    name: "Site visits",
    category: "Events",
    dataCat: "events",
    location: "Seeing how homes are really built",
    image: {
      src: "/images/site/site-access-road-telehandler-roof-truss.webp",
      alt: "Roof trusses arriving on a live housing site",
      width: 1200,
      height: 1600,
    },
  },
];
