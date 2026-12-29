import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Note, PageHero, Section } from "@/components/blocks/blocks";
import { MethodCycle } from "@/components/blocks/diagrams";
import { METHOD_STAGES } from "@/content/focus";

export const metadata: Metadata = {
  title: "Our Approach | FutureARCH",
  description: "From knowledge to action: six stages connect evidence to practical action.",
};

export default function OurApproachPage() {
  return (
    <PageShell current="/about">
      <PageHero
        eyebrow="Our approach"
        title="From knowledge to action"
        lead="We know the problem. Find the solution. Implement it. Six stages connect evidence to practical action."
      />

      <Section
        id="method"
        eyebrow="Research-to-delivery framework"
        title="Six stages, one cycle"
        lead="Open a stage to see what it involves."
      >
        <MethodCycle />
        <Note>
          FutureARCH proposed research-to-delivery framework. Not a validated impact model. Implementation is
          conditional on resources, permissions and evidence.
        </Note>
      </Section>

      <Section tone="tint" eyebrow="What the method produces" title="Each stage has an output">
        <Cards items={METHOD_STAGES.map((s) => s.output)} numbered />
        <Actions items={[{ label: "Explore research programmes", href: "/research" }]} />
      </Section>
    </PageShell>
  );
}
