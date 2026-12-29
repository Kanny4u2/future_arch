/**
 * Research & policy and Knowledge Hub copy (blueprint pages 12 and 15).
 * Every figure keeps its source, sample and limits next to it. No fabricated impact or partnerships.
 */

export const FEATURED_EVIDENCE = {
  title: "Climate Vulnerability, Water Security & Community Resilience",
  lead: "Evidence from 1,016 respondents across 17 districts in Pakistan highlights the relationship between extreme heat, climate awareness and access to safe drinking water.",
  role: "Dr Asad Jalal Sindhu contributed to the review and foreword of the LGF/PPI study, informing FutureARCH's wider research interests in climate vulnerability and inclusive development.",
  caption: "Water Scarcity and Environmental Stress — The Growing Challenge of Climate Adaptation",
  actions: [
    { label: "Read the Research", href: "/research" },
    { label: "Explore Research Collaboration", href: "/work-with-us#collaboration" },
  ],
  chart: {
    label: "Survey results, percentage of respondents",
    rows: [
      { label: "Reported heatwaves", value: 84.6, key: true },
      { label: "Aware of climate change", value: 18 },
      { label: "Rare or no access to safe drinking water", value: 64.6 },
    ],
    // limited/no access combines "rare" (58%) and "no" (6.6%) access in the executive summary, pp. 1–3
    source:
      "Source: LGF/PPI, Impact of Climate Change, executive summary; 1,016 respondents across 17 districts in Pakistan. Purposive sample; not nationally representative.",
    /** Revision Brief, 29 Dec 2026 */
    contribution: "Founder’s contribution: review and foreword; not a FutureARCH field survey.",
  },
};

export const RESEARCH_ITEMS = [
  {
    status: "Contribution",
    title: "Founder contribution",
    text: "Review and foreword to the LGF/PPI study. Not a FutureARCH field study.",
  },
  {
    status: "Under development",
    title: "Developing research",
    text: "Climate-responsive affordable housing in hot, dry regions.",
  },
  {
    status: "Under development",
    title: "Research framework",
    text: "AJS Sustainable Housing Delivery Model; validation in development.",
  },
];

export const BUILDINGS_ENERGY = {
  label: "Buildings and construction, share of global totals",
  rows: [
    { label: "Global energy demand", value: 32 },
    { label: "Global energy-related CO₂ emissions", value: 34, key: true },
  ],
  source:
    "Buildings and construction shares of global energy demand and energy-related CO₂ emissions. UNEP, November 2025. Separate denominators.",
};

export const RESOURCE_TYPES = [
  { title: "Research papers", text: "Methods, findings and academic sources" },
  { title: "Policy briefs", text: "Evidence, options and recommendations" },
  { title: "Visual data", text: "Accessible charts, maps and summaries" },
  { title: "Perspectives", text: "Expert commentary and emerging questions", href: "/blog", cta: "Read Perspectives" },
];
