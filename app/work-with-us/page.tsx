import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section, SupportBand } from "@/components/blocks/blocks";
import { Programmes } from "@/components/blocks/diagrams";
import EngagementGallery from "@/components/sections/EngagementGallery";
import { getPageSections } from "@/lib/wp";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("work-with-us");
}

/** Blueprint page 18. No promises of consulting capacity, grant funding or partner commitments. */
/** Blueprint page 18. No promises of consulting capacity, grant funding or partner commitments. Edited under Other pages → Work With Us. */
export default async function WorkWithUsPage() {
  const [{ hero, collaboration, partners, start, support }, { gallery }] = await Promise.all([
    getPageSections("work-with-us"),
    getPageSections("visits"),
  ]);
  return (
    <PageShell current="/work-with-us">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} actions={[hero.button]} />

      <Section id="collaboration" eyebrow={collaboration.eyebrow} title={collaboration.title} lead={collaboration.lead} align="center">
        <Programmes items={collaboration.items} />
      </Section>

      <EngagementGallery content={gallery} />

      <Section
        id="who"
        tone="tint"
        eyebrow={partners.eyebrow}
        title={partners.title}
        photo={partners.photo.src ? partners.photo : undefined}
        photoSide="left"
      >
        <Cards cols={4} items={partners.cards} />
      </Section>

      <Section id="start" eyebrow={start.eyebrow} title={start.title}>
        <Flow label={start.eyebrow} steps={start.steps} />
        <Actions items={[start.button]} />
      </Section>

      <SupportBand content={support} />
    </PageShell>
  );
}
