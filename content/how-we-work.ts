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

/** Homepage, just before the free consultation: what advice changes for a family. General, not a claim about one project. */
export const ADVICE_STORY = {
  title: "From Evidence to Safer Homes",
  description: "FutureARCH does not build homes. We provide the research and policy advice that helps others build them better.",
  kicker: "",
  philosophy: false,
  steps: [
    { title: "The Climate Risk", body: "Floods, extreme heat and drought hit low-income households hardest.", photo: "/images/donate/flood-rescue.webp" },
    { title: "Gathering Evidence", body: "We examine what went wrong, where and why.", photo: "/images/gallery/working-session.webp" },
    { title: "Advising Decision-Makers", body: "We advise governments, councils and institutions on what to change.", photo: "/images/gallery/wuf13-partners.webp" },
    { title: "Delivering Safer Homes", body: "Partners and builders put the advice into practice, and families are better protected.", photo: "/images/site/house-row-timber-door-canopies-roller.webp" },
  ],
};
