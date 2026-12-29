import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Note, PageHero, Section, SupportBand, ThemeLine } from "@/components/blocks/blocks";
import { PillarCards, PillarHub } from "@/components/blocks/diagrams";
import { THEME_LINE } from "@/content/focus";

export const metadata: Metadata = {
  title: "Our Focus | FutureARCH",
  description:
    "Seven pillars. One shared future. Our interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions.",
};

export default function OurFocusPage() {
  return (
    <PageShell current="/our-focus">
      <PageHero
        eyebrow="Our focus"
        title="Seven Pillars. One Shared Future."
        lead="Our seven interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions for sustainable development."
      />

      <Section id="pillars" align="center" eyebrow="Research areas" title="Explore All Seven Pillars">
        <PillarHub />
        <PillarCards />
        <Note>The pillars show how the themes connect, not how much weight each one carries.</Note>
      </Section>

      <ThemeLine>{THEME_LINE}</ThemeLine>
      <SupportBand />
    </PageShell>
  );
}
