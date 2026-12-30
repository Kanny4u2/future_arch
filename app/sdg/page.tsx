import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/blocks/PageShell";
import { PageHero, Section, SdgNotice, SdgRow } from "@/components/blocks/blocks";
import { COMPLEMENTARY_SDGS, CORE_SDGS } from "@/content/sdg";
import { getPageSections } from "@/lib/wp";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("sdg");
}

/** Blueprint page 20. Icons intact; goals are alignment, not proof of impact. */
/** Icons intact; goals are alignment, not proof of impact. Text edited under Other pages → SDGs; the goal lists stay fixed. */
export default async function SdgPage() {
  const { hero, core, complementary, guidelines } = await getPageSections("sdg");
  return (
    <PageShell current="/sdg">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="core" eyebrow={core.eyebrow} title={core.title} lead={core.lead}>
        <SdgRow goals={CORE_SDGS} />
      </Section>

      <Section id="complementary" tone="tint" eyebrow={complementary.eyebrow} title={complementary.title} lead={complementary.lead}>
        <SdgRow goals={COMPLEMENTARY_SDGS} />
      </Section>

      <Section id="guidelines" eyebrow={guidelines.eyebrow} title={guidelines.title}>
        <p className="text-body">{guidelines.text}</p>
        <SdgNotice />
      </Section>
    </PageShell>
  );
}
