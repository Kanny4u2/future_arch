import type { Figure } from "./types";

export const WHO_METRICS: (Figure & { label: string; sub: string })[] = [
  { count: 4, label: "Strategic pillars", sub: "Research · policy · dialogue · capacity" },
  { count: 3, label: "Core regions served", sub: "UK · South Asia · Gulf & MENA" },
  { count: 5, label: "Delivery disciplines", sub: "Housing, water, governance, finance, SDGs" },
  { count: 6, label: "Collaboration pathways", sub: "Labs, dialogues, visits, academy" },
  { text: "SDG 1, 6, 11, 13", label: "Goals we advance", sub: "Poverty, water, cities, climate" },
  { text: "Since 2022", label: "Founded in London", sub: "International knowledge exchange" },
];
