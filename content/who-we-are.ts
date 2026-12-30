import { EVENTS } from "./events";
import { REGIONS } from "./regions";

const STARTED = 2022;
const LATEST = Number(EVENTS[0].iso.slice(0, 4));

export const WHO_METRICS: { value: number; label: string }[] = [
  { value: LATEST - STARTED, label: "years of work" },
  { value: REGIONS.length, label: "countries" },
  { value: EVENTS.filter((e) => e.iso.startsWith(String(LATEST))).length, label: `events in ${LATEST}` },
];
