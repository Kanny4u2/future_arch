/**
 * Site-wide content shown on every page: the header menu and button, the footer, the floating buttons,
 * the contact form and small shared labels. Editable in WordPress under FutureARCH → Other pages → Site-wide.
 *
 * Kept free of heavy imports: header, footer and the form run in the browser and read this as their default.
 */
import { FOOTER_COLUMNS, MAIN_NAV } from "./site";

export const SITE_SECTIONS = {
  header: {
    menu: MAIN_NAV.map((l) => ({ label: l.label, href: l.href })),
    button: { label: "Support Our Mission", href: "/donate" },
    skipLink: "Skip to content",
  },
  footer: {
    columns: FOOTER_COLUMNS.map((c) => ({ title: c.title, links: c.links.map((l) => ({ label: l.label, href: l.href })) })),
    contactTitle: "Contact",
    privacyLabel: "Privacy Notice",
  },
  floating: {
    supportLabel: "Support Our Mission",
    supportHref: "/donate",
    whatsappMessage: "Hello FutureARCH, ",
  },
  contactForm: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    organisationLabel: "Organisation (for institutional enquiries)",
    organisationPlaceholder: "University, council, company…",
    countryLabel: "Country (optional)",
    countryPlaceholder: "United Kingdom",
    phoneLabel: "Phone (optional)",
    topicLabel: "What is it about?",
    /** code: the ?topic= value that links use to pick this topic (e.g. /contact?topic=research); may be empty */
    topics: [
      { label: "Collaboration enquiry", code: "working-together" },
      { label: "I have a question", code: "" },
      { label: "Working together", code: "" },
      { label: "Research", code: "research" },
      { label: "Policy", code: "policy" },
      { label: "Events", code: "events" },
      { label: "Training", code: "training" },
      { label: "UK International Summer School 2027", code: "summer-school" },
      { label: "Support Our Mission: funding and sponsorship", code: "support" },
      { label: "Membership", code: "" },
      { label: "Speaking and events", code: "" },
      { label: "Other", code: "" },
    ],
    messageLabel: "Message",
    messagePlaceholder: "What challenge would you like to discuss?",
    sendLabel: "Send message",
    note: "This opens your email app with the message ready to send. See our",
    privacyLabel: "Privacy Notice",
  },
  /** search engines and browser tabs: each page's title and description */
  seo: {
    "home": {
      "title": "FutureARCH: research into action for people, places and planet",
      "description": "FutureARCH is a UK-based initiative connecting research, policy and international cooperation for sustainable human settlements."
    },
    "leadership": {
      "title": "Leadership & Governance | FutureARCH",
      "description": "Expertise with accountability. Our approach draws on research, professional practice and public-policy experience."
    },
    "about": {
      "title": "About Us | FutureARCH",
      "description": "People, places and planet. FutureARCH is a UK-based initiative connecting research, policy and international cooperation for sustainable human settlements."
    },
    "academy": {
      "title": "FutureARCH Academy | FutureARCH",
      "description": "Knowledge into capability: proposed learning opportunities, including the UK International Summer School 2027."
    },
    "blog": {
      "title": "Blog | FutureARCH",
      "description": "News from FutureARCH."
    },
    "contact": {
      "title": "Contact | FutureARCH",
      "description": "Collaborate with FutureARCH on research, policy and practical solutions. Email, call or send a message."
    },
    "donate": {
      "title": "Support Our Mission | FutureARCH",
      "description": "Help advance research, environmental protection, affordable housing and climate-resilient communities."
    },
    "events": {
      "title": "Events | FutureARCH",
      "description": "Connecting international expertise, research and policy dialogue to address shared development challenges."
    },
    "global-dialogue": {
      "title": "Global Dialogue | FutureARCH",
      "description": "Conversations that lead somewhere: policy, research and professional perspectives on practical development challenges."
    },
    "global-engagement": {
      "title": "Global Engagement | FutureARCH",
      "description": "Connecting international expertise, research and policy dialogue to address shared development challenges."
    },
    "knowledge": {
      "title": "Knowledge Hub | FutureARCH",
      "description": "Research papers, policy briefs, working papers and accessible perspectives on sustainable development."
    },
    "our-approach": {
      "title": "Our Approach | FutureARCH",
      "description": "From research to implementation: six stages in one continuous cycle, each with its expected output."
    },
    "our-focus": {
      "title": "Our Focus | FutureARCH",
      "description": "Seven pillars. One shared future. Our interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions."
    },
    "privacy": {
      "title": "Privacy Notice | FutureARCH",
      "description": "How FutureARCH handles the information you send us."
    },
    "research": {
      "title": "Research & Policy | FutureARCH",
      "description": "Research and policy advice for safer, affordable homes and climate-resilient communities."
    },
    "sdg": {
      "title": "Sustainable Development Goals | FutureARCH",
      "description": "FutureARCH supports the UN Sustainable Development Goals through research, policy advice and international cooperation."
    },
    "work-with-us": {
      "title": "Work With Us | FutureARCH",
      "description": "Research and policy cooperation grounded in a specific question, shared objectives and clear responsibilities."
    },
    "work": {
      "title": "Our Work | FutureARCH",
      "description": "The five areas FutureARCH researches and advises on, from climate-resilient housing to housing finance."
    }
  },
  labels: {
    readMore: "Read more",
    showLess: "Show less",
    seeDetails: "See the details",
    dragToExplore: "Drag to explore",
    relatedGoalsEyebrow: "Sustainable Development Goals",
    relatedGoalsTitle: "Related global goals",
    themeLabel: "Our founding principle",
  },
};

export type SiteSections = typeof SITE_SECTIONS;
