import { EVENTS } from "./events";
import { REGIONS } from "./regions";

const STARTED = 2022;
/** year of the newest event (the list is newest first) */
const LATEST = Number(EVENTS[0].iso.slice(0, 4));

/** Three big numbers on the homepage, counted from the lists so they always match. No years: a date does not read as a figure. */
export const WHO_METRICS: { value: number; label: string }[] = [
  { value: LATEST - STARTED, label: "years of work" },
  { value: REGIONS.length, label: "countries" },
  { value: EVENTS.filter((e) => e.iso.startsWith(String(LATEST))).length, label: `events in ${LATEST}` },
];
