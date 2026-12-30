/**
 * Every editable piece of the inner pages, page by page and section by section: text, links, lists and images.
 * These are the defaults. WordPress (FutureARCH → Other pages) stores edits on top of them and lib/wp.ts merges
 * the two (lib/merge-content.ts), so an empty field in WordPress always falls back to the value here.
 * Only content lives here; layout and design stay in the page components. The homepage is content/home-sections.ts.
 */
import { METHOD_STAGES, PILLARS, PROGRAMMES, SUPPORT, THEME_LINE } from "./focus";
import { FEATURED_EVIDENCE, BUILDINGS_ENERGY, RESEARCH_ITEMS, RESOURCE_TYPES } from "./research";
import { VISITS, VISITS_PENDING, VISIT_REFERENCES } from "./engagement";
import { SITE_SECTIONS } from "./site-sections";
import { WHY_REASONS } from "./how-we-work";
import { FEATURED_PROJECT, PROJECT_CARDS, PROJECT_FILTERS, projectHref } from "./projects";
import { GALLERY } from "./gallery";
import { EVENTS as EVENT_RECORD } from "./aiser";
import { CLIENTS } from "./clients";

type Link = { label: string; href: string };

/** One pillar page (/our-focus/<slug>). A pillar shows either a reference photo or a three-step chain. */
export type PillarPage = {
  name: string;
  title: string;
  lead: string;
  photo: { src: string; alt: string; credit: string };
  connects: { title: string; text: string }[];
  priorities: { title: string; text: string }[];
  side: { src: string; alt: string };
};
export type PillarLabels = {
  connectsEyebrow: string;
  connectsTitle: string;
  prioritiesTitle: string;
  exploreLabel: string;
  exploreHref: string;
  collaborateLabel: string;
  nextPrefix: string;
  nextLabel: string;
  allLabel: string;
};
const chartRows = (rows: { label: string; value: number }[]) => rows.map((r) => ({ label: r.label, value: r.value }));
const support = () => ({
  title: SUPPORT.title,
  text: SUPPORT.text,
  body: SUPPORT.body,
  actions: SUPPORT.actions.map((a) => ({ label: a.label, href: a.href })),
  photo: SUPPORT.photo,
});
const programmes = () =>
  PROGRAMMES.map((p) => ({
    title: p.title,
    text: p.text,
    cta: p.cta,
    href: p.href,
    image: p.img.src,
    alt: p.img.alt,
    caption: p.img.caption ?? "",
  }));

