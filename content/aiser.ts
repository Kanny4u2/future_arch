/** Evidence section: how FutureARCH records its events, and the events themselves. */

export type EventStatus = "Completed" | "Proposed";

export const EVENTS: { name: string; detail: string; status: EventStatus }[] = [
  { name: "World Urban Forum", detail: "Baku, May 2026", status: "Completed" },
  { name: "Our online talk", detail: "August 2026", status: "Completed" },
  { name: "The Venetian Forum", detail: "Online, October 2026", status: "Completed" },
  { name: "World Cities Day talk", detail: "Online, October 2026", status: "Completed" },
  { name: "COP31", detail: "Antalya, November 2026", status: "Completed" },
  { name: "Our conference (IC-ARCH 2027)", detail: "Oxford, 2–3 April 2027", status: "Proposed" },
];
