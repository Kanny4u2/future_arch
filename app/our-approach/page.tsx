import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Note, PageHero, Section } from "@/components/blocks/blocks";
import { MethodCycle } from "@/components/blocks/MethodCycle";
import { getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Our Approach | FutureARCH",
  description: "From research to implementation: six stages in one continuous cycle, each with its expected output.",
};

/**
 * The client's six-stage cycle with FutureARCH at the centre (Revision Brief, 29 Dec 2026).
 * Text is edited in WordPress → FutureARCH → Page sections → Our Approach. The ring holds six stages.
 */
export default async function OurApproachPage() {
  const { hero, cycle } = await getPageSections("our-approach");
  return (
    <PageShell current="/about">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="method" align="center" eyebrow={cycle.eyebrow} title={cycle.title} lead={cycle.lead}>
        <MethodCycle content={cycle} />
        {cycle.note && <Note>{cycle.note}</Note>}
        <Actions className="is-center" items={[cycle.button]} />
      </Section>
    </PageShell>
  );
}
