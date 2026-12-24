/**
 * Research & policy and Knowledge Hub copy (blueprint pages 12 and 15).
 * Every figure keeps its source, sample and limits next to it. No fabricated impact or partnerships.
 */

export const FEATURED_EVIDENCE = {
  title: "Climate change and households",
  lead: "Evidence from a survey of 1,016 people across 17 districts on heat, awareness and access to safe water.",
  role: "Founder contribution: review and foreword to the LGF/PPI study. Not a FutureARCH field study.",
  chart: {
    label: "Survey results, percentage of participants",
    rows: [
      { label: "Reported heatwaves", value: 84.6, key: true },
      { label: "Aware of climate change", value: 18 },
      { label: "Rare or no access to safe drinking water", value: 64.6 },
    ],
    source:
      "LGF/PPI, Impact of Climate Change, executive summary pp. 1–3. 1,016 participants across 17 districts; purposive sample, not nationally representative. Rare/no safe water combines 58% and 6.6%.",
  },
};

export const RESEARCH_ITEMS = [
  {
    status: "Published",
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
  { title: "Perspectives", text: "Expert commentary and emerging questions", href: "/blog", cta: "Read perspectives" },
];
