import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Note, PageHero, Section } from "@/components/blocks/blocks";
import { MethodCycle } from "@/components/blocks/MethodCycle";

export const metadata: Metadata = {
  title: "Our Approach | FutureARCH",
  description: "From research to implementation: six stages in one continuous cycle, each with its expected output.",
};

/**
 * The client's six-stage cycle with FutureARCH at the centre (Revision Brief, 29 Dec 2026).
 * The expected outputs now sit inside each stage, so the separate outputs section is gone, as the client asked.
 */
export default function OurApproachPage() {
  return (
    <PageShell current="/about">
      <PageHero
        eyebrow="Our approach"
        title="From Research to Implementation"
        lead="Know the problem. Find the solution. Implement it. Six stages in one continuous cycle turn evidence into practical action."
      />

      <Section
        id="method"
        align="center"
        eyebrow="Research-to-delivery framework"
        title="Six Stages, One Continuous Cycle"
        lead="Choose a stage to see what it involves and what it produces."
      >
        <MethodCycle />
        <Note>
          This is FutureARCH’s proposed research-to-delivery framework, subject to evidence, resources and appropriate
          approvals. It is not a validated impact model.
        </Note>
        <Actions className="is-center" items={[{ label: "Explore Our Research Programmes", href: "/research" }]} />
      </Section>
    </PageShell>
  );
}
