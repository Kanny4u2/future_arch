/**
 * Every editable piece of the homepage, section by section: text, links, list items and images.
 * These are the defaults. WordPress (FutureARCH → Homepage sections) stores edits on top of them,
 * and lib/wp.ts merges the two, so an empty field in WordPress always falls back to the value here.
 * Only content lives here; layout and design stay in the components.
 */
import { FOCUS_THEMES, METHOD_SHORT, PILLARS, PROGRAMMES, SUPPORT, THEME_LINE } from "./focus";
import { ADVICE_STORY } from "./how-we-work";
import { FEATURED_EVIDENCE } from "./research";
import { RECENT_WORK } from "./recent-work";
import { HOME_GOALS } from "./sdg";
import { EMERGING_NOTE } from "./regions";
import { FALLBACK_HOME } from "./defaults";

export type Link = { label: string; href: string };
export type Photo = { src: string; alt: string; caption: string };

export const HOME_SECTIONS = {
  hero: {
    title: "We know the problem.",
    accent: "Let’s find the solution and implement it.",
    text: "Research into action for resilient communities, affordable homes and a sustainable planet.",
    primary: { label: "Work with us", href: "/contact" } as Link,
    secondary: { label: "Explore our work", href: "#services" } as Link,
    /** background photos, cross-fading; each shows its caption and credit */
    slides: [
      { src: "/images/gallery/wuf13-partners.webp", caption: "Partners at the World Urban Forum, Baku. Photo: FutureARCH" },
      {
        src: "/images/donate/reservoir-drought.webp",
        caption: "Wayoh Reservoir, Edgworth, near Bolton, August 2018. PAUL ELLIS/AFP/Getty Images",
      },
      { src: "/images/donate/flood-rescue.webp", caption: "Flood rescue, Carlisle. Image: Getty Images" },
      { src: "/images/donate/thames-flood.webp", caption: "Flooding along the River Thames, UK. Reference image" },
      { src: "/images/donate/coastal-erosion.webp", caption: "Coastal erosion, UK. Reference image" },
      { src: "/images/hero-tower.webp", caption: "Expo tower, Antalya, the COP31 venue. Photo: FutureARCH" },
    ],
    /** the four themes named under the buttons (their icons stay in the design) */
    focus: [
      { label: "Affordable homes" },
      { label: "Floods and heat" },
      { label: "Greener towns" },
      { label: "Water shortages" },
    ],
  },

  theme: {
    line: THEME_LINE,
    label: "Our founding principle",
  },

  who: {
    eyebrow: `${FALLBACK_HOME.who.title} ${FALLBACK_HOME.who.accent}`,
    heading: FALLBACK_HOME.who.heading,
    text: FALLBACK_HOME.who.text,
    facts: [
      { label: "We support", value: "Governments, councils and NGOs" },
      { label: "Office", value: "Horsham, West Sussex, UK" },
    ],
    link: { label: "More about us", href: "/about" } as Link,
    photos: [
      { src: "/images/gallery/working-session.webp", alt: "People in a working session around a meeting table", caption: "Working session" },
      { src: "/images/theme/cop31-venue-hall.webp", alt: "Inside the COP31 venue in Antalya", caption: "COP31, Antalya" },
      { src: "/images/gallery/wuf13-delegation.webp", alt: "FutureARCH delegation at the World Urban Forum", caption: "World Urban Forum" },
    ] as Photo[],
  },

  focus: {
    eyebrow: "People, Places and Planet",
    /** one phrase per line on phones */
    titleLines: [{ text: "Better Homes," }, { text: "Stronger Communities," }, { text: "a Healthier Planet" }],
    cards: FOCUS_THEMES.map((t) => ({ title: t.title, text: t.text, href: t.href })),
    cta: "Explore",
    photos: [
      {
        src: "/images/places/integrated-urban-development.webp",
        alt: "A tree-lined road with a bus lane beside a curved apartment building",
        title: "Integrated Urban Development",
        caption: "Connecting housing, public transport and green infrastructure to create sustainable and accessible cities.",
      },
      {
        src: "/images/places/nature-based-urban-solutions.webp",
        alt: "A wide paved footpath under a canopy of street trees",
        title: "Nature-Based Urban Solutions",
        caption:
          "Integrating urban greenery and pedestrian-friendly public spaces to enhance climate resilience, wellbeing and quality of life.",
      },
    ],
  },

  services: {
    title: "What we do",
    lead: "Five areas where research and policy advice help make homes and communities safer, more affordable and more resilient.",
    button: { label: "See our work in full", href: "/work" } as Link,
  },

  pillars: {
    eyebrow: "Research areas",
    title: "Seven Pillars. One Shared Future.",
    lead: "Our seven interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions for sustainable development.",
    /** one row per pillar, in order; each opens its pillar page */
    items: PILLARS.map((p) => ({ name: p.name, caption: p.caption, image: p.side.src, href: `/our-focus/${p.slug}` })),
    closing:
      "Seven interconnected pillars, united through research, international cooperation and a commitment to practical action.",
    button: { label: "Explore Our Research Framework", href: "/our-focus" } as Link,
  },

  climate: {
    title: ADVICE_STORY.title,
    description: ADVICE_STORY.description,
    steps: ADVICE_STORY.steps.map((s) => ({ title: s.title, body: s.body, photo: s.photo })),
    closing: ADVICE_STORY.closing,
  },

  method: {
    eyebrow: "Research-to-delivery framework",
    title: "From Research to Implementation",
    lead: "Know the problem. Find the solution. Implement it.",
    steps: METHOD_SHORT.map((s) => ({ title: s.title, text: s.text })),
    photo: {
      src: "/images/site/foundation-groundworks-jcb-workers.webp",
      alt: "Groundworks on a housing site, with workers and a digger laying foundations",
      caption: "From Policy to Practice — Foundations for Sustainable Housing Delivery, UK",
    } as Photo,
    button: { label: "Explore Our Research-to-Delivery Framework", href: "/our-approach" } as Link,
  },

  research: {
    eyebrow: "Featured research",
    title: FEATURED_EVIDENCE.title,
    lead: FEATURED_EVIDENCE.lead,
    contributionLabel: "Research contribution",
    role: FEATURED_EVIDENCE.role,
    actions: FEATURED_EVIDENCE.actions.map((a) => ({ label: a.label, href: a.href })),
    chartLabel: `${FEATURED_EVIDENCE.chart.label}, Pakistan (n = 1,016)`,
    rows: FEATURED_EVIDENCE.chart.rows.map((r) => ({ label: r.label, value: r.value })),
    source: FEATURED_EVIDENCE.chart.source,
    contribution: FEATURED_EVIDENCE.chart.contribution,
    photo: {
      src: "/images/donate/reservoir-drought.webp",
      alt: "Cracked earth in a reservoir dried out by drought",
      caption: `${FEATURED_EVIDENCE.caption}. PAUL ELLIS/AFP/Getty Images`,
    } as Photo,
  },

  engagement: {
    title: "Global Engagement",
    lead: "Connecting international expertise, research and policy dialogue to address shared development challenges.",
    items: RECENT_WORK.map((w) => {
      const [date, place = ""] = w.date.split(" | ");
      return { date, place, title: w.title, text: w.text, href: w.href, image: w.image.src, alt: w.image.alt };
    }),
    button: { label: "Explore Our Global Engagement", href: "/global-engagement" } as Link,
    globeCaption: "Connecting Global Knowledge. Addressing Shared Challenges",
    emergingLabel: "Emerging research collaborations",
    emergingNote: EMERGING_NOTE,
  },

  programmes: {
    eyebrow: "Partnerships and learning",
    title: "Collaborate. Learn. Make a Difference.",
    lead: "Connecting institutions, researchers and emerging professionals to address global development challenges.",
    items: PROGRAMMES.map((p) => ({
      title: p.title,
      text: p.text,
      cta: p.cta,
      href: p.href,
      image: p.img.src,
      alt: p.img.alt,
      caption: p.img.caption ?? "",
    })),
  },

  support: {
    title: SUPPORT.title,
    text: SUPPORT.text,
    body: SUPPORT.body,
    actions: SUPPORT.actions.map((a) => ({ label: a.label, href: a.href })),
    photo: SUPPORT.photo,
  },

  goals: {
    eyebrow: "UN Sustainable Development Goals",
    title: "Our Commitment to the Global Goals",
    lead: "Supporting the United Nations 2030 Agenda through research, policy innovation and international cooperation for sustainable human settlements, environmental protection and resilient communities.",
    /** goal number (1–17) and the line beside its official UN icon */
    items: HOME_GOALS.map((g) => ({ n: g.n, text: g.text })),
    button: { label: "Explore Our SDG Alignment", href: "/sdg" } as Link,
  },

  closing: {
    title: `${FALLBACK_HOME.closing.title} ${FALLBACK_HOME.closing.accent}`.trim(),
    text: FALLBACK_HOME.closing.text,
    primary: { label: "Work With Us", href: "/work-with-us" } as Link,
    secondary: { label: "Support Our Mission", href: "/donate" } as Link,
    photo: "/images/donate/thames-flood.webp",
  },
};

export type HomeSections = typeof HOME_SECTIONS;
