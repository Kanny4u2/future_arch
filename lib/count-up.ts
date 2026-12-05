/** Pure helpers for the animated number counters. */

/** Number of animation frames a count takes (~0.75s at 60fps). */
export const COUNT_FRAMES = 45;

/** Amount added per frame; always at least 1. */
export const countStep = (to: number) => Math.max(1, Math.round(to / COUNT_FRAMES));

/** Every value the counter shows, from the first frame up to and including `to`. */
export function countSequence(to: number): number[] {
  const step = countStep(to);
  const values: number[] = [];
  let cur = 0;
  do {
    cur = Math.min(to, cur + step);
    values.push(cur);
  } while (cur < to);
  return values;
}

export type CountFormat = { suffix?: string; comma?: boolean };

/** 181349 -> "181,349" (with comma), 20 -> "20%" (with suffix "%"). */
export const formatCount = (n: number, { suffix = "", comma = false }: CountFormat = {}) =>
  (comma ? n.toLocaleString("en-US") : String(n)) + suffix;
