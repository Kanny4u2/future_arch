/**
 * International engagement photographs (Revision Brief, 29 Dec 2026).
 * The Oman and Nizwa photographs are the founder's own; COP31 and Baku are existing website photographs.
 * Images are shown as supplied, with short captions naming the place and the occasion only:
 * nothing here claims attendance at a particular meeting beyond what the caption states.
 */
export type Visit = { src: string; alt: string; caption: string };

export const VISITS: Visit[] = [
  {
    src: "/images/engagement/oman-academic-professional-exchange.webp",
    alt: "Four colleagues standing together in a university office in Oman",
    caption: "Oman – academic and professional exchange",
  },
  {
    src: "/images/engagement/oman-discussion-academic-colleagues.webp",
    alt: "Colleagues in conversation in a lecture hall in Oman",
    caption: "Oman – discussion with academic colleagues",
  },
  {
    src: "/images/engagement/oman-academic-gathering.webp",
    alt: "A large group of academics on the steps of a university building in Oman",
    caption: "Oman – academic gathering",
  },
  {
    src: "/images/engagement/nizwa-ai-applications-meetup.webp",
    alt: "Organisers standing behind a display table at the AI-Powered Applications Meetup, University of Nizwa",
    caption: "University of Nizwa – AI-Powered Applications Meetup, November 2026",
  },
  {
    src: "/images/engagement/nizwa-with-academic-colleagues.webp",
    alt: "Four colleagues standing together in a seminar room at the University of Nizwa",
    caption: "University of Nizwa – with academic colleagues",
  },
  {
    src: "/images/engagement/nizwa-lecture-hall-session.webp",
    alt: "Academics seated in a lecture hall at the University of Nizwa",
    caption: "University of Nizwa – lecture hall session",
  },
  {
    src: "/images/theme/cop31-sign-antalya.webp",
    alt: "The COP31 sign at the climate conference venue in Antalya",
    caption: "COP31 – Antalya, Türkiye, November 2026",
  },
  {
    src: "/images/gallery/wuf13-delegation.webp",
    alt: "Delegates together at the World Urban Forum in Baku",
    caption: "World Urban Forum – Baku, May 2026",
  },
];

/** Tunisia: a space kept for the founder's own photographs, which follow once dates are confirmed. */
export const VISITS_PENDING = {
  place: "Tunisia",
  text: "Regional development, infrastructure and heritage. Photographs to follow.",
};

/** Wider research context: published references rather than project claims. */
export const VISIT_REFERENCES = [
  { label: "Oman: UNESCO, Aflaj Irrigation Systems of Oman", href: "https://whc.unesco.org/en/list/1207" },
  { label: "Tunisia: UNESCO Urban Heritage Atlas, Medina of Tunis", href: "https://whc.unesco.org/en/urban-heritage-atlas/tunis" },
];
