import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section } from "@/components/blocks/blocks";
import { getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Global Dialogue | FutureARCH",
  description:
    "Conversations that lead somewhere: policy, research and professional perspectives on practical development challenges.",
};

/** Blueprint page 14. The 2027 summit stays "proposed" until dates, venue and participation are confirmed. */
export default async function GlobalDialoguePage() {
  const { hero, events, structure } = await getPageSections("global-dialogue");
  return (
    <PageShell current="/global-engagement">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="events" eyebrow={events.eyebrow} title={events.title}>
        <Cards
          items={events.cards.map((c) => ({
            title: c.title,
            text: c.text,
            tag: c.tag || undefined,
            img: c.image ? { src: c.image, alt: c.alt } : undefined,
          }))}
        />
      </Section>

      <Section
        id="structure"
        tone="tint"
        eyebrow={structure.eyebrow}
        title={structure.title}
        photo={structure.photo.src ? structure.photo : undefined}
        photoSide="left"
      >
        <Flow label={structure.eyebrow} steps={structure.steps} />
        <Actions items={structure.actions} />
      </Section>
    </PageShell>
  );
}
