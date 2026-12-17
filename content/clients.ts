import type { AUDIENCE_ICONS } from "@/components/icons/services";

/** Who FutureARCH works with: one tile per audience. */
export const CLIENTS: { name: string; icon: keyof typeof AUDIENCE_ICONS }[] = [
  { name: "Governments & ministries", icon: "government" },
  { name: "Municipalities", icon: "municipality" },
  { name: "Universities & NGOs", icon: "university" },
  { name: "Policymakers", icon: "policy" },
  { name: "Researchers", icon: "research" },
  { name: "Communities", icon: "community" },
];
