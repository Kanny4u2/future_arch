import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section } from "@/components/blocks/blocks";

export const metadata: Metadata = {
  title: "Global Dialogue | FutureARCH",
  description:
    "Conversations that lead somewhere: policy, research and professional perspectives on practical development challenges.",
};

/** Blueprint page 14. The 2027 summit stays "proposed" until dates, venue and participation are confirmed. */
export default function GlobalDialoguePage() {
  return (
    <PageShell current="/global-engagement">
      <PageHero
        eyebrow="Global dialogue"
        title="Conversations that lead somewhere"
        lead="FutureARCH brings policy, research and professional perspectives together to examine practical development challenges."
      />

      <Section id="events" eyebrow="Featured events" title="Dialogues and forums">
        <Cards
          items={[
            {
              title: "Global Dialogue — Housing Affordability & Climate Resilience",
              text: "Bringing together policymakers, academics and professionals to examine sustainable housing, climate resilience and financial accessibility",
              tag: "August 2026, online",
              img: { src: "/images/gallery/global-dialogue-poster.webp", alt: "Global Dialogue event poster" },
            },
            {
              title: "World Cities Day",
              text: "AI and urban resilience",
              tag: "2026",
              img: { src: "/images/gallery/world-cities-day-poster.webp", alt: "World Cities Day talk poster" },
            },
            {
              title: "International summit",
              text: "Proposed climate-resilient housing and sustainable cities forum",
              tag: "Proposed, 2027",
              img: { src: "/images/theme/cop31-venue-hall.webp", alt: "An international conference hall" },
            },
          ]}
        />
      </Section>

      <Section
        id="structure"
        tone="tint"
        eyebrow="How each event works"
        title="Before, During and After"
        photo={{
          src: "/images/theme/cop31-sign-antalya.webp",
          alt: "The COP31 sign at the climate conference in Antalya",
        }}
        photoSide="left"
      >
        <Flow
          label="What each event page shows"
          steps={[
            { title: "Before", text: "Topic, programme, confirmed speakers" },
            { title: "During", text: "Materials and consented photographs" },
            { title: "After", text: "Summary, conclusions and next steps" },
          ]}
        />
        <Actions
          items={[
            { label: "See All Events", href: "/events" },
            { label: "Register Your Interest", href: "/contact?topic=events" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
