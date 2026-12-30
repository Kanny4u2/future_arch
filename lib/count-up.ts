export const COUNT_FRAMES = 45;

export const countStep = (to: number) => Math.max(1, Math.round(to / COUNT_FRAMES));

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

export const formatCount = (n: number, { suffix = "", comma = false }: CountFormat = {}) =>
  (comma ? n.toLocaleString("en-US") : String(n)) + suffix;
