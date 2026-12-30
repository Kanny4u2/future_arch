import type { AUDIENCE_ICONS } from "@/components/icons/services";

export const CLIENTS: { name: string; icon: keyof typeof AUDIENCE_ICONS }[] = [
  { name: "Governments", icon: "government" },
  { name: "Local councils", icon: "municipality" },
  { name: "Universities and NGOs", icon: "university" },
  { name: "Policy makers", icon: "policy" },
  { name: "Researchers", icon: "research" },
  { name: "Local communities", icon: "community" },
];
