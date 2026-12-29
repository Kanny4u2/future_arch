import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section, SupportBand } from "@/components/blocks/blocks";
import { Programmes } from "@/components/blocks/diagrams";
import EngagementGallery from "@/components/sections/EngagementGallery";

export const metadata: Metadata = {
  title: "Work With Us | FutureARCH",
  description:
    "Research and policy cooperation grounded in a specific question, shared objectives and clear responsibilities.",
};

/** Blueprint page 18. No promises of consulting capacity, grant funding or partner commitments. */
export default function WorkWithUsPage() {
  return (
    <PageShell current="/work-with-us">
      <PageHero
        eyebrow="Work with us"
        title="Let’s Work on a Real Challenge"
        lead="We welcome research and policy cooperation grounded in a specific question, shared objectives and clear responsibilities."
        actions={[{ label: "Start a Conversation", href: "/contact" }]}
      />

      <Section
        id="collaboration"
        eyebrow="Programmes"
        title="Collaborate. Learn. Make a Difference."
        lead="Connecting institutions, researchers and emerging professionals to address global development challenges."
        align="center"
      >
        <Programmes />
      </Section>

      <EngagementGallery />

      <Section
        id="who"
        tone="tint"
        eyebrow="Who we work with"
        title="Four kinds of partner"
        photo={{
          src: "/images/site/man-hivis-completed-housing-street.webp",
          alt: "A site manager in hi-vis on a street of newly built homes",
        }}
        photoSide="left"
      >
        <Cards
          cols={4}
          items={[
            {
              title: "Government & development institutions",
              text: "Evidence, policy questions and pilot feasibility",
            },
            { title: "Universities & researchers", text: "Comparative research and academic exchange" },
            { title: "Industry & professionals", text: "Practical innovation, construction and evaluation" },
            { title: "Civil society & communities", text: "Local priorities, knowledge and meaningful participation" },
          ]}
        />
      </Section>

      <Section id="start" eyebrow="How to start" title="Three steps to begin">
        <Flow
          label="How to start"
          steps={[
            { title: "Share the challenge", text: "Tell us the problem and context" },
            { title: "Explore together", text: "Agree scope and potential contribution" },
            { title: "Plan next steps", text: "Define resources, roles and outcomes" },
          ]}
        />
        <Actions items={[{ label: "Start a Conversation", href: "/contact" }]} />
      </Section>

      <SupportBand />
    </PageShell>
  );
}