export const PAGE_SECTIONS = {
  /** header, footer, floating buttons, contact form and shared labels, on every page */
  site: SITE_SECTIONS,

  "our-approach": {
    hero: {
      eyebrow: "Our approach",
      title: "From Research to Implementation",
      lead: "Know the problem. Find the solution. Implement it. Six stages in one continuous cycle turn evidence into practical action.",
    },
    cycle: {
      eyebrow: "Research-to-delivery framework",
      title: "Six Stages, One Continuous Cycle",
      lead: "Choose a stage to see what it involves and what it produces.",
      centreTitle: "FutureARCH",
      centreLines: [{ text: "Research" }, { text: "Policy" }, { text: "Implementation" }],
      stages: METHOD_STAGES.map((s) => ({ title: s.title, output: s.output, detail: s.detail })),
      outputLabel: "Expected output",
      caption: "Continuous learning informs the next cycle.",
      note: "This is FutureARCH’s proposed research-to-delivery framework, subject to evidence, resources and appropriate approvals. It is not a validated impact model.",
      button: { label: "Explore Our Research Programmes", href: "/research" } as Link,
    },
  },

  "our-focus": {
    hero: {
      eyebrow: "Our focus",
      title: "Seven Pillars. One Shared Future.",
      lead: "Our seven interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions for sustainable development.",
    },
    pillars: {
      eyebrow: "Research areas",
      title: "Explore All Seven Pillars",
      hubTitle: "FutureARCH",
      hubText: "People, places and planet",
      items: PILLARS.map((p) => ({
        name: p.name,
        caption: p.caption,
        image: p.side.src,
        href: `/our-focus/${p.slug}`,
      })),
      note: "The pillars show how the themes connect, not how much weight each one carries.",
    },
    theme: { line: THEME_LINE, label: "Our founding principle" },
    support: support(),
  },

  /** the seven pillar pages: one entry per pillar, by its address (/our-focus/<slug>) */
  pillar: {
    labels: {
      connectsEyebrow: "How the challenge connects",
      connectsTitle: "From Pressure to Response",
      prioritiesTitle: "Research Priorities",
      exploreLabel: "Explore Related Research",
      exploreHref: "/research",
      collaborateLabel: "Become a Research Collaborator",
      nextPrefix: "Next:",
      nextLabel: "Next Pillar",
      allLabel: "All Seven Pillars",
    },
    ...Object.fromEntries(
      PILLARS.map((p) => [
        p.slug,
        {
          name: p.name,
          title: p.title,
          lead: p.lead,
          photo: { src: p.photo?.src ?? "", alt: p.photo?.alt ?? "", credit: p.photo?.credit ?? "" },
          connects: (p.connects ?? []).map((c) => ({ title: c.title, text: c.text })),
          priorities: p.priorities.map((c) => ({ title: c.title, text: c.text })),
          side: { src: p.side.src, alt: p.side.alt },
        },
      ]),
    ),
  } as { labels: PillarLabels } & Record<string, PillarPage | PillarLabels>,

  research: {
    hero: {
      eyebrow: "Research & policy",
      title: "Evidence that leads to action",
      lead: "Research and policy advice for safer, affordable homes and climate-resilient communities: our contributions, developing programmes and the questions behind them.",
    },
    evidence: {
      eyebrow: "Featured research",
      title: FEATURED_EVIDENCE.title,
      lead: FEATURED_EVIDENCE.lead,
      photo: {
        src: "/images/donate/flood-rescue.webp",
        alt: "Rescue workers wading through a flooded residential street",
      },
      chartLabel: FEATURED_EVIDENCE.chart.label,
      rows: chartRows(FEATURED_EVIDENCE.chart.rows),
      source: FEATURED_EVIDENCE.chart.source,
    },
    programmes: {
      eyebrow: "Research programmes",
      title: "From Contribution to Developing Research",
      items: RESEARCH_ITEMS.map((r) => ({ status: r.status, title: r.title, text: r.text })),
      actions: [
        { label: "Explore the Knowledge Hub", href: "/knowledge" },
        { label: "Become a Research Collaborator", href: "/contact?topic=research" },
      ],
    },
  },

  knowledge: {
    hero: {
      eyebrow: "Knowledge hub",
      title: "Knowledge worth sharing",
      lead: "Research papers, policy briefs, working papers and accessible perspectives on sustainable development.",
    },
    types: {
      eyebrow: "Browse by type",
      title: "What you will find here",
      photo: { src: "/images/theme/book-from-ambition-to-action.webp", alt: "The book From Ambition to Action" },
      cards: RESOURCE_TYPES.map((t) => ({ title: t.title, text: t.text, href: t.href ?? "", cta: t.cta ?? "" })),
    },
    data: {
      eyebrow: "Visual data",
      title: "Buildings, energy and emissions",
      chartLabel: BUILDINGS_ENERGY.label,
      rows: chartRows(BUILDINGS_ENERGY.rows),
      source: BUILDINGS_ENERGY.source,
    },
    perspectives: { eyebrow: "Perspectives", title: "Latest perspectives", cta: "Read More" },
  },

  sdg: {
    hero: {
      eyebrow: "Sustainable Development Goals",
      title: "Our contribution to the global goals",
      lead: "FutureARCH supports the UN Sustainable Development Goals through research, policy advice and international cooperation.",
    },
    core: {
      eyebrow: "Core alignment",
      title: "Where our work sits",
      lead: "Water, energy, infrastructure, inclusion, settlements, responsible resource use, climate, land, institutions and cooperation.",
    },
    complementary: {
      eyebrow: "Complementary and context-dependent",
      title: "Connected through specific questions",
      lead: "Poverty, food security, health, education, gender, livelihoods and aquatic ecosystems connect through specific research questions. Goal 14 is indirect unless work concerns coastal or aquatic environments.",
    },
    guidelines: {
      eyebrow: "United Nations Sustainable Development Goals",
      title: "How we use the goals",
      text: "We use the original UN artwork and keep each icon intact: number, wording, colour and pictogram. We do not combine the icons with the FutureARCH logo or use the UN emblem. Each pillar and project page shows only its relevant goals. Goals are alignment, not proof of impact.",
    },
  },

  academy: {
    hero: {
      eyebrow: "FutureARCH Academy",
      title: "Learning That Builds Capability",
      lead: "Proposed learning opportunities connecting students, researchers and professionals with international expertise in climate resilience, sustainable development and emerging technologies.",
    },
    learning: {
      eyebrow: "Learning",
      title: "Three ways to learn with us",
      photo: {
        src: "/images/gallery/working-session.webp",
        alt: "Professionals in a working session around a meeting table",
      },
      cards: [
        { title: "Professional learning", text: "Construction, building safety, sustainability" },
        { title: "Academic exchange", text: "Guest lectures, seminars and research dialogue" },
        { title: "Institutional learning", text: "Housing policy, climate resilience and innovation" },
      ],
    },
    summer: {
      eyebrow: "International Summer Schools & Professional Development",
      title: "UK International Summer School 2027",
      status: "Proposed",
      lead: "Developing the next generation of professionals in climate resilience, sustainable development and emerging technologies. A UK summer school and academic mobility programme for university groups, in June, July or August 2027, for two to four weeks.",
      body: "Lectures, practical workshops, laboratory training, industry visits and research exposure. Programmes are marked proposed until dates, host institution, fees and academic provision are confirmed.",
      actions: [
        { label: "Register Your Interest for 2027", href: "/contact?topic=summer-school" },
        {
          label: "Download the Expression of Interest Form",
          href: "/downloads/FutureARCH-UK-Summer-School-2027-Expression-of-Interest.docx",
        },
      ],
      topicsTitle: "Topics",
      topics: [
        { text: "Climate resilience" },
        { text: "Affordable housing" },
        { text: "Sustainable construction" },
        { text: "Architecture" },
        { text: "Artificial intelligence" },
        { text: "Environmental protection" },
        { text: "Engineering, computing and robotics" },
        { text: "Digital construction" },
      ],
      note: "The form is completed by the nominating university and is non-binding. It is not a booking or financial commitment. Please do not include passport numbers or dates of birth.",
    },
    how: {
      eyebrow: "How learning can work",
      title: "Identify, co-design, evaluate",
      steps: [
        { title: "Identify need", text: "Partner identifies audience and practical challenge" },
        { title: "Co-design", text: "Agree outcomes, materials and delivery" },
        { title: "Evaluate", text: "Capture feedback and learning outcomes" },
      ],
      button: { label: "Discuss a Learning Partnership", href: "/contact?topic=training" } as Link,
    },
  },

  "work-with-us": {
    hero: {
      eyebrow: "Work with us",
      title: "Let’s Work on a Real Challenge",
      lead: "We welcome research and policy cooperation grounded in a specific question, shared objectives and clear responsibilities.",
      button: { label: "Start a Conversation", href: "/contact" } as Link,
    },
    collaboration: {
      eyebrow: "Programmes",
      title: "Collaborate. Learn. Make a Difference.",
      lead: "Connecting institutions, researchers and emerging professionals to address global development challenges.",
      items: programmes(),
    },
    partners: {
      eyebrow: "Who we work with",
      title: "Four kinds of partner",
      photo: {
        src: "/images/site/man-hivis-completed-housing-street.webp",
        alt: "A site manager in hi-vis on a street of newly built homes",
      },
      cards: [
        { title: "Government & development institutions", text: "Evidence, policy questions and pilot feasibility" },
        { title: "Universities & researchers", text: "Comparative research and academic exchange" },
        { title: "Industry & professionals", text: "Practical innovation, construction and evaluation" },
        { title: "Civil society & communities", text: "Local priorities, knowledge and meaningful participation" },
      ],
    },
    start: {
      eyebrow: "How to start",
      title: "Three steps to begin",
      steps: [
        { title: "Share the challenge", text: "Tell us the problem and context" },
        { title: "Explore together", text: "Agree scope and potential contribution" },
        { title: "Plan next steps", text: "Define resources, roles and outcomes" },
      ],
      button: { label: "Start a Conversation", href: "/contact" } as Link,
    },
    support: support(),
  },

  /** the visits gallery, shown on the events and Work With Us pages */
  visits: {
    gallery: {
      eyebrow: "International engagement",
      title: "Visits and Meetings",
      lead: "Academic exchange, climate dialogue and urban forums, in the places where the conversations happen.",
      photos: VISITS.map((v) => ({ src: v.src, alt: v.alt, caption: v.caption })),
      pendingPlace: VISITS_PENDING.place,
      pendingText: VISITS_PENDING.text,
      referencesLabel: "Wider research context:",
      references: VISIT_REFERENCES.map((r) => ({ label: r.label, href: r.href })),
    },
  },

  "global-engagement": {
    hero: {
      eyebrow: "Global engagement",
      title: "Local challenges. Shared learning.",
      lead: "Connecting international expertise, research and policy dialogue to address shared development challenges, informed by the places and communities they serve.",
      photo: "/images/gallery/wuf13-partners.webp",
    },
    regions: {
      eyebrow: "Where we work",
      title: "Four regions, one conversation",
      photo: { src: "/images/theme/cop31-expo-tower.webp", alt: "The Expo tower at the COP31 venue in Antalya" },
      cards: [
        { title: "United Kingdom", text: "Housing, built environment and local-government experience" },
        { title: "Middle East", text: "Exploratory research on arid-region resilience and sustainable housing" },
        { title: "South Asia", text: "Founder contributions to housing policy and comparative urban research" },
        { title: "Latin America", text: "Developing enquiry into semi-arid development and water resilience" },
      ],
    },
    documented: {
      eyebrow: "Documented engagement",
      title: "Where we have taken part",
      cards: [
        {
          title: "World Urban Forum — WUF13",
          text: "Contributing to international discussions on affordable housing, sustainable urban development and resilient human settlements",
          tag: "Individual participation",
          image: "/images/gallery/wuf13-delegation.webp",
          alt: "Delegates at the World Urban Forum in Baku",
          href: "",
          cta: "",
        },
        {
          title: "Global Dialogue — Housing Affordability & Climate Resilience",
          text: "Bringing together policymakers, academics and professionals to examine sustainable housing, climate resilience and financial accessibility",
          tag: "FutureARCH-organised",
          image: "/images/gallery/global-dialogue-poster.webp",
          alt: "Poster for the FutureARCH global dialogue",
          href: "/global-dialogue",
          cta: "Explore the Global Dialogue",
        },
        {
          title: "Academic collaboration",
          text: "Research enquiries and developing proposals",
          tag: "Developing",
          image: "/images/gallery/working-session.webp",
          alt: "Researchers in a working session",
          href: "/work-with-us#collaboration",
          cta: "Become a Research Collaborator",
        },
      ],
      actions: [
        { label: "Explore Opportunities", href: "/work-with-us" },
        { label: "Start a Conversation", href: "/contact" },
      ],
    },
  },

  "global-dialogue": {
    hero: {
      eyebrow: "Global dialogue",
      title: "Conversations that lead somewhere",
      lead: "FutureARCH brings policy, research and professional perspectives together to examine practical development challenges.",
    },
    events: {
      eyebrow: "Featured events",
      title: "Dialogues and forums",
      cards: [
        {
          title: "Global Dialogue — Housing Affordability & Climate Resilience",
          text: "Bringing together policymakers, academics and professionals to examine sustainable housing, climate resilience and financial accessibility",
          tag: "August 2026, online",
          image: "/images/gallery/global-dialogue-poster.webp",
          alt: "Global Dialogue event poster",
        },
        {
          title: "World Cities Day",
          text: "AI and urban resilience",
          tag: "2026",
          image: "/images/gallery/world-cities-day-poster.webp",
          alt: "World Cities Day talk poster",
        },
        {
          title: "International summit",
          text: "Proposed climate-resilient housing and sustainable cities forum",
          tag: "Proposed, 2027",
          image: "/images/theme/cop31-venue-hall.webp",
          alt: "An international conference hall",
        },
      ],
    },
    structure: {
      eyebrow: "How each event works",
      title: "Before, During and After",
      photo: {
        src: "/images/theme/cop31-sign-antalya.webp",
        alt: "The COP31 sign at the climate conference in Antalya",
      },
      steps: [
        { title: "Before", text: "Topic, programme, confirmed speakers" },
        { title: "During", text: "Materials and consented photographs" },
        { title: "After", text: "Summary, conclusions and next steps" },
      ],
      actions: [
        { label: "See All Events", href: "/events" },
        { label: "Register Your Interest", href: "/contact?topic=events" },
      ],
    },
  },

  donate: {
    hero: {
      title: "Support Our",
      accent: "Mission",
      lead: SUPPORT.text,
      photo: "/images/donate/morpeth-flood.webp",
    },
    ways: {
      eyebrow: "Ways to support",
      title: "Funding, sponsorship and collaboration",
      photo: { src: "/images/site/plot-3-house-for-sale.webp", alt: "A newly built brick family home" },
      cards: [
        {
          title: "Funding",
          text: "Support research towards affordable housing, environmental protection and resilient communities.",
          href: "/contact?topic=support",
          cta: "Discuss funding",
        },
        {
          title: "Sponsorship",
          text: "Sponsor a global dialogue, an event or the proposed 2027 summer school.",
          href: "/contact?topic=support",
          cta: "Discuss sponsorship",
        },
        {
          title: "Institutional collaboration",
          text: "Work with us on a specific research or policy question, with shared objectives.",
          href: "/work-with-us",
          cta: "Work with us",
        },
      ],
      button: { label: "Support Our Initiatives", href: "/contact?topic=support" } as Link,
    },
    uses: {
      title: "How support is used",
      items: [
        {
          title: "Research and advice",
          text: "We research how homes can withstand floods, heat and drought, and publish what we learn. We do not build homes or provide loans.",
          image: "/images/donate/flood-rescue.webp",
        },
        {
          title: "Global dialogue and events",
          text: "Convening policymakers, academics and professionals to examine affordable housing and climate resilience.",
          image: "/images/gallery/wuf13-partners.webp",
        },
        {
          title: "Education and training",
          text: "Developing the proposed 2027 international summer school and specialist training for professionals.",
          image: "/images/gallery/working-session.webp",
        },
      ],
    },
    enquiry: {
      title: "Make a Support Enquiry",
      text: "Funding, sponsorship and institutional collaboration are arranged by enquiry. Tell us how you would like to support our work and we will be in touch to discuss it.",
      actions: [
        { label: "Enquire About Funding or Sponsorship", href: "/contact?topic=support" },
        { label: "Discuss Institutional Collaboration", href: "/contact?topic=working-together" },
      ],
      questions: "Questions?",
    },
    theme: { line: THEME_LINE, label: "Our founding principle" },
  },

  events: {
    hero: {
      title: "Our",
      accent: "events",
      lead: "Connecting international expertise, research and policy dialogue to address shared development challenges.",
      photo: "/images/gallery/wuf13-delegation.webp",
    },
    /** the event list itself is edited under Events */
    pastLabel: { past: "Past event", upcoming: "Upcoming" },
    record: {
      title: "All our events",
      lead: "What we have done so far, and what we hope to do next.",
      actions: [
        { label: "Read about them", href: "/blog" },
        { label: "Ask us about an event", href: "/contact" },
      ],
      doneLabel: "Events done",
      proposedLabel: "Proposed",
      datesLabel: "Proposed dates",
      dates: "2–3 April 2027",
      completedStatus: "Completed",
      proposedStatus: "Proposed",
      /** status: write the completed or proposed status word exactly as above */
      items: EVENT_RECORD.map((e) => ({ name: e.name, detail: e.detail, status: e.status as string })),
    },
  },

  work: {
    hero: {
      title: "Our",
      accent: "work",
      lead: "Five areas where research and policy advice help make homes and communities safer, more affordable and more resilient. We do not build homes.",
      photo: "/images/gallery/working-session.webp",
    },
    /** phones only: the guided story under the banner. The theme cards are edited under Our Work themes. */
    story: {
      title: "From Housing Policy to",
      accent: "Sustainable Human Settlements",
      lead: "Translating housing policy into safe, adequate, affordable and resilient communities.",
      hintGuided: "Keep scrolling through the build",
      hintSwipe: "Swipe through the build",
      steps: [
        {
          image: "/images/site/concrete-slab-foundation-landscape.webp",
          alt: "A bare plot with a concrete slab ready",
          line: "Land, Planning and Enabling Infrastructure",
        },
        {
          image: "/images/site/foundation-groundworks-jcb-workers.webp",
          alt: "Workers and an excavator laying foundations",
          line: "Resilient Infrastructure and Sustainable Housing Foundations",
        },
        {
          image: "/images/site/brick-shell-scaffold-heras-fence.webp",
          alt: "Brick walls rising inside scaffolding",
          line: "Sustainable Construction and Building Standards",
        },
        {
          image: "/images/site/plot-3-house-for-sale.webp",
          alt: "A finished family home",
          line: "Delivering Adequate and Affordable Housing",
        },
        {
          image: "/images/site/man-hivis-completed-housing-street.webp",
          alt: "A FutureARCH team member on a finished housing street",
          line: "Inclusive, Safe and Resilient Human Settlements",
        },
      ],
      endLabel: "See what we advise on",
      endHref: "#housing",
    },
    howWeWork: {
      title: "How We Work",
      kicker: "From Research to Policy and Practical Action",
      description:
        "We connect evidence, expertise and international cooperation to develop practical solutions for people, places and the planet.",
      steps: WHY_REASONS.map((r) => ({ title: r.title, body: r.body, photo: r.photo })),
      philosophyFirst: "We know the problem.",
      philosophySecond: "Let’s find the solution and implement it.",
    },
    projects: {
      title: "Find out more",
      lead: "Pick a topic.",
      filters: PROJECT_FILTERS.map((f) => ({ label: f.label, href: f.href })),
      featured: {
        name: FEATURED_PROJECT.name,
        category: FEATURED_PROJECT.category,
        location: FEATURED_PROJECT.location,
        image: FEATURED_PROJECT.image.src,
        alt: FEATURED_PROJECT.image.alt,
        href: projectHref(FEATURED_PROJECT.slug),
        button: "Read more",
        stats: FEATURED_PROJECT.stats.map((x) => ({ label: x.label, value: x.value })),
      },
      cards: PROJECT_CARDS.map((p) => ({
        name: p.name,
        category: p.category,
        location: p.location,
        image: p.image.src,
        alt: p.image.alt,
        href: projectHref(p.slug),
      })),
    },
    gallery: {
      title: "Global Engagement",
      accent: "& Field Insights",
      lead: "Events we went to and building sites we visited.",
      allLabel: "All",
      /** the filter buttons are made from the categories used below */
      photos: GALLERY.map((g) => ({ image: g.src, alt: g.alt, caption: g.caption, category: g.category as string })),
    },
  },

  about: {
    /** the founder's profile, vision and mission texts are edited under About page */
    hero: { title: "About", accent: "FutureARCH", photo: "/images/gallery/wuf13-partners.webp" },
    intro: {
      eyebrow: "People, places and planet",
      title: "Research, policy and international cooperation",
      lead: "FutureARCH is a UK-based initiative connecting research, policy and international cooperation for sustainable human settlements.",
      visionTitle: "Our vision",
      visionText:
        "Safe, adequate and affordable homes within resilient communities and a protected natural environment.",
      missionTitle: "Our mission",
      missionText:
        "Connect research, policy and international cooperation across seven pillars, from understanding the challenge to supporting implementation.",
    },
    theme: { line: THEME_LINE, label: "Our founding principle" },
    headings: {
      wantTitle: "What we",
      wantAccent: "want",
      founderTitle: "Who runs",
      founderAccent: "FutureARCH",
      supportTitle: "How we",
      supportAccent: "support",
      detailsTitle: "More about",
      detailsAccent: "Dr Sindhu",
    },
    founder: { photo: "/images/founder-portrait.webp" },
    band: {
      photos: [
        {
          image: "/images/gallery/working-session.webp",
          alt: "People in a working session around a meeting table",
          caption: "Working session",
        },
        {
          image: "/images/gallery/wuf13-delegation.webp",
          alt: "FutureARCH delegation at the World Urban Forum",
          caption: "World Urban Forum, Baku",
        },
        { image: "/images/theme/cop31-venue-hall.webp", alt: "Inside the COP31 venue", caption: "Inside COP31" },
        {
          image: "/images/theme/cop31-expo-tower.webp",
          alt: "The Expo tower at the COP31 venue in Antalya",
          caption: "COP31, Antalya",
        },
      ],
    },
    contribute: {
      eyebrow: "What we contribute",
      title: "Research, policy and cooperation",
      photo: {
        src: "/images/theme/group-photo-unlabelled.webp",
        alt: "A large group of delegates together outside a conference venue",
      },
      cards: [
        { title: "Research", text: "Evidence and comparative learning" },
        { title: "Policy", text: "Recommendations decision-makers can use" },
        { title: "Cooperation", text: "Expert dialogue and practical exploration" },
      ],
      links: [
        {
          title: "Our approach",
          text: "We know the problem. Find the solution. Implement it. Six connected stages turn evidence into practical action.",
          href: "/our-approach",
          cta: "Our approach",
        },
        {
          title: "Leadership & governance",
          text: "Expertise with accountability: research, professional practice and public-policy experience.",
          href: "/about/leadership",
          cta: "Leadership & governance",
        },
      ],
    },
    details: {
      qualifications: "Qualifications",
      experience: "Work experience",
      speaking: "Public speaking",
      writing: "Writing",
      events: "Events we have been part of",
      online: "online",
      seeAll: "See All Events",
      team: "Our team",
      contact: "Contact",
      contactButton: "Collaborate With Us",
    },
    countries: {
      title: "Where we work",
      lead: "Our office is in the UK. We also work with people and join events in other countries.",
      emergingRole: "Emerging research collaboration",
    },
    partners: {
      title: "Who we",
      accent: "work with",
      /** the icons stay in the design, in this order */
      items: CLIENTS.map((c) => ({ name: c.name })),
    },
  },

  blog: {
    hero: {
      title: "Our",
      accent: "blog",
      lead: "What we have been doing and what we have learned.",
      photo: "/images/theme/cop31-expo-tower.webp",
    },
    /** the articles themselves are edited under Posts */
    list: { empty: "No posts yet. New articles will appear here.", posted: "Posted", readLabel: "Read article" },
    publication: {
      eyebrow: "Book review",
      title: "From Ambition",
      accent: "to Action",
      subtitle: "COP28–COP30 and the Implementation Challenge: Finance, Power and National Pathways for Climate Action",
      lead: "Countries make big climate promises at UN summits. This book looks at why so many get stuck, and how money and national plans could help.",
      cover: "/images/theme/book-from-ambition-to-action.webp",
      coverAlt: "Cover of From Ambition to Action by Khurram Farid Bargatt and Dr Ayesha Batool",
      authors: [
        { name: "Dr Ayesha Batool", role: "Co-author" },
        { name: "Khurram Farid Bargatt", role: "Co-author" },
      ],
      note: "Please note: Dr Ayesha Batool, who co-wrote this book, is FutureARCH's Senior Sustainability Consultant and Certifications Lead.",
    },
  },

  contact: {
    panel: {
      title: "Start a Conversation",
      text: "We welcome governments, universities, development institutions, researchers and professionals to collaborate on practical solutions for people, places and the planet. We’ll reply as soon as we can.",
      photo: "/images/site/brick-semis-scaffolding-sunny.webp",
    },
  },

  leadership: {
    hero: {
      eyebrow: "Leadership & governance",
      title: "Expertise with Accountability",
      lead: "Research and policy advice backed by professional practice and public-policy experience.",
    },
    person: {
      name: "Dr Asad Jalal Sindhu",
      role: "Founder & Chair, FutureARCH | PhD Sustainable Development and Housing Finance | MCIOB",
      text: "Research and professional interests include affordable housing, construction, local government, climate resilience and public policy.",
      photo: "/images/founder-portrait.webp",
    },
    principles: {
      eyebrow: "Our principles",
      title: "How we hold ourselves to account",
      cards: [
        { title: "Research integrity", text: "Transparent authorship, evidence and limitations" },
        { title: "Accountability", text: "Clear responsibilities and governance" },
        { title: "Public purpose", text: "Inclusion, environmental care and practical relevance" },
      ],
      button: { label: "Explore Our Research-to-Delivery Framework", href: "/our-approach" } as Link,
    },
  },
};

export type PageSections = typeof PAGE_SECTIONS;
export type PageKey = keyof PageSections;
