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
    title: "COP31 — Global Climate Action",
    date: "November 2026",
    iso: "2026-11-30",
    format: "Antalya, Türkiye",
    role: "",
    text: "Participation in the Green Zone, exploring climate adaptation, sustainable development and pathways from global commitments to local implementation.",
    image: "/images/theme/cop31-expo-tower.webp",
  },
  {
    title: "University of Nizwa — AI‑Powered Applications Meetup",
    date: "November 2026",
    // exact day not supplied by the client; dated to the start of the month for ordering only
    iso: "2026-11-01",
    format: "Nizwa, Oman",
    role: "",
    text: "Academic and professional exchange at the University of Nizwa, exploring how AI-powered applications can support research, education and sustainable development.",
    image: "/images/engagement/nizwa-ai-applications-meetup.webp",
  },
  {
    title: "World Cities Day talk",
    date: "31 October 2026",
    iso: "2026-10-31",
    format: "Online",
    role: "",
    text: "An international dialogue on how artificial intelligence can support more resilient, inclusive and liveable cities.",
    host: "In partnership with Sheher Saaz",
    image: "/images/gallery/world-cities-day-poster.webp",
  },
  {
    title: "The Venetian Forum 2026",
    date: "24 October 2026",
    iso: "2026-10-24",
    format: "Online",
    role: "Keynote speaker: Dr Asad Jalal Sindhu",
    text: "A talk on the implications of artificial intelligence for safe, affordable homes and buildings.",
    host: "Hosted by The Venetian Forum",
    image: "/images/gallery/working-session.webp",
  },
  {
    title: "Global Dialogue — Housing Affordability & Climate Resilience",
    date: "8 August 2026",
    iso: "2026-08-08",
    format: "International Online Dialogue",
    role: "Led by Dr Asad Jalal Sindhu",
    text: "Bringing together policymakers, academics and professionals to examine sustainable housing, climate resilience and financial accessibility.",
    image: "/images/gallery/global-dialogue-poster.webp",
  },
  {
    title: "World Urban Forum — WUF13",
    date: "17–22 May 2026",
    iso: "2026-05-22",
    format: "Baku, Azerbaijan",
    role: "Speaker: Dr Asad Jalal Sindhu",
    text: "Contributing to international discussions on affordable housing, sustainable urban development and resilient human settlements.",
    image: "/images/gallery/wuf13-partners.webp",
  },
];
