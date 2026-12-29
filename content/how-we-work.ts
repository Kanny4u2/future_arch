import type { WhyIllustrationName } from "@/components/icons/how-we-work";

export const WHY_REASONS: { title: string; body: string; illustration: WhyIllustrationName; photo: string }[] = [
  {
    title: "Research & Evidence",
    body: "We identify emerging challenges, examine local contexts and generate evidence to inform sustainable development.",
    illustration: "development",
    photo: "/images/gallery/working-session.webp",
  },
  {
    title: "Policy & Strategic Advisory",
    body: "We translate research into practical policy recommendations, feasible solutions and informed decision-making.",
    illustration: "authority",
    photo: "/images/gallery/wuf13-delegation.webp",
  },
  {
    title: "Global Dialogue & Collaboration",
    body: "We bring together policymakers, academics, development institutions, professionals and communities to address shared challenges.",
    illustration: "team",
    photo: "/images/gallery/wuf13-partners.webp",
  },
  {
    title: "Education & Capacity Building",
    body: "We advance knowledge and professional capabilities through academic collaboration, international summer schools, specialist training and knowledge exchange.",
    illustration: "developers",
    photo: "/images/theme/cop31-venue-hall.webp",
  },
];

/** Homepage: from climate risk to resilient communities, the four stages agreed with the client (Revision Brief, 29 Dec 2026). */
export const ADVICE_STORY = {
  title: "From Climate Risk to Resilient Communities",
  description: "FutureARCH does not build homes. We provide the research and policy advice that helps others build them better.",
  kicker: "",
  philosophy: false,
  closing: "From understanding the challenge to developing solutions and supporting implementation.",
  steps: [
    {
      title: "Understanding Climate Vulnerability",
      body: "Identify climate-related risks and their consequences for housing, infrastructure and vulnerable communities.",
      photo: "/images/donate/flood-rescue.webp",
    },
    {
      title: "Research & Evidence",
      body: "Examine the environmental, social and economic factors shaping vulnerability and resilience.",
      photo: "/images/gallery/working-session.webp",
    },
    {
      title: "Policy & Institutional Collaboration",
      body: "Translate research into actionable policy recommendations through international dialogue and multidisciplinary cooperation.",
      photo: "/images/gallery/wuf13-partners.webp",
    },
    {
      title: "Sustainable & Resilient Housing Delivery",
      body: "Support the development of practical, affordable and climate-responsive housing solutions through collaboration with relevant delivery partners.",
      photo: "/images/site/house-row-timber-door-canopies-roller.webp",
    },
  ],
};
