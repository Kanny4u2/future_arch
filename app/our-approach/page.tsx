import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Note, PageHero, Section } from "@/components/blocks/blocks";
import { MethodCycle } from "@/components/blocks/diagrams";
import { METHOD_STAGES } from "@/content/focus";

export const metadata: Metadata = {
  title: "Our Approach | FutureARCH",
  description: "From research to delivery: six connected stages turn evidence into practical action.",
};

export default function OurApproachPage() {
  return (
    <PageShell current="/about">
      <PageHero
        eyebrow="Our approach"
        title="From Research to Delivery"
        lead="We know the problem. Find the solution. Implement it. Six connected stages turn evidence into practical action."
      />

      <Section
        id="method"
        eyebrow="Research-to-delivery framework"
        title="Six stages, one cycle"
        lead="Open a stage to see what it involves."
      >
        <MethodCycle />
        <Note>
          This is FutureARCH’s proposed research-to-delivery framework, not a validated impact model. Implementation
          depends on resources, permissions and evidence.
        </Note>
      </Section>

      <Section tone="tint" eyebrow="Outputs" title="What Each Stage Produces">
        <Cards items={METHOD_STAGES.map((s) => s.output)} numbered />
        <Actions items={[{ label: "Explore Our Research Programmes", href: "/research" }]} />
      </Section>
    </PageShell>
  );
}
