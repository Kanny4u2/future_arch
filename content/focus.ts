/**
 * The seven research pillars (Our Focus). Copy is from the client's Visual Website Blueprint (Dec 2026).
 * Each pillar has its own page at /our-focus/<slug>, built from the same template.
 */

export type Step = { title: string; text: string };

export type Pillar = {
  slug: string;
  /** full pillar name */
  name: string;
  /** short label for cards and the diagram */
  short: string;
  /** one-line caption in the Seven Pillars list (client wording, Revision Brief 29 Dec 2026) */
  caption: string;
  title: string;
  lead: string;
  /** a supplied reference photo, or a three-step "how the challenge connects" chain */
  photo?: { src: string; alt: string; credit: string };
  connects?: Step[];
  priorities: Step[];
  /** photo beside the research priorities */
  side: { src: string; alt: string };
  sdgs: number[];
};

// Source: the client's Lahore–Chandigarh presentation. Photographer and publication rights still to be confirmed;
// not a FutureARCH project or a personal visit photograph (Revision Brief, 29 Dec 2026).
const REFERENCE = "Illustrative urban-design reference: tree-lined avenue, Chandigarh";

export const PILLARS: Pillar[] = [
  {
    slug: "housing-finance",
    name: "Housing, Land & Sustainable Finance",
    short: "Housing, land & sustainable finance",
    caption: "Advancing equitable access to adequate, affordable and climate-resilient housing.",
    title: "Housing people can afford",
    lead: "We explore the systems that determine access to safe and adequate homes, from land and household incomes to finance and delivery.",
    photo: {
      src: "/images/places/chandigarh-aerial.webp",
      alt: "Aerial view of a planned residential sector with tree-lined streets around a roundabout",
      credit: REFERENCE,
    },
    priorities: [
      { title: "Housing systems", text: "Social and affordable housing; tenure and supply" },
      { title: "Finance", text: "Affordability, access to finance, lifecycle costs" },
      { title: "Policy", text: "Land governance and viable delivery models" },
    ],
    side: {
      src: "/images/pillars/london-high-rise-homes.webp",
      alt: "High-rise apartment towers above a busy London street with red buses",
    },
    sdgs: [1, 8, 10, 11, 17],
  },
  {
    slug: "climate-environment",
    name: "Climate, Environment & Regional Resilience",
    short: "Climate, environment & regional resilience",
    caption: "Protecting natural ecosystems, strengthening climate adaptation and advancing water and resource security.",
    title: "Protect nature. Strengthen resilience.",
    lead: "We examine climate adaptation, water, biodiversity and resource security in urban and rural settlements.",
    connects: [
      { title: "Climate pressures", text: "Heat and water scarcity" },
      { title: "Local impacts", text: "Homes, incomes and ecosystems" },
      { title: "Adaptation", text: "Nature-based and affordable solutions" },
    ],
    priorities: [
      { title: "Climate adaptation", text: "Extreme heat, drought, floods" },
      { title: "Nature and water", text: "Ecosystems, water security, land use" },
      { title: "Regional resilience", text: "Arid and semi-arid environments" },
    ],
    side: { src: "/images/pillars/arid-mountain-town-edge.webp", alt: "A rocky desert mountain rising behind a town" },
    sdgs: [6, 7, 13, 15, 17],
  },
  {
    slug: "heritage-urban",
    name: "Architecture, Heritage & Urban Transformation",
    short: "Architecture, heritage & urban transformation",
    caption: "Connecting architectural heritage, cultural identity and sustainable urban development.",
    title: "Heritage informs the future",
    lead: "Cultural landscapes and vernacular architecture can inform contemporary urban development and climate-responsive design.",
    photo: {
      src: "/images/places/chandigarh-high-court.webp",
      alt: "A concrete civic building with deep shading and bold coloured piers, reflected in a pool",
      credit: REFERENCE,
    },
    priorities: [
      { title: "Heritage", text: "Conservation and adaptive reuse" },
      { title: "Climate-responsive design", text: "Shading, courtyards, ventilation" },
      { title: "Urban change", text: "Public space, regeneration and identity" },
    ],
    side: { src: "/images/pillars/lisbon-historic-street-tram.webp", alt: "A historic street in Lisbon at night, with a tram on its tracks" },
    sdgs: [9, 11, 12, 13, 15],
  },
  {
    slug: "inclusion",
    name: "Inclusive Development & Community Resilience",
    short: "Inclusive development & community resilience",
    caption: "Promoting social equity, community participation and opportunities for all.",
    title: "No community left behind",
    lead: "Development must respond to the needs of people whose voices are often missing from research and policy.",
    connects: [
      { title: "Climate shock", text: "Heat, drought and flooding" },
      { title: "Household impact", text: "Income, health, water and shelter" },
      { title: "Policy response", text: "Inclusion and social protection" },
    ],
    priorities: [
      { title: "Social equity", text: "Poverty, disability, gender, housing insecurity" },
      { title: "Livelihoods", text: "Climate vulnerability and migration" },
      { title: "Participation", text: "Community knowledge and access to services" },
    ],
    side: {
      src: "/images/donate/morpeth-flood.webp",
      alt: "A flooded residential street with a rescue boat beside brick homes",
    },
    sdgs: [1, 2, 3, 5, 10, 11],
  },
  {
    slug: "construction",
    name: "Sustainable Construction & Infrastructure",
    short: "Sustainable construction & infrastructure",
    caption: "Advancing low-carbon construction, resilient infrastructure and sustainable building performance.",
    title: "Build better. Build for the future.",
    lead: "We consider how construction, safety, infrastructure and long-term costs can help improve environmental and social outcomes.",
    photo: {
      src: "/images/places/chandigarh-secretariat.webp",
      alt: "A long modernist concrete office building above trees",
      credit: REFERENCE,
    },
    priorities: [
      { title: "Building performance", text: "Safety and lifecycle management" },
      { title: "Low-carbon delivery", text: "Materials, energy and resource efficiency" },
      { title: "Infrastructure", text: "Resilience and maintenance" },
    ],
    side: {
      src: "/images/pillars/housing-site-foundation-slab.webp",
      alt: "A new concrete foundation slab with a brick edge on a housing site",
    },
    sdgs: [7, 8, 9, 11, 12, 13],
  },
  {
    slug: "governance",
    name: "Governance, Institutions & Public Policy",
    short: "Governance, institutions & public policy",
    caption: "Strengthening institutional capacity, evidence-based policymaking and effective implementation.",
    title: "Make policy work in practice",
    lead: "We examine how public institutions turn commitments into realistic, accountable decisions and action.",
    connects: [
      { title: "Evidence", text: "What is the problem?" },
      { title: "Policy choice", text: "Who decides and pays?" },
      { title: "Delivery", text: "What changes, and how is it measured?" },
    ],
    priorities: [
      { title: "Policy", text: "Housing, climate, planning and regulation" },
      { title: "Institutional capacity", text: "Roles, coordination and accountability" },
      { title: "Evaluation", text: "Evidence for decision-making and learning" },
    ],
    side: {
      src: "/images/places/chandigarh-secretariat.webp",
      alt: "A large modernist government building above trees",
    },
    sdgs: [10, 11, 13, 16, 17],
  },
  {
    slug: "technology",
    name: "Technology, Innovation & Future Systems",
    short: "Technology, innovation & future systems",
    caption: "Harnessing responsible AI, digital innovation and emerging technologies to address development challenges.",
    title: "Technology that serves people",
    lead: "Digital tools and responsible AI can support better decisions when their assumptions, limitations and practical value are clear.",
    connects: [
      { title: "Data", text: "Reliable inputs" },
      { title: "Model", text: "Test alternatives" },
      { title: "Decision", text: "Validate with users and evidence" },
    ],
    priorities: [
      { title: "Analysis", text: "GIS and risk mapping" },
      { title: "Modelling", text: "Energy, buildings and climate scenarios" },
      { title: "Responsible innovation", text: "Data quality, validation and equitable access" },
    ],
    side: {
      src: "/images/site/aerial-site-overview-triconnex-van.webp",
      alt: "A wide view across a housing site at groundworks stage",
    },
    sdgs: [4, 7, 9, 11, 12],
  },
];

