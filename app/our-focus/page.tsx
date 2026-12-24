import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Note, PageHero, Section, SupportBand, ThemeLine } from "@/components/blocks/blocks";
import { PillarCards, PillarHub } from "@/components/blocks/diagrams";
import { SUPPORT, THEME_LINE } from "@/content/focus";

export const metadata: Metadata = {
  title: "Our Focus | FutureARCH",
  description:
    "Seven pillars. One purpose. Housing, climate, nature, people, governance and technology are inseparable in development.",
};

export default function OurFocusPage() {
  return (
    <PageShell current="/our-focus">
      <PageHero
        eyebrow="Our focus"
        title="Seven pillars. One purpose."
        lead="Housing, climate, nature, people, governance and technology are inseparable in development."
      />

      <Section id="pillars" align="center" eyebrow="Thematic framework" title="Explore all seven pillars">
        <PillarHub />
        <PillarCards />
        <Note>FutureARCH thematic framework; conceptual connections, not relative weights.</Note>
      </Section>

      <ThemeLine>{THEME_LINE}</ThemeLine>
      <SupportBand title={SUPPORT.label} text={SUPPORT.text} />
    </PageShell>
  );
}
