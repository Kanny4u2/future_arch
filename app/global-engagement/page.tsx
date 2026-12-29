import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, PageHero, Section } from "@/components/blocks/blocks";
import { getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Global Engagement | FutureARCH",
  description: "Connecting international expertise, research and policy dialogue to address shared development challenges.",
};

type DocCard = { title: string; text: string; tag: string; image: string; alt: string; href: string; cta: string };
const docCard = (c: DocCard) => ({
  title: c.title,
  text: c.text,
  tag: c.tag || undefined,
  img: c.image ? { src: c.image, alt: c.alt } : undefined,
  href: c.href || undefined,
  cta: c.cta || undefined,
});

/** Blueprint page 13. Distinguish individual participation, FutureARCH-organised events and formal partnerships. */
export default async function GlobalEngagementPage() {
  const { hero, regions, documented } = await getPageSections("global-engagement");
  return (
    <PageShell current="/global-engagement">
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        photo={hero.photo ? { src: hero.photo, position: "50% 30%" } : undefined}
      />

      <Section id="regions" eyebrow={regions.eyebrow} title={regions.title} photo={regions.photo.src ? regions.photo : undefined}>
        <Cards cols={4} items={regions.cards} />
      </Section>

      <Section id="documented" tone="tint" eyebrow={documented.eyebrow} title={documented.title}>
        <Cards items={documented.cards.map(docCard)} />
        <Actions items={documented.actions} />
      </Section>
    </PageShell>
  );
}