export const pillarHref = (p: Pillar) => `/our-focus/${p.slug}`;

/** People, places and planet: the three themes on the homepage. */
export const FOCUS_THEMES = [
  { title: "People", text: "Affordable housing and inclusive communities", href: "/our-focus/housing-finance" },
  { title: "Places", text: "Sustainable settlements and cultural heritage", href: "/our-focus/heritage-urban" },
  { title: "Planet", text: "Climate resilience and environmental protection", href: "/our-focus/climate-environment" },
];

/** The fundamental theme of FutureARCH. */
export const THEME_LINE = "Our homes, our cities and our planet share one future.";

export const SLOGAN = { first: "We know the problem.", second: "Let’s find the solution and implement it." };

/** From research to delivery, in three steps (homepage) and six stages (Our Approach). */
export const METHOD_SHORT: Step[] = [
  { title: "Understand the Challenge", text: "Research, evidence and local knowledge." },
  { title: "Develop the Solution", text: "Policy innovation, strategic planning and feasibility." },
  { title: "Support Implementation", text: "Collaborative delivery, evaluation and continuous learning." },
];

/**
 * Our Approach: the six-stage cycle with FutureARCH at the centre (client's diagram, Revision Brief 29 Dec 2026).
 * Each stage carries its expected output; continuous learning informs the next cycle.
 */
