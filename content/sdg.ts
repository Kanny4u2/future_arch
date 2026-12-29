/**
 * UN Sustainable Development Goals. Icons in public/images/sdg are the official UN artwork
 * (sdgs.un.org/sites/default/files/goals/E_SDG_Icons-NN.jpg): show them intact, never recoloured or cropped,
 * and always with SDG_DISCLAIMER on the same page.
 */
export const SDG_NAMES: Record<number, string> = {
  1: "No poverty",
  2: "Zero hunger",
  3: "Good health and well-being",
  4: "Quality education",
  5: "Gender equality",
  6: "Clean water and sanitation",
  7: "Affordable and clean energy",
  8: "Decent work and economic growth",
  9: "Industry, innovation and infrastructure",
  10: "Reduced inequalities",
  11: "Sustainable cities and communities",
  12: "Responsible consumption and production",
  13: "Climate action",
  14: "Life below water",
  15: "Life on land",
  16: "Peace, justice and strong institutions",
  17: "Partnerships for the goals",
};

export const sdgIcon = (n: number) => `/images/sdg/sdg-${String(n).padStart(2, "0")}.jpg`;

/** Homepage overview. */
export const HOME_SDGS = [6, 11, 13, 15];

/** Homepage: how FutureARCH's research and advice contribute to each core goal. */
export const HOME_GOALS = [
  { n: 6, text: "Safe, reliable water for homes in water-stressed regions" },
  { n: 11, text: "Affordable, resilient housing and well-planned towns and cities" },
  { n: 13, text: "Adapting homes and settlements to floods, heat and drought" },
  { n: 15, text: "Protecting land and ecosystems around growing settlements" },
];

/** /sdg: core alignment, then complementary and context-dependent goals. */
export const CORE_SDGS = [6, 7, 9, 10, 11, 12, 13, 15, 16, 17];
export const COMPLEMENTARY_SDGS = [1, 2, 3, 4, 5, 8, 14];

export const SDG_DISCLAIMER =
  "FutureARCH supports the Sustainable Development Goals. The content of this publication has not been approved by the United Nations and does not reflect the views of the United Nations or its officials or Member States.";

export const SDG_LINKS = [
  {
    label: "Official UN SDG resources and icons",
    href: "https://www.un.org/sustainabledevelopment/news/communications-material/",
  },
  {
    label: "UN SDG guidelines",
    href: "https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/01/SDG_Guidelines_AUG_2019_Final.pdf",
  },
];
