export type Link = { label: string; href: string };

/** A figure that animates from 0 (`count`) or a fixed text value (`text`). */
export type Figure = { count: number; suffix?: string } | { text: string };