export const METHOD_STAGES: (Step & { output: string; detail: string })[] = [
  {
    title: "Research & Diagnostics",
    text: "Baseline and question",
    output: "Baseline assessment",
    detail:
      "Define the question with the people who face it, and gather the evidence and local knowledge needed to understand it.",
  },
  {
    title: "Policy & Institutional Alignment",
    text: "Options and responsibilities",
    output: "Policy recommendations",
    detail: "Set out realistic options and who is responsible for each, so decision-makers can act on the evidence.",
  },
  {
    title: "Finance & Feasibility",
    text: "Costs, risks and affordability",
    output: "Feasibility assessment",
    detail: "Test whether an option is affordable, fundable and safe before anyone commits to it.",
  },
  {
    title: "Solution & Pilot Design",
    text: "Testable intervention",
    output: "Pilot framework",
    detail: "Turn the preferred option into a small proposal that can be tested and measured.",
  },
  {
    title: "Collaborative Implementation",
    text: "Partner-led delivery",
    output: "Implementation roadmap",
    detail:
      "Partners lead delivery under an agreed plan. Implementation depends on resources, permissions and evidence.",
  },
  {
    title: "Evaluation & Knowledge Transfer",
    text: "Results and adaptation",
    output: "Evaluation and learning report",
    detail: "Measure what changed, share what was learned and carry it into the next cycle.",
  },
];

/** The two programmes featured on the homepage and under Work With Us. */
export const PROGRAMMES = [
  {
    title: "International Research & Academic Collaboration",
    text: "Developing opportunities for joint research, academic exchange, policy innovation and multidisciplinary collaboration across international institutions.",
    cta: "Become a Research Collaborator",
    href: "/contact?topic=research",
    img: {
      src: "/images/engagement/oman-academic-professional-exchange.webp",
      alt: "Four colleagues standing together in a university office in Oman",
      caption: "Oman – academic and professional exchange",
    },
  },
  {
    title: "International Summer Schools & Professional Development",
    text: "Connecting students, researchers and professionals with international learning opportunities in climate resilience, sustainable development, engineering and emerging technologies.",
    cta: "Register Your Interest",
    href: "/academy#summer-school",
    // a genuine academic learning photograph (Revision Brief, 29 Dec 2026). The caption names the real event,
    // so nothing implies FutureARCH has already delivered the proposed 2027 summer school.
    img: {
      src: "/images/engagement/nizwa-ai-applications-meetup.webp",
      alt: "Organisers at the AI-Powered Applications Meetup, University of Nizwa",
      caption: "University of Nizwa – AI-Powered Applications Meetup, November 2026",
    },
  },
];

/** Support Our Mission (replaces Donate). */
export const SUPPORT = {
  label: "Support Our Mission",
  title: "Support Our Mission. Shape Our Shared Future.",
  text: "Help advance research, environmental protection, affordable housing and climate-resilient communities.",
  body: "We welcome philanthropic support, institutional collaboration, research funding and sponsorship to develop practical solutions for a more sustainable and equitable world.",
  /** behind the band, heavily shaded */
  photo: "/images/site/house-row-timber-door-canopies-roller.webp",
  /**
   * Both buttons open the enquiry form until FutureARCH's institutional banking
   * arrangements and fundraising procedures are established.
   */
  actions: [
    { label: "Support Our Initiatives", href: "/contact?topic=support" },
    { label: "Explore Funding & Sponsorship Opportunities", href: "/contact?topic=support" },
  ],
};
