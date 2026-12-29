import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Note, PageHero, Section, SupportBand, ThemeLine } from "@/components/blocks/blocks";
import { PillarCards, PillarHub } from "@/components/blocks/diagrams";
import { getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Our Focus | FutureARCH",
  description:
    "Seven pillars. One shared future. Our interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions.",
};

/** Text, pillar rows and the support band are edited in WordPress → FutureARCH → Page sections → Our Focus. */
export default async function OurFocusPage() {
  const { hero, pillars, theme, support } = await getPageSections("our-focus");
  return (
    <PageShell current="/our-focus">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="pillars" align="center" eyebrow={pillars.eyebrow} title={pillars.title}>
        <PillarHub title={pillars.hubTitle} text={pillars.hubText} />
        <PillarCards items={pillars.items} />
        {pillars.note && <Note>{pillars.note}</Note>}
      </Section>

      <ThemeLine label={theme.label}>{theme.line}</ThemeLine>
      <SupportBand content={support} />
    </PageShell>
  );
}
