export type FutureEvent = {
  title: string;
  date: string;
  /** ISO date, used to label past events */
  iso: string;
  format: string;
  role: string;
  text: string;
  host?: string;
};

/** Newest first. */
export const EVENTS: FutureEvent[] = [
  {
    title: "The Venetian Forum 2026",
    date: "24 October 2026",
    iso: "2026-10-24",
    format: "Online",
    role: "Featured keynote speaker",
    text: "Artificial Intelligence: An Opportunity or a Challenge for Resilient Homes and Buildings?",
    host: "Organised by The Venetian Forum",
  },
  {
    title: "Global Dialogue — Post-WUF13 Baku",
    date: "8 August 2026",
    iso: "2026-08-08",
    format: "Online",
    role: "FutureARCH dialogue, moderated by Dr Asad Jalal Sindhu",
    text: "From Dialogue to Action: Building Climate Resilient Communities through Housing, Finance and Innovation.",
  },
];

export const EVENTS_NOTE = "Further events will be added as they are confirmed.";
