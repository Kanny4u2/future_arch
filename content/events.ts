export type FutureEvent = {
  title: string;
  date: string;
  /** ISO date, used to label past events */
  iso: string;
  format: string;
  role: string;
  text: string;
  host?: string;
  image?: string;
};

/** Newest first. */
export const EVENTS: FutureEvent[] = [
  {
    title: "COP31, the UN climate summit",
    date: "November 2026",
    iso: "2026-11-30",
    format: "Antalya, Türkiye",
    role: "",
    text: "We went to the UN's yearly climate meeting.",
    image: "/images/theme/cop31-expo-tower.webp",
  },
  {
    title: "World Cities Day talk",
    date: "31 October 2026",
    iso: "2026-10-31",
    format: "Online",
    role: "",
    text: "A talk on whether AI can help make cities safer and better to live in.",
    host: "With Sheher Saaz",
    image: "/images/gallery/world-cities-day-poster.webp",
  },
  {
    title: "The Venetian Forum 2026",
    date: "24 October 2026",
    iso: "2026-10-24",
    format: "Online",
    role: "Dr Asad Jalal Sindhu was the main speaker",
    text: "A talk on whether AI is good or bad news for safe homes and buildings.",
    host: "Run by The Venetian Forum",
    image: "/images/site/plot-3-house-for-sale.webp",
  },
  {
    title: "Our online talk on safer homes",
    date: "8 August 2026",
    iso: "2026-08-08",
    format: "Online",
    role: "Led by Dr Asad Jalal Sindhu",
    text: "Speakers discussed safer homes and how to pay for them.",
    image: "/images/gallery/global-dialogue-poster.webp",
  },
  {
    title: "World Urban Forum",
    date: "17–22 May 2026",
    iso: "2026-05-22",
    format: "Baku, Azerbaijan",
    role: "Dr Asad Jalal Sindhu spoke here",
    text: "The UN's event on cities.",
    image: "/images/gallery/wuf13-partners.webp",
  },
];
