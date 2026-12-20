import type { WhyIllustrationName } from "@/components/icons/how-we-work";

export const WHY_REASONS: { title: string; body: string; illustration: WhyIllustrationName; photo: string }[] = [
  {
    title: "We study",
    body: "We find out what works, where and why.",
    illustration: "development",
    photo: "/images/gallery/working-session.webp",
  },
  {
    title: "We advise",
    body: "We turn it into advice that governments can use and afford.",
    illustration: "authority",
    photo: "/images/gallery/wuf13-delegation.webp",
  },
  {
    title: "We talk",
    body: "We bring officials, researchers and local people together.",
    illustration: "team",
    photo: "/images/gallery/wuf13-partners.webp",
  },
  {
    title: "We teach",
    body: "We share skills with people who work on housing. Our academy is still being set up.",
    illustration: "developers",
    photo: "/images/theme/cop31-venue-hall.webp",
  },
];

/** Homepage, just before the free consultation: what advice changes for a family. General, not a claim about one project. */
export const ADVICE_STORY = {
  title: "How advice makes homes safer",
  description: "We do not lay a single brick. This is how we help.",
  steps: [
    { title: "A flood hits", body: "Poor families often lose the most.", photo: "/images/donate/flood-rescue.webp" },
    { title: "We study it", body: "What went wrong, and why?", photo: "/images/gallery/working-session.webp" },
    { title: "We give advice", body: "We tell governments and councils what to change.", photo: "/images/gallery/wuf13-partners.webp" },
    { title: "Safer homes get built", body: "Builders do that part. Families are better protected.", photo: "/images/site/house-row-timber-door-canopies-roller.webp" },
  ],
};
