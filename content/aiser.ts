/** Evidence section: how FutureARCH records its events, and the events themselves. */

export const RECORD_HEADINGS = ["Purpose", "Participants", "Key Issues", "Outcomes", "Next Steps"];

export type EventStatus = "Completed" | "Proposed";

export const EVENTS: { name: string; detail: string; status: EventStatus }[] = [
  { name: "International engagement", detail: "WUF13 · Baku", status: "Completed" },
  { name: "Global Dialogue", detail: "August 2026", status: "Completed" },
  { name: "World Cities Day", detail: "October 2026", status: "Completed" },
  { name: "IC-ARCH 2027", detail: "Oxford · 2–3 April 2027", status: "Proposed" },
];
