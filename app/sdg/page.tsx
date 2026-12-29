import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { PageHero, Section, SdgNotice, SdgRow } from "@/components/blocks/blocks";
import { COMPLEMENTARY_SDGS, CORE_SDGS } from "@/content/sdg";

export const metadata: Metadata = {
  title: "Sustainable Development Goals | FutureARCH",
  description:
    "FutureARCH supports the UN Sustainable Development Goals through research, policy advice and international cooperation.",
};

/** Blueprint page 20. Icons intact; goals are alignment, not proof of impact. */
export default function SdgPage() {
  return (
    <PageShell current="/sdg">
      <PageHero
        eyebrow="Sustainable Development Goals"
        title="Our contribution to the global goals"
        lead="FutureARCH supports the UN Sustainable Development Goals through research, policy advice and international cooperation."
      />

      <Section
        id="core"
        eyebrow="Core alignment"
        title="Where our work sits"
        lead="Water, energy, infrastructure, inclusion, settlements, responsible resource use, climate, land, institutions and cooperation."
      >
        <SdgRow goals={CORE_SDGS} />
      </Section>

      <Section
        id="complementary"
        tone="tint"
        eyebrow="Complementary and context-dependent"
        title="Connected through specific questions"
        lead="Poverty, food security, health, education, gender, livelihoods and aquatic ecosystems connect through specific research questions. Goal 14 is indirect unless work concerns coastal or aquatic environments."
      >
        <SdgRow goals={COMPLEMENTARY_SDGS} />
      </Section>

      <Section id="guidelines" eyebrow="United Nations Sustainable Development Goals" title="How we use the goals">
        <p className="text-body">
          We use the original UN artwork and keep each icon intact: number, wording, colour and pictogram. We do not
          combine the icons with the FutureARCH logo or use the UN emblem. Each pillar and project page shows only its
          relevant goals. Goals are alignment, not proof of impact.
        </p>
        <SdgNotice />
      </Section>
    </PageShell>
  );
}
